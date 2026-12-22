"use client";

import React, { useEffect, useRef, useState } from "react";

export interface LaserFlowProps {
  /** Ref to the target card/element the laser beam lands on. */
  surfaceRef?: React.RefObject<HTMLElement | null>;
  /** Horizontal beam position across the surface (0 = left, 0.5 = center, 1 = right). */
  beamPosition?: number;
  /** Hex color of the laser beam & glow. */
  color?: string;
  /** Overall beam brightness multiplier. */
  intensity?: number;
  /** Beam thickness multiplier. */
  beamWidth?: number;
  /** Impact flare brightness on the card top edge. */
  flare?: number;
  /** Horizontal light spread width across the card top edge. */
  spread?: number;
  /** Light spill intensity wrapping down the card corners. */
  spill?: number;
  /** Atmospheric volumetric fog intensity. */
  fog?: number;
  /** Floating illuminated dust particle intensity. */
  dust?: number;
  /** Enable subtle pointer-driven mist & highlight interaction (desktop). */
  mouseInteraction?: boolean;
  /** Play smooth top-to-surface beam drop-in animation on entering viewport. */
  intro?: boolean;
  /**
   * Optional scroll-progress ref (0..1). When provided, the beam descent tracks
   * this ref smoothly instead of using a timed intro — ideal for syncing directly
   * with a ScrollTrigger laser line above the section.
   */
  progressRef?: React.RefObject<number>;
  /** Visual blending mode for dark or light section backdrops. */
  theme?: "dark" | "light";
  className?: string;
  style?: React.CSSProperties;
}

