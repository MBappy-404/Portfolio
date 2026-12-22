"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Realistic directional wind & cloth physics shader tuned for /hero-profile.png:
// - Face stays 100% locked & studio-retouched
// - Hair tips flutter downwind with anisotropic strand phase separation
// - Hanging drawstrings swing on an anchored pendulum curve
// - Hoodie interior folds ripple with analytical 3D highlight/shadow crease shading
// - Subtle backlit wind wisps drift in sync with wind gusts
const FRAG = `
precision highp float;

varying vec2 v_uv;

uniform sampler2D u_tex;
uniform vec2 u_res;
uniform vec2 u_imgSize;
uniform float u_time;
uniform float u_strength;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(41.31, 289.17))) * 26737.367);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 3; i++) {
    sum += amp * vnoise(p);
    p = p * 2.05 + vec2(13.1, 7.7);
    amp *= 0.5;
  }
  return sum;
}

// Compute object-contain + object-bottom UV mapping
vec2 toImageUv(vec2 uv) {
  float canvasAspect = u_res.x / max(1.0, u_res.y);
  float imgAspect = u_imgSize.x / max(1.0, u_imgSize.y);

  vec2 mapped = uv;
  if (canvasAspect > imgAspect) {
    float scaleX = canvasAspect / imgAspect;
    mapped.x = (uv.x - 0.5) * scaleX + 0.5;
  } else {
    float scaleY = imgAspect / canvasAspect;
    mapped.y = uv.y * scaleY;
  }
  return mapped;
}

void main() {
  vec2 p = toImageUv(v_uv);

  if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
    return;
  }

  float t = u_time;

  // Directional wind vector (blowing front-left -> back-right & slightly up)
  vec2 windDir = normalize(vec2(0.92, 0.38));

  // Non-uniform, organic wind gusts (clearly visible breeze + stronger gust surges)
  float globalGust = 0.58 + 0.42 * pow(0.5 + 0.5 * sin(t * 1.05 + sin(t * 0.45) * 1.4), 1.2);
  float g1 = fbm(vec2(p.x * 2.6 - t * 1.25, p.y * 2.1 - t * 0.42));
  float g2 = vnoise(vec2(p.x * 7.2 - t * 2.6, p.y * 6.0 - t * 0.95));

  // 1. Face safe-zone mask (eyes, nose, cheek, lips, beard 100% steady)
  float faceDist = length((p - vec2(0.39, 0.72)) / vec2(0.108, 0.132));
  float faceSafe = smoothstep(0.64, 1.28, faceDist);

  // 2. Hair zone (front curls emerging from hood, anchored at roots, freer at outer tips)
  float hairDist = length((p - vec2(0.322, 0.848)) / vec2(0.092, 0.076));
  float hairZone = (1.0 - smoothstep(0.42, 1.3, hairDist)) * faceSafe;
  float hairTip = smoothstep(0.785, 0.875, p.y) * smoothstep(0.43, 0.27, p.x);

  // Anisotropic strand noise so neighboring curls visibly flutter downwind
  float strandNoise = vnoise(vec2(p.x * 44.0 + p.y * 16.0 - t * 3.1, p.y * 14.0 - t * 1.4));
  float strandPush = (strandNoise - 0.22) * 0.0145
                   + sin(t * 5.4 + p.x * 42.0 - p.y * 24.0) * 0.0046;
  vec2 hairDisp = -windDir * strandPush * (0.65 + 0.75 * globalGust) * (0.55 + 0.45 * hairTip) * hairZone;
  hairDisp.y -= sin(t * 4.6 + p.x * 48.0 + g2 * 3.0) * 0.0042 * (0.45 + 0.55 * hairTip) * hairZone;

  // 3. Loose hood side/back fabric (top crown guarded so head silhouette stays natural)
  float crownGuard = smoothstep(0.955, 0.88, p.y);
  float hoodBack = smoothstep(0.43, 0.68, p.x) * smoothstep(0.57, 0.76, p.y) * crownGuard;
  float hoodWeight = hoodBack * faceSafe;
  float hoodRipple = sin(dot(p, vec2(-14.5, 9.5)) + t * 2.65 + g1 * 3.2);
  vec2 hoodDisp = -windDir * (hoodRipple * 0.0056 + (g1 - 0.38) * 0.0042) * globalGust * hoodWeight;

  // 4. Hoodie body traveling fabric ripples (outer silhouette damped to avoid jelly wobble)
  float hoodieBody = smoothstep(0.67, 0.39, p.y) * faceSafe;
  float outerEdgeDamp = smoothstep(0.95, 0.72, p.x) * smoothstep(0.02, 0.13, p.y);
  float hoodieWeight = hoodieBody * outerEdgeDamp;

  float phase1 = dot(p, vec2(-13.0, 8.8)) + t * 2.75 + g1 * 3.4;
  float phase2 = dot(p, vec2(-21.0, 14.0)) + t * 3.75 + g2 * 2.6;
  float foldField = sin(phase1) * 0.7 + sin(phase2) * 0.3;
  // Analytical slope of traveling wave for 3D cloth highlight/shadow lighting
  float foldSlope = cos(phase1) * 0.7 + cos(phase2) * 0.3;

  vec2 clothDisp = -vec2(0.88, 0.25) * (foldField * 0.0082 + (g1 - 0.36) * 0.0052) * globalGust * hoodieWeight;
  // Subtle natural chest breathing lift
  clothDisp.y -= sin(t * 1.8) * 0.0022 * smoothstep(0.14, 0.52, p.y) * hoodieWeight;

  // 5. Anchored pendulum wind swing on hanging hoodie drawstrings
  float stringX = 1.0 - smoothstep(0.03, 0.085, abs(p.x - 0.44));
  float stringY = smoothstep(0.27, 0.35, p.y) * smoothstep(0.59, 0.50, p.y);
  float anchorCurve = pow(clamp((0.58 - p.y) / 0.27, 0.0, 1.0), 1.35);
  float drawstringWeight = stringX * stringY * faceSafe;
  // Negative UV offset swings the hanging cords clearly downwind (+x to the right)
  float stringGust = (0.45 + 0.55 * globalGust) * (0.55 + 0.45 * sin(t * 2.85 - p.y * 7.5 + g1 * 2.6));
  float stringSwingX = -stringGust * 0.0155 * anchorCurve * drawstringWeight;

  vec2 disp = hairDisp + hoodDisp + clothDisp;
  disp.x += stringSwingX;
  disp *= u_strength;

  // Clamp displaced UV inside [0, 1] safely
  vec2 sampleUv = clamp(p + disp, vec2(0.001), vec2(0.999));
  vec4 texCol = texture2D(u_tex, sampleUv);

  // Edge-preserving bilateral studio skin retouching on cheek & forehead
  // Smooths dark marks/pores while preserving eyes, eyebrow, beard, and nose sharpness.
  float skinZone = 1.0 - smoothstep(0.35, 0.95, length((p - vec2(0.405, 0.72)) / vec2(0.08, 0.09)));
  float eyeProtect = smoothstep(0.028, 0.058, length(p - vec2(0.362, 0.748)));
  float warmSkin = smoothstep(0.04, 0.16, texCol.r - texCol.b) * smoothstep(0.08, 0.25, texCol.r);
  float retouchMask = skinZone * eyeProtect * warmSkin;

  vec3 baseRgb = texCol.rgb;
  if (retouchMask > 0.01) {
    vec2 px = 2.8 / max(u_imgSize, vec2(512.0));
    vec3 sum = baseRgb;
    float wSum = 1.0;

    // Fast 4-neighbor cross bilateral filter keeps edges crisp at ~2x lower GPU cost
    for (int i = 0; i < 4; i++) {
      vec2 off = i == 0 ? vec2(px.x, 0.0)
               : i == 1 ? vec2(-px.x, 0.0)
               : i == 2 ? vec2(0.0, px.y)
               : vec2(0.0, -px.y);
      vec3 nCol = texture2D(u_tex, clamp(sampleUv + off, vec2(0.001), vec2(0.999))).rgb;
      vec3 diff = nCol - baseRgb;
      float colorDist = dot(diff, diff);
      float w = exp(-colorDist * 45.0);
      sum += nCol * w;
      wSum += w;
    }

    vec3 smoothed = sum / wSum;
    vec3 evened = max(smoothed, mix(baseRgb, smoothed, 0.88));
    baseRgb = mix(baseRgb, evened, retouchMask * 0.82);
  }

  // 3D cloth-fold normal shading + warm rim-light shimmer synced with wind gusts
  float luma = dot(baseRgb, vec3(0.299, 0.587, 0.114));
  float litMask = smoothstep(0.012, 0.10, luma);
  float clothShade = 1.0 + foldSlope * 0.34 * hoodieWeight * globalGust * litMask;
  float hoodShade = 1.0 + cos(dot(p, vec2(-14.5, 9.5)) + t * 2.65 + g1 * 3.2) * 0.24 * hoodWeight * globalGust * litMask;
  float rimSignal = max(0.0, baseRgb.r - max(baseRgb.g, baseRgb.b) * 0.85);
  float shimmer = 1.0 + rimSignal * (0.30 * globalGust * sin(t * 2.8 + p.y * 8.0 + g1 * 2.5));
  vec3 finalCol = baseRgb * clothShade * hoodShade * shimmer;

  // Visible cinematic wind wisps drifting across hair & shoulders (never over face)
  vec2 wispUv = vec2(p.x * 2.1 - t * 0.92, p.y * 4.8 - t * 0.26);
  float wispRaw = fbm(wispUv + vec2(fbm(wispUv * 1.4) * 0.55, 0.0));
  float wispBand = smoothstep(0.52, 0.80, wispRaw);
  float wispArea = faceSafe * smoothstep(0.08, 0.32, p.y) * smoothstep(0.96, 0.72, p.y) * smoothstep(0.10, 0.35, p.x) * smoothstep(0.95, 0.7, p.x);
  vec3 wispColor = mix(vec3(0.75, 0.20, 0.32), vec3(0.48, 0.24, 0.82), p.x);
  finalCol += wispColor * wispBand * wispArea * (0.095 + 0.11 * globalGust);

  gl_FragColor = vec4(finalCol, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

interface HeroPortraitShaderProps {
  src: string;
  alt: string;
}

/**
 * Renders the hero portrait with a masked WebGL slow-motion wind & cloth shader
 * so hair and hoodie folds gently ripple while keeping the face sharp.
 */
export default function HeroPortraitShader({ src, alt }: HeroPortraitShaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [shaderReady, setShaderReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.bindAttribLocation(program, 0, "a_pos");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      tex: gl.getUniformLocation(program, "u_tex"),
      res: gl.getUniformLocation(program, "u_res"),
      imgSize: gl.getUniformLocation(program, "u_imgSize"),
      time: gl.getUniformLocation(program, "u_time"),
      strength: gl.getUniformLocation(program, "u_strength"),
    };

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let running = true;
    let isVisible = true;
    let textureLoaded = false;
    let frame = 0;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!running) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.uniform1i(loc.tex, 0);
      gl.uniform2f(loc.imgSize, img.naturalWidth || 768, img.naturalHeight || 1024);
      textureLoaded = true;
      setShaderReady(true);
    };
    img.src = src;

    const resize = () => {
      const isMobile = window.innerWidth < 768;
      const maxDpr = isMobile ? 1.25 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const w = Math.max(1, Math.floor(width * dpr));
      const h = Math.max(1, Math.floor(height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(loc.res, w, h);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    let isHeroCovered = window.scrollY > window.innerHeight * 1.05;
    const handleScrollPause = () => {
      isHeroCovered = window.scrollY > window.innerHeight * 1.05;
    };
    window.addEventListener("scroll", handleScrollPause, { passive: true });

    const start = performance.now();
    const TARGET_INTERVAL = 1000 / 30; // ~30fps saves GPU while keeping slow-motion smooth
    let lastDraw = 0;

    const render = (now: number) => {
      if (!running) return;
      if (
        textureLoaded &&
        isVisible &&
        !isHeroCovered &&
        !document.hidden &&
        now - lastDraw >= TARGET_INTERVAL
      ) {
        lastDraw = now - ((now - lastDraw) % TARGET_INTERVAL);
        const elapsed = (now - start) / 1000;
        const isMobile = window.innerWidth < 768;
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(loc.time, elapsed);
        gl.uniform1f(loc.strength, isMobile ? 1.05 : 1.25);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
        }
      },
      { rootMargin: "150px" }
    );
    visibilityObserver.observe(canvas);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScrollPause);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [src]);

  return (
    <div className="relative w-full h-full scale-110 sm:scale-100 md:scale-100 transform-gpu">
      {/* Static SSR / fallback image (cross-fades out once WebGL wind shader is ready) */}
      <Image
        src={src}
        alt={alt}
        fill
        priority
        className={`object-contain object-bottom transition-opacity duration-500 ${
          shaderReady ? "opacity-0" : "opacity-100"
        }`}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 880px"
      />

      {/* WebGL Slow-Motion Hair & Hoodie Wind Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-500 ${
          shaderReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
