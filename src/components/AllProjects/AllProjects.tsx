"use client";
import React, { useRef, useLayoutEffect, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Sparkles,
  Layers,
  MoveRight,
  Search,
  X,
  Briefcase,
  Zap,
  Users,
  Star,
  ExternalLink,
  Code2,
} from "lucide-react";
import { Orbitron, Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAllProjectsQuery } from "../redux/features/projects/adminApi";
import { motion } from "framer-motion";
import { MaskText } from "../MaskText";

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
    <div className="relative w-full max-w-[540px] aspect-[4/3] flex items-center justify-center select-none">
      {/* Decorative dots in background */}
      <div className="absolute right-2 top-2 w-24 h-24 grid grid-cols-4 gap-2 opacity-15">
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400"
          />
        ))}
      </div>
      <div className="absolute left-2 bottom-2 w-24 h-24 grid grid-cols-4 gap-2 opacity-15">
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400"
          />
        ))}
      </div>

      {/* Floating subtle halo glow */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-purple-500/10 via-indigo-500/10 to-blue-500/10 blur-2xl pointer-events-none" />

      <Image
        src="/projects_mockup.png"
        alt="Laptop Mockup Illustration"
        width={540}
        height={405}
        className="object-contain filter drop-shadow-[0_20px_40px_rgba(108,43,217,0.12)] relative z-10 transition-transform duration-500 hover:scale-[1.02]"
        priority
      />
    </div>
  );
};

