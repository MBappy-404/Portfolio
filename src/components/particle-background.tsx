"use client"

import { useCallback, useEffect, useRef } from "react"
import { useTheme } from "next-themes"

type Particle = {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()

  const drawParticles = useCallback(
    (ctx: CanvasRenderingContext2D, particles: Particle[]) => {
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

      const colorBase = theme === "dark" ? "217, 217, 255" : "0, 0, 50";

      particles.forEach((particle) => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorBase}, ${particle.opacity})`;
        ctx.fill();
      });
    },
    [theme],
  );

  const updateParticles = useCallback((particles: Particle[], width: number, height: number) => {
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < 0 || p.x > width) p.speedX *= -1;
      if (p.y < 0 || p.y > height) p.speedY *= -1;
    }
    return particles;
  }, []);

  const createParticles = useCallback((width: number, height: number, count: number): Particle[] => {
    return Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.5,
      speedX: (Math.random() - 0.5) * 0.25,
      speedY: (Math.random() - 0.5) * 0.25,
      opacity: Math.random() * 0.45 + 0.1,
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });

    // Create optimized particle count
    const particleCount = Math.min(Math.floor(width * 0.03), 50);
    let particles = createParticles(width, height, particleCount);

    // Animation loop throttled to ~30fps with visibility check
    let animationId: number;
    let lastTime = 0;
    const FRAME_INTERVAL = 1000 / 30;
    const animate = (now = 0) => {
      if (!document.hidden && now - lastTime >= FRAME_INTERVAL) {
        lastTime = now;
        updateParticles(particles, width, height);
        drawParticles(ctx, particles);
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [createParticles, drawParticles, updateParticles]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-35 transform-gpu" />;
}