const VERT_SHADER = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// High-craft single-pass WebGL volumetric LaserFlow shader:
// - Waterfall-style descending energy wisps & razor-sharp core + soft plasma halo
// - TRUE rounded-rectangle SDF (sdRoundedBox) perimeter wrapping so rim glow,
//   specular bevel, and waterfall corner spill bend seamlessly around rounded corners
// - Exact perimeter arc-length falloff from top-center impact point around arcs & sides
// - Anamorphic impact splash dome + swirling volumetric FBM fog + rising luminous dust
// - Smooth scroll-linked or timed drop-in with zero React re-renders
const FRAG_SHADER = `
precision highp float;

varying vec2 v_uv;

uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_color;
uniform vec4 u_surface;     // x: left, y: top, z: width, w: height (CSS px from top-left)
uniform float u_radius;     // exact card border-radius (CSS px)
uniform float u_beamX;      // exact beam X in CSS px from left
uniform float u_intensity;
uniform float u_beamWidth;
uniform float u_flare;
uniform float u_spread;
uniform float u_spill;
uniform float u_fog;
uniform float u_dust;
uniform float u_intro;      // 0..1 beam descent progress
uniform vec2 u_mouse;       // pointer position in CSS px
uniform float u_mouseAmt;   // 0..1 smooth hover presence
uniform float u_isLight;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.53);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.03 + vec2(13.7, 7.3);
    a *= 0.5;
  }
  return v;
}

// Exact signed distance to a rounded rectangle centered at origin with half-size b & radius r
float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Compute exact continuous arc-length along the rounded top edge, quarter-circle corner arc,
// and vertical side wall — zero discontinuity at corners!
float topPerimeterArc(vec2 p, float left, float right, float top, float r, float beamX) {
  float halfTop = max((right - left) * 0.5 - r, 0.0);
  float cx = (left + right) * 0.5;
  float qArc = 1.5707963 * r; // PI/2 * radius

  // Distance along top flat span from beamX
  if (p.y <= top + r) {
    float relX = abs(p.x - beamX);
    float innerEdge = halfTop; // symmetric center approximation
    float edgeX = p.x < cx ? (left + r) : (right - r);
    float distFromArcStart = p.x < cx ? max(edgeX - p.x, 0.0) : max(p.x - edgeX, 0.0);

    if (distFromArcStart <= 0.001) {
      return relX;
    }

    // Inside top corner quadrant: compute true polar angle along the circular corner!
    vec2 cornerCenter = vec2(edgeX, top + r);
    vec2 v = p - cornerCenter;
    float sideSign = p.x < cx ? -1.0 : 1.0;
    // angle = 0 at top tangent, PI/2 at vertical side tangent
    float ang = atan(max(sideSign * v.x, 0.0), max(-v.y, 0.0001));
    float straightSpan = abs(edgeX - beamX);
    return straightSpan + ang * r;
  }

  // Below the corner arc along the vertical side walls: continue arc length smoothly!
  float edgeX = p.x < cx ? (left + r) : (right - r);
  float straightSpan = abs(edgeX - beamX);
  float sideDrop = max(p.y - (top + r), 0.0);
  return straightSpan + qArc + sideDrop;
}

// Single sparse twinkling dust layer
float dustLayer(vec2 p, float scale, float speed, float seed) {
  vec2 uv = p * scale;
  uv.y += u_time * speed;
  uv.x += sin(u_time * 0.28 + uv.y * 0.42 + seed) * 0.3;
  vec2 cell = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float h = hash21(cell + seed);
  if (h < 0.72) return 0.0;
  vec2 offset = (vec2(hash21(cell + 17.3), hash21(cell + 43.1)) - 0.5) * 0.6;
  float d = length(f - offset);
  float twinkle = 0.4 + 0.6 * sin(u_time * (2.0 + h * 3.0) + h * 40.0);
  float radius = mix(0.028, 0.068, fract(h * 11.7));
  return smoothstep(radius, 0.0, d) * twinkle * smoothstep(0.72, 0.98, h);
}

void main() {
  // CSS pixel coordinates with top-left origin
  vec2 p = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);

  float cardLeft = u_surface.x;
  float cardTop = u_surface.y;
  float cardW = max(u_surface.z, 1.0);
  float cardH = max(u_surface.w, 1.0);
  float cardRight = cardLeft + cardW;
  float halfW = cardW * 0.5;
  float halfH = cardH * 0.5;
  float radius = clamp(u_radius, 0.0, min(halfW, halfH));

  vec2 cardCenter = vec2(cardLeft + halfW, cardTop + halfH);
  float dCard = sdRoundedBox(p - cardCenter, vec2(halfW, halfH), radius);

  // Outside/inside crisp anti-aliased masks aligned strictly to the rounded card SDF
  float outsideMask = smoothstep(-0.8, 1.6, dCard);
  float insideMask = 1.0 - outsideMask;
  float absEdgeDist = abs(dCard);

  // Smooth horizontal & vertical coordinates relative to beam axis
  float dx = abs(p.x - u_beamX);

  // Choreographed 2-stage flow (matches React Bits waterfall splash -> progressive spread):
  // Stage 1 (u_intro: 0.00 -> 0.56): thickened laser beam plunges straight down to cardTop
  // Stage 2 (u_intro: 0.52 -> 1.00): impact flares -> glowing wave spreads outward across
  //   top edge -> bends smoothly around rounded corners -> cascades down left & right walls!
  float beamDrop = clamp(u_intro / 0.56, 0.0, 1.0);
  float beamTipY = mix(-18.0, cardTop + 2.0, smoothstep(0.0, 1.0, beamDrop));
  float beamActiveY = smoothstep(beamTipY + 18.0, beamTipY - 4.0, p.y);
  float impactOn = smoothstep(0.48, 0.68, u_intro);
  float spreadProgress = smoothstep(0.54, 1.0, u_intro);

  // Gentle energy pulse
  float pulse = 0.93 + 0.07 * sin(u_time * 2.2 + p.y * 0.014);
  float bw = max(u_beamWidth, 0.4);

  // ── 1. SEAMLESS ENTRY -> IGNITION WATERFALL LASER COLUMN ──
  // At y = 0, locks EXACTLY to Experience's solid 12px #4f5bff beam (ZERO white cut, ZERO blue wall!),
  // then smoothly heats up into blazing white-hot plasma + wide atmospheric glow inside the dark space!
  float yNorm = clamp(p.y / max(cardTop, 1.0), 0.0, 1.0);
  float entryHeat = smoothstep(0.0, 0.34, yNorm); // Keeps exact existing beam geometry & width unchanged
  float colorHeat = smoothstep(0.0, 0.62, yNorm); // Smooth gradual deep #4f5bff -> light white-hot color transition
  float auraRamp = smoothstep(0.0, 0.30, yNorm);  // Keeps dark background clean right at top seam!

  // Concave optical flare: stays crisp & matched at top seam, then smoothly bells outward near cardTop
  float bellFlare = 1.0 + pow(yNorm, 3.2) * 2.1 * (0.35 + 0.65 * impactOn);
  float entryWidth = mix(0.68, 1.18, smoothstep(0.0, 0.42, yNorm));
  float shaftMod = bw * entryWidth * bellFlare;

  // Flowing downward liquid wisps inside the vertical beam shaft
  vec2 wispUv1 = vec2((p.x - u_beamX) * 0.036 / max(shaftMod, 0.5), p.y * 0.0085 - u_time * 1.45);
  vec2 wispUv2 = vec2((p.x - u_beamX) * 0.082 / max(shaftMod, 0.5), p.y * 0.017 - u_time * 2.35);
  float wispNoise = fbm(wispUv1) * 0.65 + vnoise(wispUv2) * 0.35;
  float wispMask = smoothstep(0.22, 0.92, wispNoise);
  float vStreaks = 0.68 + 0.32 * sin((p.x - u_beamX) * 0.24 / max(bw, 0.7) + wispNoise * 2.4);

  // Subtle organic inner filament sway (zero sway at y=0 so it locks straight to the timeline!)
  float filamentShift = (fbm(vec2(p.y * 0.012 - u_time * 0.85, 2.3)) - 0.5) * 6.0 * bw * entryHeat;
  float dxFil = abs((p.x - u_beamX) + filamentShift);

  // Exact seam-matched 12px core (half-width ~6px on desktop, ~5px on mobile) at y=0!
  float coreW = mix(u_res.x < 768.0 ? 5.0 : 6.0, max(6.2 * bw, 5.2), entryHeat);
  // Crisp sharp edge at y=0 (high exponent = flat solid SVG-like match), softening into luminous Gaussian beam below!
  float coreSharpness = mix(8.0, 2.0, entryHeat);
  float innerCore = exp(-pow(dx / max(coreW, 1.0), coreSharpness)) * mix(1.0, 2.2, entryHeat);
  float hotFilament = exp(-pow(dxFil / (coreW * 0.46), 2.0)) * (1.0 + 0.45 * wispMask) * entryHeat;
  float plasmaBody = exp(-pow(dx / (17.5 * shaftMod), 1.55)) * (0.65 + 0.52 * wispMask) * vStreaks * auraRamp;
  float wispShaft = exp(-pow(dx / (40.0 * shaftMod), 1.35)) * (0.32 + 0.4 * wispMask) * auraRamp;
  float wideAura = exp(-dx / (112.0 * max(bw, 0.85))) * (0.2 + 0.16 * yNorm) * auraRamp;

  float aboveCard = smoothstep(cardTop + 6.0, cardTop - 2.0, p.y);
  float beamShaft = (innerCore + hotFilament + plasmaBody + wispShaft + wideAura) * aboveCard * beamActiveY * mix(1.0, pulse, auraRamp);

  // Exact color-matched seam bridge right at y=0 (zero extra width, zero white blowout!)
  float topPinch = exp(-pow(dx / max(coreW, 1.0), 8.0)) * exp(-p.y * 0.08) * 0.55 * (1.0 - entryHeat) * smoothstep(0.0, 0.03, u_intro);

  // Glowing plasma head descending smoothly during scroll
  float tipDist = length(vec2(dx * 0.48, p.y - beamTipY));
  float tipSpark = exp(-tipDist / (28.0 * bw)) * (1.0 - smoothstep(0.50, 0.64, u_intro)) * smoothstep(0.0, 0.05, u_intro) * entryHeat * 1.85;

  // ── 2. SEAMLESS CONCAVE WATERFALL SPLASH & IMPACT FLARE (No hard wireframe lines!) ──
  vec2 dImp = p - vec2(u_beamX, cardTop);
  // Wide soft parabolic/hyperbolic light curtain where the vertical column curves smoothly onto the horizontal top edge
  float dyUp = max(cardTop - p.y, 0.0);
  float flareW = max(160.0 * max(u_spread, 0.75), 110.0);
  float flareH = 92.0 * max(u_spread, 0.7);
  // Hyperbolic concave optical glow: high near dx=0, curving smoothly downward to hug cardTop!
  float concaveEnvelope = exp(-dx / (flareW * 0.58)) * exp(-dyUp / (flareH * (0.18 + 0.82 * exp(-dx / (flareW * 0.34)))));
  float splashCloud = concaveEnvelope * (0.72 + 0.45 * fbm(vec2(dImp.x * 0.018, dImp.y * 0.024 + u_time * 0.55))) * aboveCard;

  float domeDist = length(vec2(dImp.x * 0.34, dImp.y * (dImp.y < 0.0 ? 0.9 : 2.2)));
  float splashDome = exp(-domeDist / (74.0 * max(u_spread, 0.55))) * (0.58 + 0.4 * fbm(vec2(dImp.x * 0.02, dImp.y * 0.025 + u_time * 0.5)));
  float impactCore = exp(-pow(length(vec2(dImp.x * 0.4, dImp.y * 1.6)) / (18.0 * bw), 1.45)) * 2.25;
  float anamorphicFlare = exp(-length(vec2(dImp.x * 0.095, dImp.y * 1.65)) / (44.0 * max(u_spread, 0.6))) * 0.95;

  float impactTotal = (impactCore + splashCloud * 1.15 + splashDome * 0.65 + anamorphicFlare) * u_flare * impactOn * pulse;

  // ── 3. TRUE ROUNDED-PERIMETER PROGRESSIVE SPREAD WAVE & WATERFALL CORNER SPILL ──
  // Measure exact continuous arc-length around top edge -> quarter-circle curve -> side walls
  float arcLen = topPerimeterArc(p, cardLeft, cardRight, cardTop, radius, u_beamX);
  float straightToCorner = max(halfW - radius, 0.0);
  float cornerEndArc = straightToCorner + 1.5707963 * radius;

  // Progressive expanding front traveling symmetrically from center -> across top -> around corners -> down walls!
  float maxSpreadArc = cornerEndArc + 280.0 * max(u_spill, 0.5);
  float spreadFront = maxSpreadArc * spreadProgress;
  float spreadMask = 1.0 - smoothstep(spreadFront - 65.0, spreadFront + 24.0, arcLen);
  // Crisp bright glowing crest riding the expanding edge as the card "aste aste chorya jabe"
  float waveHead = exp(-pow((arcLen - spreadFront) / 42.0, 2.0))
                 * smoothstep(0.03, 0.18, spreadProgress)
                 * (1.0 - smoothstep(0.90, 1.0, spreadProgress))
                 * 0.95;

  // Only light the upper perimeter & upper half of side walls smoothly fading downward
  float cornerSideDepth = max(p.y - (cardTop + radius), 0.0);
  float verticalDropFade = exp(-cornerSideDepth / (240.0 * max(u_spill, 0.45)));
  float topHalfMask = smoothstep(cardTop + cardH * 0.72, cardTop + cardH * 0.18, p.y);

  // Flowing energy ripple racing outward from center across the top edge and around corners!
  float rimFlow = 0.86 + 0.14 * sin(arcLen * 0.045 - u_time * 4.2);
  float rimSpreadLen = max(halfW * 0.92 * u_spread, 120.0);
  float arcFalloff = exp(-arcLen / rimSpreadLen);
  float baseSilhouette = 0.24 * topHalfMask;
  float perimeterStrength = ((arcFalloff * 1.25 * rimFlow + baseSilhouette) * spreadMask + waveHead) * verticalDropFade * impactOn;

  // Smooth corner hug: boost slightly right along the circular arc where liquid light bends downward!
  float isCornerArc = smoothstep(straightToCorner - 28.0, straightToCorner + 12.0, arcLen)
                    * (1.0 - smoothstep(cornerEndArc + 10.0, cornerEndArc + 75.0, arcLen));
  float cornerBoost = 1.0 + isCornerArc * 0.38 * u_spill;

  // Crisp glowing laser edge RIGHT ON the exact rounded card border (dCard = 0)
  float rimSharp = exp(-pow(absEdgeDist / 1.45, 1.35)) * perimeterStrength * cornerBoost * 1.75;
  float rimTightGlow = exp(-absEdgeDist / 6.5) * perimeterStrength * cornerBoost * 0.68;

  // Soft outer cascading waterfall glow wrapping cleanly around the curved corner exterior
  float outerSpillNoise = 0.75 + 0.35 * fbm(vec2(p.x * 0.016, p.y * 0.014 - u_time * 0.65));
  float outerCornerHalo = exp(-max(dCard, 0.0) / 38.0) * perimeterStrength * cornerBoost * outerSpillNoise * 0.44 * outsideMask;
  float wideCornerMist = exp(-max(dCard, 0.0) / 96.0) * (arcFalloff * 0.6 + isCornerArc * 0.48 * u_spill) * spreadMask * verticalDropFade * outerSpillNoise * 0.24 * outsideMask * impactOn;

  // Downward waterfall mist trailing specifically past the left & right rounded corners
  float sideOnly = smoothstep(cardTop + radius * 0.25, cardTop + radius + 36.0, p.y);
  float sideTrailNoise = smoothstep(0.22, 0.9, fbm(vec2(dCard * 0.03, p.y * 0.014 - u_time * 0.85)));
  float cornerCascade = exp(-max(dCard, 0.0) / 48.0) * sideOnly * spreadMask * verticalDropFade * sideTrailNoise * 0.46 * u_spill * outsideMask * impactOn;

  // Subtle interactive pointer highlight gliding cleanly along the exact rounded perimeter
  float pointerProximity = exp(-pow((p.x - u_mouse.x) / 145.0, 2.0)) * u_mouseAmt * topHalfMask * spreadMask;
  float pointerRim = exp(-absEdgeDist / 3.0) * pointerProximity * 0.55 + exp(-max(dCard, 0.0) / 44.0) * pointerProximity * 0.22 * outsideMask;

  // ── 4. VOLUMETRIC SWIRLING FOG (Wispy horizontal mist pooling above the curved card) ──
  vec2 fogUv = vec2(p.x * 0.0046, p.y * 0.0068);
  float fogDrift = (u_mouse.x / max(u_res.x, 1.0) - 0.5) * 0.22 * u_mouseAmt;
  float f1 = fbm(fogUv + vec2(u_time * 0.042 + fogDrift, -u_time * 0.022));
  float f2 = fbm(fogUv * 1.8 + vec2(-u_time * 0.03, u_time * 0.018) + f1 * 0.55);
  float fogTex = smoothstep(0.2, 0.86, f2);

  float fogAboveCurve = exp(-max(dCard, 0.0) / 130.0) * smoothstep(cardTop + 140.0, cardTop - 20.0, p.y) * spreadMask;
  float fogBeamColumn = exp(-dx / 290.0) * aboveCard * beamActiveY * auraRamp * 0.85;
  float volumetricFog = fogTex * (fogAboveCurve * 0.85 + fogBeamColumn * 0.55) * u_fog * (0.35 + 0.65 * impactOn) * auraRamp * outsideMask;

  // ── 5. RISING ILLUMINATED DUST MOTES ──
  vec2 dustCoord = p / 72.0;
  float d1 = dustLayer(dustCoord, 1.0, 0.26, 1.7);
  float d2 = dustLayer(dustCoord, 1.8, 0.17, 8.3);
  float dustLit = exp(-dx / 180.0) * aboveCard * beamActiveY * auraRamp
                + exp(-domeDist / 170.0) * 0.95 * impactOn
                + exp(-max(dCard, 0.0) / 115.0) * spreadMask * verticalDropFade * 0.45 * impactOn;
  float dustEnergy = (d1 * 0.9 + d2 * 0.6) * dustLit * u_dust * outsideMask;

  // ── 6. CLEAN CARD INTERIOR (No inner blue shadow/wash bleeding beneath the border) ──
  float interiorEnergy = 0.0;

  // Combine total light energy strictly on & outside the rounded card border
  float outsideEnergy =
    (beamShaft * 0.92 + topPinch + tipSpark) * outsideMask +
    impactTotal * smoothstep(-0.8, 1.2, dCard) +
    (rimSharp + rimTightGlow + pointerRim * 0.8) * smoothstep(-0.8, 0.8, dCard) +
    outerCornerHalo +
    wideCornerMist +
    cornerCascade +
    volumetricFog +
    dustEnergy;

  float total = (outsideEnergy + interiorEnergy) * u_intensity;

  // Rich color grading:
  // Right at y = 0 (seam), stays EXACTLY pure u_color (#4f5bff),
  // then VERY gradually warms through soft periwinkle -> pale icy blue -> white-hot core!
  float heatCurve = pow(colorHeat, 1.3);
  float whiteHot = smoothstep(
    0.4,
    2.4,
    (innerCore * 0.72 + hotFilament * 0.85) * heatCurve * aboveCard * beamActiveY * outsideMask +
    impactCore * impactOn * smoothstep(-3.0, 2.0, dCard) +
    rimSharp * 0.72 * smoothstep(-2.0, 1.5, dCard) +
    tipSpark
  );
  vec3 outerTint = mix(u_color * vec3(0.88, 0.86, 1.2), vec3(0.58, 0.72, 1.0), smoothstep(0.15, 0.9, fogTex * 0.55 + wispMask * 0.45));
  vec3 hotColor = mix(u_color, vec3(0.96, 0.98, 1.0), clamp(whiteHot, 0.0, 0.94));
  vec3 col = mix(outerTint, hotColor, smoothstep(0.22, 1.15, total)) * total;

  // Gradually blend from exact solid #4f5bff at the seam (y=0) into the glowing plasma (0 -> 0.58)
  float seamLock = pow(1.0 - smoothstep(0.0, 0.58, yNorm), 1.35) * beamActiveY;
  float seamMask = clamp(exp(-pow(dx / max(coreW, 1.0), 8.0)), 0.0, 1.0);
  vec3 seamColor = u_color * seamMask;
  col = mix(col, seamColor, seamLock);

  // Velvety filmic tonemap clamped to [0, 1] for crisp premultiplied alpha across all GPUs/Safari
  vec3 mappedCol = clamp(col / (1.0 + col * 0.62), 0.0, 1.0);
  col = mix(mappedCol, clamp(seamColor, 0.0, 1.0), seamLock);

  // Physically valid premultiplied alpha (RGB never exceeds A)
  float maxChannel = max(max(col.r, col.g), col.b);
  float alpha = clamp(maxChannel, 0.0, 1.0);
  if (u_isLight > 0.5) {
    col *= 0.85;
    alpha = clamp(max(max(col.r, col.g), col.b), 0.0, 0.95);
  }

  gl_FragColor = vec4(col, alpha);
}
`;