/* ─── Noise texture SVG ───────────────────────────────── */
const NoiseBg = () => (
  <svg
    className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.02] dark:opacity-[0.04]"
    aria-hidden
  >
    <filter id="noise">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.65"
        numOctaves="3"
        stitchTiles="stitch"
      />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noise)" />
  </svg>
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
      duration: 0.5,
      ease: "power2.out",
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
      ease: "power2.out",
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

  // Dynamic filter categories logic with counts
  const categoriesWithCounts = useMemo(() => {
    const projectList = projects?.data || [];
    const counts: Record<string, number> = { "All Projects": projectList.length };

    projectList.forEach((project: any) => {
      const cat = project.category
        ? capitalizeCategory(project.category)
        : "General";
      counts[cat] = (counts[cat] || 0) + 1;
    });

    return counts;
  }, [projects?.data]);

  const categories = useMemo(() => {
    return Object.keys(categoriesWithCounts);
  }, [categoriesWithCounts]);

  // Combined Search & Category filter logic
  const filteredProjects = useMemo(() => {
    if (!projects?.data) return [];
    return projects.data.filter((project: any) => {
      const categoryName = capitalizeCategory(
        project.category || "General"
      );
      const matchesCategory =
        activeFilter === "All Projects" ||
        activeFilter === "All" ||
        categoryName.toLowerCase() === activeFilter.toLowerCase();
      const matchesSearch =
        project.projectName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.category?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [projects?.data, activeFilter, searchQuery]);

  // Dynamic stats calculation
  const stats = useMemo(() => {
    const totalCount = projects?.data?.length || 0;
    const featuredCount =
      projects?.data?.filter((p: any) => p.featured).length || 5;
    return {
      total: totalCount > 0 ? `${totalCount}+` : "15+",
      featured: featuredCount > 0 ? featuredCount : 5,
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
              { clipPath: "inset(0% 12% 0% 12% round 24px)" },
              {
                clipPath: "inset(0% 0% 0% 0% round 24px)",
                duration: 0.85,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: item,
                  start: "top 85%",
                  toggleActions: "play none none none",
                  once: true,
                },
              }
            );
          }
        });
      });

      // Desktop setup: width expands outward from the middle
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
                  : "inset(0% 24% 0% 0% round 32px)",
              },
              {
                clipPath: "inset(0% 0% 0% 0% round 32px)",
                duration: 0.85,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: item,
                  start: "top 85%",
                  toggleActions: "play none none none",
                  once: true,
                },
              }
            );
          }
        });
      });

      // Smooth card entrance
      projectItems.forEach((item: any) => {
        gsap.fromTo(
          item,
          {
            opacity: 0,
            y: 35,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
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
      className={`min-h-screen w-full py-28 md:py-36 px-2  md:px-6 relative overflow-hidden transition-colors duration-300 bg-[#F8F9FA] dark:bg-[#06060c] font-sans ${orbitron.variable} ${inter.variable}`}
    >
      <style jsx global>{`
        .project-image-container {
          will-change: clip-path;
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
      <NoiseBg />

      {/* Ambient gradient glow blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-0">
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-purple-600/10 dark:bg-purple-600/15 blur-[140px]" />
        <div className="absolute top-20 -left-20 w-[600px] h-[600px] rounded-full bg-indigo-600/8 dark:bg-indigo-600/10 blur-[130px]" />
        <div className="absolute bottom-40 left-1/3 w-[500px] h-[500px] rounded-full bg-blue-600/8 dark:bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="w-full max-w-[1700px] mx-auto  relative z-10">
        {/* --- HERO SECTION --- */}
        <div className="mb-20 md:mb-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column (Content) */}
          <div className="lg:col-span-6 flex flex-col items-start text-left gap-6">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/25 bg-purple-500/10 dark:bg-purple-500/15 backdrop-blur-md">
              <Sparkles size={14} className="text-purple-600 dark:text-purple-400 animate-pulse" />
              <span className="text-xs font-bold tracking-[0.25em] text-purple-700 dark:text-purple-300 uppercase font-orbitron">
                Featured Work
              </span>
              {projects?.data?.length > 0 && (
                <span className="ml-1 text-[11px] font-semibold text-purple-600/80 dark:text-purple-400/80">
                  ✦ {projects.data.length} Projects
                </span>
              )}
            </div>

            {/* Headline */}
            <MaskText
              phrases={["Things I've", "Built."]}
              tag="h1"
              lineClassName="text-5xl sm:text-6xl md:text-7xl font-black text-slate-900 dark:text-white uppercase tracking-tight leading-[0.95] font-space-grotesk"
              delay={0.05}
            />

            {/* Subline */}
            <MaskText
              phrases={[
                "A curated collection of full-stack web applications, interactive",
                "interfaces, and architectural solutions built with modern technology.",
              ]}
              tag="p"
              lineClassName="text-slate-600 dark:text-slate-400 text-base md:text-lg max-w-lg leading-relaxed font-sans font-normal"
              delay={0.18}
            />

            {/* Dynamic Counters Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 w-full mt-3 font-sans">
              {/* Stat 1: Total Projects */}
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/80 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/[0.08] shadow-sm backdrop-blur-sm">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300 flex items-center justify-center flex-shrink-0">
                  <Briefcase size={18} />
                </div>
                <div>
                  <div className="text-lg font-black text-slate-900 dark:text-white leading-tight font-orbitron">
                    {stats.total}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                    Projects
                  </div>
                </div>
              </div>

              {/* Stat 2: Experience Years */}
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/80 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/[0.08] shadow-sm backdrop-blur-sm">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300 flex items-center justify-center flex-shrink-0">
                  <Zap size={18} />
                </div>
                <div>
                  <div className="text-lg font-black text-slate-900 dark:text-white leading-tight font-orbitron">
                    2.5+
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                    Years Exp
                  </div>
                </div>
              </div>

              {/* Stat 3: Users Impacted */}
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/80 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/[0.08] shadow-sm backdrop-blur-sm">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300 flex items-center justify-center flex-shrink-0">
                  <Users size={18} />
                </div>
                <div>
                  <div className="text-lg font-black text-slate-900 dark:text-white leading-tight font-orbitron">
                    10K+
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                    Users
                  </div>
                </div>
              </div>

              {/* Stat 4: Featured */}
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/80 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/[0.08] shadow-sm backdrop-blur-sm">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300 flex items-center justify-center flex-shrink-0">
                  <Star size={18} />
                </div>
                <div>
                  <div className="text-lg font-black text-slate-900 dark:text-white leading-tight font-orbitron">
                    {stats.featured}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                    Featured
                  </div>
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
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-14 pt-6 border-t border-slate-200 dark:border-white/[0.08] w-full">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 items-center font-orbitron">
            {categories.map((category) => {
              const isSelected = activeFilter === category;
              const count = categoriesWithCounts[category] || 0;

              return (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer transition-all duration-300 flex items-center gap-2 ${isSelected
                    ? "bg-purple-600 text-white shadow-md shadow-purple-600/25"
                    : "bg-white/80 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-200/90 dark:border-white/[0.08] hover:bg-slate-50 dark:hover:bg-white/[0.08]"
                    }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${isSelected
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 dark:bg-white/[0.08] text-slate-500 dark:text-slate-400"
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80 font-sans">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search projects by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 rounded-full border border-slate-200/90 dark:border-white/[0.08] bg-white/90 dark:bg-white/[0.04] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 shadow-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* --- LOADING SKELETON --- */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 pb-20">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col gap-6">
                <div className="w-full aspect-[16/10] bg-slate-200/70 dark:bg-white/[0.04] rounded-[24px] sm:rounded-[32px] animate-pulse border border-slate-200 dark:border-white/5" />
                <div className="h-4 w-1/3 bg-slate-200 dark:bg-white/[0.04] rounded animate-pulse" />
                <div className="h-8 w-2/3 bg-slate-200 dark:bg-white/[0.04] rounded animate-pulse" />
              </div>
            ))}
          </div>
        )}

        {/* --- NO RESULTS --- */}
        {!isLoading && filteredProjects.length === 0 && (
          <div className="col-span-full py-20 px-2 text-center rounded-[32px] border border-dashed border-slate-200 dark:border-white/10 bg-white/40 dark:bg-white/[0.02] mb-20">
            <div className="w-14 h-14 mx-auto rounded-full bg-purple-500/10 text-purple-600 flex items-center justify-center mb-4">
              <Search size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-space-grotesk">
              No projects found
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto font-sans font-normal">
              We couldn&apos;t find any projects matching &ldquo;{searchQuery || activeFilter}&rdquo;. Try adjusting your search query or reset filters.
            </p>
            <button
              onClick={() => {
                setActiveFilter("All Projects");
                setSearchQuery("");
              }}
              className="mt-5 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-600 text-white hover:bg-purple-700 shadow-sm transition-colors cursor-pointer font-orbitron"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* --- PROJECTS LIST GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-16 md:gap-x-10 md:gap-y-24 pb-24">
          {filteredProjects.map((project: any, index: number) => {
            return (
              <div
                key={project._id}
                className="project-item-wrapper flex flex-col group cursor-pointer"
                onClick={() => router.push(`/projects/${project._id}`)}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                {/* === IMAGE CONTAINER (Expands width from middle, Full Image Display) === */}
                <div
                  className={`project-image-container relative w-full aspect-[16/10] bg-slate-900 dark:bg-black/60 overflow-hidden shadow-sm border border-gray-200 dark:border-white/10 group-hover:border-purple-500/50 dark:group-hover:border-purple-500/50 transition-colors duration-300 flex items-center justify-center ${
                    index % 2 === 0 ? "initial-clip-left" : "initial-clip-right"
                  }`}
                  style={{
                    clipPath:
                      typeof window !== "undefined" && window.innerWidth >= 768
                        ? index % 2 === 0
                          ? "inset(0% 0% 0% 24% round 32px)"
                          : "inset(0% 24% 0% 0% round 32px)"
                        : "inset(0% 12% 0% 12% round 24px)",
                  }}
                >
                  <Image
                    src={project.projectImage || "/placeholder.svg"}
                    alt={project.projectName}
                    fill
                    className="project-image object-contain object-center will-change-transform"
                  />
                  {/* Subtle Dark Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors duration-500 pointer-events-none" />
                </div>

                {/* === TEXT CONTENT SECTION === */}
                <div className="mt-6 flex flex-col items-start text-left">
                  {/* Category / Metadata */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-purple-600 dark:text-purple-400 font-orbitron">
                      {project.category
                        ? project.category.toUpperCase().replace(/\s*&\s*/g, " • ").split(/\s+/).join(" • ")
                        : "WEB • DESIGN • DEVELOPMENT"}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight leading-tight group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors font-space-grotesk flex items-center mt-1">
                    <span className="inline-flex items-center justify-center transition-all duration-300 ease-out overflow-hidden w-8 opacity-100 translate-x-0 mr-2 lg:w-0 lg:opacity-0 lg:-translate-x-3 lg:mr-0 lg:group-hover:w-8 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 lg:group-hover:mr-2">
                      <MoveRight className="text-purple-500 dark:text-purple-400 flex-shrink-0 w-6 h-6 md:w-7 md:h-7" />
                    </span>
                    <span>{project.projectName}</span>
                  </h3>

                  {/* Brief snippet if present */}
                  {project.description && (
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed font-sans font-normal">
                      {project.description.replace(/<[^>]*>/g, "").slice(0, 130)}...
                    </p>
                  )}

                  {/* Tech Stack Badges */}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3.5">
                      {project.technologies.slice(0, 4).map((tech: string) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 font-sans"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-600 dark:text-purple-400 font-sans">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* --- BOTTOM CALL TO ACTION --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-8 w-full p-8 sm:p-10 md:p-12 rounded-[32px] md:rounded-[40px] border border-gray-200 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0b16]/95 backdrop-blur-md flex flex-col lg:flex-row gap-8 items-center justify-between shadow-sm hover:border-purple-500/40 transition-colors duration-300"
        >
          <div className="flex items-center gap-5 w-full lg:w-auto text-left font-sans">
            {/* Paper Plane Icon Circle */}
            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300 flex items-center justify-center flex-shrink-0">
              <svg
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight font-space-grotesk">
                Have a project in mind?
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 font-sans font-normal">
                I&apos;m always open to discussing new opportunities, collaborations, and engineering challenges.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full lg:w-auto font-sans">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold tracking-wider uppercase transition-colors shadow-md shadow-purple-600/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
