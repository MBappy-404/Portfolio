"use client";

import React, { useRef, useLayoutEffect } from "react";
import {
  Calendar,
  Briefcase,
  Sparkles,
  ChevronRight,
  MapPin,
  Award,
} from "lucide-react";
import { Orbitron, Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MaskText } from "../MaskText";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ExperienceItem {
  year: string;
  period: string;
  title: string;
  company: string;
  location?: string;
  type: string;
  description: string;
  achievements: string[];
}

const experiences: ExperienceItem[] = [
  {
    year: "2025",
    period: "2025 — PRESENT",
    title: "Team Lead & Full-Stack Architect",
    company: "Team Projects & Client Initiatives",
    location: "Remote / Hybrid",
    type: "Leadership",
    description:
      "Led cross-functional developer teams in designing and deploying scalable web applications, establishing code standards, and delivering high-performance Next.js architectures.",
    achievements: [
      "Mentored frontend & backend developers across agile sprint lifecycles.",
      "Engineered responsive, state-of-the-art interactive user interfaces with GSAP.",
      "Optimized production applications to achieve 98+ Core Web Vitals performance.",
    ],
  },
  {
    year: "2024",
    period: "2024 — 2025",
    title: "Web Developer",
    company: "Mangrove Software & IT",
    location: "Dhaka, Bangladesh",
    type: "Full-Time",
    description:
      "Collaborated in an agile team to develop web applications, debug critical bottlenecks, and build responsive UIs with React, Next.js, and Redux state management.",
    achievements: [
      "Engineered resilient backend APIs with Node.js, Express, MongoDB, and Mongoose.",
      "Implemented role-based authentication and real-time dashboard analytics.",
      "Collaborated with UX designers to improve conversion funnels and user retention.",
    ],
  },
  {
    year: "2023",
    period: "2023 — 2024",
    title: "Web Designer & Frontend Developer Intern",
    company: "Arodesk Learning",
    location: "Rajshahi, Bangladesh",
    type: "Internship",
    description:
      "Completed an intensive hands-on web design and frontend internship, mastering foundational web standards, modern styling frameworks, interactive scripting, and CMS development.",
    achievements: [
      "Crafted responsive, mobile-first web layouts using semantic HTML5, modern CSS3, and Bootstrap.",
      "Engineered interactive UI components, dynamic DOM manipulation, and validation scripts with JavaScript.",
      "Designed and deployed custom landing pages and business sites using WordPress and Elementor.",
    ],
  },
];

