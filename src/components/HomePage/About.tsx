"use client";
import React, { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import { ArrowDownRight, Code2, Rocket, ArrowRight } from "lucide-react";
import { Orbitron, Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroMe from "../../../public/heroBappy.png";

// --- Font Config ---
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// --- Register GSAP ---
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const About = () => {
  const containerRef = useRef(null);
  const textTrackRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Horizontal Text Scroll - All screen sizes
      gsap.fromTo(
        textTrackRef.current,
        { x: "0%" },
        {
          x: "-40%",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );



      // 3. Content Stagger
      gsap.from(".reveal-text", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 75%",
        },
      });
    }, containerRef);

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      // FIX: Added 'orbitron.className' here so the font is applied globally to the section
      className={`w-full py-24 md:py-40 px-1 md:px-8 relative overflow-hidden transition-colors duration-300 ${orbitron.className} ${inter.variable}`}
      style={{ backgroundColor: "var(--page-bg)" }}
    >
      {/* --- CSS Variables --- */}
      <style jsx global>{`
        :root {
          --page-bg: #e5e7eb;
          --card-bg: #050505;
          --curve-size: 24px;
          --tab-height: 48px;
        }

        @media (min-width: 768px) {
          :root {
            --curve-size: 40px;
            --tab-height: 60px;
          }
        }

        .dark {
          --page-bg: #020617;
          --card-bg: #050505;
        }

        /* Ensure font-orbitron class works if Tailwind config is missing */
        .font-orbitron {
          font-family: var(--font-orbitron), sans-serif;
        }
        .font-inter {
          font-family: var(--font-inter), sans-serif;
        }

        /* Floating Tech Badge Animations */
        @keyframes float-badge-1 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes float-badge-2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes float-badge-3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-6px) rotate(3deg); }
        }

        /* Orbit Ring Animations */
        @keyframes orbit-spin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes orbit-spin-reverse {
          from { transform: translate(-50%, -50%) rotate(360deg); }
          to { transform: translate(-50%, -50%) rotate(0deg); }
        }
        @keyframes orbit-pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.5; }
        }
      `}</style>

      {/* ================= MAIN CONTAINER ================= */}
      <div className="relative w-full container mx-auto">
        {/* ================= TOP CENTER TAB (Black - BIO_DATA) ================= */}
        <div
          className="absolute left-1/2 -translate-x-1/2 z-30 w-[150px] md:w-[200px] flex justify-center transition-colors duration-300"
          style={{
            top: 0,
            marginTop: "calc(var(--tab-height) * -1)",
            height: "var(--tab-height)",
          }}
        >
          <div className="w-full h-full bg-[#050505] flex items-center justify-center rounded-t-2xl md:rounded-t-3xl relative">
            {/* Left Connector */}
            <div
              className="absolute bottom-0 -left-[var(--curve-size)] w-[var(--curve-size)] h-[var(--curve-size)]"
              style={{
                backgroundImage: `radial-gradient(circle at 0 0, transparent var(--curve-size), #050505 calc(var(--curve-size) + 0.5px))`,
              }}
            />
            {/* Right Connector */}
            <div
              className="absolute bottom-0 -right-[var(--curve-size)] w-[var(--curve-size)] h-[var(--curve-size)]"
              style={{
                backgroundImage: `radial-gradient(circle at 100% 0, transparent var(--curve-size), #050505 calc(var(--curve-size) + 0.5px))`,
              }}
            />

            <span className="text-purple-500 font-bold tracking-[0.2em] text-sm ">
              ABOUT ME
            </span>
          </div>
        </div>

        {/* ================= THE CARD BODY ================= */}
        <div data-dark-section="true" className="relative w-full bg-[#050505] min-h-[700px] rounded-[40px] z-20  flex flex-col items-center">
          {/* Background Wrapper */}
          <div className="absolute inset-0 overflow-hidden rounded-[40px] pointer-events-none">
            {/* --- PARALLAX TEXT --- */}
            <div className="absolute top-[5%] left-0 w-full select-none dark:opacity-[0.08] opacity-[0.12] z-0 overflow-hidden">
              <div
                ref={textTrackRef}
                className="whitespace-nowrap uppercase font-black text-[50px] md:text-[110px] leading-[0.8] text-white will-change-transform"
              >
                Developer &amp; UI Enthusiast &bull; Creative Web Developer &bull; Developer &amp; UI Enthusiast &bull;
              </div>
            </div>
            {/* --- GLOWS --- */}
            <div className="absolute hidden md:block top-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />
          </div>

          {/* ================= CONTENT GRID ================= */}
          <div
            ref={contentRef}
            className="relative z-10 w-full mt-20 md:mt-5  max-w-7xl px-6 md:px-12 py-20 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            {/* --- LEFT SIDE: IMAGE --- */}
            <div
              ref={imageRef}
              className="relative w-full aspect-square max-w-[500px] mx-auto lg:mx-0"
            >
              {/* Glow ring behind image */}
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-purple-500/20 via-blue-500/10 to-indigo-500/20 blur-xl opacity-60 pointer-events-none z-0" />

              {/* Offset decorative border */}
              <div className="absolute inset-0 border border-white/10 rounded-2xl transform translate-x-3 translate-y-3 z-0"></div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-transparent rounded-2xl z-20 mix-blend-overlay pointer-events-none"></div>

              {/* Main Image */}
              <div className="relative h-full w-full rounded-2xl overflow-hidden border border-white/5 bg-[#0a0a0a] z-10 transition-all duration-700 ease-out">
                <Image
                  src={heroMe}
                  alt="Profile"
                  fill
                  className="object-cover object-center"
                />
              </div>

              {/* --- Decorative Orbit Rings (behind the image) --- */}
              <div className="hidden md:block absolute left-1/2 top-1/2 w-[110%] aspect-square rounded-full border border-purple-500/20 border-dashed z-0 pointer-events-none -translate-x-1/2 -translate-y-1/2 opacity-30" />
              <div className="hidden md:block absolute left-1/2 top-1/2 w-[130%] aspect-square rounded-full border border-indigo-500/15 z-0 pointer-events-none -translate-x-1/2 -translate-y-1/2 opacity-25" />
              <div className="hidden md:block absolute left-1/2 top-1/2 w-[90%] aspect-square rounded-full border border-blue-500/10 z-0 pointer-events-none -translate-x-1/2 -translate-y-1/2 opacity-20" />

              {/* Small orbit dots on the rings */}
              <div className="absolute left-1/2 top-1/2 w-[110%] aspect-square z-0 pointer-events-none -translate-x-1/2 -translate-y-1/2">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-purple-400/60 blur-[1px]" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-indigo-400/50 blur-[1px]" />
              </div>

              {/* --- Floating Tech Badges - 3 per edge, square pattern --- */}

              {/* ===== LEFT SIDE (3 badges at 15%, 50%, 85%) ===== */}

              {/* Tailwind - Left 1 */}
              <div className="absolute -left-2 md:-left-10 top-[15%] z-30 transform-gpu">
                <div className="group relative w-11 h-11 md:w-13 md:h-13 rounded-xl bg-[#11111a] border border-cyan-400/30 flex items-center justify-center shadow-lg shadow-cyan-400/15 cursor-pointer">
                  <svg viewBox="0 0 54 33" className="w-5 h-5 md:w-6 md:h-6">
                    <path fillRule="evenodd" clipRule="evenodd" d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.514-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.514-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z" fill="#38bdf8" />
                  </svg>
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black/90 border border-white/10 text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">Tailwind CSS</span>
                </div>
              </div>

              {/* MongoDB - Left 2 */}
              <div className="absolute -left-2 md:-left-10 top-[48%] z-30 transform-gpu">
                <div className="group relative w-11 h-11 md:w-13 md:h-13 rounded-xl bg-[#11111a] border border-green-500/30 flex items-center justify-center shadow-lg shadow-green-500/15 cursor-pointer">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 md:w-6 md:h-6" fill="#47A248">
                    <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.889 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.275 0 .275 8.29.275 8.29l-.275.001z" />
                  </svg>
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black/90 border border-white/10 text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">MongoDB</span>
                </div>
              </div>

              {/* Docker - Left 3 */}
              <div className="absolute -left-2 md:-left-10 top-[80%] z-30 transform-gpu">
                <div className="group relative w-11 h-11 md:w-13 md:h-13 rounded-xl bg-[#11111a] border border-blue-500/30 flex items-center justify-center shadow-lg shadow-blue-500/15 cursor-pointer">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 md:w-6 md:h-6" fill="#2496ED">
                    <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.186h-2.118a.186.186 0 00-.186.186v1.888c0 .102.084.185.186.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.186h-2.118a.186.186 0 00-.186.186v1.887c0 .102.084.186.186.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.186H8.1a.186.186 0 00-.186.186v1.887c0 .102.084.186.186.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.186.186 0 00-.185-.186H5.136a.186.186 0 00-.186.186v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.186.186 0 00-.185-.186H5.136a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.186v1.887c0 .102.084.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.687 11.687 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z" />
                  </svg>
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black/90 border border-white/10 text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">Docker</span>
                </div>
              </div>

              {/* ===== RIGHT SIDE (3 badges at 15%, 50%, 85%) ===== */}

              {/* Vercel - Right 1 */}
              <div className="absolute -right-2 md:-right-10 top-[15%] z-30 transform-gpu">
                <div className="group relative w-11 h-11 md:w-13 md:h-13 rounded-xl bg-[#11111a] border border-white/20 flex items-center justify-center shadow-lg shadow-white/10 cursor-pointer">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 md:w-6 md:h-6" fill="white">
                    <path d="M24 22.525H0l12-21.05 12 21.05z" />
                  </svg>
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black/90 border border-white/10 text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">Vercel</span>
                </div>
              </div>

              {/* GitHub - Right 2 */}
              <div className="absolute -right-2 md:-right-10 top-[48%] z-30 transform-gpu">
                <div className="group relative w-11 h-11 md:w-13 md:h-13 rounded-xl bg-[#11111a] border border-white/20 flex items-center justify-center shadow-lg shadow-white/10 cursor-pointer">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 md:w-6 md:h-6" fill="white">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black/90 border border-white/10 text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">GitHub</span>
                </div>
              </div>

              {/* TypeScript - Right 3 */}
              <div className="absolute -right-2 md:-right-10 top-[80%] z-30 transform-gpu">
                <div className="group relative w-11 h-11 md:w-13 md:h-13 rounded-xl bg-[#3178c6]/95 border border-blue-400/30 flex items-center justify-center shadow-lg shadow-blue-500/15 cursor-pointer">
                  <span className="text-white font-extrabold text-sm md:text-base font-sans">TS</span>
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black/90 border border-white/10 text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">TypeScript</span>
                </div>
              </div>

              {/* ===== TOP EDGE (3 badges at 15%, 50%, 85%) ===== */}

              {/* React - Top 1 */}
              <div className="absolute left-[15%] -top-2 md:-top-10 z-30 transform-gpu">
                <div className="group relative w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#11111a] border border-cyan-500/30 flex items-center justify-center shadow-lg shadow-cyan-500/15 cursor-pointer">
                  <svg viewBox="-11.5 -10.232 23 20.463" className="w-6 h-6 md:w-7 md:h-7">
                    <circle r="2.05" fill="#61dafb" />
                    <g stroke="#61dafb" fill="none" strokeWidth="1">
                      <ellipse rx="11" ry="4.2" />
                      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                    </g>
                  </svg>
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black/90 border border-white/10 text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">React</span>
                </div>
              </div>

              {/* Next.js - Top 2 */}
              <div className="absolute left-1/2 -translate-x-1/2 -top-2 md:-top-10 z-30 transform-gpu">
                <div className="group relative w-11 h-11 md:w-13 md:h-13 rounded-xl bg-[#11111a] border border-white/15 flex items-center justify-center shadow-lg shadow-black/30 cursor-pointer">
                  <svg viewBox="0 0 180 180" className="w-5 h-5 md:w-6 md:h-6">
                    <mask id="mask0_about" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180">
                      <circle cx="90" cy="90" r="90" fill="black" />
                    </mask>
                    <g mask="url(#mask0_about)">
                      <circle cx="90" cy="90" r="90" fill="black" />
                      <path d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z" fill="url(#paint0_linear_about)" />
                      <rect x="115" y="54" width="12" height="72" fill="url(#paint1_linear_about)" />
                    </g>
                    <defs>
                      <linearGradient id="paint0_linear_about" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
                        <stop stopColor="white" />
                        <stop offset="1" stopColor="white" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="paint1_linear_about" x1="121" y1="54" x2="120.799" y2="106.875" gradientUnits="userSpaceOnUse">
                        <stop stopColor="white" />
                        <stop offset="1" stopColor="white" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black/90 border border-white/10 text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">Next.js</span>
                </div>
              </div>

              {/* JavaScript - Top 3 */}
              <div className="absolute right-[15%] -top-2 md:-top-10 z-30 transform-gpu">
                <div className="group relative w-11 h-11 md:w-13 md:h-13 rounded-xl bg-[#f7df1e]/95 border border-yellow-400/30 flex items-center justify-center shadow-lg shadow-yellow-400/15 cursor-pointer">
                  <span className="text-black font-extrabold text-sm md:text-base font-sans">JS</span>
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black/90 border border-white/10 text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">JavaScript</span>
                </div>
              </div>

              {/* ===== BOTTOM EDGE (3 badges at 15%, 50%, 85%) ===== */}

              {/* GSAP - Bottom 1 */}
              <div className="absolute left-[15%] -bottom-2 md:-bottom-10 z-30 transform-gpu">
                <div className="group relative w-11 h-11 md:w-13 md:h-13 rounded-xl bg-[#11111a] border border-green-400/30 flex items-center justify-center shadow-lg shadow-green-400/15 cursor-pointer">
                  <span className="text-green-400 font-extrabold text-[10px] md:text-xs font-sans">GSAP</span>
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black/90 border border-white/10 text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">GSAP</span>
                </div>
              </div>

              {/* Framer Motion - Bottom 2 */}
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 md:-bottom-10 z-30 transform-gpu">
                <div className="group relative w-11 h-11 md:w-13 md:h-13 rounded-xl bg-[#11111a] border border-pink-500/30 flex items-center justify-center shadow-lg shadow-pink-500/15 cursor-pointer">
                  <svg viewBox="0 0 14 21" className="w-5 h-5 md:w-6 md:h-6">
                    <path d="M0 0h14v7H7z" fill="#59529d" />
                    <path d="M0 7h7l7 7H0z" fill="#5271b4" />
                    <path d="M0 14h7v7z" fill="#bb4b96" />
                  </svg>
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black/90 border border-white/10 text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">Framer Motion</span>
                </div>
              </div>

              {/* Node.js - Bottom 3 */}
              <div className="absolute right-[15%] -bottom-2 md:-bottom-10 z-30 transform-gpu">
                <div className="group relative w-11 h-11 md:w-13 md:h-13 rounded-xl bg-[#11111a] border border-green-500/30 flex items-center justify-center shadow-lg shadow-green-500/15 cursor-pointer">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 md:w-6 md:h-6" fill="#339933">
                    <path d="M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.328-.604.065-.037.151-.023.218.017l2.256 1.339a.29.29 0 00.272 0l8.795-5.076a.277.277 0 00.134-.238V6.921a.28.28 0 00-.137-.242l-8.791-5.072a.278.278 0 00-.271 0L3.075 6.68a.282.282 0 00-.139.241v10.15a.274.274 0 00.139.236l2.41 1.392c1.307.654 2.108-.116 2.108-.89V7.787a.263.263 0 01.264-.264h1.152a.263.263 0 01.263.264v10.023c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.55l-2.307-1.33A1.854 1.854 0 011.41 17.07V6.921c0-.655.35-1.264.922-1.588L11.127.257a1.927 1.927 0 011.846 0l8.794 5.076c.572.324.922.933.922 1.588v10.15a1.86 1.86 0 01-.922 1.587l-8.794 5.076a1.9 1.9 0 01-.975.266z" />
                  </svg>
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-black/90 border border-white/10 text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">Node.js</span>
                </div>
              </div>
            </div>

            {/* --- RIGHT SIDE: TEXT --- */}
            <div className="flex flex-col justify-center text-left space-y-8">
              <div className="reveal-text space-y-3">
                <span className="text-[#6c2bd9] text-sm font-medium uppercase tracking-wider">
                  Who I Am
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                  The Story Behind <br />
                  The Code.
                </h2>
                <div className="w-16 h-1 bg-[#6c2bd9]/50 rounded-full mt-2" />
              </div>

              <div className="reveal-text space-y-6 text-gray-400 font-inter text-base md:text-lg leading-relaxed">
                <p>
                  {" "}
                  I am a frontend-focused web developer with over two years of
                  experience building clean, responsive, and user-friendly
                  interfaces. I specialize in UI development, focusing on
                  performance, accessibility, and maintainable code.
                </p>
                <p>
                  I work with modern JavaScript frameworks to deliver
                  production-ready frontend solutions and collaborate
                  effectively with backend systems when needed. I prioritize
                  clear, well-structured code and long-term quality in user
                  experience.
                </p>
              </div>

              {/* Metrics */}
              <div className="reveal-text grid grid-cols-2 gap-6 pt-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors group">
                  <Code2 className="text-purple-400 mb-2 group-hover:scale-110 transition-transform" />
                  <h4 className="text-white font-bold">Development</h4>
                  <p className="text-xs text-gray-500 mt-1 font-inter">
                    Clean, Scalable Code
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-colors group">
                  <Rocket className="text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
                  <h4 className="text-white font-bold">Performance</h4>
                  <p className="text-xs text-gray-500 mt-1 font-inter">
                    Optimized & Fast
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM CENTER TAB (WHITE BUTTON) ================= */}
        <div
          className="absolute left-1/2 -translate-x-1/2 z-30 w-[180px] md:w-[280px] rotate-180 -translate-y-12 md:-translate-y-[60px] flex justify-center"
          style={{
            top: "100%",
            height: "var(--tab-height)",
          }}
        >
          {/* Button Background is WHITE */}
          <button className="w-full h-full bg-[#e6e8eb] flex items-center justify-center gap-2 px-2 md:px-4 rounded-b-2xl md:rounded-b-3xl relative group cursor-pointer shadow-[0_10px_40px_-10px_rgba(255,255,255,0.2)]">
            {/* Left Connector (Gradient to WHITE) */}
            <div
              className="absolute top-0 -left-[var(--curve-size)] w-[var(--curve-size)] h-[var(--curve-size)]"
              style={{
                backgroundImage: `radial-gradient(circle at 0 100%, transparent var(--curve-size), var(--page-bg) calc(var(--curve-size) + 0.5px))`,
              }}
            />

            {/* Right Connector (Gradient to WHITE) */}
            <div
              className="absolute top-0 -right-[var(--curve-size)] w-[var(--curve-size)] h-[var(--curve-size)]"
              style={{
                backgroundImage: `radial-gradient(circle at 100% 100%, transparent var(--curve-size), var(--page-bg) calc(var(--curve-size) + 0.5px))`,
              }}
            />

            {/* Icon Circle */}
            <div className="bg-black/10 p-2 -rotate-180 rounded-full group-hover:bg-purple-600 group-hover:text-white text-black transition-all duration-300">
              <ArrowRight className="group-hover:-rotate-45 w-4 h-4 md:w-5 md:h-5 transition-transform duration-300" />
            </div>

            {/* TEXT is BLACK */}
            <span className="text-black font-extrabold tracking-wide md:tracking-widest text-xs md:text-base uppercase group-hover:text-purple-600 transition-colors whitespace-nowrap -rotate-180">
              View My Works
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
