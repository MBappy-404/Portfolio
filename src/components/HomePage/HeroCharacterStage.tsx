"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import HeroPortraitShader from "./HeroPortraitShader";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiRedux,
} from "react-icons/si";

interface TechOrbConfig {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  /** Positioning inside the centered portrait stage (avoids left/right hero text columns). */
  posClass: string;
  /** Depth multiplier for 2.5D mouse parallax (higher = closer to camera). */
  depth: number;
  /** Accent color tokens for border, icon, and glow. */
  accentClass: string;
  iconClass: string;
  glowStyle: string;
  floatDuration: number;
  floatDelay: number;
  floatY: number;
  hideOnMobile?: boolean;
}

const TECH_ORBS: TechOrbConfig[] = [
  {
    id: "nextjs",
    label: "Next.js",
    icon: SiNextdotjs,
    posClass: "top-[15%] sm:top-[14%] md:top-[8%] left-[12%] sm:left-[18%] md:left-[24%] lg:left-[25%]",
    depth: 1.15,
    accentClass: "border-white/45",
    iconClass: "text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.65)]",
    glowStyle:
      "inset 0 1px 0 rgba(255,255,255,0.32), 0 14px 28px rgba(0,0,0,0.85), 0 0 20px rgba(255,255,255,0.18)",
    floatDuration: 4.1,
    floatDelay: 0,
    floatY: -6,
  },
  {
    id: "redux",
    label: "Redux",
    icon: SiRedux,
    posClass: "top-[15%] sm:top-[14%] md:top-[8%] right-[12%] sm:right-[18%] md:right-[24%] lg:right-[25%]",
    depth: 1.2,
    accentClass: "border-[#A855F7]/65",
    iconClass: "text-[#C084FC] drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]",
    glowStyle:
      "inset 0 1px 0 rgba(255,255,255,0.28), 0 14px 28px rgba(0,0,0,0.85), 0 0 22px rgba(168,85,247,0.32)",
    floatDuration: 3.8,
    floatDelay: 0.3,
    floatY: -7,
  },
  {
    id: "typescript",
    label: "TypeScript",
    icon: SiTypescript,
    posClass: "top-[25%] sm:top-[24%] md:top-[17%] left-[4%] sm:left-[8%] md:left-[10%] lg:left-[8%]",
    depth: 1.45,
    accentClass: "border-[#3B82F6]/65",
    iconClass: "text-[#60A5FA] drop-shadow-[0_0_10px_rgba(59,130,246,0.75)]",
    glowStyle:
      "inset 0 1px 0 rgba(255,255,255,0.28), 0 14px 28px rgba(0,0,0,0.85), 0 0 22px rgba(59,130,246,0.3)",
    floatDuration: 3.6,
    floatDelay: 0.6,
    floatY: -7,
  },
  {
    id: "nodejs",
    label: "Node.js",
    icon: SiNodedotjs,
    posClass: "top-[25%] sm:top-[24%] md:top-[17%] right-[4%] sm:right-[8%] md:right-[10%] lg:right-[8%]",
    depth: 1.4,
    accentClass: "border-[#68A063]/65",
    iconClass: "text-[#78C26F] drop-shadow-[0_0_10px_rgba(104,160,99,0.75)]",
    glowStyle:
      "inset 0 1px 0 rgba(255,255,255,0.26), 0 14px 28px rgba(0,0,0,0.85), 0 0 22px rgba(104,160,99,0.28)",
    floatDuration: 3.7,
    floatDelay: 0.2,
    floatY: 7,
  },
  {
    id: "tailwind",
    label: "Tailwind",
    icon: SiTailwindcss,
    posClass: "top-[68%] left-[8%] xl:left-[10%]",
    depth: 1.25,
    accentClass: "border-[#38BDF8]/60",
    iconClass: "text-[#38BDF8] drop-shadow-[0_0_10px_rgba(56,189,248,0.75)]",
    glowStyle:
      "inset 0 1px 0 rgba(255,255,255,0.28), 0 14px 28px rgba(0,0,0,0.85), 0 0 22px rgba(56,189,248,0.28)",
    floatDuration: 4.0,
    floatDelay: 0.8,
    floatY: 6,
    hideOnMobile: true,
  },
  {
    id: "mongodb",
    label: "MongoDB",
    icon: SiMongodb,
    posClass: "top-[68%] right-[8%] xl:right-[10%]",
    depth: 1.2,
    accentClass: "border-[#47A248]/60",
    iconClass: "text-[#58C959] drop-shadow-[0_0_10px_rgba(71,162,72,0.75)]",
    glowStyle:
      "inset 0 1px 0 rgba(255,255,255,0.25), 0 14px 28px rgba(0,0,0,0.85), 0 0 20px rgba(71,162,72,0.25)",
    floatDuration: 4.4,
    floatDelay: 1.0,
    floatY: -6,
    hideOnMobile: true,
  },
];

