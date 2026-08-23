"use client";
import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  ArrowUp,
  Sparkles,
} from "lucide-react";
import heroMe from "../../../public/heroBappy.png";
import { CanvasHeroVideo } from "./CanvasHeroVideo";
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
      // 1. Entrance Animations for Content (Staggered fade up)
      gsap.from(".hero-animate", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.2,
      });

      // 2. Main Container entrance
      gsap.from("#hero-main-container", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
      });

      // Setup High-Performance quickTo setters for mousemove
      if (cubeInnerRef.current) {
        quickXSetters.current.cubeX = gsap.quickTo(cubeInnerRef.current, "x", { duration: 0.7, ease: "power2.out" });
        quickXSetters.current.cubeY = gsap.quickTo(cubeInnerRef.current, "y", { duration: 0.7, ease: "power2.out" });
      }
      if (pyramidInnerRef.current) {
        quickXSetters.current.pyramidX = gsap.quickTo(pyramidInnerRef.current, "x", { duration: 0.7, ease: "power2.out" });
        quickXSetters.current.pyramidY = gsap.quickTo(pyramidInnerRef.current, "y", { duration: 0.7, ease: "power2.out" });
      }
      if (dust1Ref.current) {
        quickXSetters.current.dust1X = gsap.quickTo(dust1Ref.current, "x", { duration: 0.7, ease: "power2.out" });
        quickXSetters.current.dust1Y = gsap.quickTo(dust1Ref.current, "y", { duration: 0.7, ease: "power2.out" });
      }
      if (dust2Ref.current) {
        quickXSetters.current.dust2X = gsap.quickTo(dust2Ref.current, "x", { duration: 0.7, ease: "power2.out" });
        quickXSetters.current.dust2Y = gsap.quickTo(dust2Ref.current, "y", { duration: 0.7, ease: "power2.out" });
      }
      if (dust3Ref.current) {
        quickXSetters.current.dust3X = gsap.quickTo(dust3Ref.current, "x", { duration: 0.7, ease: "power2.out" });
        quickXSetters.current.dust3Y = gsap.quickTo(dust3Ref.current, "y", { duration: 0.7, ease: "power2.out" });
      }

      const mm = gsap.matchMedia();

      // 3. Scroll Parallax Animations - Desktop only
      mm.add("(min-width: 768px)", () => {
        gsap.to(".parallax-cube", {
          y: -150,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".parallax-pyramid", {
          y: -100,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".parallax-dust-1", {
          y: -56,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".parallax-dust-2", {
          y: -42,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".parallax-dust-3", {
          y: -77,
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
    q.cubeX?.(x * 35);
    q.cubeY?.(y * 35);
    q.pyramidX?.(x * -25);
    q.pyramidY?.(y * -25);
    q.dust1X?.(x * 20);
    q.dust1Y?.(y * 20);
    q.dust2X?.(x * -15);
    q.dust2Y?.(y * -15);
    q.dust3X?.(x * 28);
    q.dust3Y?.(y * 28);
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
  const sections = [
    { name: "home", pathname: "/" },
    { name: "projects", pathname: "/projects" },
    { name: "blogs", pathname: "/blogs" },
    { name: "contact", pathname: "/contact" },
  ];

  return (
    <section
      ref={containerRef}
      id="hero-section-container"
      className={`w-full min-h-screen flex items-center justify-center px-2 md:px-8 py-20 md:py-30 lg:p-8 relative overflow-hidden transition-colors duration-300 ${orbitron.className}`}
      style={
        {
          backgroundColor: "var(--page-bg)",
        } as React.CSSProperties
      }
    >
      {/* --- CSS VARIABLES (STRICTLY ENFORCED BLACK CARD) --- */}
      <style jsx global>{`
        :root {
          /* Page Background changes, but CARD stays BLACK (#050505) */
          --page-bg: #e5e7eb;
          --card-bg: #050505;
          --text-main: #ffffff;
          --text-muted: #9ca3af;

          /* --- MOBILE CONFIGURATION --- */
          --curve-size: 30px;
          --tab-height: 50px;
        }

        .dark {
          --page-bg: #020617;
          --card-bg: #050505;
        }

        @media (min-width: 768px) {
          :root {
            --curve-size: 50px;
            --tab-height: 70px;
          }
        }

        /* --- Custom Animations --- */
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(-10deg); }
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
          0%, 100% { opacity: 0.25; }
          50% { opacity: 0.85; }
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
      `}</style>

      {/* ================= MAIN CONTAINER ================= */}
      {/* Height is dynamic but constrained to fit viewport nicely */}
      <div
        id="hero-main-container"
        className="relative w-full container mx-auto"
      >
        {/* ================= TOP LEFT TAB ================= */}
        <div
          className="absolute z-30 w-[50%] md:w-[50%] lg:w-[44%] 2xl:w-[53%] flex items-center justify-start pl-4 md:pl-10 pr-6 transition-colors duration-300"
          style={{
            backgroundColor: "var(--card-bg)",
            top: 0,
            marginTop: "calc(var(--tab-height) * -1)",
            height: "var(--tab-height)",
            left: "0px",
            borderTopLeftRadius: "24px",
            borderTopRightRadius: "15px",
          }}
        >
          {/* TOP TAB INVERTED CORNER */}
          <div
            className="absolute bottom-0 pointer-events-none"
            style={{
              right: "calc(var(--curve-size) * -1)",
              width: "var(--curve-size)",
              height: "var(--curve-size)",
              backgroundImage: `radial-gradient(circle at 100% 0, transparent var(--curve-size), var(--card-bg) calc(var(--curve-size) + 1px))`,
            }}
          />

          {/* Navigation */}
          <nav className="flex items-center gap-2 absolute left-1/2 translate-x-[78%] lg:translate-x-[43%] 2xl:translate-x-[62%] -translate-y-[3px] bg-black dark:bg-gray-800 backdrop-blur-md rounded-full p-1.5 border border-border/40 shadow-lg">
            {sections.map((section) => {
              const isActive = pathName === section.pathname;

              return (
                <Link
                  key={section.pathname}
                  href={section.pathname}
                  className={cn(
                    "relative px-6 py-2.5 hidden md:block text-base font-medium transition-colors rounded-full duration-300",
                    isActive
                      ? "text-black"
                      : "text-muted-foreground hover:text-white",
                  )}
                >
                  {isActive && (
                    <span className="absolute inset-0 bg-gray-300 rounded-full -z-10 shadow-sm" />
                  )}

                  <span className="relative z-10 capitalize">
                    {section.name}
                  </span>
                </Link>
              );
            })}

            <div className="w-[1px] h-6 bg-border/50 mx-2 hidden md:block"></div>

            <Link
              href="/resume.pdf"
              target="_blank"
              className="hidden md:flex items-center gap-2 px-6 md:px-10 py-2 md:py-2.5 bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-300 font-medium text-sm border border-border/50"
            >
              <span>Resume</span> <Download size={16} />
            </Link>


          </nav>
        </div>

        {/* ================= MAIN CARD BODY ================= */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          data-dark-section="true"
          className="relative w-full h-full overflow-hidden py-4 md:py-10 z-20 shadow-2xl transition-colors duration-300 flex"
          style={{
            backgroundColor: "var(--card-bg)",
            borderTopRightRadius: "40px",
            borderBottomLeftRadius: "40px",
          }}
        >
          {/* --- 3D FLOATING PARTICLES --- */}
          {/* Purple 3D Cube (Scroll parallax on mobile, Mouse+Scroll on desktop) */}
          <div className="parallax-cube hidden md:block absolute top-[10%] right-[8%] z-30 transform-gpu">
            <div ref={cubeInnerRef} className="parallax-cube-inner transform-gpu">
              <div className="w-10 h-10 [perspective:1000px] pointer-events-none animate-[float_9s_ease-in-out_infinite]">
                <div className="relative w-full h-full [transform-style:preserve-3d] animate-[spin-3d_50s_linear_infinite]">
                  <div className="absolute inset-0 bg-purple-500/50 border border-purple-400/80 [transform:translateZ(20px)]" />
                  <div className="absolute inset-0 bg-purple-600/50 border border-purple-500/80 [transform:rotateY(180deg)_translateZ(20px)]" />
                  <div className="absolute inset-0 bg-purple-700/50 border border-purple-600/80 [transform:rotateY(-90deg)_translateZ(20px)]" />
                  <div className="absolute inset-0 bg-purple-800/50 border border-purple-700/80 [transform:rotateY(90deg)_translateZ(20px)]" />
                  <div className="absolute inset-0 bg-purple-400/50 border border-purple-300/80 [transform:rotateX(90deg)_translateZ(20px)]" />
                  <div className="absolute inset-0 bg-purple-900/50 border border-purple-800/80 [transform:rotateX(-90deg)_translateZ(20px)]" />
                </div>
              </div>
            </div>
          </div>

          {/* Purple 3D Pyramid (Scroll parallax on mobile, Mouse+Scroll on desktop) */}
          <div className="parallax-pyramid hidden md:block absolute bottom-[25%] left-[48%] z-30 transform-gpu">
            <div ref={pyramidInnerRef} className="parallax-pyramid-inner transform-gpu">
              <div className="w-9 h-9 [perspective:1000px] pointer-events-none animate-[float-delayed_10s_ease-in-out_infinite]">
                <div className="relative w-full h-full [transform-style:preserve-3d] animate-[spin-3d-reverse_60s_linear_infinite]">
                  <div className="absolute inset-0 bg-indigo-500/50 border border-indigo-400/80 [clip-path:polygon(50%_0%,0%_100%,100%_100%)] [transform:rotateY(0deg)_translateZ(12px)_rotateX(30deg)]" style={{ transformOrigin: "50% 100%" }} />
                  <div className="absolute inset-0 bg-indigo-600/50 border border-indigo-500/80 [clip-path:polygon(50%_0%,0%_100%,100%_100%)] [transform:rotateY(120deg)_translateZ(12px)_rotateX(30deg)]" style={{ transformOrigin: "50% 100%" }} />
                  <div className="absolute inset-0 bg-indigo-700/50 border border-indigo-600/80 [clip-path:polygon(50%_0%,0%_100%,100%_100%)] [transform:rotateY(240deg)_translateZ(12px)_rotateX(30deg)]" style={{ transformOrigin: "50% 100%" }} />
                  <div className="absolute inset-0 bg-indigo-900/50 border border-indigo-800/80 [clip-path:polygon(50%_0%,0%_100%,100%_100%)] [transform:rotateX(90deg)_translateZ(-7px)]" />
                </div>
              </div>
            </div>
          </div>

          {/* Dust/Glow Particles (Scroll-only on mobile, Mouse+Scroll on desktop) */}
          <div
            ref={dust1Ref}
            className="parallax-dust-1 absolute top-[25%] left-[15%] md:top-[20%] md:left-[45%] w-1 h-1 md:w-1.5 md:h-1.5 bg-purple-400 rounded-full blur-[1px] animate-[pulse_2s_infinite] opacity-90 z-30 pointer-events-none transform-gpu"
          />
          <div
            ref={dust2Ref}
            className="parallax-dust-2 absolute bottom-[40%] right-[15%] md:bottom-[35%] md:right-[40%] w-1 h-1 bg-blue-400 rounded-full blur-[1px] animate-[pulse_3s_infinite] opacity-85 z-30 pointer-events-none transform-gpu"
          />
          <div
            ref={dust3Ref}
            className="parallax-dust-3 absolute top-[60%] right-[8%] md:top-[65%] md:right-[12%] w-1.5 h-1.5 md:w-2 md:h-2 bg-purple-500 rounded-full blur-[1px] animate-[pulse_4s_infinite] opacity-75 z-30 pointer-events-none transform-gpu"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 w-full h-full">
            {/* --- LEFT CONTENT --- */}
            {/* Spans 7 columns */}
            <div className="lg:col-span-7 flex flex-col justify-center px-2 sm:px-6 md:px-8 lg:px-12 py-4 lg:py-0 relative z-10 order-2 lg:order-1 h-full">
              <div className="space-y-6 md:space-y-8">
                {/* 1. Badge with Rotating Conic Gradient Border Shine */}
                <a
                  href="https://www.amemaxit.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-animate relative p-[1px] overflow-hidden rounded-full inline-flex items-center w-fit cursor-pointer group shadow-[0_0_20px_rgba(168,85,247,0.25)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-500"
                >
                  {/* Rotating Multicolor Conic Gradient */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300%] aspect-square bg-[conic-gradient(from_0deg,transparent_30%,#a855f7_40%,#ec4899_50%,#6366f1_60%,transparent_70%)] animate-[spin_4s_linear_infinite]" />

                  {/* Inner Solid Badge */}
                  <div className="relative z-10 flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#050505] group-hover:bg-[#050505]/90 backdrop-blur-md transition-all duration-300">
                    <Sparkles size={14} className="text-purple-400 animate-pulse group-hover:scale-110 transition-transform duration-300" />
                    <p className="font-sans text-[10px] md:text-xs text-purple-200 tracking-[0.2em] font-bold select-none">
                      Co-Founder at AmeMaxIT
                    </p>
                  </div>
                </a>

                {/* 2. Name */}
                <div className="hero-animate relative">
                  <h1 className="text-5xl md:text-7xl lg:text-8xl 2xl:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-600 tracking-tighter leading-[0.9] select-none">
                    BAPPY
                  </h1>
                </div>

                {/* 3. Role & Bio */}
                <div className="hero-animate space-y-4">
                  <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-3">
                    <span className="w-12 h-1 bg-purple-500 rounded-full"></span>
                    Full Stack Developer
                  </h2>
                  <p className="font-sans text-base md:text-xl 2xl:text-2xl text-gray-400 leading-relaxed max-w-none border-l-2 border-white/10 pl-6">
                    I build modern web apps where code meets creativity, and
                    every experience is crafted for speed, usability, and
                    impact.
                  </p>
                </div>

                {/* 5. Socials */}
                <div className="hero-animate flex items-center gap-6 pt-4 opacity-70">
                  <div className="h-[1px] w-12 bg-white/20"></div>
                  <div className="flex gap-6 text-gray-400">
                    <Link
                      href="#"
                      className="hover:text-purple-400 hover:scale-110 transition-all"
                    >
                      <Github size={20} />
                    </Link>
                    <Link
                      href="#"
                      className="hover:text-blue-400 hover:scale-110 transition-all"
                    >
                      <Linkedin size={20} />
                    </Link>
                    <Link
                      href="#"
                      className="hover:text-pink-400 hover:scale-110 transition-all"
                    >
                      <Mail size={20} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* --- RIGHT CONTENT (Image) - Tall & Prominent Mobile Height --- */}
            <div className="lg:col-span-5 relative w-full h-[440px] sm:h-[500px] md:h-[60vh] 2xl:h-[70vh] order-1 lg:order-2 overflow-hidden flex items-center justify-center">
              {/* Background Glow Halo */}
              <div className="absolute w-[280px] h-[280px] md:w-[400px] md:h-[400px] rounded-full bg-purple-500/40 blur-[50px] md:blur-[70px] z-0 pointer-events-none" />
              <div className="absolute w-[200px] h-[200px] md:w-[280px] md:h-[280px] rounded-full bg-indigo-500/35 blur-[35px] md:blur-[45px] z-0 pointer-events-none" />
              <div className="absolute w-[130px] h-[130px] md:w-[180px] md:h-[180px] rounded-full bg-blue-500/30 blur-[20px] md:blur-[30px] z-0 pointer-events-none" />

              {/* Background Circular Rotating Patterns */}
              <div className="absolute w-[240px] h-[240px] md:w-[350px] md:h-[350px] rounded-full border-[3px] border-purple-500/50 border-dashed z-0 ring-animate-1 pointer-events-none" />
              <div className="absolute w-[180px] h-[180px] md:w-[260px] md:h-[260px] rounded-full border-[3px] border-blue-500/40 z-0 ring-animate-2 pointer-events-none" />
              <div className="absolute w-[120px] h-[120px] md:w-[180px] md:h-[180px] rounded-full border-2 border-purple-500/30 z-0 ring-animate-3 pointer-events-none" />

              {/* Normal Speed Smooth Hardware-Accelerated Video */}
              <video
                src="/hero-clean.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover object-top lg:-translate-y-6 2xl:-translate-y-8 z-10 pointer-events-none select-none transform-gpu"
                style={{
                  willChange: "transform",
                  transform: "translateZ(0)",
                }}
              />

              {/* 1. Nebula Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/20 to-transparent mix-blend-overlay z-20 pointer-events-none" />

              {/* 2. Short Bottom Gradient Blend (Solid black at bottom edge, fades completely by 35% height) */}
              <div className="absolute inset-0 bg-[linear-gradient(to_top,#050505_0%,rgba(5,5,5,0.85)_12%,rgba(5,5,5,0.35)_22%,transparent_35%)] z-20 pointer-events-none" />

              {/* 3. Left Gradient (Desktop blending) */}
              <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#050505] to-transparent hidden lg:block z-20 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* ================= BOTTOM RIGHT TAB ================= */}
        <div
          className="absolute z-20 w-[42%] sm:w-[300px] lg:w-[80%] 2xl:w-[80%] flex items-center justify-between pr-6 pl-6 transition-colors duration-300"
          style={{
            backgroundColor: "var(--card-bg)",
            top: "100%",
            height: "var(--tab-height)",
            right: "0px",
            borderBottomLeftRadius: "15px",
            borderBottomRightRadius: "24px",
          }}
        >
          {/* BOTTOM TAB INVERTED CORNER */}
          <div
            className="absolute top-0 pointer-events-none"
            style={{
              left: "calc(var(--curve-size) * -1)",
              width: "var(--curve-size)",
              height: "var(--curve-size)",
              backgroundImage: `radial-gradient(circle at 0 100%, transparent var(--curve-size), var(--card-bg) calc(var(--curve-size) + 0.5px))`,
            }}
          />
        </div>

        <Link
          href="#projects"
          className="md:flex absolute bg-black dark:bg-gray-800 w-[55%] md:w-[19%] py-3 md:py-3 translate-y-2 flex justify-center text-base md:text-lg rounded-full text-white items-center gap-2 font-medium transition-colors group"
        >
          Explore Portfolio
          <span className="bg-purple-500/10 p-1.5 rounded-full group-hover:bg-purple-500 group-hover:text-white transition-all">
            <ArrowUp
              size={16}
              className="group-hover:rotate-45 transition-transform"
            />
          </span>
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