const Experience = () => {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mainLineRef = useRef<HTMLDivElement>(null);
  const pointerHeadRef = useRef<HTMLDivElement>(null);
  const pointerDotInnerRef = useRef<HTMLDivElement>(null);
  const exitBridgeRef = useRef<HTMLDivElement>(null);
  const exitTailDesktopRef = useRef<HTMLDivElement>(null);
  const exitTailMobileV1Ref = useRef<HTMLDivElement>(null);
  const exitTailMobileHRef = useRef<HTMLDivElement>(null);
  const exitTailMobileV2Ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header Entrance
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.5,
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // 2. Central Vertical Laser Line Scroll Progression
      if (mainLineRef.current && stageRef.current) {
        gsap.fromTo(
          mainLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top 55%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      }

      // Traveling Pointer Head on Tip of Laser Line
      if (pointerHeadRef.current && stageRef.current) {
        gsap.fromTo(
          pointerHeadRef.current,
          { y: 0, opacity: 0 },
          {
            y: () => (stageRef.current ? stageRef.current.offsetHeight : 0),
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top 55%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      }

      // 2B. Exit Laser Transformation:
      // 1) Timeline pointer circle smoothly dissolves into the line at the last moment
      // 2) Thin 2px timeline line smoothly thickens & brightens into a luminous laser shaft
      // 3) Seamless vertical laser plunges straight into the dark Skills LaserFlow section
      if (exitBridgeRef.current) {
        const exitTl = gsap.timeline({
          scrollTrigger: {
            trigger: exitBridgeRef.current,
            start: "top 55%",
            end: "bottom 55%",
            scrub: 0.25,
          },
        });

        // Dissolve the pulsing circle dot right as the laser phase begins (zero trigger conflict)
        if (pointerDotInnerRef.current) {
          exitTl.fromTo(
            pointerDotInnerRef.current,
            { scale: 1, opacity: 1 },
            { scale: 0.1, opacity: 0, ease: "power2.in", duration: 0.2 },
            0
          );
        }

        if (exitTailDesktopRef.current) {
          exitTl.fromTo(
            exitTailDesktopRef.current,
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 0.92 },
            0
          );
        }

        if (
          exitTailMobileV1Ref.current &&
          exitTailMobileHRef.current &&
          exitTailMobileV2Ref.current
        ) {
          exitTl
            .fromTo(
              exitTailMobileV1Ref.current,
              { scaleY: 0 },
              { scaleY: 1, ease: "none", duration: 0.2 },
              0
            )
            .fromTo(
              exitTailMobileHRef.current,
              { scaleX: 0 },
              { scaleX: 1, ease: "none", duration: 0.28 },
              0.18
            )
            .fromTo(
              exitTailMobileV2Ref.current,
              { clipPath: "inset(0% 0% 100% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 0.46 },
              0.46
            );
        }
      }

      // 3. Instant Directional Color Wave Activation (100% GPU Accelerated)
      const rows = gsap.utils.toArray(".timeline-node-row");
      const isDark = document.documentElement.classList.contains("dark");

      rows.forEach((row: any) => {
        const jobNode = row.querySelector(".center-job-node");
        const nodeIcon = row.querySelector(".center-job-icon");
        const branchConnectors = row.querySelectorAll(".branch-connector-line");
        const colorFillLayer = row.querySelector(".card-color-fill-layer");
        const cardBox = row.querySelector(".experience-card-box");

        gsap.set(colorFillLayer, { scale: 0, opacity: 0 });
        gsap.set(branchConnectors, { scaleX: 0, opacity: 0 });

        // Trigger precisely when the job node reaches 55% of the viewport (matching the laser pointer tip)
        const rowTl = gsap.timeline({
          scrollTrigger: {
            trigger: jobNode || row,
            start: "center 55%",
            toggleActions: "play none none reverse",
          },
        });

        // Step 1: Job Icon Node lights up FIRST
        rowTl.fromTo(
          jobNode,
          {
            backgroundColor: isDark ? "#121324" : "#f1f5f9",
            borderColor: isDark ? "rgba(99, 102, 241, 0.3)" : "rgba(99, 102, 241, 0.35)",
            scale: 0.95,
          },
          {
            backgroundColor: "#6366f1",
            borderColor: "#6366f1",
            scale: 1.1,
            duration: 0.16,
            ease: "power2.out",
          }
        );

        if (nodeIcon) {
          rowTl.fromTo(
            nodeIcon,
            { color: isDark ? "#a5b4fc" : "#64748b" },
            { color: "#ffffff", duration: 0.14 },
            "<"
          );
        }

        // Step 2: THEN the small branch connector line draws towards the card
        if (branchConnectors.length > 0) {
          rowTl.fromTo(
            branchConnectors,
            {
              scaleX: 0,
              opacity: 0,
            },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.18,
              ease: "power2.out",
            },
            ">"
          );
        }

        // Step 3: THEN as line touches card, rich translucent primary tint expands across the card
        if (colorFillLayer) {
          rowTl.fromTo(
            colorFillLayer,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.85,
              ease: "power1.out",
            },
            ">"
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      className={`relative z-10 w-full pt-10 pb-0 sm:pt-16 md:pt-40 px-4 sm:px-6 lg:px-10 overflow-x-clip transition-colors duration-300 bg-white dark:bg-[#06060a] ${inter.variable}`}
    >
      {/* Ambient background glows (Optimized for mobile FPS) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="hidden md:block absolute top-1/4 left-10 w-[550px] h-[550px] bg-indigo-500/10 dark:bg-purple-600/15 rounded-full blur-[140px] transform-gpu" />
        <div className="hidden md:block absolute bottom-1/4 right-10 w-[550px] h-[550px] bg-purple-600/10 dark:bg-indigo-600/15 rounded-full blur-[140px] transform-gpu" />
        <div className="md:hidden absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.08),transparent_70%)]" />
      </div>

      <div className="w-full max-w-7xl 2xl:max-w-[1400px] mx-auto relative z-10">
        {/* SECTION HEADER */}
        <div
          ref={headerRef}
          className="mb-12 sm:mb-20 md:mb-28 flex flex-col gap-2 items-center text-center max-w-2xl mx-auto"
        >
          <div className="overflow-hidden">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-[#6c2bd9] dark:text-purple-400 text-xs font-bold uppercase tracking-widest font-space-grotesk">
              <Briefcase className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
              <span>Career Milestones</span>
            </div>
          </div>
          <MaskText
            phrases={["Work Experience"]}
            tag="h2"
            lineClassName="text-3xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white font-space-grotesk tracking-tight text-center"
            delay={0.05}
          />
          <div className="w-20 h-1 bg-[#6366F1] rounded-full mt-3" />
          <MaskText
            phrases={[
              "Scroll through my engineering journey, leadership milestones, and",
              "technical achievements.",
            ]}
            tag="p"
            lineClassName="text-slate-600 dark:text-zinc-400 font-sans text-sm md:text-base leading-relaxed text-center"
            delay={0.15}
          />
        </div>

        {/* TIMELINE CIRCUIT STAGE */}
        <div ref={stageRef} className="relative w-full">
          {/* Central Base Line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#6366F1]/20 dark:bg-[#6366F1]/30" />

          {/* Central Laser Beam (Progressive 1:1 Scroll Scrub, Clean Single Color Line) */}
          <div
            ref={mainLineRef}
            className="absolute left-6 lg:left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#6366F1] origin-top"
          />

          {/* Traveling Pointer Head on Tip of Laser Line with #6366F1 and Ping Radar Animation */}
          <div
            ref={pointerHeadRef}
            className="absolute left-6 lg:left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none opacity-0 flex items-center justify-center"
          >
            <div
              ref={pointerDotInnerRef}
              className="relative flex items-center justify-center will-change-transform"
            >
              {/* Pulsating Ping Ripple Wave */}
              <span className="absolute w-5 h-5 rounded-full bg-[#6366F1]/50 opacity-75 animate-ping" />

              {/* Solid Pointer Dot */}
              <div className="relative w-4 h-4 rounded-full bg-[#6366F1] border-2 border-[#6366F1] dark:border-white shadow-sm flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white dark:bg-[#4f46e5]" />
              </div>
            </div>
          </div>

          {/* Experience Nodes List */}
          <div className="flex flex-col gap-16 md:gap-24">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`timeline-node-row relative flex flex-col lg:flex-row items-center w-full ${isEven ? "lg:flex-row-reverse" : ""
                    }`}
                >
                  {/* ── 1. CENTRAL JOB ICON RELAY NODE (Sleeker on Mobile) ── */}
                  <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 top-8 lg:top-1/2 -translate-y-1/2 z-30 flex items-center justify-center">
                    <div className="center-job-node w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white dark:bg-[#060610] border border-[#6366F1]/30 dark:border-[#6366F1]/40 flex items-center justify-center transition-colors duration-300">
                      <Briefcase className="center-job-icon w-3.5 h-3.5 lg:w-4 lg:h-4 text-slate-500 dark:text-slate-400 transition-colors duration-300" />
                    </div>
                  </div>

                  {/* ── 2. HORIZONTAL CONNECTING LINE (Visible Base + Active Single Color Overlay) ── */}
                  {/* Desktop Base Line (Always Visible) */}
                  <div
                    className={`hidden lg:block absolute top-1/2 -translate-y-1/2 h-[2px] bg-[#6366F1]/20 dark:bg-[#6366F1]/30 ${isEven ? "right-1/2 w-[56px]" : "left-1/2 w-[56px]"
                      } z-10`}
                  />

                  {/* Desktop Active Line (Draws on top upon scroll) */}
                  <div
                    className={`branch-connector-line hidden lg:block absolute top-1/2 -translate-y-1/2 h-[2px] bg-[#6366F1] ${isEven
                      ? "right-1/2 w-[56px] origin-right"
                      : "left-1/2 w-[56px] origin-left"
                      } z-20 scale-x-0 opacity-0`}
                  />

                  {/* Mobile Base Line (Matches vertical timeline line color) */}
                  <div className="lg:hidden absolute top-8 left-6 w-[32px] h-[2px] bg-[#6366F1]/20 dark:bg-[#6366F1]/30 z-10" />

                  {/* Mobile Active Line (Draws on top upon scroll) */}
                  <div className="branch-connector-line lg:hidden absolute top-8 left-6 w-[32px] h-[2px] bg-[#6366F1] origin-left z-20 scale-x-0 opacity-0" />

                  {/* Spacer Column for Desktop Alternating Grid */}
                  <div className="hidden lg:block w-1/2" />

                  {/* ── 3. WIDE EXPERIENCE CARD (Directional Translucent #6366F1 Sweep) ── */}
                  <div
                    className={`w-full lg:w-1/2 pl-14 lg:pl-0 ${isEven ? "lg:pr-14" : "lg:pl-14"
                      }`}
                  >
                    <div
                      className="experience-card-box group/card relative bg-[#edf2f9] dark:bg-[#090a1b] rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 lg:p-9 shadow-none transition-all duration-300 transform-gpu overflow-hidden"
                    >
                      {/* Active Rich Translucent #6366F1 Color Wave Layer */}
                      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[24px] sm:rounded-[32px]">
                        <div
                          className={`card-color-fill-layer absolute rounded-full bg-[#6366F1]/28 dark:bg-[#6366F1]/38 pointer-events-none transform-gpu will-change-transform ${isEven
                            ? "lg:top-1/2 lg:right-0 lg:left-auto lg:translate-x-1/2 lg:-translate-y-1/2"
                            : "lg:top-1/2 lg:left-0 lg:right-auto lg:-translate-x-1/2 lg:-translate-y-1/2"
                            } top-8 left-0 -translate-x-1/2 -translate-y-1/2 w-[350%] aspect-square`}
                        />
                      </div>

                      {/* Card Content Container */}
                      <div className="card-text-container relative z-10 flex flex-col">
                        {/* Period & Role Type */}
                        <div className="exp-period flex items-center gap-2 mb-1.5 text-xs font-bold font-space-grotesk uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                          <Calendar className="exp-icon w-3.5 h-3.5" />
                          <span>{exp.period}</span>
                          <span>•</span>
                          <span className="opacity-90">{exp.type}</span>
                        </div>

                        {/* Role Title */}
                        <h3 className="exp-title text-lg sm:text-xl lg:text-2xl font-bold font-space-grotesk tracking-tight mb-2 text-slate-900 dark:text-white leading-snug">
                          {exp.title}
                        </h3>

                        {/* Company & Location */}
                        <div className="exp-company flex items-center gap-2 text-xs sm:text-sm font-bold mb-4 font-sans text-slate-700 dark:text-slate-200">
                          <Award className="exp-icon w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                          <span>{exp.company}</span>
                          {exp.location && (
                            <>
                              <span className="opacity-60">•</span>
                              <span className="font-medium flex items-center gap-1 opacity-90">
                                <MapPin className="exp-icon w-3.5 h-3.5" />
                                {exp.location}
                              </span>
                            </>
                          )}
                        </div>

                        {/* Description */}
                        <p className="exp-desc text-sm sm:text-base font-sans leading-relaxed mb-6 text-slate-600 dark:text-slate-300">
                          {exp.description}
                        </p>

                        {/* Key Achievements Bullet Points */}
                        <div className="space-y-3">
                          {exp.achievements.map((item, aIdx) => (
                            <div
                              key={aIdx}
                              className="exp-item flex items-start gap-2.5 text-xs sm:text-sm md:text-base font-sans leading-relaxed text-slate-700 dark:text-slate-200"
                            >
                              <ChevronRight className="exp-icon w-4 h-4 flex-shrink-0 mt-0.5 text-indigo-600 dark:text-indigo-400" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── SEAMLESS EXIT LASER BRIDGE (Circle dissolves → clean 2px line smoothly tapers to exact LaserFlow core width) ── */}
        <div
          ref={exitBridgeRef}
          aria-hidden="true"
          className="relative w-full h-32 sm:h-36 md:h-48 pointer-events-none"
        >
          {/* Desktop Center Base Track (Matches exact left-1/2 timeline axis) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#6366F1]/20 dark:bg-[#6366F1]/30" />

          {/* Desktop Single Clean Tapered Beam (exact #4f5bff at bottom seam, 2px -> 12px, ZERO double outline!) */}
          <div
            ref={exitTailDesktopRef}
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[16px] z-20 will-change-[clip-path]"
            style={{ clipPath: "inset(0% 0% 100% 0%)" }}
          >
            <svg
              viewBox="0 0 16 100"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              <defs>
                <linearGradient id="expLaserCoreGradD" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="50%" stopColor="#5861ff" />
                  <stop offset="100%" stopColor="#4f5bff" />
                </linearGradient>
              </defs>
              {/* Single crisp path: exact 2px (7..9) at y=0, smoothly tapers to exact 12px (2..14) at y=100 */}
              <path
                d="M 7 0 C 7 38, 5.2 72, 2 100 L 14 100 C 10.8 72, 9 38, 9 0 Z"
                fill="url(#expLaserCoreGradD)"
              />
            </svg>
          </div>

          {/* Mobile Circuit Elbow (Routes left-6 timeline cleanly to exact center for LaserFlow handoff) */}
          {/* Base tracks */}
          <div className="lg:hidden absolute left-6 top-0 h-8 -translate-x-1/2 w-[2px] bg-[#6366F1]/20 dark:bg-[#6366F1]/30" />
          <div className="lg:hidden absolute left-6 top-8 w-[calc(50%-1.5rem)] h-[2px] bg-[#6366F1]/20 dark:bg-[#6366F1]/30" />
          <div className="lg:hidden absolute left-1/2 top-8 bottom-0 -translate-x-1/2 w-[2px] bg-[#6366F1]/20 dark:bg-[#6366F1]/30" />
          {/* Active scroll-driven elbow tracks */}
          <div
            ref={exitTailMobileV1Ref}
            className="lg:hidden absolute left-6 top-0 h-8 -translate-x-1/2 w-[2px] bg-[#6366F1] origin-top will-change-transform"
          />
          <div
            ref={exitTailMobileHRef}
            className="lg:hidden absolute left-6 top-8 w-[calc(50%-1.5rem)] h-[2px] bg-[#6366F1] origin-left will-change-transform"
          />
          {/* Mobile Single Clean Tapered Beam (exact #4f5bff at bottom seam, 2px -> 10px, ZERO double outline!) */}
          <div
            ref={exitTailMobileV2Ref}
            className="lg:hidden absolute left-1/2 top-8 bottom-0 -translate-x-1/2 w-[14px] z-20 will-change-[clip-path]"
            style={{ clipPath: "inset(0% 0% 100% 0%)" }}
          >
            <svg
              viewBox="0 0 14 100"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              <defs>
                <linearGradient id="expLaserCoreGradM" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="50%" stopColor="#5861ff" />
                  <stop offset="100%" stopColor="#4f5bff" />
                </linearGradient>
              </defs>
              {/* Single crisp path: exact 2px (6..8) at y=0, smoothly tapers to exact 10px (2..12) at y=100 */}
              <path
                d="M 6 0 C 6 38, 4.5 72, 2 100 L 12 100 C 9.5 72, 8 38, 8 0 Z"
                fill="url(#expLaserCoreGradM)"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
