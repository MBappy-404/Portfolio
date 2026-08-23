"use client";
import React from "react";
import { motion } from "framer-motion";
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
    <div id="skills" data-dark-section="true" className="py-36 md:py-48 relative bg-[#020617] text-white overflow-hidden w-full">
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-purple-950/10 blur-[130px] animate-[pulse_10s_infinite]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-indigo-950/10 blur-[120px] animate-[pulse_12s_infinite_2s]" />
      </div>

      <div className="container mx-auto px-2 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-2 items-center text-center mb-24"
        >
          <span className="text-[#a78bfa] text-sm font-medium uppercase tracking-wider font-orbitron">
            My Expertise
          </span>
          <h2 className="text-4xl text-white md:text-5xl font-bold font-orbitron">
            Technical Proficiency
          </h2>
          <div className="w-16 h-1 bg-[#6c2bd9]/50 rounded-full mt-4" />
        </motion.div>
      </div>

      <ThreeDScrollTriggerContainer>
        {/* Row 1 - Frontend */}
        <ThreeDScrollTriggerRow baseVelocity={5} direction={1} className="py-2">

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-[#61DAFB]/10 border border-[#61DAFB]/40">
            <SiReact className="w-6 h-6 md:w-9 md:h-9 text-[#61DAFB]" />
            <span className="text-[#61DAFB] text-[10px] md:text-xs font-bold font-sans">React</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-gray-950/80 border border-gray-800/70">
            <SiNextdotjs className="w-6 h-6 md:w-9 md:h-9 text-white" />
            <span className="text-gray-200 text-[10px] md:text-xs font-bold font-sans">Next.js</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-[#38BDF8]/10 border border-[#38BDF8]/40">
            <SiTailwindcss className="w-6 h-6 md:w-9 md:h-9 text-[#38BDF8]" />
            <span className="text-[#38BDF8] text-[10px] md:text-xs font-bold font-sans">Tailwind</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-[#3178C6]/10 border border-[#3178C6]/40">
            <SiTypescript className="w-6 h-6 md:w-9 md:h-9 text-[#3178C6]" />
            <span className="text-[#3178C6] text-[10px] md:text-xs font-bold font-sans">TypeScript</span>
          </div>

        </ThreeDScrollTriggerRow>

        {/* Row 2 - Backend & DB */}
        <ThreeDScrollTriggerRow
          baseVelocity={3}
          direction={-1}
          className="py-6"
        >

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-[#68A063]/10 border border-[#68A063]/40">
            <SiNodedotjs className="w-6 h-6 md:w-9 md:h-9 text-[#68A063]" />
            <span className="text-[#68A063] text-[10px] md:text-xs font-bold font-sans">Node.js</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-gray-950/80 border border-gray-800/70">
            <SiExpress className="w-6 h-6 md:w-9 md:h-9 text-gray-200" />
            <span className="text-gray-200 text-[10px] md:text-xs font-bold font-sans">Express</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-[#47A248]/10 border border-[#47A248]/40">
            <SiMongodb className="w-6 h-6 md:w-9 md:h-9 text-[#47A248]" />
            <span className="text-[#47A248] text-[10px] md:text-xs font-bold font-sans">MongoDB</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-[#47A248]/10 border border-[#47A248]/40">
            <SiMongodb className="w-6 h-6 md:w-9 md:h-9 text-[#47A248] opacity-70" />
            <span className="text-[#47A248] text-[10px] md:text-xs font-bold font-sans">Mongoose</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-[#5A67D8]/10 border border-[#5A67D8]/40">
            <SiPrisma className="w-6 h-6 md:w-9 md:h-9 text-[#ffffff]" />
            <span className="text-white text-[10px] md:text-xs font-bold font-sans">Prisma</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-[#336791]/10 border border-[#336791]/40">
            <SiPostgresql className="w-6 h-6 md:w-9 md:h-9 text-[#336791]" />
            <span className="text-[#336791] text-[10px] md:text-xs font-bold font-sans">PostgreSQL</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-purple-900/20 border border-purple-800/40">
            <SiJsonwebtokens className="w-6 h-6 md:w-9 md:h-9 text-purple-400" />
            <span className="text-purple-400 text-[10px] md:text-xs font-bold font-sans">JWT</span>
          </div>

        </ThreeDScrollTriggerRow>

        {/* Row 3 - Tools */}
        <ThreeDScrollTriggerRow baseVelocity={6} direction={1} className="py-2">

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-gray-950/80 border border-gray-800/70">
            <SiGithub className="w-6 h-6 md:w-9 md:h-9 text-white" />
            <span className="text-gray-200 text-[10px] md:text-xs font-bold font-sans">GitHub</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-[#007ACC]/10 border border-[#007ACC]/40">
            <VscVscode className="w-6 h-6 md:w-9 md:h-9 text-[#007ACC]" />
            <span className="text-[#007ACC] text-[10px] md:text-xs font-bold font-sans">VS Code</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-gray-950/80 border border-gray-800/70">
            <SiVercel className="w-6 h-6 md:w-9 md:h-9 text-white" />
            <span className="text-gray-200 text-[10px] md:text-xs font-bold font-sans">Vercel</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-[#FF6C37]/10 border border-[#FF6C37]/40">
            <SiPostman className="w-6 h-6 md:w-9 md:h-9 text-[#FF6C37]" />
            <span className="text-[#FF6C37] text-[10px] md:text-xs font-bold font-sans">Postman</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 mx-5 justify-center w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-sm bg-[#F24E1E]/10 border border-[#F24E1E]/40">
            <SiFigma className="w-6 h-6 md:w-9 md:h-9 text-[#F24E1E]" />
            <span className="text-[#F24E1E] text-[10px] md:text-xs font-bold font-sans">Figma</span>
          </div>

        </ThreeDScrollTriggerRow>
      </ThreeDScrollTriggerContainer>
    </div>
  );
};

export default MarqueSkills;
