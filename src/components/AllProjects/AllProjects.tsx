"use client";
import React, { useRef, useLayoutEffect, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Sparkles, Layers, MoveRight } from "lucide-react";
import { Orbitron, Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAllProjectsQuery } from "../redux/features/projects/adminApi";
import { motion } from "framer-motion";

// Font Configuration
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Register GSAP
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ─── Laptop Mockup Image ───────────────────────────── */
const LaptopMockup = () => {
  return (
    <div className="relative w-full max-w-[580px] aspect-[4/3] flex items-center justify-center select-none">
      {/* Decorative dots in background */}
      <div className="absolute right-0 top-0 w-24 h-24 grid grid-cols-4 gap-2 opacity-10">
        {Array.from({ length: 16 }).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
        ))}
      </div>
      <div className="absolute left-0 bottom-0 w-24 h-24 grid grid-cols-4 gap-2 opacity-10">
        {Array.from({ length: 16 }).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
        ))}
      </div>

      <Image
        src="/projects_mockup.png"
        alt="Laptop Mockup Illustration"
        width={580}
        height={435}
        className="object-contain filter drop-shadow-2xl relative z-10 animate-pulse-subtle"
        priority
      />
    </div>
  );
};

const NoiseBg = () => (
  <div
    className="pointer-events-none absolute inset-0 opacity-[0.015] dark:opacity-[0.025] -z-0"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
    }}
  />
);

