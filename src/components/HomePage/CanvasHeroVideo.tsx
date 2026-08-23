"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";

interface CanvasHeroVideoProps {
  frameCount?: number;
  duration?: number; // Duration of one full loop in seconds (e.g. 10 for smooth slow motion)
  scaleFactor?: number; // Zoom level (e.g. 0.78 for perfect zoom out)
  verticalOffset?: number; // Vertical alignment offset (e.g. 0.06 to lower from top)
  className?: string;
}

export const CanvasHeroVideo: React.FC<CanvasHeroVideoProps> = ({
  frameCount = 96,
  duration = 10,
  scaleFactor = 0.78,
  verticalOffset = 0.06,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  // Store ImageBitmaps for zero-lag GPU texture rendering
  const framesRef = useRef<(ImageBitmap | HTMLImageElement)[]>([]);
  const [isReady, setIsReady] = useState(false);
  const currentFrameIndex = useRef<number>(-1);
  const animationFrameId = useRef<number | null>(null);

  // High-performance direct draw with zero memory allocation
  const drawFrame = useCallback(
    (img: ImageBitmap | HTMLImageElement) => {
      const canvas = canvasRef.current;
      const ctx = ctxRef.current;
      if (!canvas || !ctx || !img) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = "naturalWidth" in img ? img.naturalWidth : img.width;
      const imgHeight = "naturalHeight" in img ? img.naturalHeight : img.height;

      if (!imgWidth || !imgHeight) return;

      const baseScale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
      const finalScale = baseScale * scaleFactor;

      const renderWidth = imgWidth * finalScale;
      const renderHeight = imgHeight * finalScale;

      const offsetX = (canvasWidth - renderWidth) / 2;
      const offsetY = (canvasHeight - renderHeight) / 2 + verticalOffset * canvasHeight;

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, 0, 0, imgWidth, imgHeight, offsetX, offsetY, renderWidth, renderHeight);
    },
    [scaleFactor, verticalOffset]
  );

  // Async Hardware Decoded Preloading (Zero Main-Thread Freezes)
  useEffect(() => {
    let isCancelled = false;

    const loadAllFrames = async () => {
      const loadedFrames: (ImageBitmap | HTMLImageElement)[] = [];

      for (let i = 0; i < frameCount; i++) {
        if (isCancelled) return;
        const frameNum = (i + 1).toString().padStart(4, "0");
        const src = `/frames/frame_${frameNum}.webp`;

        try {
          // Use fetch + createImageBitmap for true off-main-thread GPU decoding
          const response = await fetch(src);
          const blob = await response.blob();
          const bitmap = await createImageBitmap(blob);
          loadedFrames.push(bitmap);

          // Draw the very first frame immediately for instant visual
          if (i === 0 && canvasRef.current && ctxRef.current) {
            drawFrame(bitmap);
          }
        } catch {
          // Fallback to standard Image if createImageBitmap is unsupported
          const fallbackImg = new Image();
          fallbackImg.src = src;
          await new Promise<void>((resolve) => {
            fallbackImg.onload = () => resolve();
            fallbackImg.onerror = () => resolve();
          });
          loadedFrames.push(fallbackImg);
        }
      }

      if (!isCancelled) {
        framesRef.current = loadedFrames;
        setIsReady(true);
      }
    };

    loadAllFrames();

    return () => {
      isCancelled = true;
      // Clean up bitmaps from GPU memory
      framesRef.current.forEach((item) => {
        if ("close" in item && typeof item.close === "function") {
          item.close();
        }
      });
      framesRef.current = [];
    };
  }, [frameCount, drawFrame]);

  // Setup Canvas and Context with DPR Scaling
  useEffect(() => {
    const updateSize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      const ctx = canvas.getContext("2d", { alpha: true });
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctxRef.current = ctx;
      }

      const idx = currentFrameIndex.current >= 0 ? currentFrameIndex.current : 0;
      const currentImg = framesRef.current[idx];
      if (currentImg) {
        drawFrame(currentImg);
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [drawFrame]);

  // Butter-Smooth 60 FPS RequestAnimationFrame Loop
  useEffect(() => {
    if (!isReady || framesRef.current.length === 0) return;

    let startTime: number | null = null;
    const totalDurationMs = duration * 1000;
    const totalFrames = framesRef.current.length;

    const renderLoop = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = (timestamp - startTime) % totalDurationMs;
      const progress = elapsed / totalDurationMs;
      const targetIndex = Math.min(
        Math.floor(progress * totalFrames),
        totalFrames - 1
      );

      if (targetIndex !== currentFrameIndex.current) {
        currentFrameIndex.current = targetIndex;
        const frame = framesRef.current[targetIndex];
        if (frame) {
          drawFrame(frame);
        }
      }

      animationFrameId.current = requestAnimationFrame(renderLoop);
    };

    animationFrameId.current = requestAnimationFrame(renderLoop);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [isReady, duration, drawFrame]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full flex items-center justify-center overflow-hidden select-none pointer-events-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full object-contain object-center transform-gpu"
        style={{
          willChange: "transform",
          transform: "translateZ(0)",
        }}
      />
    </div>
  );
};
