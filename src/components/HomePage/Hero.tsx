"use client";
import React, { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Menu,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  FileText,
} from "lucide-react";
import { Orbitron, Plus_Jakarta_Sans } from "next/font/google";
import { MaskText } from "../MaskText";
import { FlipWords } from "../ui/flip-words";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-orbitron",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Entrance Animations for Staggered Content
      gsap.from(".hero-anim-item", {
        opacity: 0,
        y: 25,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.1,
      });

      // 2. Profile Image Entrance
      gsap.from(imageRef.current, {
        opacity: 0,
        scale: 0.95,
        y: 40,
        duration: 1.1,
        ease: "power3.out",
      });

      // 4. Parallax on Mouse Move (Desktop Only)
      const handleMouseMove = (e: MouseEvent) => {
        if (window.innerWidth < 1024 || !imageRef.current) return;
        const { clientX, clientY } = e;
        const xOffset = (clientX / window.innerWidth - 0.5) * 20;
        const yOffset = (clientY / window.innerHeight - 0.5) * 15;

        gsap.to(imageRef.current, {
          x: xOffset,
          y: yOffset,
          duration: 0.8,
          ease: "power2.out",
        });
      };

      const mm = gsap.matchMedia();

      // ─── 5A. DESKTOP SCROLL-DRIVEN ZOOM-OUT & DEPTH (>= 768px) ───
      mm.add("(min-width: 768px)", () => {
        const scrollTriggerConfig = {
          trigger: containerRef.current,
          start: "top top",
          end: () => `+=${containerRef.current?.offsetHeight || window.innerHeight}`,
          scrub: 0.25,
          invalidateOnRefresh: false,
        };

        if (heroContentRef.current) {
          gsap.fromTo(
            heroContentRef.current,
            { scale: 1, opacity: 1, y: 0 },
            {
              scale: 0.74,
              opacity: 0.15,
              y: -40,
              force3D: true,
              ease: "none",
              scrollTrigger: scrollTriggerConfig,
            }
          );
        }

        if (imageRef.current) {
          gsap.fromTo(
            imageRef.current,
            { scale: 1 },
            {
              scale: 0.9,
              force3D: true,
              ease: "none",
              scrollTrigger: scrollTriggerConfig,
            }
          );
        }

        gsap.fromTo(
          ".hero-watermark",
          { scale: 1, opacity: 1 },
          {
            scale: 0.82,
            opacity: 0.08,
            force3D: true,
            ease: "none",
            scrollTrigger: scrollTriggerConfig,
          }
        );
      });

      // ─── 5B. MOBILE SCROLL-DRIVEN ZOOM-OUT (< 768px: BUTTERY SMOOTH, NO COMPOUND JITTER) ───
      mm.add("(max-width: 767px)", () => {
        // On mobile, animate ONLY the single parent wrapper (heroContentRef).
        // This eliminates compound matrix multiplication, subpixel rounding jitter, and text tearing!
        if (heroContentRef.current) {
          gsap.fromTo(
            heroContentRef.current,
            {
              scale: 1,
              opacity: 1,
              y: 0,
            },
            {
              scale: 0.82,
              opacity: 0.2,
              y: -28,
              force3D: true,
              ease: "power1.out",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: () => `+=${containerRef.current?.offsetHeight || 600}`,
                scrub: 0.35,
                invalidateOnRefresh: false,
              },
            }
          );
        }
      });

      window.addEventListener("mousemove", handleMouseMove);

      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        clearTimeout(timer);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero-section-container"
      data-dark-section="true"
      className={`w-full h-[100dvh] min-h-[100dvh] sticky top-0 z-0 flex flex-col justify-between p-0 m-0 relative overflow-hidden bg-[#000000] select-none ${jakarta.className}`}
    >
      {/* --- ATMOSPHERIC AMBIENT GLOWS --- */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Subtle Purple & Red Atmospheric Highlights */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[650px] h-[650px] bg-purple-600/15 blur-[160px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[10%] left-[8%] w-[450px] h-[450px] bg-indigo-600/10 blur-[160px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#000000_95%)]" />
      </div>

      {/* --- HERO FOREGROUND CONTENT WRAPPER (GSAP ZOOM-OUT TARGET) --- */}
      <div
        ref={heroContentRef}
        style={{
          transformOrigin: "center 30%",
          WebkitBackfaceVisibility: "hidden",
          backfaceVisibility: "hidden",
        }}
        className="relative z-10 w-full h-full flex flex-col justify-between transform-gpu will-change-transform"
      >
        <div className="relative w-full max-w-7xl mx-auto px-3 h-full flex flex-col md:justify-between">
          {/* ================= 1. TOP HEADER BAR ================= */}
          <header className="relative z-30 w-full pt-4 sm:pt-6 lg:pt-8 flex items-center justify-between">
            {/* Top-Left: Resume Action Button (Contact Form Button Style) */}
            <div className="hero-anim-item flex items-center">
              <Link
                href="/resume.pdf"
                target="_blank"
                className="group relative cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm tracking-wider uppercase text-white transition-all duration-300 active:scale-[0.99] overflow-hidden bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 shadow-[0_2px_8px_rgba(124,58,237,0.15)] hover:shadow-[0_4px_14px_rgba(124,58,237,0.25)] border border-white/10"
              >
                <span className="relative z-10 flex items-center gap-2 font-space-grotesk font-bold">
                  <FileText className="w-4 h-4" />
                  <span>Resume</span>
                </span>
                <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>
            </div>

            {/* Top-Right: Social Icons (Contact Form Button Style) */}
            <div className="hero-anim-item flex items-center gap-2 sm:gap-2.5">
              {/* GitHub */}
              <Link
                href="https://github.com"
                target="_blank"
                className="group relative cursor-pointer w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white transition-all duration-300 active:scale-[0.99] overflow-hidden bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 shadow-[0_2px_8px_rgba(124,58,237,0.15)] hover:shadow-[0_4px_14px_rgba(124,58,237,0.25)] border border-white/10"
                aria-label="GitHub"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <Github className="w-4 h-4" />
                </span>
                <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>

              {/* LinkedIn */}
              <Link
                href="https://linkedin.com"
                target="_blank"
                className="group relative cursor-pointer w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white transition-all duration-300 active:scale-[0.99] overflow-hidden bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 shadow-[0_2px_8px_rgba(124,58,237,0.15)] hover:shadow-[0_4px_14px_rgba(124,58,237,0.25)] border border-white/10"
                aria-label="LinkedIn"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <Linkedin className="w-4 h-4" />
                </span>
                <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>

              {/* Email */}
              <Link
                href="mailto:contact@amemaxit.com"
                className="group relative cursor-pointer w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white transition-all duration-300 active:scale-[0.99] overflow-hidden bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 shadow-[0_2px_8px_rgba(124,58,237,0.15)] hover:shadow-[0_4px_14px_rgba(124,58,237,0.25)] border border-white/10"
                aria-label="Email"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </span>
                <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>
            </div>
          </header>

          {/* ================= 2. CENTER HERO PORTRAIT LAYER ================= */}
          <div
            ref={imageRef}
            className="absolute inset-x-0 bottom-0 top-[-40px] sm:top-[-20px] md:top-[10%] lg:top-[5%] z-10 flex items-center justify-center pointer-events-none select-none overflow-hidden"
          >
            <div className="relative w-full max-w-[560px] sm:max-w-[640px] md:max-w-[720px] lg:max-w-[800px] xl:max-w-[880px] h-full flex items-end justify-center">
              {/* Portrait Image with Lighten Blend Mode (Desktop only to prevent mobile GPU compositing lag) */}
              <div
                className="relative w-full h-[95%] sm:h-[94%] md:h-[85%] lg:h-[95%] -translate-y-20 sm:-translate-y-14 md:translate-y-0 [mix-blend-mode:normal] md:[mix-blend-mode:lighten]"
              >
                <Image
                  src="/hero-profile.png"
                  alt="Bappy - Full Stack Developer"
                  fill
                  priority
                  className="object-contain object-bottom scale-110 sm:scale-100 md:scale-100 transform-gpu"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 880px"
                />
              </div>

              {/* Bottom Gradient Overlay for Seamless Blend with Base & Watermark */}
              <div className="absolute inset-x-0 bottom-0 h-[45%] md:h-[30%] lg:h-[38%] bg-gradient-to-t from-[#000000] via-[#000000]/90 via-[35%] to-transparent z-10 pointer-events-none" />
            </div>
          </div>

          {/* ================= 3. MIDDLE CONTENT GRID ================= */}
          <div className="relative z-20 mt-auto md:my-auto w-full pb-2 sm:pb-3 md:py-0 mb-3 sm:mb-4 md:mb-0 -translate-y-6 sm:-translate-y-8 md:translate-y-0">
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-8 items-center">
              {/* --- LEFT COLUMN: BADGE + BOLD HEADLINE (5 COLS) --- */}
              <div className="lg:col-span-5 flex flex-col justify-center items-center lg:items-start text-center lg:text-left space-y-2 sm:space-y-3">
                {/* "Available for Work" Pill Badge */}
                <div className="hero-anim-item inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.09] border border-purple-500/40 backdrop-blur-md shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse shadow-[0_0_12px_#c084fc]" />
                  <span className="text-[10px] sm:text-xs font-bold text-white tracking-wide">
                    Available for Work
                  </span>
                </div>

                {/* Main Headline (Bold & impactful) */}
                <div className="hero-anim-item w-full">
                  <MaskText
                    phrases={[
                      "Full-Stack Engineer",
                      "Crafting Scalable &",
                      "Interactive Web Apps",
                    ]}
                    tag="h1"
                    lineClassName="text-xl sm:text-2xl md:text-5xl lg:text-[46px] font-bold font-space-grotesk text-white leading-tight tracking-tight text-center lg:text-left"
                    delay={0.1}
                  />
                </div>
              </div>

              {/* --- MIDDLE EMPTY SPACE (3 COLS for portrait image breathing room) --- */}
              <div className="hidden lg:block lg:col-span-3 pointer-events-none" />

              {/* --- RIGHT COLUMN: BIO TEXT + PRIMARY ACTION BUTTON (4 COLS on Far Right) --- */}
              <div className="lg:col-span-4 flex flex-col justify-center items-center lg:items-start text-center lg:text-left space-y-2.5 sm:space-y-4 mx-auto lg:ml-auto lg:mr-0 max-w-sm">
                {/* Bio Paragraph */}
                <div className="hero-anim-item max-w-xs sm:max-w-sm hidden md:block">
                  <MaskText
                    phrases={[
                      "Hi, I'm Bappy – I build modern web apps where",
                      "code meets creativity, and every experience is crafted for speed, usability, and impact.",
                    ]}
                    tag="p"
                    lineClassName="text-xs sm:text-sm md:text-[15px] text-neutral-300/90 leading-relaxed font-space-grotesk text-center lg:text-left"
                    delay={0.2}
                  />
                </div>

                {/* Primary Action Button: "See my works" (Contact Form Button Style) */}
                <div className="hero-anim-item">
                  <Link
                    href="#projects"
                    className="group relative cursor-pointer inline-flex items-center justify-center gap-2 px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-full font-semibold text-xs sm:text-sm tracking-wide text-white transition-all duration-300 active:scale-[0.99] overflow-hidden bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 shadow-[0_2px_8px_rgba(124,58,237,0.15)] hover:shadow-[0_4px_14px_rgba(124,58,237,0.25)] border border-white/10"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2 font-space-grotesk font-bold">
                      <span>See my works</span>
                      <ArrowRight
                        size={15}
                        className="group-hover:translate-x-1 transition-transform duration-300"
                      />
                    </span>
                    <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ================= 4. GIANT BOTTOM SIGNATURE WATERMARK (FLIP WORDS IN ORBITRON) ================= */}
          <div className="relative z-20 w-full overflow-visible pointer-events-none select-none pb-1 sm:pb-0 mt-2 sm:mt-4 md:mt-auto flex justify-center items-center">
            <div className="hero-watermark w-full flex justify-center items-center">
              <FlipWords
                words={["BAPPY", "UI EXPERT", "DEVELOPER"]}
                duration={3000}
                className={`font-black text-[clamp(2.2rem,7.5vw,9.2rem)] text-white tracking-[0.02em] sm:tracking-[0.05em] lg:tracking-[0.07em] xl:tracking-[0.09em] leading-none select-none uppercase text-center scale-y-95 ${orbitron.className}`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