// Deterministic ember particles for SSR-safe hydration
const EMBERS = Array.from({ length: 14 }, (_, i) => ({
  left: `${18 + ((i * 19) % 64)}%`,
  bottom: `${8 + ((i * 13) % 34)}%`,
  size: i % 3 === 0 ? 4 : i % 2 === 0 ? 3 : 2,
  duration: `${3.2 + (i % 5) * 0.75}s`,
  delay: `${(i % 6) * 0.45}s`,
  desktopOnly: i >= 6,
}));

interface HeroCharacterStageProps {
  imageRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Gaming-inspired 2.5D hero character stage with subtle idle lobby motion,
 * depth-layered floating programming logos, rim aura, and 3D mouse parallax.
 */
export default function HeroCharacterStage({ imageRef }: HeroCharacterStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltWrapperRef = useRef<HTMLDivElement>(null);
  const characterMotionRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const ctx = gsap.context(() => {
      // 1. Grounded subtle breathing (keeps body natural while wind shader moves hair & folds)
      if (characterMotionRef.current) {
        gsap.fromTo(
          characterMotionRef.current,
          { y: 1, scale: 1.002 },
          {
            y: -2,
            scale: 1.012,
            duration: 3.6,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            force3D: true,
          }
        );
      }

      // 2. Behind-character energy aura pulse
      if (auraRef.current) {
        gsap.to(auraRef.current, {
          scale: 1.1,
          opacity: 0.9,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          force3D: true,
        });
      }

      // 3. Staggered gaming-style entrance slam + continuous floating loops for tech logos
      const orbElements = gsap.utils.toArray<HTMLElement>(".hero-tech-orb");
      orbElements.forEach((orb, index) => {
        const cfg = TECH_ORBS.find((item) => item.id === orb.dataset.orbId);
        const inner = orb.querySelector<HTMLElement>(".hero-tech-orb-float");

        // Impact entrance
        gsap.fromTo(
          orb,
          { opacity: 0, scale: 0.45 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.75,
            delay: 0.25 + index * 0.07,
            ease: "back.out(1.7)",
            force3D: true,
          }
        );

        // Zero-gravity continuous idle drift on inner wrapper (no rotation so edges/text stay razor-sharp)
        if (inner && cfg) {
          gsap.to(inner, {
            y: cfg.floatY,
            duration: cfg.floatDuration,
            delay: cfg.floatDelay,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            force3D: true,
          });
        }
      });

      // 4. Desktop 2.5D perspective tilt + multi-depth mouse parallax via quickTo (60fps)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const tiltEl = tiltWrapperRef.current;
        if (!tiltEl) return;

        gsap.set(tiltEl, { transformPerspective: 1100, transformStyle: "preserve-3d" });

        const setTiltX = gsap.quickTo(tiltEl, "x", { duration: 0.85, ease: "power2.out" });
        const setTiltY = gsap.quickTo(tiltEl, "y", { duration: 0.85, ease: "power2.out" });
        const setRotY = gsap.quickTo(tiltEl, "rotationY", { duration: 0.95, ease: "power2.out" });
        const setRotX = gsap.quickTo(tiltEl, "rotationX", { duration: 0.95, ease: "power2.out" });

        const setAuraX = auraRef.current
          ? gsap.quickTo(auraRef.current, "x", { duration: 1.0, ease: "power2.out" })
          : null;
        const setAuraY = auraRef.current
          ? gsap.quickTo(auraRef.current, "y", { duration: 1.0, ease: "power2.out" })
          : null;

        const orbSetters = orbElements.map((orb) => ({
          depth: Number(orb.dataset.depth || 1),
          x: gsap.quickTo(orb, "x", { duration: 0.9, ease: "power2.out" }),
          y: gsap.quickTo(orb, "y", { duration: 0.9, ease: "power2.out" }),
        }));

        const handleMouseMove = (e: MouseEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5; // -0.5 .. 0.5
          const ny = e.clientY / window.innerHeight - 0.5;

          // Subtle 3D camera shift on character (grounded & realistic)
          setTiltX(nx * 14);
          setTiltY(ny * 10);
          setRotY(nx * 3.5);
          setRotX(-ny * 2.5);

          // Opposite slower drift on aura for depth separation
          if (setAuraX && setAuraY) {
            setAuraX(-nx * 10);
            setAuraY(-ny * 8);
          }

          // Multi-depth parallax on tech logos
          orbSetters.forEach((setter) => {
            setter.x(nx * 22 * setter.depth);
            setter.y(ny * 16 * setter.depth);
          });
        };

        window.addEventListener("mousemove", handleMouseMove, { passive: true });
        return () => {
          window.removeEventListener("mousemove", handleMouseMove);
        };
      });
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const renderOrb = (orb: TechOrbConfig) => {
    const Icon = orb.icon;

    return (
      <div
        key={orb.id}
        data-orb-id={orb.id}
        data-depth={orb.depth}
        className={`hero-tech-orb absolute ${orb.posClass} z-[17] ${
          orb.hideOnMobile ? "hidden lg:flex" : "flex"
        } items-center justify-center will-change-transform`}
      >
        <div
          className={`hero-tech-orb-float relative flex items-center gap-2 sm:gap-2.5 px-3 py-2 sm:px-3.5 sm:py-2 rounded-xl sm:rounded-2xl border bg-gradient-to-b from-[#171b2e] via-[#0d101c] to-[#07080f] antialiased will-change-transform ${orb.accentClass}`}
          style={{ boxShadow: orb.glowStyle }}
        >
          {/* Top glossy 3D reflection edge */}
          <span className="pointer-events-none absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />
          <Icon className={`w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 ${orb.iconClass}`} />
          <span className="text-[11px] sm:text-xs font-bold tracking-wide text-white font-space-grotesk whitespace-nowrap">
            {orb.label}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div
      ref={imageRef}
      className="absolute inset-x-0 bottom-0 top-[-40px] sm:top-[-20px] md:top-[10%] lg:top-[5%] z-10 flex items-center justify-center pointer-events-none select-none overflow-hidden"
    >
      <div
        ref={stageRef}
        className="relative w-full max-w-[560px] sm:max-w-[640px] md:max-w-[720px] lg:max-w-[800px] xl:max-w-[880px] h-full flex items-end justify-center"
      >
        {/* Behind-Character Gaming Energy Aura + Tactical Ring */}
        <div
          ref={auraRef}
          className="absolute inset-0 flex items-center justify-center z-[2] pointer-events-none will-change-transform"
        >
          <div className="w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] md:w-[440px] md:h-[440px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.34)_0%,rgba(79,70,229,0.16)_45%,transparent_72%)] blur-2xl -translate-y-8 md:translate-y-0" />
          <div className="hidden md:block absolute w-[420px] h-[420px] lg:w-[490px] lg:h-[490px] rounded-full border border-purple-400/15 border-dashed animate-[spin_38s_linear_infinite]" />
          <div className="hidden md:block absolute w-[330px] h-[330px] lg:w-[380px] lg:h-[380px] rounded-full border border-cyan-400/10" />
        </div>

        {/* Rising Sparks / Embers */}
        <div className="absolute inset-0 z-[4] pointer-events-none overflow-hidden">
          {EMBERS.map((ember, idx) => (
            <span
              key={idx}
              className={`hero-ember absolute rounded-full bg-gradient-to-t from-purple-400 via-violet-300 to-cyan-200 ${
                ember.desktopOnly ? "hidden md:block" : "block"
              }`}
              style={{
                left: ember.left,
                bottom: ember.bottom,
                width: `${ember.size}px`,
                height: `${ember.size}px`,
                boxShadow: "0 0 8px rgba(167,139,250,0.85)",
                animation: `heroEmberFloat ${ember.duration} ease-in-out ${ember.delay} infinite`,
              }}
            />
          ))}
        </div>

        {/* 2.5D Mouse Tilt + Idle Character Motion Portrait Wrapper */}
        <div
          ref={tiltWrapperRef}
          className="relative w-full h-[95%] sm:h-[94%] md:h-[85%] lg:h-[95%] -translate-y-20 sm:-translate-y-14 md:translate-y-0 z-[10] will-change-transform"
        >
          <div
            ref={characterMotionRef}
            className="relative w-full h-full [mix-blend-mode:normal] md:[mix-blend-mode:lighten] will-change-transform transform-gpu"
          >
            <HeroPortraitShader
              src="/hero-profile.png"
              alt="Bappy - Full Stack Developer"
            />
          </div>
        </div>

        {/* Crisp 3D Floating Tech Logos (Framing Character Shoulders & Halo) */}
        {TECH_ORBS.map(renderOrb)}

        {/* Bottom Gradient Overlay for Seamless Blend with Base & Watermark */}
        <div className="absolute inset-x-0 bottom-0 h-[45%] md:h-[30%] lg:h-[38%] bg-gradient-to-t from-[#000000] via-[#000000]/90 via-[35%] to-transparent z-[16] pointer-events-none" />
      </div>

      <style jsx global>{`
        @keyframes heroEmberFloat {
          0% {
            transform: translateY(0) scale(0.8);
            opacity: 0;
          }
          25% {
            opacity: 0.85;
          }
          80% {
            opacity: 0.45;
          }
          100% {
            transform: translateY(-140px) scale(1.25);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
