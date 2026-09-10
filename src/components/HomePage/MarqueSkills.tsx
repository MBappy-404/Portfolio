"use client";
import React from "react";
import { motion } from "framer-motion";
import { MaskText } from "../MaskText";
import { Code2 } from "lucide-react";
import {
  ThreeDScrollTriggerContainer,
  ThreeDScrollTriggerRow,
} from "./test/MarqueOnScroll";
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPrisma,
  SiPostgresql,
  SiJsonwebtokens,
  SiGithub,
  SiVercel,
  SiPostman,
  SiFigma
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const MarqueSkills = () => {
  return (
    <div id="skills" data-dark-section="true" className="py-16 sm:py-24 md:py-48 relative bg-[#020617] text-white overflow-hidden w-full">
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-purple-950/10 blur-[130px] animate-[pulse_10s_infinite]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-indigo-950/10 blur-[120px] animate-[pulse_12s_infinite_2s]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col gap-2 items-center text-center mb-10 sm:mb-16 md:mb-24">
          <div className="overflow-hidden">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-[#a78bfa] text-xs font-bold uppercase tracking-widest font-space-grotesk">
              <Code2 className="w-3.5 h-3.5 text-purple-400" />
              <span>My Expertise</span>
            </div>
          </div>
          <MaskText
            phrases={["Technical Proficiency"]}
            tag="h2"
            lineClassName="text-3xl sm:text-4xl text-white md:text-5xl font-bold font-space-grotesk text-center"
            delay={0.05}
          />
          <div className="w-16 h-1 bg-[#6c2bd9]/50 rounded-full mt-3 sm:mt-4" />
        </div>
      </div>

      <ThreeDScrollTriggerContainer>
        {/* Row 1 - Frontend */}
        <ThreeDScrollTriggerRow baseVelocity={5} direction={1} className="py-1 md:py-2">

          {/* React */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(97,218,251,0.15)] bg-[#61DAFB]/15 border border-[#61DAFB]/50">
            <SiReact className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-[#61DAFB]" />
            <span className="text-[#61DAFB] text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">React</span>
          </div>

          {/* Next.js - Clean Bright Luminous Contrast */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(255,255,255,0.15)] bg-white/[0.12] border border-white/40">
            <SiNextdotjs className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]" />
            <span className="text-white text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">Next.js</span>
          </div>

          {/* Tailwind */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(56,189,248,0.15)] bg-[#38BDF8]/15 border border-[#38BDF8]/50">
            <SiTailwindcss className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-[#38BDF8]" />
            <span className="text-[#38BDF8] text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">Tailwind</span>
          </div>

          {/* TypeScript */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(49,120,198,0.15)] bg-[#3178C6]/15 border border-[#3178C6]/50">
            <SiTypescript className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-[#38BDF8]" />
            <span className="text-[#38BDF8] text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">TypeScript</span>
          </div>

        </ThreeDScrollTriggerRow>

        {/* Row 2 - Backend & DB */}
        <ThreeDScrollTriggerRow
          baseVelocity={3}
          direction={-1}
          className="py-2.5 sm:py-4 md:py-6"
        >

          {/* Node.js */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(104,160,99,0.15)] bg-[#68A063]/15 border border-[#68A063]/50">
            <SiNodedotjs className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-[#68A063]" />
            <span className="text-[#68A063] text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">Node.js</span>
          </div>

          {/* Express - Warm Golden Highlight */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(245,158,11,0.15)] bg-amber-500/15 border border-amber-500/50">
            <SiExpress className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-amber-400" />
            <span className="text-amber-300 text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">Express</span>
          </div>

          {/* MongoDB */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(71,162,72,0.15)] bg-[#47A248]/15 border border-[#47A248]/50">
            <SiMongodb className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-[#47A248]" />
            <span className="text-[#47A248] text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">MongoDB</span>
          </div>

          {/* Mongoose - Distinct Rose/Coral Highlight */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(244,63,94,0.18)] bg-rose-500/15 border border-rose-500/50">
            <SiMongodb className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-rose-400" />
            <span className="text-rose-300 text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">Mongoose</span>
          </div>

          {/* Prisma - Vibrant Teal Highlight */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(45,212,191,0.18)] bg-teal-500/15 border border-teal-400/50">
            <SiPrisma className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-teal-300" />
            <span className="text-teal-200 text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">Prisma</span>
          </div>

          {/* PostgreSQL - Bright Luminous Blue */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(75,156,211,0.18)] bg-[#336791]/25 border border-[#4B9CD3]/60">
            <SiPostgresql className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-[#60A5FA]" />
            <span className="text-[#93C5FD] text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">PostgreSQL</span>
          </div>

          {/* JWT - Vibrant Magenta/Pink Highlight */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(236,72,153,0.18)] bg-pink-500/15 border border-pink-500/50">
            <SiJsonwebtokens className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-pink-400" />
            <span className="text-pink-300 text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">JWT</span>
          </div>

        </ThreeDScrollTriggerRow>

        {/* Row 3 - Tools */}
        <ThreeDScrollTriggerRow baseVelocity={6} direction={1} className="py-1 md:py-2">

          {/* GitHub - Sleek Bright Platinum Border */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(255,255,255,0.12)] bg-slate-800/70 border border-slate-500/60">
            <SiGithub className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.3)]" />
            <span className="text-slate-100 text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">GitHub</span>
          </div>

          {/* VS Code */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(0,122,204,0.18)] bg-[#007ACC]/15 border border-[#007ACC]/50">
            <VscVscode className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-[#38BDF8]" />
            <span className="text-[#38BDF8] text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">VS Code</span>
          </div>

          {/* Vercel - Clean Bright Contrast */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(255,255,255,0.15)] bg-white/[0.12] border border-white/40">
            <SiVercel className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]" />
            <span className="text-white text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">Vercel</span>
          </div>

          {/* Postman */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(255,108,55,0.18)] bg-[#FF6C37]/15 border border-[#FF6C37]/50">
            <SiPostman className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-[#FF6C37]" />
            <span className="text-[#FF6C37] text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">Postman</span>
          </div>

          {/* Figma */}
          <div className="flex flex-col items-center gap-1 md:gap-1.5 mx-2.5 sm:mx-3.5 md:mx-5 justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-[0_0_15px_rgba(242,78,30,0.18)] bg-[#F24E1E]/15 border border-[#F24E1E]/50">
            <SiFigma className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-[#F24E1E]" />
            <span className="text-[#F24E1E] text-[9px] sm:text-[10px] md:text-xs font-bold font-sans">Figma</span>
          </div>

        </ThreeDScrollTriggerRow>
      </ThreeDScrollTriggerContainer>
    </div>
  );
};

export default MarqueSkills;