function hexToRgbNormalized(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
        .split("")
        .map((c) => c + c)
        .join("")
      : clean.padEnd(6, "0").slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [0.31, 0.36, 1.0]; // #4f5bff fallback
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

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

export default function LaserFlow({
  surfaceRef,
  beamPosition = 0.5,
  color = "#3847ff",
  intensity = 1.6,
  beamWidth = 1.4,
  flare = 1.4,
  spread = 1.45,
  spill = 1,
  fog = 0.22,
  dust = 1.4,
  mouseInteraction = true,
  intro = true,
  progressRef,
  theme = "dark",
  className = "",
  style,
}: LaserFlowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  const propsRef = useRef({
    beamPosition,
    color,
    intensity,
    beamWidth,
    flare,
    spread,
    spill,
    fog,
    dust,
    mouseInteraction,
    intro,
    theme,
  });
  propsRef.current = {
    beamPosition,
    color,
    intensity,
    beamWidth,
    flare,
    spread,
    spill,
    fog,
    dust,
    mouseInteraction,
    intro,
    theme,
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: "default",
      depth: false,
      stencil: false,
    });

    if (!gl) {
      setFallback(true);
      return;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER);
    if (!vert || !frag) {
      setFallback(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallback(true);
      return;
    }
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      setFallback(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uColor = gl.getUniformLocation(program, "u_color");
    const uSurface = gl.getUniformLocation(program, "u_surface");
    const uRadius = gl.getUniformLocation(program, "u_radius");
    const uBeamX = gl.getUniformLocation(program, "u_beamX");
    const uIntensity = gl.getUniformLocation(program, "u_intensity");
    const uBeamWidth = gl.getUniformLocation(program, "u_beamWidth");
    const uFlare = gl.getUniformLocation(program, "u_flare");
    const uSpread = gl.getUniformLocation(program, "u_spread");
    const uSpill = gl.getUniformLocation(program, "u_spill");
    const uFog = gl.getUniformLocation(program, "u_fog");
    const uDust = gl.getUniformLocation(program, "u_dust");
    const uIntro = gl.getUniformLocation(program, "u_intro");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uMouseAmt = gl.getUniformLocation(program, "u_mouseAmt");
    const uIsLight = gl.getUniformLocation(program, "u_isLight");

    let width = 1;
    let height = 1;
    let surfX = 0;
    let surfY = 0;
    let surfW = 600;
    let surfH = 300;
    let surfRadius = 24;

    const measureLayout = () => {
      const cRect = container.getBoundingClientRect();
      width = Math.max(cRect.width, 1);
      height = Math.max(cRect.height, 1);

      const isMobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      gl.viewport(0, 0, targetW, targetH);

      const surfEl = surfaceRef?.current;
      if (surfEl) {
        const sRect = surfEl.getBoundingClientRect();
        const computed = window.getComputedStyle(surfEl);
        const borderTop = parseFloat(computed.borderTopWidth) || 0;
        const rawRadius = parseFloat(computed.borderTopLeftRadius) || 24;

        // Inset by half border width so the SDF centerline rides dead-center on the glass rim
        surfX = sRect.left - cRect.left + borderTop * 0.5;
        surfY = sRect.top - cRect.top + borderTop * 0.5;
        surfW = Math.max(1, sRect.width - borderTop);
        surfH = Math.max(1, sRect.height - borderTop);
        surfRadius = Math.max(0, rawRadius - borderTop * 0.5);
      } else {
        surfW = Math.min(width * 0.9, 960);
        surfH = height * 0.55;
        surfX = (width - surfW) * 0.5;
        surfY = height * 0.36;
        surfRadius = 28;
      }
    };

    measureLayout();

    const ro = new ResizeObserver(measureLayout);
    ro.observe(container);
    if (surfaceRef?.current) {
      ro.observe(surfaceRef.current);
    }

    let targetMouseX = width * 0.5;
    let targetMouseY = height * 0.35;
    let curMouseX = targetMouseX;
    let curMouseY = targetMouseY;
    let targetMouseAmt = 0;
    let curMouseAmt = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!propsRef.current.mouseInteraction) return;
      const rect = container.getBoundingClientRect();
      const inside =
        e.clientY >= rect.top - 100 && e.clientY <= rect.bottom + 100;
      if (!inside) {
        targetMouseAmt = 0;
        return;
      }
      targetMouseX = e.clientX - rect.left;
      targetMouseY = e.clientY - rect.top;
      targetMouseAmt = 1;
    };

    const handlePointerLeave = () => {
      targetMouseAmt = 0;
    };

    const pointerFine = window.matchMedia?.("(pointer: fine)").matches;
    if (pointerFine) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("mouseleave", handlePointerLeave);
    }

    let isVisible = false;
    let hasEntered = false;
    let introProgress =
      progressRef !== undefined
        ? Math.min(1, Math.max(0, progressRef.current ?? 0))
        : propsRef.current.intro && !prefersReduced
          ? 0
          : 1;
    let rafId: number | null = null;
    let lastFrameTime = 0;
    let elapsed = 0;

    const renderFrame = (now: number) => {
      rafId = null;
      if (!isVisible || document.hidden) return;

      const isMobile = window.innerWidth < 768;
      const minInterval = isMobile ? 32 : 16;
      if (lastFrameTime && now - lastFrameTime < minInterval) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      const dt = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.05) : 0.016;
      lastFrameTime = now;

      if (!prefersReduced) {
        elapsed += dt;
      }

      if (progressRef !== undefined) {
        const target = Math.min(1, Math.max(0, progressRef.current ?? 0));
        if (prefersReduced) {
          introProgress = target;
        } else {
          // Smooth cinema inertia chasing scroll progress
          introProgress += (target - introProgress) * Math.min(1, dt * 10);
          if (target >= 0.999 && introProgress > 0.994) {
            introProgress = 1;
          }
        }
      } else if (hasEntered && introProgress < 1) {
        introProgress = Math.min(1, introProgress + dt * 0.72);
      }

      curMouseX += (targetMouseX - curMouseX) * 0.08;
      curMouseY += (targetMouseY - curMouseY) * 0.08;
      curMouseAmt += (targetMouseAmt - curMouseAmt) * 0.06;

      const p = propsRef.current;
      const [r, g, b] = hexToRgbNormalized(p.color);
      const beamX = surfX + surfW * p.beamPosition;
      const easedIntro =
        progressRef !== undefined
          ? introProgress
          : 1 - Math.pow(1 - introProgress, 3);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform3f(uColor, r, g, b);
      gl.uniform4f(uSurface, surfX, surfY, surfW, surfH);
      gl.uniform1f(uRadius, surfRadius);
      gl.uniform1f(uBeamX, beamX);
      gl.uniform1f(uIntensity, p.intensity);
      gl.uniform1f(uBeamWidth, p.beamWidth);
      gl.uniform1f(uFlare, p.flare);
      gl.uniform1f(uSpread, p.spread);
      gl.uniform1f(uSpill, p.spill);
      gl.uniform1f(uFog, p.fog);
      gl.uniform1f(uDust, p.dust);
      gl.uniform1f(uIntro, easedIntro);
      gl.uniform2f(uMouse, curMouseX, curMouseY);
      gl.uniform1f(uMouseAmt, p.mouseInteraction ? curMouseAmt : 0);
      gl.uniform1f(uIsLight, p.theme === "light" ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!prefersReduced || introProgress < 1) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (rafId === null && isVisible && !document.hidden) {
        lastFrameTime = 0;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          if (!hasEntered) {
            hasEntered = true;
            measureLayout();
          }
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "220px 0px" }
    );
    io.observe(container);

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isVisible) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      stopLoop();
      setFallback(true);
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      if (pointerFine) {
        window.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("mouseleave", handlePointerLeave);
      }
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [surfaceRef, progressRef]);

  return (
    <div
      ref={containerRef}
      className={`laser-flow-container ${className}`}
      style={style}
      aria-hidden="true"
    >
      {fallback ? (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(180deg, ${color}55 0%, ${color}18 35%, transparent 65%)`,
          }}
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[3px] h-[36%]"
            style={{
              background: `linear-gradient(180deg, ${color} 0%, #ffffff 100%)`,
              boxShadow: `0 0 24px ${color}, 0 0 60px ${color}`,
            }}
          />
        </div>
      ) : (
        <canvas ref={canvasRef} className="laser-flow-canvas" />
      )}
    </div>
  );
}