const Projects = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Data Fetching
  const { data: projects, isLoading } = useAllProjectsQuery([]);
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const [searchQuery, setSearchQuery] = useState("");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const image = card.querySelector(".project-image") as HTMLElement;
    if (!image) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPercent = (x / rect.width - 0.5) * 100;
    const yPercent = (y / rect.height - 0.5) * 100;

    const moveX = (xPercent / 50) * 12;
    const moveY = (yPercent / 50) * 12;

    gsap.to(image, {
      x: moveX,
      y: moveY,
      scale: 1.12,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const image = card.querySelector(".project-image") as HTMLElement;
    if (!image) return;

    gsap.to(image, {
      x: 0,
      y: 0,
      scale: 1.0,
      duration: 0.8,
      ease: "power2.out"
    });
  };

  // Capitalize helper
  const capitalizeCategory = (cat: string) => {
    if (!cat) return "";
    const lower = cat.toLowerCase().trim();
    if (lower === "ui/ux") return "UI/UX";
    if (lower === "web apps" || lower === "webapps") return "Web Apps";
    if (lower === "fullstack" || lower === "full stack") return "Full Stack";
    if (lower === "frontend") return "Frontend";
    if (lower === "backend") return "Backend";
    if (lower === "mobile") return "Mobile";
    return cat
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  };

  // Dynamic filter categories logic
  const categories = useMemo(() => {
    if (!projects?.data) return ["All Projects"];
    const allCategories = projects.data.map(
      (project: any) => project.category ? capitalizeCategory(project.category) : "Uncategorized"
    );
    return ["All Projects", ...new Set(allCategories)] as string[];
  }, [projects?.data]);

  // Combined Search & Category filter logic
  const filteredProjects = useMemo(() => {
    if (!projects?.data) return [];
    return projects.data.filter((project: any) => {
      const categoryName = capitalizeCategory(project.category || "Uncategorized");
      const matchesCategory = activeFilter === "All Projects" || activeFilter === "All" || categoryName.toLowerCase() === activeFilter.toLowerCase();
      const matchesSearch = project.projectName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.category?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [projects?.data, activeFilter, searchQuery]);

  // Dynamic stats calculation
  const stats = useMemo(() => {
    const totalCount = projects?.data?.length || 0;
    const featuredCount = projects?.data?.filter((p: any) => p.featured).length || 5;
    return {
      total: totalCount > 0 ? `${totalCount}+` : "15+",
      featured: featuredCount,
    };
  }, [projects?.data]);

  // GSAP Animation Effect
  useLayoutEffect(() => {
    if (isLoading || !filteredProjects.length) return;

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    const ctx = gsap.context(() => {
      const projectItems = gsap.utils.toArray(".project-item-wrapper");
      const mm = gsap.matchMedia();

      // Mobile setup
      mm.add("(max-width: 767px)", () => {
        projectItems.forEach((item: any) => {
          const imageContainer = item.querySelector(".project-image-container");
          if (imageContainer) {
            gsap.fromTo(
              imageContainer,
              { clipPath: "inset(0% 12% 0% 12% round 32px)" },
              {
                clipPath: "inset(0% 0% 0% 0% round 32px)",
                ease: "none",
                scrollTrigger: {
                  trigger: item,
                  start: "top bottom",
                  end: "top 75%",
                  scrub: 0.5,
                }
              }
            );
          }
        });
      });

      // Desktop setup
      mm.add("(min-width: 768px)", () => {
        projectItems.forEach((item: any, i: number) => {
          const imageContainer = item.querySelector(".project-image-container");
          if (imageContainer) {
            const isLeft = i % 2 === 0;
            gsap.fromTo(
              imageContainer,
              {
                clipPath: isLeft
                  ? "inset(0% 0% 0% 24% round 32px)"
                  : "inset(0% 24% 0% 0% round 32px)"
              },
              {
                clipPath: "inset(0% 0% 0% 0% round 32px)",
                ease: "none",
                scrollTrigger: {
                  trigger: item,
                  start: "top bottom",
                  end: "top 75%",
                  scrub: 0.5,
                }
              }
            );
          }
        });
      });

      // Common animations
      projectItems.forEach((item: any) => {
        const image = item.querySelector(".project-image");

        // 1. Card Fade In & Slide Up
        gsap.fromTo(
          item,
          {
            opacity: 0,
            y: 80
          },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: item,
              start: "top 95%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // 2. Image Scale Down (Zoom Out)
        if (image) {
          gsap.fromTo(
            image,
            { scale: 1.15 },
            {
              scale: 1.0,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "top 75%",
                scrub: 0.5,
              }
            }
          );
        }
      });
    }, containerRef);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, [filteredProjects, isLoading, activeFilter]);

  return (
    <section
      id="projects"
      ref={containerRef}
      className={`min-h-screen w-full py-32 md:py-40 px-0 md:px-8 relative overflow-hidden transition-colors duration-300 ${orbitron.className} ${orbitron.variable} ${inter.variable}`}
      style={{ backgroundColor: "var(--page-bg)" }}
    >
      <NoiseBg />

      {/* Ambient gradient glow blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-0">
        {/* Soft purple gradient behind laptop and top right */}
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-[#6c2bd9]/10 dark:bg-[#6c2bd9]/5 blur-[130px]" />
        
        {/* Soft blue/indigo gradient behind title and top left */}
        <div className="absolute top-20 -left-20 w-[600px] h-[600px] rounded-full bg-[#4f46e5]/8 dark:bg-[#4f46e5]/4 blur-[110px]" />
        
        {/* Soft violet gradient in the middle bottom */}
        <div className="absolute bottom-40 left-1/3 w-[500px] h-[500px] rounded-full bg-[#9f5cff]/5 dark:bg-[#9f5cff]/3 blur-[120px]" />
      </div>

      {/* Global Styles for this component */}
      <style jsx global>{`
        :root {
          --page-bg: #ffffff;
          --card-bg: #050505;
          --curve-size: 40px;
        }
        .dark {
          --page-bg: #020617;
          --card-bg: #050505;
        }
        .font-inter {
          font-family: var(--font-inter), sans-serif;
        }
        .initial-clip-left {
          clip-path: inset(0% 12% 0% 12% round 32px);
        }
        .initial-clip-right {
          clip-path: inset(0% 12% 0% 12% round 32px);
        }
        @media (min-width: 768px) {
          .initial-clip-left {
            clip-path: inset(0% 0% 0% 24% round 32px);
          }
          .initial-clip-right {
            clip-path: inset(0% 24% 0% 0% round 32px);
          }
        }
      `}</style>

      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-16 relative z-10">

        {/* --- HERO SECTION --- */}
        <div className="mb-24 md:mb-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column (Content) */}
          <div className="lg:col-span-6 flex flex-col items-start text-left gap-6">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm">
              <Sparkles size={14} className="text-purple-500 animate-pulse" />
              <span className="text-xs font-bold tracking-[0.3em] text-purple-600 dark:text-purple-400 uppercase font-orbitron">
                My Work
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white uppercase tracking-tighter leading-[0.9] font-orbitron">
              Things I&apos;ve <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
                Build.
              </span>
            </h2>

            {/* Subline */}
            <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg max-w-lg leading-relaxed font-inter">
              A collection of projects that showcase my skills, passion, and problem-solving approach.
            </p>

            {/* Dynamic Counters Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full mt-4 font-inter">
              {/* Stat 1: Total Projects */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-purple-600/10 text-purple-600 dark:bg-purple-600/20 dark:text-purple-400 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <div>
                  <div className="text-lg font-black text-gray-900 dark:text-white leading-tight">{stats.total}</div>
                  <div className="text-[9px] text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">Projects</div>
                </div>
              </div>

              {/* Stat 2: Experience Years */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-purple-600/10 text-purple-600 dark:bg-purple-600/20 dark:text-purple-400 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <div className="text-lg font-black text-gray-900 dark:text-white leading-tight">3+</div>
                  <div className="text-[9px] text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">Years</div>
                </div>
              </div>

              {/* Stat 3: Users Impacted */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-purple-600/10 text-purple-600 dark:bg-purple-600/20 dark:text-purple-400 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-lg font-black text-gray-900 dark:text-white leading-tight">10K+</div>
                  <div className="text-[9px] text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">Impacted</div>
                </div>
              </div>

              {/* Stat 4: Featured */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-purple-600/10 text-purple-600 dark:bg-purple-600/20 dark:text-purple-400 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.243.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.77-.57-.372-1.81.588-1.81h4.906a1 1 0 00.95-.69l1.519-4.674z" />
                  </svg>
                </div>
                <div>
                  <div className="text-lg font-black text-gray-900 dark:text-white leading-tight">{stats.featured}</div>
                  <div className="text-[9px] text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">Featured</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Laptop Mockup) */}
          <div className="lg:col-span-6 flex justify-center items-center w-full">
            <LaptopMockup />
          </div>
        </div>

        {/* --- FILTER & SEARCH ROW --- */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-16 pt-4 border-t border-gray-200 dark:border-white/[0.06] w-full">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 items-center w-full md:w-auto font-orbitron">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer transition-all duration-300 border ${activeFilter === category
                    ? "bg-[#6c2bd9] text-white border-[#6c2bd9] shadow-md shadow-[#6c2bd9]/30 scale-105"
                    : "bg-white dark:bg-white/[0.03] text-gray-600 dark:text-gray-400 border-gray-200 dark:border-white/[0.06] hover:bg-gray-50 dark:hover:bg-white/[0.06]"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72 font-inter">
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-5 py-2.5 rounded-full border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.03] text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6c2bd9]/50 transition-all"
            />
            <svg
              className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* --- LOADING SKELETON --- */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 pb-20">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col gap-6">
                <div className="w-full aspect-[16/10] bg-gray-200 dark:bg-gray-900 rounded-[24px] sm:rounded-[32px] animate-pulse" />
                <div className="h-4 w-1/3 bg-gray-200 dark:bg-gray-900 rounded animate-pulse" />
                <div className="h-8 w-2/3 bg-gray-200 dark:bg-gray-900 rounded animate-pulse" />
              </div>
            ))}
          </div>
        )}

        {/* --- NO RESULTS --- */}
        {!isLoading && filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <Layers className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-700 mb-4" />
            <h3 className="text-xl font-orbitron text-gray-500">
              No projects found in this category.
            </h3>
          </div>
        )}

        {/* --- PROJECTS LIST GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-16 md:gap-x-6 md:gap-y-24 pb-20">
          {filteredProjects.map((project: any, index: number) => {
            return (
              <div
                key={project._id}
                className="project-item-wrapper flex flex-col group cursor-pointer"
                onClick={() => router.push(`/projects/${project._id}`)}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                {/* === IMAGE SECTION === */}
                <div
                  className={`project-image-container relative w-full aspect-[16/10] bg-[var(--card-bg)] overflow-hidden ${index % 2 === 0 ? "initial-clip-left" : "initial-clip-right"
                    }`}
                >
                  <Image
                    src={project.projectImage || "/placeholder.svg"}
                    alt={project.projectName}
                    fill
                    className="project-image object-cover object-top"
                    style={{ transform: "scale(1.15)" }}
                  />
                  {/* Dark Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors duration-500" />
                </div>

                {/* === TEXT CONTENT SECTION === */}
                <div className="mt-6 flex flex-col items-start text-left">
                  {/* Category / Metadata */}
                  <span className="reveal-text text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 mb-2 font-orbitron">
                    {project.category
                      ? project.category.toUpperCase().replace(/\s*&\s*/g, " • ").split(/\s+/).join(" • ")
                      : "WEB • DESIGN • DEVELOPMENT • 3D"}
                  </span>

                  {/* Title */}
                  <h3 className="reveal-text text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tighter leading-tight group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors font-orbitron flex items-center mt-3">
                    <span className="inline-flex items-center justify-center transition-all duration-300 ease-out overflow-hidden w-8 opacity-100 translate-x-0 mr-2 lg:w-0 lg:opacity-0 lg:-translate-x-3 lg:mr-0 lg:group-hover:w-8 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 lg:group-hover:mr-2">
                      <MoveRight className="text-purple-500 dark:text-purple-400 flex-shrink-0 w-6 h-6 md:w-7 md:h-7" />
                    </span>
                    <span>
                      {project.projectName}
                    </span>
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* --- BOTTOM CALL TO ACTION --- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 w-full p-8 md:p-10 rounded-[32px] md:rounded-[40px] border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-[#0d0c18] flex flex-col md:flex-row gap-6 items-center justify-between"
          style={{
            boxShadow: "0 4px 20px rgba(0,0,0,0.015)",
          }}
        >
          <div className="flex items-center gap-5 w-full md:w-auto text-left font-inter">
            {/* Paper Plane Icon Circle */}
            <div className="w-14 h-14 rounded-full bg-purple-600/10 text-purple-600 dark:bg-purple-600/20 dark:text-purple-400 flex items-center justify-center flex-shrink-0">
              <svg
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-tight font-orbitron">
                Have a project in mind?
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                I&apos;m always open to discussing new opportunities and building amazing products.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto font-inter">
            <Link
              href="/resume"
              className="px-6 py-3 rounded-full border border-gray-300 dark:border-gray-800 text-gray-700 dark:text-gray-300 text-xs font-bold uppercase tracking-wider hover:bg-gray-50 dark:hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
            >
              View My Resume
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold tracking-wider uppercase transition-colors shadow-md shadow-purple-600/20 flex items-center justify-center gap-2"
            >
              Let&apos;s Work Together
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
