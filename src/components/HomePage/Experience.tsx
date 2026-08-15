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

  // Smooth 3D tilt on card hover
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xPercent = (x / rect.width - 0.5) * 100;
    const yPercent = (y / rect.height - 0.5) * 100;

    gsap.to(card, {
      rotateY: (xPercent / 50) * 2,
      rotateX: (yPercent / 50) * -2,
      duration: 0.35,
      ease: "power2.out",
      transformPerspective: 1000,
      overwrite: "auto",
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header Entrance
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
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
            borderColor: isDark ? "rgba(168, 85, 247, 0.3)" : "#cbd5e1",
            scale: 0.95,
            boxShadow: "0 0 0 rgba(99, 102, 241, 0)",
          },
          {
            backgroundColor: "#6366f1",
            borderColor: "#a5b4fc",
            scale: 1.15,
            boxShadow: "0 0 20px rgba(99, 102, 241, 0.6)",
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

        // Step 3: THEN as line touches card, card border & smooth background color fills
        if (cardBox) {
          rowTl.fromTo(
            cardBox,
            {
              borderColor: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(226, 232, 240, 0.8)",
            },
            {
              borderColor: isDark ? "rgba(165, 180, 252, 0.45)" : "rgba(99, 102, 241, 0.45)",
              duration: 0.5,
              ease: "power1.out",
            },
            ">"
          );
        }

        if (colorFillLayer) {
          rowTl.fromTo(
            colorFillLayer,
            { scale: 0, opacity: 0.3 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.95,
              ease: "power1.out",
            },
            "<"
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
      className={`relative w-full py-28 md:py-40 px-1 sm:px-6 lg:px-10 overflow-hidden transition-colors duration-300 bg-white dark:bg-[#060610] ${orbitron.className} ${inter.variable}`}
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
          className="mb-20 md:mb-28 flex flex-col gap-2 items-center text-center max-w-2xl mx-auto opacity-0"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#4f46e5] dark:text-purple-400 text-xs font-bold uppercase tracking-widest font-orbitron mb-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>Career Milestones</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white font-orbitron tracking-tight">
            Work Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-3" />
          <p className="text-slate-600 dark:text-zinc-400 font-sans text-sm md:text-base leading-relaxed mt-2">
            Scroll through my engineering journey, leadership milestones, and
            technical achievements.
          </p>
        </div>

        {/* TIMELINE CIRCUIT STAGE */}
        <div ref={stageRef} className="relative w-full">
          {/* Central Base Line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-slate-200 dark:bg-purple-950/40" />

          {/* Central Laser Beam (Progressive 1:1 Scroll Scrub, Clean Line) */}
          <div
            ref={mainLineRef}
            className="absolute left-6 lg:left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-400 origin-top"
          />

          {/* Traveling Pointer Head on Tip of Laser Line with #C6CFFF and Ping Radar Animation */}
          <div
            ref={pointerHeadRef}
            className="absolute left-6 lg:left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none opacity-0 flex items-center justify-center"
          >
            {/* Pulsating Ping Ripple Wave */}
            <span className="absolute w-5 h-5 rounded-full bg-[#C6CFFF] opacity-75 animate-ping" />

            {/* Solid Pointer Dot */}
            <div className="relative w-4 h-4 rounded-full bg-[#C6CFFF] border-2 border-[#6366f1] dark:border-white shadow-sm flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#4f46e5]" />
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
                    <div className="center-job-node w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white dark:bg-[#060610] border border-slate-300 dark:border-white/20 flex items-center justify-center transition-colors duration-300">
                      <Briefcase className="center-job-icon w-3.5 h-3.5 lg:w-4 lg:h-4 text-slate-500 dark:text-slate-400 transition-colors duration-300" />
                    </div>
                  </div>

                  {/* ── 2. HORIZONTAL CONNECTING LINE (Visible Base Gray + Active Gradient Overlay) ── */}
                  {/* Desktop Base Gray Line (Always Visible) */}
                  <div
                    className={`hidden lg:block absolute top-1/2 -translate-y-1/2 h-[2px] bg-slate-200 dark:bg-purple-950/40 ${isEven ? "right-1/2 w-[56px]" : "left-1/2 w-[56px]"
                      } z-10`}
                  />

                  {/* Desktop Active Glowing Line (Draws on top upon scroll) */}
                  <div
                    className={`branch-connector-line hidden lg:block absolute top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r ${isEven
                      ? "from-indigo-500 to-purple-500 right-1/2 w-[56px] origin-right"
                      : "from-purple-500 to-indigo-500 left-1/2 w-[56px] origin-left"
                      } z-20 scale-x-0 opacity-0`}
                  />

                  {/* Mobile Base Gray Line (Matches vertical timeline line color) */}
                  <div className="lg:hidden absolute top-8 left-6 w-[32px] h-[2px] bg-slate-200 dark:bg-purple-950/40 z-10" />

                  {/* Mobile Active Glowing Line (Draws on top upon scroll) */}
                  <div className="branch-connector-line lg:hidden absolute top-8 left-6 w-[32px] h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 origin-left z-20 scale-x-0 opacity-0" />

                  {/* Spacer Column for Desktop Alternating Grid */}
                  <div className="hidden lg:block w-1/2" />

                  {/* ── 3. WIDE EXPERIENCE CARD (Directional #C6CFFF Sweep) ── */}
                  <div
                    className={`w-full lg:w-1/2 pl-14 lg:pl-0 ${isEven ? "lg:pr-14" : "lg:pl-14"
                      }`}
                  >
                    <div
                      onMouseMove={handleMouseMove}
                      onMouseLeave={handleMouseLeave}
                      className="experience-card-box group/card relative bg-slate-100 dark:bg-[#0c0d1c] rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 lg:p-9 border border-slate-200/80 dark:border-white/10 shadow-sm transition-transform duration-300 transform-gpu overflow-hidden"
                    >
                      {/* Active #C6CFFF Color Wave Layer (100% GPU-Accelerated Transform Scale) */}
                      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[24px] sm:rounded-[32px]">
                        <div
                          className={`card-color-fill-layer absolute rounded-full bg-[#C6CFFF] dark:bg-[#141638] pointer-events-none transform-gpu will-change-transform ${
                            isEven
                              ? "lg:top-1/2 lg:right-0 lg:left-auto lg:translate-x-1/2 lg:-translate-y-1/2"
                              : "lg:top-1/2 lg:left-0 lg:right-auto lg:-translate-x-1/2 lg:-translate-y-1/2"
                          } top-8 left-0 -translate-x-1/2 -translate-y-1/2 w-[350%] aspect-square`}
                        />
                      </div>

                      {/* Card Content Container (Pure Solid Black Typography) */}
                      <div className="relative z-10 flex flex-col text-slate-950 dark:text-white">
                        {/* Period & Role Type */}
                        <div className="flex items-center gap-2 mb-1.5 text-xs font-bold font-orbitron uppercase tracking-wider text-slate-950/80 dark:text-white/80">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{exp.period}</span>
                          <span>•</span>
                          <span>{exp.type}</span>
                        </div>

                        {/* Role Title (Sleeker & Balanced Typography) */}
                        <h3 className="text-lg sm:text-xl lg:text-2xl font-bold font-orbitron tracking-tight mb-2 text-slate-950 dark:text-white leading-snug">
                          {exp.title}
                        </h3>

                        {/* Company & Location */}
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold mb-4 font-sans text-slate-950/90 dark:text-white/90">
                          <Award className="w-4 h-4" />
                          <span>{exp.company}</span>
                          {exp.location && (
                            <>
                              <span>•</span>
                              <span className="font-medium flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5" />
                                {exp.location}
                              </span>
                            </>
                          )}
                        </div>

                        {/* Description */}
                        <p className="text-sm sm:text-base font-sans leading-relaxed mb-6 text-slate-950/85 dark:text-white/85">
                          {exp.description}
                        </p>

                        {/* Key Achievements Bullet Points */}
                        <div className="space-y-3">
                          {exp.achievements.map((item, aIdx) => (
                            <div
                              key={aIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm md:text-base font-sans leading-relaxed text-slate-950 dark:text-white/95"
                            >
                              <ChevronRight className="w-4 h-4 flex-shrink-0 mt-0.5" />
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
      </div>
    </section>
  );
};

export default Experience;
