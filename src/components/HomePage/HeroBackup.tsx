"use client";
import React, { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Download,
  Github,
  Linkedin,
  Mail,
  ArrowUp,
  ArrowUpRight,
  Sparkles,
  Home,
  FolderKanban,
  BookOpen,
  Send,
  ArrowRight,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "../theme-toggle";
import { Orbitron } from "next/font/google";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// --- Font Configuration ---
const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-orbitron",
});

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cubeInnerRef = useRef<HTMLDivElement>(null);
  const pyramidInnerRef = useRef<HTMLDivElement>(null);
  const dust1Ref = useRef<HTMLDivElement>(null);
  const dust2Ref = useRef<HTMLDivElement>(null);
  const dust3Ref = useRef<HTMLDivElement>(null);

  const quickXSetters = useRef<any>({});

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Entrance Animations for Content
      gsap.from(".hero-animate", {
        opacity: 0,
        y: 25,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.15,
      });

      // 2. Main Card Entrance
      gsap.from("#hero-custom-card", {
        opacity: 0,
        scale: 0.98,
        duration: 0.95,
        ease: "power3.out",
      });

      // Setup High-Performance quickTo setters for mousemove
      if (cubeInnerRef.current) {
        quickXSetters.current.cubeX = gsap.quickTo(cubeInnerRef.current, "x", {
          duration: 0.7,
          ease: "power2.out",
        });
        quickXSetters.current.cubeY = gsap.quickTo(cubeInnerRef.current, "y", {
          duration: 0.7,
          ease: "power2.out",
        });
      }
      if (pyramidInnerRef.current) {
        quickXSetters.current.pyramidX = gsap.quickTo(pyramidInnerRef.current, "x", {
          duration: 0.7,
          ease: "power2.out",
        });
        quickXSetters.current.pyramidY = gsap.quickTo(pyramidInnerRef.current, "y", {
          duration: 0.7,
          ease: "power2.out",
        });
      }
      if (dust1Ref.current) {
        quickXSetters.current.dust1X = gsap.quickTo(dust1Ref.current, "x", {
          duration: 0.7,
          ease: "power2.out",
        });
        quickXSetters.current.dust1Y = gsap.quickTo(dust1Ref.current, "y", {
          duration: 0.7,
          ease: "power2.out",
        });
      }
      if (dust2Ref.current) {
        quickXSetters.current.dust2X = gsap.quickTo(dust2Ref.current, "x", {
          duration: 0.7,
          ease: "power2.out",
        });
        quickXSetters.current.dust2Y = gsap.quickTo(dust2Ref.current, "y", {
          duration: 0.7,
          ease: "power2.out",
        });
      }
      if (dust3Ref.current) {
        quickXSetters.current.dust3X = gsap.quickTo(dust3Ref.current, "x", {
          duration: 0.7,
          ease: "power2.out",
        });
        quickXSetters.current.dust3Y = gsap.quickTo(dust3Ref.current, "y", {
          duration: 0.7,
          ease: "power2.out",
        });
      }

      const mm = gsap.matchMedia();

      // 3. Scroll Parallax Animations - Desktop only
      mm.add("(min-width: 768px)", () => {
        gsap.to(".parallax-cube", {
          y: -120,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".parallax-pyramid", {
          y: -80,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".parallax-dust-1", {
          y: -50,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".parallax-dust-2", {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".parallax-dust-3", {
          y: -60,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

    const q = quickXSetters.current;
    q.cubeX?.(x * 25);
    q.cubeY?.(y * 25);
    q.pyramidX?.(x * -18);
    q.pyramidY?.(y * -18);
    q.dust1X?.(x * 15);
    q.dust1Y?.(y * 15);
    q.dust2X?.(x * -12);
    q.dust2Y?.(y * -12);
    q.dust3X?.(x * 20);
    q.dust3Y?.(y * 20);
  };

  const handleMouseLeave = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) return;
    const q = quickXSetters.current;
    q.cubeX?.(0);
    q.cubeY?.(0);
    q.pyramidX?.(0);
    q.pyramidY?.(0);
    q.dust1X?.(0);
    q.dust1Y?.(0);
    q.dust2X?.(0);
    q.dust2Y?.(0);
    q.dust3X?.(0);
    q.dust3Y?.(0);
  };

  const pathName = usePathname();
  const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Projects", href: "/projects", icon: FolderKanban },
    { name: "Blogs", href: "/blogs", icon: BookOpen },
    { name: "Contact", href: "/contact", icon: Send },
  ];

  return (
    <section
      ref={containerRef}
      id="hero-section-container"
      className={`w-full min-h-[100dvh] lg:h-[100dvh] flex flex-col justify-center items-center p-2 sm:p-3 md:p-4 lg:p-5 relative overflow-hidden transition-colors duration-300 ${orbitron.className}`}
      style={
        {
          backgroundColor: "var(--page-bg)",
        } as React.CSSProperties
      }
    >
      {/* --- CSS VARIABLES & KEYFRAMES --- */}
      <style jsx global>{`
        :root {
          --page-bg: #e5e7eb;
          --card-bg: #06070d;
        }

        .dark {
          --page-bg: #030408;
          --card-bg: #06070d;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(4deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-14px) rotate(-8deg); }
        }
        @keyframes spin-3d {
          from { transform: rotateX(0deg) rotateY(0deg); }
          to { transform: rotateX(360deg) rotateY(360deg); }
        }
        @keyframes spin-3d-reverse {
          from { transform: rotateX(360deg) rotateY(360deg); }
          to { transform: rotateX(0deg) rotateY(0deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes border-pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.9; }
        }
        .ring-animate-1 {
          animation: spin-slow 120s linear infinite, border-pulse 6s ease-in-out infinite;
        }
        .ring-animate-2 {
          animation: spin-reverse 90s linear infinite, border-pulse 8s ease-in-out infinite;
        }
        .ring-animate-3 {
          animation: border-pulse 10s ease-in-out infinite;
        }
        @media (min-width: 960px) {
          .hero-clip-card {
            clip-path: url(#hero-single-card-clip);
          }
        }
      `}</style>

      {/* ================= SVG CLIP-PATH DEFINITION FOR EXACT ASYMMETRICAL INVERTED CORNERS ================= */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="hero-single-card-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0,0.035 Q 0,0 0.02,0 L 0.74,0 C 0.765,0 0.775,0.070 0.795,0.070 L 0.98,0.070 Q 1,0.070 1,0.095 L 1,0.965 Q 1,1 0.98,1 L 0.365,1 C 0.34,1 0.33,0.920 0.305,0.920 L 0.02,0.920 Q 0,0.920 0,0.885 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* ================= HERO WRAPPER WITH DOCKED NOTCH CONTROLS ================= */}
      <div className="relative w-full container mx-auto h-full max-h-[100dvh] min-[960px]:max-h-[calc(100dvh-2rem)] flex items-center justify-center">

        {/* --- TOP-RIGHT DOCKED CONTROLS (Bold & Cleanly Filling Curve, No Shadow) --- */}
        <div className="hidden min-[960px]:flex absolute top-2.5 right-6 min-[960px]:top-3 min-[960px]:right-7 z-40 items-center gap-2.5 sm:gap-3">
          {/* GitHub Circle */}
          <Link
            href="https://github.com"
            target="_blank"
            className="w-[42px] h-[42px] lg:w-[44px] lg:h-[44px] rounded-full bg-[#08090f]/95 hover:bg-[#08090f] border border-white/20 backdrop-blur-xl flex items-center justify-center text-neutral-300 hover:text-white transition-all hover:scale-105 group"
            aria-label="GitHub"
          >
            <Github size={16} />
          </Link>

          {/* LinkedIn Circle */}
          <Link
            href="https://linkedin.com"
            target="_blank"
            className="w-[42px] h-[42px] lg:w-[44px] lg:h-[44px] rounded-full bg-[#08090f]/95 hover:bg-[#08090f] border border-white/20 backdrop-blur-xl flex items-center justify-center text-neutral-300 hover:text-white transition-all hover:scale-105 group"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </Link>

          {/* Email Circle */}
          <Link
            href="mailto:contact@amemaxit.com"
            className="w-[42px] h-[42px] lg:w-[44px] lg:h-[44px] rounded-full bg-[#08090f]/95 hover:bg-[#08090f] border border-white/20 backdrop-blur-xl flex items-center justify-center text-neutral-300 hover:text-white transition-all hover:scale-105 group"
            aria-label="Email"
          >
            <Mail size={16} />
          </Link>

          {/* Action Pill Button (Resume) */}
          <Link
            href="/resume.pdf"
            target="_blank"
            className="h-[42px] lg:h-[44px] flex items-center gap-2.5 pl-4 lg:pl-5 pr-1.5 rounded-full bg-[#08090f]/95 hover:bg-[#08090f] border border-white/20 backdrop-blur-xl text-white font-extrabold text-xs tracking-wider uppercase transition-all duration-300 group"
          >
            <span className="text-white group-hover:text-neutral-200">Resume</span>
            <span className="w-7.5 h-7.5 lg:w-8 lg:h-8 rounded-full bg-white text-black flex items-center justify-center group-hover:translate-x-0.5 group-hover:scale-105 transition-all">
              <ArrowRight size={13} />
            </span>
          </Link>
        </div>

        {/* --- BOTTOM-LEFT DOCKED CAPSULE (Bold & Properly Covering Curve, No Shadow) --- */}
        <div className="hidden min-[960px]:flex absolute bottom-2.5 left-6 min-[960px]:bottom-3 min-[960px]:left-6.5 z-40 items-center">
          <Link
            href="#projects"
            className="h-[48px] lg:h-[52px] flex items-center justify-between gap-3.5 lg:gap-4 pl-4.5 lg:pl-6 pr-2 rounded-full bg-[#08090f]/95 hover:bg-[#08090f] border border-white/25 backdrop-blur-xl text-white transition-all duration-300 group"
          >
            <span className="font-sans text-xs lg:text-[14px] text-white group-hover:text-neutral-200 font-semibold tracking-wide">
              I build modern web apps where code meets creativity
            </span>
            <span className="w-8.5 h-8.5 lg:w-10 lg:h-10 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 group-hover:scale-105 group-hover:bg-neutral-100 transition-all">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </div>

        {/* ================= THE FULL VIEWPORT SIGNATURE HERO CARD ================= */}
        <div
          id="hero-custom-card"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          data-dark-section="true"
          className="hero-clip-card relative w-full h-full flex flex-col justify-between p-4 sm:p-5 md:p-6 lg:p-8 xl:p-9 shadow-[0_30px_100px_rgba(0,0,0,0.85)] border border-white/10 select-none overflow-hidden rounded-[28px] min-[960px]:rounded-none"
          style={{
            backgroundColor: "var(--card-bg)",
          }}
        >
          {/* --- ATMOSPHERIC BACKGROUND GLOWS --- */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Atmosphere Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#06070d] via-[#06070d]/30 to-[#06070d]/60" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#06070d_90%)]" />

            {/* Glowing Nebula Orbs */}
            <div className="absolute top-[10%] left-[15%] w-[450px] h-[450px] bg-purple-600/20 blur-[130px] rounded-full" />
            <div className="absolute bottom-[15%] left-[10%] w-[450px] h-[450px] bg-indigo-600/20 blur-[130px] rounded-full" />
          </div>

          {/* --- 3D FLOATING PARTICLES (Desktop Interactive) --- */}
          <div className="parallax-cube hidden md:block absolute top-[25%] right-[8%] z-30 transform-gpu pointer-events-none">
            <div ref={cubeInnerRef} className="parallax-cube-inner transform-gpu">
              <div className="w-11 h-11 [perspective:1000px] pointer-events-none animate-[float_9s_ease-in-out_infinite]">
                <div className="relative w-full h-full [transform-style:preserve-3d] animate-[spin-3d_50s_linear_infinite]">
                  <div className="absolute inset-0 bg-purple-500/40 border border-purple-400/80 [transform:translateZ(22px)]" />
                  <div className="absolute inset-0 bg-purple-600/40 border border-purple-500/80 [transform:rotateY(180deg)_translateZ(22px)]" />
                  <div className="absolute inset-0 bg-purple-700/40 border border-purple-600/80 [transform:rotateY(-90deg)_translateZ(22px)]" />
                  <div className="absolute inset-0 bg-purple-800/40 border border-purple-700/80 [transform:rotateY(90deg)_translateZ(22px)]" />
                  <div className="absolute inset-0 bg-purple-400/40 border border-purple-300/80 [transform:rotateX(90deg)_translateZ(22px)]" />
                  <div className="absolute inset-0 bg-purple-900/40 border border-purple-800/80 [transform:rotateX(-90deg)_translateZ(22px)]" />
                </div>
              </div>
            </div>
          </div>

          <div className="parallax-pyramid hidden md:block absolute bottom-[22%] left-[42%] z-30 transform-gpu pointer-events-none">
            <div ref={pyramidInnerRef} className="parallax-pyramid-inner transform-gpu">
              <div className="w-9 h-9 [perspective:1000px] pointer-events-none animate-[float-delayed_10s_ease-in-out_infinite]">
                <div className="relative w-full h-full [transform-style:preserve-3d] animate-[spin-3d-reverse_60s_linear_infinite]">
                  <div
                    className="absolute inset-0 bg-indigo-500/40 border border-indigo-400/80 [clip-path:polygon(50%_0%,0%_100%,100%_100%)] [transform:rotateY(0deg)_translateZ(14px)_rotateX(30deg)]"
                    style={{ transformOrigin: "50% 100%" }}
                  />
                  <div
                    className="absolute inset-0 bg-indigo-600/40 border border-indigo-500/80 [clip-path:polygon(50%_0%,0%_100%,100%_100%)] [transform:rotateY(120deg)_translateZ(14px)_rotateX(30deg)]"
                    style={{ transformOrigin: "50% 100%" }}
                  />
                  <div
                    className="absolute inset-0 bg-indigo-700/40 border border-indigo-600/80 [clip-path:polygon(50%_0%,0%_100%,100%_100%)] [transform:rotateY(240deg)_translateZ(14px)_rotateX(30deg)]"
                    style={{ transformOrigin: "50% 100%" }}
                  />
                  <div
                    className="absolute inset-0 bg-indigo-900/40 border border-indigo-800/80 [clip-path:polygon(50%_0%,0%_100%,100%_100%)] [transform:rotateX(90deg)_translateZ(-8px)]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div
            ref={dust1Ref}
            className="parallax-dust-1 absolute top-[28%] left-[22%] w-1.5 h-1.5 bg-purple-400 rounded-full blur-[1px] animate-[pulse_2s_infinite] opacity-90 z-20 pointer-events-none transform-gpu"
          />
          <div
            ref={dust2Ref}
            className="parallax-dust-2 absolute bottom-[38%] right-[25%] w-1 h-1 bg-blue-400 rounded-full blur-[1px] animate-[pulse_3s_infinite] opacity-85 z-20 pointer-events-none transform-gpu"
          />
          <div
            ref={dust3Ref}
            className="parallax-dust-3 absolute top-[55%] right-[18%] w-2 h-2 bg-purple-500 rounded-full blur-[1px] animate-[pulse_4s_infinite] opacity-75 z-20 pointer-events-none transform-gpu"
          />

          {/* ================= 1. TOP HEADER (LOGO + NAV on Left & CONTROLS in Top-Right Notch) ================= */}
          <div className="relative z-30 flex items-center justify-between w-full">
            {/* Top-Left: Logo & Pill Navigation */}
            <div className="flex items-center gap-3 sm:gap-4 md:gap-6 pt-1 sm:pt-2">
              <Link
                href="/"
                className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-black text-lg transition-all duration-300 shadow-inner group"
              >
                <span className="bg-gradient-to-tr from-purple-400 to-indigo-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                  B
                </span>
              </Link>

              {/* Nav Links */}
              <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-black/40 border border-white/10 backdrop-blur-md">
                {navItems.map((item) => {
                  const isActive = pathName === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "px-2.5 lg:px-4 xl:px-5 py-1 lg:py-1.5 rounded-full text-[11px] lg:text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5",
                        isActive
                          ? "bg-white text-black shadow-md font-bold"
                          : "text-neutral-400 hover:text-white hover:bg-white/5"
                      )}
                    >
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Top-Right: Social Icons + Action Pill (Mobile / Tablet fallback inside card) */}
            <div className="hero-animate flex min-[960px]:hidden items-center pt-1 pr-1">
              <div className="flex items-center gap-2 p-1.5 pl-3 sm:pl-4 rounded-full bg-black/50 border border-white/20 backdrop-blur-md shadow-xl">
                {/* Social Circles */}
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Link
                    href="https://github.com"
                    target="_blank"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 hover:bg-purple-500/25 border border-white/15 flex items-center justify-center text-neutral-300 hover:text-white transition-all hover:scale-105"
                    aria-label="GitHub"
                  >
                    <Github size={13} />
                  </Link>
                  <Link
                    href="https://linkedin.com"
                    target="_blank"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 hover:bg-blue-500/25 border border-white/15 flex items-center justify-center text-neutral-300 hover:text-white transition-all hover:scale-105"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={13} />
                  </Link>
                  <Link
                    href="mailto:contact@amemaxit.com"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 hover:bg-pink-500/25 border border-white/15 flex items-center justify-center text-neutral-300 hover:text-white transition-all hover:scale-105"
                    aria-label="Email"
                  >
                    <Mail size={13} />
                  </Link>
                </div>

                <div className="w-[1px] h-4 bg-white/20 mx-0.5 hidden sm:block" />

                {/* White Action Pill Button */}
                <Link
                  href="/resume.pdf"
                  target="_blank"
                  className="flex items-center gap-2 pl-3.5 sm:pl-4 pr-1.5 py-1.5 rounded-full bg-white hover:bg-neutral-200 text-black font-extrabold text-[11px] sm:text-xs tracking-wider uppercase transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.35)] hover:shadow-[0_0_25px_rgba(255,255,255,0.6)] group"
                >
                  <span>Resume</span>
                  <span className="w-5.5 h-5.5 rounded-full bg-black text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight size={11} />
                  </span>
                </Link>

                <div className="pl-0.5">
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </div>

          {/* ================= 2. BALANCED 2-COLUMN ROW CONTENT (LEFT TEXT + RIGHT IMAGE/VIDEO) ================= */}
          <div className="relative z-20 my-auto w-full grid grid-cols-1 min-[960px]:grid-cols-12 gap-4 min-[960px]:gap-6 xl:gap-10 items-center flex-1 min-h-0 py-1 sm:py-2">

            {/* --- LEFT COLUMN: CONTENT (7 COLS) --- */}
            <div className="min-[960px]:col-span-7 flex flex-col justify-center order-2 min-[960px]:order-1 h-full z-10">
              <div className="space-y-2.5 sm:space-y-3 min-[960px]:space-y-4 xl:space-y-6 w-full">

                {/* 1. Animated Conic Gradient Badge */}
                <a
                  href="https://www.amemaxit.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-animate relative p-[1px] overflow-hidden rounded-full inline-flex items-center w-fit cursor-pointer group shadow-[0_0_20px_rgba(168,85,247,0.25)] hover:shadow-[0_0_30px_rgba(168,85,247,0.55)] transition-all duration-500"
                >
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300%] aspect-square bg-[conic-gradient(from_0deg,transparent_30%,#a855f7_40%,#ec4899_50%,#6366f1_60%,transparent_70%)] animate-[spin_4s_linear_infinite]" />
                  <div className="relative z-10 flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#08080c] group-hover:bg-[#050508] transition-colors duration-300">
                    <Sparkles
                      size={12}
                      className="text-purple-400 animate-pulse group-hover:scale-110 transition-transform duration-300"
                    />
                    <p className="font-sans text-[10px] sm:text-xs text-purple-200 tracking-[0.2em] font-bold select-none uppercase">
                      Co-Founder at AmeMaxIT
                    </p>
                  </div>
                </a>

                {/* 2. Hero Name */}
                <div className="hero-animate relative">
                  <h1 className="text-4xl sm:text-5xl min-[960px]:text-6xl xl:text-[clamp(3.5rem,5.5vw,7.5rem)] font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-100 to-neutral-500 tracking-tighter leading-[0.88] select-none">
                    BAPPY
                  </h1>
                </div>

                {/* 3. Subtitle & Bio */}
                <div className="hero-animate space-y-1.5 sm:space-y-2 min-[960px]:space-y-2.5">
                  <h2 className="text-base sm:text-lg min-[960px]:text-xl xl:text-2xl font-bold text-white flex items-center gap-2.5">
                    <span className="w-5 sm:w-8 min-[960px]:w-10 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full" />
                    Full Stack Developer
                  </h2>
                  <p className="font-sans text-xs sm:text-sm min-[960px]:text-[13px] xl:text-base text-neutral-300/90 leading-relaxed border-l-2 border-purple-500/40 pl-3 sm:pl-4 min-[960px]:pl-5 max-w-2xl font-normal">
                    I build modern web apps where code meets creativity, and
                    every experience is crafted for speed, usability, and
                    impact.
                  </p>
                </div>

                {/* 4. Quick Tags */}
                <div className="hero-animate hidden xl:flex items-center gap-2 text-xs font-sans text-neutral-400 pt-1">
                  <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10">Next.js 15</span>
                  <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10">TypeScript</span>
                  <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10">GSAP & 3D</span>
                </div>
              </div>
            </div>

            {/* --- RIGHT COLUMN: VISUAL / IMAGE (5 COLS) --- */}
            <div className="min-[960px]:col-span-5 relative w-full h-[280px] sm:h-[340px] min-[960px]:h-[min(520px,56vh)] xl:h-[min(680px,72vh)] order-1 min-[960px]:order-2 flex items-center justify-center select-none overflow-hidden bg-[#06070d]">
              {/* Image - mix-blend-lighten makes #000 pixels show parent's #06070d */}
              <div className="relative w-full h-full z-10 pointer-events-none select-none" style={{ mixBlendMode: "lighten" }}>
                <Image
                  src="/hero-profile.png"
                  alt="Bappy - Full Stack Developer"
                  fill
                  priority
                  className="object-contain object-top transform-gpu"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
                  style={{
                    willChange: "transform",
                    transform: "translateZ(0)",
                  }}
                />
              </div>

              {/* Bottom Gradient Fade */}
              <div className="absolute inset-x-0 bottom-0 h-[35%] sm:h-[40%] bg-gradient-to-t from-[#06070d] via-[#06070d]/80 via-[30%] to-transparent z-20 pointer-events-none" />
            </div>
          </div>

          {/* ================= 3. BOTTOM CONTROLS (CAPSULE PILL + TAGS + GLASS STAT CARD) ================= */}
          <div className="relative z-20 flex flex-col min-[960px]:flex-row items-stretch min-[960px]:items-end justify-between gap-4 pt-1 w-full">

            {/* Bottom Left: Capsule Pill Action (Mobile / Tablet fallback inside card) */}
            <div className="hero-animate flex min-[960px]:hidden items-center pb-1 pl-1">
              <Link
                href="#projects"
                className="w-full sm:w-auto flex items-center justify-between gap-4 pl-4 pr-1.5 py-1.5 rounded-full bg-black/50 hover:bg-black/70 border border-white/20 backdrop-blur-md text-white transition-all duration-300 shadow-xl group"
              >
                <span className="font-sans text-xs sm:text-sm text-neutral-300 group-hover:text-white font-medium truncate max-w-[280px] sm:max-w-md">
                  I build modern web apps where code meets creativity
                </span>
                <span className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all">
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            </div>

            {/* Desktop Left Spacer: Balances bottom controls so center tags are truly centered and outside the notch cut */}
            <div className="hidden min-[960px]:block w-[180px] lg:w-[240px] xl:w-[400px] pointer-events-none flex-shrink-0" />

            {/* Bottom Center: Pill Tags */}
            <div className="hero-animate hidden xl:flex items-center justify-center gap-2 pb-2">
              <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-sans text-neutral-400 uppercase tracking-wider">
                NEXT.JS 15
              </span>
              <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-sans text-neutral-400 uppercase tracking-wider">
                TYPESCRIPT
              </span>
              <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-sans text-neutral-400 uppercase tracking-wider">
                GSAP & 3D
              </span>
            </div>

            {/* Bottom Right: Floating Glass Stat Card (In the Deeper Floor) */}
            <div className="hero-animate relative w-full sm:w-auto min-w-[210px] xl:min-w-[260px] rounded-xl xl:rounded-2xl bg-[#0c0e17]/85 backdrop-blur-xl border border-white/15 p-3 xl:p-4 shadow-2xl flex flex-col gap-2 xl:gap-3 pb-1 sm:pb-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white tracking-wider uppercase">
                  Full Stack Architect
                </span>
                <span className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-sans font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  98% Score
                </span>
              </div>

              {/* Mini Gauge / Visual */}
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                    <path
                      className="text-white/10"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-purple-500"
                      strokeDasharray="98, 100"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <span className="absolute text-[11px] font-bold text-white font-sans">
                    98%
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-neutral-400 font-sans leading-tight">
                    Step into the future of web experiences
                  </span>
                  <Link
                    href="#projects"
                    className="text-[11px] text-purple-400 hover:text-purple-300 font-bold tracking-wider uppercase mt-1 inline-flex items-center gap-1"
                  >
                    <span>View Projects</span>
                    <ArrowRight size={11} />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
