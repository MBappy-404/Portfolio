"use client";
import React, { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Code2,
  Rocket,
  Layers,
  Zap,
  Cpu,
  Palette,
  FileText,
  User,
} from "lucide-react";
import { Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import aboutMe from "../../../public/about-bappy.webp";
import { MaskText } from "../MaskText";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// --- Register GSAP ---
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// --- Key Competencies / Pillars ---
const competencies = [
  {
    icon: Layers,
    highlight: "Architecture",
    title: "Scalable Product Engineering",
    description: "Building reliable web applications from database schema to responsive UI, prioritizing clean code, security, and growth.",
    badgeClass: "bg-purple-500/15 dark:bg-purple-500/20 border-purple-300/70 dark:border-purple-500/35 text-purple-700 dark:text-purple-300",
  },
  {
    icon: Sparkles,
    highlight: "Experience",
    title: "Interactive UI & Motion",
    description: "Crafting fluid, high-retention user interfaces with silky micro-animations, accessible design, and sub-second load times.",
    badgeClass: "bg-indigo-500/15 dark:bg-indigo-500/20 border-indigo-300/70 dark:border-indigo-500/35 text-indigo-700 dark:text-indigo-300",
  },
];

// --- Engineering Pillars & Milestones ---
const stats = [
  { value: "2+ Yrs", label: "Full-Stack Experience", icon: Code2, detail: "Production React & Next.js" },
  { value: "20+", label: "Shipped Projects", icon: Rocket, detail: "Clean Code & Modern Stacks" },
  { value: "98%", label: "Client Satisfaction", icon: Zap, detail: "High-Retention Delivery" },
  { value: "< 1s", label: "Core Web Vitals", icon: Layers, detail: "SEO & High-Performance UI" },
];

// --- Tech Stack ---
const techStack = [
  { name: "Next.js", light: "text-slate-800 bg-slate-100/80 border-slate-300", dark: "dark:text-white dark:bg-white/10 dark:border-white/15" },
  { name: "React", light: "text-cyan-700 bg-cyan-50/80 border-cyan-200", dark: "dark:text-cyan-400 dark:bg-cyan-500/10 dark:border-cyan-500/20" },
  { name: "TypeScript", light: "text-blue-700 bg-blue-50/80 border-blue-200", dark: "dark:text-blue-400 dark:bg-blue-500/10 dark:border-blue-500/20" },
  { name: "Node.js", light: "text-green-700 bg-green-50/80 border-green-200", dark: "dark:text-green-400 dark:bg-green-500/10 dark:border-green-500/20" },
  { name: "MongoDB", light: "text-emerald-700 bg-emerald-50/80 border-emerald-200", dark: "dark:text-emerald-400 dark:bg-emerald-500/10 dark:border-emerald-500/20" },
  { name: "Tailwind CSS", light: "text-sky-700 bg-sky-50/80 border-sky-200", dark: "dark:text-cyan-300 dark:bg-cyan-500/10 dark:border-cyan-400/20" },
  { name: "GSAP", light: "text-green-700 bg-green-50/80 border-green-200", dark: "dark:text-green-400 dark:bg-green-500/10 dark:border-green-400/20" },
  { name: "Redux Toolkit", light: "text-purple-700 bg-purple-50/80 border-purple-200", dark: "dark:text-purple-400 dark:bg-purple-500/10 dark:border-purple-500/20" },
];

// --- Bio Paragraphs Data ---
const bioParagraphs = [
  "I am a frontend-focused web developer with over two years of experience building clean, responsive, and user-friendly interfaces. I specialize in UI development, focusing on performance, accessibility, and maintainable code.",
  "I work with modern JavaScript frameworks to deliver production-ready frontend solutions and collaborate effectively with backend systems when needed. I prioritize clear, well-structured code and long-term quality in user experience.",
];

// --- Social Links ---
const socials = [
  { href: "https://github.com", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:contact@amemaxit.com", icon: Mail, label: "Email" },
];

const About = () => {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const imageColRef = useRef<HTMLDivElement>(null);
  const bioTextRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    let tickerFn: (() => void) | null = null;
    let triggerInstance: ScrollTrigger | null = null;
    let resizeFn: (() => void) | null = null;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // ─── DESKTOP ENTRANCE & SCROLL ANIMATIONS (>= 768px) ───
      mm.add("(min-width: 768px)", () => {
        // 1. Desktop Master Content Timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        tl.from(headerRef.current, {
          opacity: 0,
          y: 25,
          duration: 0.55,
          ease: "power2.out",
          force3D: true,
        })
          .from(
            imageColRef.current,
            {
              opacity: 0,
              y: 25,
              scale: 0.97,
              duration: 0.6,
              ease: "power2.out",
              force3D: true,
            },
            "-=0.35"
          )
          .from(
            ".about-reveal",
            {
              opacity: 0,
              y: 20,
              duration: 0.45,
              stagger: 0.05,
              ease: "power2.out",
              force3D: true,
            },
            "-=0.4"
          );

        // 1.2 Dedicated Stat Cards Reveal (Desktop: triggers when cards enter view, once: true to never hide)
        gsap.fromTo(
          ".stat-card",
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".stat-card",
              start: "top 88%",
              once: true,
            },
          }
        );

        // 1.5 Desktop Word-by-Word Interpolated Scroll Scrub
        if (bioTextRef.current) {
          const words = bioTextRef.current.querySelectorAll(".about-scroll-word");
          if (words.length > 0) {
            gsap.fromTo(
              words,
              { opacity: 0.15 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.035,
                force3D: true,
                scrollTrigger: {
                  trigger: bioTextRef.current,
                  start: "top 82%",
                  end: "bottom 48%",
                  scrub: 0.6,
                },
              }
            );
          }
        }
      });

      // ─── MOBILE FLUID OPTIMIZATIONS (< 768px: ZERO LAG, NO CURVE ANIMATION) ───
      mm.add("(max-width: 767px)", () => {
        // On mobile, ensure all content is immediately 100% visible (prevent hidden stat cards and blank gaps)
        gsap.set([headerRef.current, imageColRef.current, ".about-reveal", ".stat-card"], {
          opacity: 1,
          y: 0,
          scale: 1,
          clearProps: "all",
        });

        // Mobile Bio Text: Lightweight fade-in without 55-step CPU scrub
        if (bioTextRef.current) {
          const words = bioTextRef.current.querySelectorAll(".about-scroll-word");
          if (words.length > 0) {
            gsap.to(words, {
              opacity: 1,
              duration: 0.5,
              stagger: 0.012,
              ease: "power1.out",
              scrollTrigger: {
                trigger: bioTextRef.current,
                start: "top 88%",
                once: true,
              },
            });
          }
        }
      });

      // ─── 2. Watermark Marquee (Cached layout geometry to eliminate reflow lag) ───
      if (watermarkRef.current) {
        const marqueeEl = watermarkRef.current;
        let xPos = 0;
        const defaultDrift = 0.75;
        let currentSpeed = defaultDrift;
        let targetSpeed = defaultDrift;

        // Cache scrollWidth outside the tick loop to prevent layout thrashing
        let halfWidth = marqueeEl.scrollWidth / 2;
        const handleResize = () => {
          if (marqueeEl) {
            halfWidth = marqueeEl.scrollWidth / 2;
          }
        };
        window.addEventListener("resize", handleResize, { passive: true });
        resizeFn = handleResize;

        let isMarqueeActive = false;
        const st = ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          onEnter: () => { isMarqueeActive = true; },
          onEnterBack: () => { isMarqueeActive = true; },
          onLeave: () => { isMarqueeActive = false; },
          onLeaveBack: () => { isMarqueeActive = false; },
          onUpdate: (self) => {
            const v = self.getVelocity();
            if (v > 40) {
              targetSpeed = defaultDrift + Math.min(v * 0.004, 5);
            } else if (v < -40) {
              targetSpeed = -Math.min(Math.abs(v) * 0.004, 5);
            }
          },
        });
        triggerInstance = st;

        const updateMarquee = () => {
          if (!isMarqueeActive) return;
          currentSpeed += (targetSpeed - currentSpeed) * 0.08;
          targetSpeed += (defaultDrift - targetSpeed) * 0.04;

          xPos -= currentSpeed;

          if (halfWidth > 0) {
            if (xPos <= -halfWidth) {
              xPos += halfWidth;
            } else if (xPos > 0) {
              xPos -= halfWidth;
            }
          }

          gsap.set(marqueeEl, { x: xPos, force3D: true });
        };

        gsap.ticker.add(updateMarquee);
        tickerFn = updateMarquee;
      }
    }, containerRef);

    return () => {
      if (resizeFn) window.removeEventListener("resize", resizeFn);
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (triggerInstance) triggerInstance.kill();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="about-section"
      className={`relative z-10 w-full mt-[40px] md:mt-[46px] rounded-t-lg sm:rounded-t-xl md:rounded-t-2xl lg:rounded-t-3xl 2xl:rounded-t-[36px] pt-10 pb-2 sm:pt-14 sm:pb-4 md:pt-24 md:pb-16 px-3 sm:px-6 lg:px-10 overflow-x-clip transition-colors duration-300 bg-white dark:bg-[#060610] ${inter.variable}`}
    >
      {/* ─────────────────────────────────────────────────────────────
          TOP-CENTER S-CURVED NOTCH TAB
          Completely static and seamlessly part of the section (no animation)
      ───────────────────────────────────────────────────────────── */}
      <div
        className="absolute left-1/2 -translate-x-1/2 -top-[36.5px] md:-top-[42.5px] z-30 flex items-center justify-center pointer-events-auto select-none"
      >
        <div
          className="relative flex items-center justify-center"
        >
          {/* S-Curve Continuous SVG Silhouette */}
          <svg
            viewBox="0 0 320 54"
            preserveAspectRatio="none"
            fill="none"
            className="w-[220px] sm:w-[250px] md:w-[300px] h-[38px] md:h-[44px] drop-shadow-[0_-4px_12px_rgba(0,0,0,0.04)] dark:drop-shadow-none overflow-visible block"
          >
            <path
              d="M 0,54 C 42,54 50,0 92,0 L 228,0 C 270,0 278,54 320,54 L 320,57 L 0,57 Z"
              className="fill-white dark:fill-[#060610]"
            />
            <path
              d="M 0,54 C 42,54 50,0 92,0 L 228,0 C 270,0 278,54 320,54"
              className="stroke-slate-200 dark:stroke-white/10 fill-none"
              strokeWidth="1.2"
            />
          </svg>

          {/* Centered Label inside Notch */}
          <div className="absolute inset-0 flex items-center justify-center pb-0.5">
            <span className="text-purple-600 dark:text-purple-400 font-bold tracking-[0.20em] text-xs sm:text-[13px] md:text-sm uppercase font-space-grotesk whitespace-nowrap">

              About Me
            </span>
          </div>
        </div>
      </div>

      {/* ═══ AMBIENT ATMOSPHERIC GLOWS ═══ */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="hidden md:block absolute top-[5%] right-[-8%] w-[650px] h-[650px] bg-purple-400/[0.06] dark:bg-purple-600/[0.10] rounded-full blur-[110px] transform-gpu" />
        <div className="hidden md:block absolute bottom-[5%] left-[-8%] w-[550px] h-[550px] bg-indigo-400/[0.05] dark:bg-indigo-600/[0.08] rounded-full blur-[100px] transform-gpu" />
        <div className="md:hidden absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(139,92,246,0.04),transparent_70%)]" />
      </div>

      <div ref={contentRef} className="w-full max-w-7xl 2xl:max-w-[1400px] mx-auto relative z-10">
        {/* ═══ SECTION HEADER ═══ */}
        <div
          ref={headerRef}
          className="mb-6 sm:mb-8 md:mb-16 flex flex-col gap-1.5 sm:gap-2.5 items-center text-center max-w-2xl mx-auto opacity-100"
        >
          <div className="overflow-hidden">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-[#6c2bd9] dark:text-purple-400 text-xs font-bold uppercase tracking-widest font-space-grotesk">
              <User className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
              <span>WHO I AM</span>
            </div>
          </div>
          <MaskText
            phrases={["The Story Behind The Code."]}
            tag="h2"
            lineClassName="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-slate-900 dark:text-white font-space-grotesk tracking-tight leading-[1.15] text-center"
            delay={0.05}
          />
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full mt-1.5" />
        </div>

        {/* ═══ 2-COLUMN CONTENT GRID ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-12 items-center">
          {/* ── LEFT: PORTRAIT IMAGE (5 COLS) ── */}
          <div ref={imageColRef} className="lg:col-span-5 relative w-full max-w-[460px] mx-auto lg:mx-0">
            {/* Glow ring */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-purple-400/20 via-violet-300/15 to-indigo-400/20 dark:from-purple-600/25 dark:via-blue-500/15 dark:to-indigo-600/25 blur-2xl opacity-75 pointer-events-none z-0" />

            {/* Offset decorative border */}
            <div className="absolute inset-0 border border-purple-200/50 dark:border-white/10 rounded-3xl transform translate-x-3 translate-y-3 z-0 pointer-events-none" />

            {/* Main Image Box */}
            <div className="relative aspect-[4/4.4] w-full rounded-3xl overflow-hidden border border-slate-200/70 dark:border-white/10 bg-slate-100 dark:bg-[#0a0a0a] z-10 shadow-[0_20px_45px_rgba(0,0,0,0.05)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.6)] transition-all duration-700 ease-out group">
              <Image
                src={aboutMe}
                alt="Bappy — Full Stack Developer"
                fill
                sizes="(max-width: 640px) 95vw, 460px"
                quality={85}
                placeholder="blur"
                className="object-cover object-top scale-100 group-hover:scale-[1.025] transition-transform duration-700"
              />

              {/* Bottom Gradient overlay */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10 pointer-events-none" />

              {/* Floating Bottom Info inside Image */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between">
                <div>
                  <h4 className="text-white font-space-grotesk font-bold text-base leading-tight">
                    Bappy
                  </h4>
                  <p className="text-white/70 font-sans text-xs mt-0.5">
                    Full Stack Developer
                  </p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 border border-white/15 text-[11px] text-emerald-400 font-medium font-sans">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Available</span>
                </div>
              </div>
            </div>

            {/* Subtle decorative orbit ring */}
            <div className="hidden lg:block absolute left-1/2 top-1/2 w-[114%] aspect-square rounded-full border border-purple-300/20 dark:border-purple-500/15 border-dashed z-0 pointer-events-none -translate-x-1/2 -translate-y-1/2 opacity-50" />
          </div>

          {/* ── RIGHT: STRUCTURED CONTENT (7 COLS) ── */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-4 sm:space-y-6">
            {/* 1. Bio Paragraphs with Scroll Gradient Opacity */}
            <div ref={bioTextRef} className="space-y-4 sm:space-y-5">
              {bioParagraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="font-space-grotesk font-medium sm:font-semibold text-[17px] sm:text-[19px] md:text-[21px] lg:text-[23px] xl:text-[24px] leading-[1.6] sm:leading-[1.65] text-slate-900 dark:text-white"
                >
                  {paragraph.split(" ").map((word, wIdx) => (
                    <span key={wIdx} className="inline-block mr-[0.28em] last:mr-0">
                      <span className="about-scroll-word inline-block opacity-[0.15]">
                        {word}
                      </span>
                    </span>
                  ))}
                </p>
              ))}
            </div>

            {/* 2. Core Pillars / Competencies Grid */}
            <div className="about-reveal grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5 pt-0.5">
              {competencies.map((comp) => (
                <div
                  key={comp.title}
                  className="p-3.5 sm:p-4 rounded-2xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/8 hover:border-purple-400/50 dark:hover:border-purple-500/30 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/10 dark:bg-purple-500/15 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                        <comp.icon className="w-4 h-4" />
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider font-space-grotesk border shadow-sm ${comp.badgeClass}`}>
                        {comp.highlight}
                      </span>
                    </div>
                    <h4 className="text-slate-800 dark:text-white font-bold text-xs sm:text-[13px] font-space-grotesk tracking-tight mb-1">
                      {comp.title}
                    </h4>
                    <p className="text-xs sm:text-[12.5px] text-slate-500 dark:text-neutral-400 font-sans leading-relaxed">
                      {comp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* 4. Action & Social Row */}
            <div className="about-reveal flex items-center gap-3 sm:gap-3.5 pt-1 flex-wrap">
              {/* Primary CTA */}
              <Link
                href="#projects"
                className="group relative cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm tracking-wide text-white transition-all duration-300 active:scale-[0.99] overflow-hidden bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 shadow-[0_2px_8px_rgba(124,58,237,0.15)] hover:shadow-[0_4px_14px_rgba(124,58,237,0.25)] border border-white/10"
              >
                <span className="relative z-10 flex items-center gap-2 font-space-grotesk font-bold">
                  <span>View Projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </span>
                <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>

              {/* Resume Button */}
              <Link
                href="/resume.pdf"
                target="_blank"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200/80 dark:bg-white/[0.06] dark:hover:bg-white/[0.1] border border-slate-200 dark:border-white/12 text-slate-700 dark:text-white font-bold text-xs sm:text-sm tracking-wide transition-all duration-300"
              >
                <FileText className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>Resume</span>
              </Link>

              {/* Social Circles */}
              <div className="flex items-center gap-2 ml-auto sm:ml-0">
                {socials.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("mailto") ? undefined : "_blank"}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-purple-500/50 dark:hover:border-purple-500/40 flex items-center justify-center text-slate-600 dark:text-neutral-400 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 shadow-sm"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ═══ STATS ROW (4 METRIC CARDS) ═══ */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-5 mt-8 mb-6 sm:mt-10 sm:mb-8 md:mt-16 md:mb-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="stat-card relative flex flex-col items-center text-center py-5 px-3 sm:py-6 sm:px-4 rounded-2xl bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 hover:border-purple-400/50 dark:hover:border-purple-500/40 transition-all duration-300 group shadow-sm hover:shadow-md dark:shadow-none"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-purple-500/10 dark:bg-purple-500/15 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-2.5 sm:mb-3 group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <span className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-space-grotesk tracking-tight group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300 leading-tight">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-slate-700 dark:text-neutral-200 font-sans font-semibold mt-1.5 sm:mt-2 leading-snug">
                {stat.label}
              </span>
              <span className="text-[11px] sm:text-xs text-slate-400 dark:text-neutral-400 font-sans mt-1 leading-snug">
                {stat.detail}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ BOLD BOTTOM WATERMARK MARQUEE (SEAMLESS CONTINUOUS DRIFT) ═══ */}
      <div className="relative w-full overflow-hidden pointer-events-none select-none mt-8 sm:mt-12 md:mt-16 lg:mt-20 py-2 leading-none">
        <div
          ref={watermarkRef}
          className="flex whitespace-nowrap will-change-transform transform-gpu leading-none w-max"
        >
          {[0, 1].map((copyIndex) => (
            <div key={copyIndex} className="marquee-track flex shrink-0">
              <span
                className="font-bold text-[clamp(1.65rem,5.5vw,5.5rem)] text-slate-400/20 dark:text-white/[0.06] tracking-[0.08em] sm:tracking-[0.12em] leading-none uppercase inline-block shrink-0 font-space-grotesk"
              >
                DEVELOPER &bull; UI EXPERT &bull; CREATIVE ENGINEER &bull; FULL STACK DEVELOPER &bull;&nbsp;
              </span>
              <span
                className="font-bold text-[clamp(1.65rem,5.5vw,5.5rem)] text-slate-400/20 dark:text-white/[0.06] tracking-[0.08em] sm:tracking-[0.12em] leading-none uppercase inline-block shrink-0 font-space-grotesk"
              >
                DEVELOPER &bull; UI EXPERT &bull; CREATIVE ENGINEER &bull; FULL STACK DEVELOPER &bull;&nbsp;
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
