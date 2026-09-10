"use client";

import React, { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Sparkles, MoveRight } from "lucide-react";
import { Orbitron, Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAllProjectsQuery } from "../redux/features/projects/adminApi";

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

const Projects = () => {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { data: projects, isLoading } = useAllProjectsQuery([]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const image = card.querySelector(".project-image") as HTMLElement;
    if (!image) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPercent = (x / rect.width - 0.5) * 100;
    const yPercent = (y / rect.height - 0.5) * 100;

    const moveX = (xPercent / 50) * 8;
    const moveY = (yPercent / 50) * 8;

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
      duration: 0.8,
      ease: "power2.out",
    });
  };

  useLayoutEffect(() => {
    if (isLoading || !projects?.data || projects.data.length === 0) return;

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    const ctx = gsap.context(() => {
      // 1. Header Smooth Entrance
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      const projectItems = gsap.utils.toArray(".project-item-wrapper");
      const mm = gsap.matchMedia();

      // Mobile setup: width expands outward from the middle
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

      // Smooth card entrance fade & slide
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
  }, [projects, isLoading]);

  if (isLoading) return null;

  return (
    <section
      id="projects"
      ref={containerRef}
      className={`w-full py-28 md:py-40 px-2 sm:px-8 md:px-12 lg:px-16 2xl:px-20 relative overflow-hidden transition-colors duration-300 ${orbitron.className} ${orbitron.variable} ${inter.variable}`}
      style={{ backgroundColor: "var(--page-bg)" }}
    >
      <style jsx global>{`
        :root {
          --page-bg: #ffffff;
          --card-bg: #050505;
        }
        .dark {
          --page-bg: #020617;
          --card-bg: #050505;
        }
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

      {/* Ambient background glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-[#6c2bd9]/10 dark:bg-[#6c2bd9]/5 blur-[130px]" />
        <div className="absolute top-20 -left-20 w-[600px] h-[600px] rounded-full bg-[#4f46e5]/8 dark:bg-[#4f46e5]/4 blur-[110px]" />
        <div className="absolute bottom-40 left-1/3 w-[500px] h-[500px] rounded-full bg-[#9f5cff]/5 dark:bg-[#9f5cff]/3 blur-[120px]" />
      </div>

      <div className="w-full max-w-[1850px] 2xl:max-w-[1920px] mx-auto relative z-10">
        {/* SECTION HEADER */}
        <div
          ref={headerRef}
          className="mb-20 flex flex-col gap-2 items-center text-center px-2 md:px-0"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-[#6c2bd9] dark:text-purple-400 text-xs font-bold uppercase tracking-widest font-orbitron mb-2">
            <Sparkles className="w-3.5 h-3.5 text-purple-500" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white font-orbitron tracking-tight">
            Selected Works
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full mt-4" />
          <p className="text-gray-600 dark:text-zinc-400 font-sans text-sm md:text-base max-w-xl mt-3 leading-relaxed">
            Handcrafted digital experiences, scalable full-stack platforms, and
            award-winning interactive interfaces.
          </p>
        </div>

        {/* PROJECTS 2-COLUMN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 sm:gap-x-8 md:gap-x-10 lg:gap-x-12 gap-y-16 md:gap-y-24 pb-20">
          {projects?.data?.slice(0, 4).map((project: any, index: number) => {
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
                  className={`project-image-container relative w-full aspect-[16/10] bg-slate-900 dark:bg-black/60 border border-gray-200 dark:border-white/10 group-hover:border-purple-500/50 dark:group-hover:border-purple-500/50 transition-colors duration-300 overflow-hidden shadow-sm flex items-center justify-center ${
                    index % 2 === 0 ? "initial-clip-left" : "initial-clip-right"
                  }`}
                >
                  <Image
                    src={project.projectImage || "/placeholder.svg"}
                    alt={project.projectName}
                    fill
                    className="project-image object-contain object-center will-change-transform"
                    priority={index < 2}
                  />
                  {/* Subtle Dark Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors duration-500 pointer-events-none" />
                </div>

                {/* === TEXT CONTENT SECTION === */}
                <div className="mt-6 flex flex-col items-start text-left">
                  {/* Category / Metadata */}
                  <span className="reveal-text text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 mb-2 font-orbitron">
                    {project.category
                      ? project.category
                          .toUpperCase()
                          .replace(/\s*&\s*/g, " • ")
                          .split(/\s+/)
                          .join(" • ")
                      : "WEB • DESIGN • DEVELOPMENT • 3D"}
                  </span>

                  {/* Title with MoveRight arrow */}
                  <h3 className="reveal-text text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tighter leading-tight group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors font-orbitron flex items-center mt-3">
                    <span className="inline-flex items-center justify-center transition-all duration-300 ease-out overflow-hidden w-8 opacity-100 translate-x-0 mr-2 lg:w-0 lg:opacity-0 lg:-translate-x-3 lg:mr-0 lg:group-hover:w-8 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 lg:group-hover:mr-2">
                      <MoveRight className="text-purple-500 dark:text-purple-400 flex-shrink-0 w-6 h-6 md:w-7 md:h-7" />
                    </span>
                    <span>{project.projectName}</span>
                  </h3>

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

        {/* VIEW ALL PROJECTS BUTTON */}
        <div className="flex justify-center mt-6 md:mt-10">
          <Link
            href="/projects"
            className="group relative px-8 py-3 rounded-full border border-purple-500/60 hover:border-purple-400 bg-purple-500/10 hover:bg-purple-600 text-purple-600 dark:text-purple-300 hover:text-white dark:hover:text-white font-orbitron font-bold text-xs tracking-[0.15em] uppercase transition-all duration-300 flex items-center gap-2.5 cursor-pointer active:scale-95"
          >
            <span>View All Projects</span>
            <ArrowUpRight
              size={16}
              className="group-hover:rotate-45 transition-transform duration-300"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
