"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, FolderKanban } from "lucide-react";

interface SpotlightProject {
  _id: string;
  projectName: string;
  projectImage?: string;
  category?: string;
  technologies?: string[];
}

interface ProjectSpotlightDeckProps {
  projects: SpotlightProject[];
  isLoading: boolean;
  onOpenProject: (id: string) => void;
}

/**
 * Interactive 3D-stacked browser showcase deck displaying live featured projects
 * directly inside the Projects page Hero section.
 */
export default function ProjectSpotlightDeck({
  projects,
  isLoading,
  onOpenProject,
}: ProjectSpotlightDeckProps) {
  const featured = projects.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Keep activeIndex valid if data changes
  const safeIndex = featured.length > 0 ? activeIndex % featured.length : 0;
  const activeProject = featured[safeIndex];

  useEffect(() => {
    if (featured.length <= 1 || isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featured.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [featured.length, isPaused]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!featured.length) return;
    setActiveIndex((prev) => (prev - 1 + featured.length) % featured.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!featured.length) return;
    setActiveIndex((prev) => (prev + 1) % featured.length);
  };

  if (isLoading) {
    return (
      <div className="relative w-full max-w-[640px] mx-auto lg:ml-auto">
        <div className="rounded-[26px] border border-slate-200/80 dark:border-white/10 bg-white/90 dark:bg-[#0c0d18]/90 p-3 shadow-xl">
          <div className="h-9 rounded-t-2xl bg-slate-100 dark:bg-white/[0.04] mb-2 animate-pulse" />
          <div className="aspect-[16/10] w-full rounded-2xl bg-slate-200/70 dark:bg-white/[0.05] animate-pulse" />
          <div className="mt-3 flex items-center justify-between px-2 py-2">
            <div className="space-y-2 w-1/2">
              <div className="h-3 w-24 rounded bg-slate-200 dark:bg-white/[0.06] animate-pulse" />
              <div className="h-5 w-44 rounded bg-slate-200 dark:bg-white/[0.06] animate-pulse" />
            </div>
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-white/[0.06] animate-pulse" />
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-white/[0.06] animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!activeProject) return null;

  const slug = activeProject.projectName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full max-w-[640px] mx-auto lg:ml-auto select-none py-3 px-1 sm:px-3"
    >
      {/* Subtle Ambient Aura Behind Deck */}
      <div className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-purple-600/15 via-indigo-500/10 to-cyan-500/10 blur-2xl" />

      {/* Back Stacked Card 2 (Depth Layer) */}
      <div
        aria-hidden
        className="hidden sm:block absolute inset-x-7 top-1 bottom-5 rounded-[26px] border border-slate-200/70 dark:border-white/[0.06] bg-white/60 dark:bg-[#111324]/70 -rotate-2 translate-y-2 shadow-sm pointer-events-none"
      />

      {/* Back Stacked Card 1 (Mid Depth Layer) */}
      <div
        aria-hidden
        className="hidden sm:block absolute inset-x-4 top-2 bottom-4 rounded-[26px] border border-slate-200/80 dark:border-white/[0.08] bg-white/80 dark:bg-[#0f1020]/85 rotate-[1.4deg] translate-y-1 shadow-md pointer-events-none"
      />

      {/* Active Front Studio Showcase Browser Window */}
      <div
        onClick={() => onOpenProject(activeProject._id)}
        className="group relative z-10 rounded-[24px] sm:rounded-[28px] border border-slate-200/95 dark:border-white/[0.12] bg-white dark:bg-[#0b0c16] shadow-[0_26px_65px_-18px_rgba(15,23,42,0.16)] dark:shadow-[0_30px_80px_-18px_rgba(0,0,0,0.8)] overflow-hidden cursor-pointer transition-colors duration-300 hover:border-purple-500/50"
      >
        {/* Top Precision Gradient Accent */}
        <div className="h-[2px] w-full bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-400" />

        {/* Studio Browser Chrome Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-100 dark:border-white/[0.07] bg-slate-50/80 dark:bg-white/[0.02]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.08] text-[11px] font-mono text-slate-500 dark:text-slate-400 max-w-[220px] sm:max-w-[280px] truncate">
            <FolderKanban className="w-3 h-3 text-purple-500 flex-shrink-0" />
            <span className="truncate">projects/{slug || "showcase"}</span>
          </div>

          <span className="text-[11px] font-bold font-orbitron tabular-nums text-slate-500 dark:text-slate-400">
            {String(safeIndex + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
          </span>
        </div>

        {/* Live Project Preview Stage */}
        <div className="relative w-full aspect-[16/10] bg-slate-950 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject._id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={activeProject.projectImage || "/placeholder.svg"}
                alt={activeProject.projectName}
                fill
                priority
                sizes="(max-width: 1024px) 95vw, 620px"
                className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle Vignette + Floating Case Study Pill */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 border border-white/15 text-white text-[11px] font-bold tracking-wide font-space-grotesk shadow-lg group-hover:bg-purple-600 group-hover:border-purple-400 transition-colors duration-300">
            <span>Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>

        {/* Bottom Spotlight Metadata + Deck Controls */}
        <div className="px-4 sm:px-5 py-4 bg-white dark:bg-[#0b0c16] flex items-center justify-between gap-4">
          <div className="min-w-0 text-left">
            <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-purple-600 dark:text-purple-400 font-orbitron">
              {activeProject.category || "Featured Project"}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-space-grotesk truncate mt-0.5 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              {activeProject.projectName}
            </h3>
            {activeProject.technologies && activeProject.technologies.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {activeProject.technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-white/[0.08]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Prev / Next Controls */}
          {featured.length > 1 && (
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous featured project"
                className="w-9 h-9 rounded-full border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-white/[0.04] hover:bg-purple-600 hover:border-purple-600 hover:text-white text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next featured project"
                className="w-9 h-9 rounded-full border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-white/[0.04] hover:bg-purple-600 hover:border-purple-600 hover:text-white text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Clickable Slide Indicator Bar */}
        {featured.length > 1 && (
          <div className="flex gap-1.5 px-4 sm:px-5 pb-3.5">
            {featured.map((proj, idx) => (
              <button
                key={proj._id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(idx);
                }}
                aria-label={`Preview ${proj.projectName}`}
                className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === safeIndex
                    ? "flex-[2] bg-purple-600 dark:bg-purple-400"
                    : "flex-1 bg-slate-200 dark:bg-white/10 hover:bg-purple-400/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
