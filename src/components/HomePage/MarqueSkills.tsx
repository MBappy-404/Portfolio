"use client";
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MaskText } from "../MaskText";
import { Code2 } from "lucide-react";
import LaserFlow from "../LaserFlow";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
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
  SiFigma,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

interface SkillBadgeItem {
  name: string;
  icon: React.ReactNode;
  tileClass: string;
  labelClass: string;
}

const FRONTEND_SKILLS: SkillBadgeItem[] = [
  {
    name: "React",
    icon: <SiReact className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-[#61DAFB]" />,
    tileClass: "bg-[#61DAFB]/10 border-[#61DAFB]/35 hover:border-[#61DAFB]/75 hover:bg-[#61DAFB]/15",
    labelClass: "text-[#7DE2FC]",
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />,
    tileClass: "bg-white/[0.07] border-white/25 hover:border-white/60 hover:bg-white/[0.12]",
    labelClass: "text-white",
  },
  {
    name: "Tailwind",
    icon: <SiTailwindcss className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-[#38BDF8]" />,
    tileClass: "bg-[#38BDF8]/10 border-[#38BDF8]/35 hover:border-[#38BDF8]/75 hover:bg-[#38BDF8]/15",
    labelClass: "text-[#7DD3FC]",
  },
  {
    name: "TypeScript",
    icon: <SiTypescript className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-[#3B82F6]" />,
    tileClass: "bg-[#3178C6]/12 border-[#3B82F6]/35 hover:border-[#60A5FA]/75 hover:bg-[#3178C6]/20",
    labelClass: "text-[#93C5FD]",
  },
];

const BACKEND_SKILLS: SkillBadgeItem[] = [
  {
    name: "Node.js",
    icon: <SiNodedotjs className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-[#68A063]" />,
    tileClass: "bg-[#68A063]/12 border-[#68A063]/35 hover:border-[#86C77E]/75 hover:bg-[#68A063]/20",
    labelClass: "text-[#86C77E]",
  },
  {
    name: "Express",
    icon: <SiExpress className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-amber-400" />,
    tileClass: "bg-amber-500/10 border-amber-500/35 hover:border-amber-400/75 hover:bg-amber-500/15",
    labelClass: "text-amber-300",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-[#47A248]" />,
    tileClass: "bg-[#47A248]/12 border-[#47A248]/35 hover:border-[#63C764]/75 hover:bg-[#47A248]/20",
    labelClass: "text-[#6EE770]",
  },
  {
    name: "Mongoose",
    icon: <SiMongodb className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-rose-400" />,
    tileClass: "bg-rose-500/10 border-rose-500/35 hover:border-rose-400/75 hover:bg-rose-500/15",
    labelClass: "text-rose-300",
  },
  {
    name: "Prisma",
    icon: <SiPrisma className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-teal-300" />,
    tileClass: "bg-teal-500/10 border-teal-400/35 hover:border-teal-300/75 hover:bg-teal-500/15",
    labelClass: "text-teal-200",
  },
  {
    name: "PostgreSQL",
    icon: <SiPostgresql className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-[#60A5FA]" />,
    tileClass: "bg-[#336791]/20 border-[#4B9CD3]/40 hover:border-[#60A5FA]/80 hover:bg-[#336791]/30",
    labelClass: "text-[#93C5FD]",
  },
  {
    name: "JWT",
    icon: <SiJsonwebtokens className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-pink-400" />,
    tileClass: "bg-pink-500/10 border-pink-500/35 hover:border-pink-400/75 hover:bg-pink-500/15",
    labelClass: "text-pink-300",
  },
];

const TOOL_SKILLS: SkillBadgeItem[] = [
  {
    name: "GitHub",
    icon: <SiGithub className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />,
    tileClass: "bg-slate-800/60 border-slate-500/40 hover:border-slate-300/75 hover:bg-slate-700/60",
    labelClass: "text-slate-100",
  },
  {
    name: "VS Code",
    icon: <VscVscode className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-[#38BDF8]" />,
    tileClass: "bg-[#007ACC]/12 border-[#007ACC]/40 hover:border-[#38BDF8]/75 hover:bg-[#007ACC]/20",
    labelClass: "text-[#7DD3FC]",
  },
  {
    name: "Vercel",
    icon: <SiVercel className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />,
    tileClass: "bg-white/[0.07] border-white/25 hover:border-white/60 hover:bg-white/[0.12]",
    labelClass: "text-white",
  },
  {
    name: "Postman",
    icon: <SiPostman className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-[#FF6C37]" />,
    tileClass: "bg-[#FF6C37]/10 border-[#FF6C37]/35 hover:border-[#FF8A5C]/75 hover:bg-[#FF6C37]/18",
    labelClass: "text-[#FFA07A]",
  },
  {
    name: "Figma",
    icon: <SiFigma className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-[#F24E1E]" />,
    tileClass: "bg-[#F24E1E]/10 border-[#F24E1E]/35 hover:border-[#F87171]/75 hover:bg-[#F24E1E]/18",
    labelClass: "text-[#FCA5A5]",
  },
];

function SkillTile({ item }: { item: SkillBadgeItem }) {
  return (
    <div
      className={`group/tile flex flex-col items-center justify-center gap-1 md:gap-1.5 mx-2 sm:mx-3 md:mx-4 w-[72px] h-[72px] sm:w-[88px] sm:h-[88px] md:w-[108px] md:h-[108px] rounded-2xl border transition-colors duration-200 ${item.tileClass}`}
    >
      <div className="transition-transform duration-200 group-hover/tile:scale-110">
        {item.icon}
      </div>
      <span
        className={`text-[9px] sm:text-[10px] md:text-xs font-semibold font-sans tracking-wide ${item.labelClass}`}
      >
        {item.name}
      </span>
    </div>
  );
}

const MarqueSkills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const topRimRef = useRef<HTMLDivElement>(null);
  const laserProgressRef = useRef(0);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card) return;

    const ctx = gsap.context(() => {
      // Smooth continuous scroll-linked choreography:
      // 0.00 -> 0.56: Laser beam plunges straight from Experience seam onto card top-center
      // 0.52 -> 1.00: Impact flare splashes -> concave curve rails peel outward -> glowing rim wraps rounded corners!
      const applyCardSpread = (p: number) => {
        const spreadT = Math.min(1, Math.max(0, (p - 0.50) / 0.50));
        if (topRimRef.current) {
          topRimRef.current.style.opacity = String(Math.min(1, spreadT * 1.35));
          const pct = Math.round(12 + spreadT * 90);
          const mask = `radial-gradient(ellipse ${pct}% 62% at 50% 0%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 55%, transparent 92%)`;
          topRimRef.current.style.maskImage = mask;
          topRimRef.current.style.webkitMaskImage = mask;
        }
      };

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top 55%",
        end: () => {
          const sTop = section.getBoundingClientRect().top;
          const cTop = card.getBoundingClientRect().top;
          const distance = Math.max(400, Math.round((cTop - sTop) * 1.7));
          return `+=${distance}`;
        },
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          laserProgressRef.current = self.progress;
          applyCardSpread(self.progress);
        },
      });

      // Initialize exact state matching current scroll position
      laserProgressRef.current = st.progress;
      applyCardSpread(st.progress);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      data-dark-section="true"
      className="relative w-full bg-[#06060a] text-white overflow-hidden pt-44 sm:pt-56 md:pt-72 pb-16 sm:pb-24 md:pb-32 px-3 sm:px-6 lg:px-8"
    >
      {/* Seamless Top Edge (Zero darkening overlay so LaserFlow glows cleanly right from y=0!) */}

      {/* Subtle Feathered Ambient Depth Backdrop (starts dark at y=0 so the seam matches Experience cleanly) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 65% 42% at 50% 24%, rgba(79,91,255,0.18) 0%, rgba(56,71,255,0.05) 48%, transparent 78%)",
        }}
      />

      {/* Subtle Top Grid Texture faded around the laser beam drop zone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[55%] opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(129,140,248,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(129,140,248,0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 60% 85% at 50% 10%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.35) 55%, transparent 90%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 85% at 50% 10%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.35) 55%, transparent 90%)",
        }}
      />

      {/* ── VOLUMETRIC LASER FLOW LAYER (Drops straight from top seam onto card center) ── */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        aria-hidden="true"
      >
        <LaserFlow
          surfaceRef={cardRef}
          progressRef={laserProgressRef}
          beamPosition={0.5}
          color="#4f5bff"
          intensity={1.7}
          beamWidth={1.75}
          flare={1.65}
          spread={1.6}
          spill={1.1}
          fog={0.26}
          dust={1.6}
          mouseInteraction={true}
          intro={false}
          theme="dark"
        />
      </div>

      {/* ── CENTERED LASER-POWERED SKILLS CARD ── */}
      <div className="relative z-[1] w-full max-w-[1480px] 2xl:max-w-[1600px] mx-auto">
        <div
          ref={cardRef}
          className="relative w-full rounded-[28px] sm:rounded-[36px] bg-[#0b0b10] border border-white/[0.08] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
        >
          {/* True rounded-corner bevel highlight ring (hugs the exact 28px/36px curved corners!) */}
          <div
            ref={topRimRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[36px] border border-[#818cf8]/55 opacity-0 transition-opacity duration-200"
            style={{
              maskImage:
                "radial-gradient(ellipse 88% 58% at 50% 0%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 45%, transparent 82%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 88% 58% at 50% 0%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 45%, transparent 82%)",
            }}
          />

          {/* Card Header */}
          <div className="relative z-10 flex flex-col gap-2.5 items-center text-center pt-10 sm:pt-14 md:pt-16 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-8">
            <div className="overflow-hidden">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-300 text-[11px] sm:text-xs font-bold uppercase tracking-widest font-space-grotesk">
                <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                <span>My Expertise</span>
              </div>
            </div>
            <MaskText
              phrases={["Technical Proficiency"]}
              tag="h2"
              lineClassName="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-space-grotesk tracking-tight text-center"
              delay={0.05}
            />
            <p className="text-xs sm:text-sm md:text-base text-zinc-400 font-sans max-w-xl leading-relaxed mt-1">
              Modern frameworks, scalable backends, and developer tooling powering every project I build.
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-indigo-500/40 via-[#6366f1] to-indigo-500/40 rounded-full mt-2" />
          </div>

          {/* Skills Marquee Container with Smooth Edge Fade Masks */}
          <div
            className="relative z-10 w-full pb-10 sm:pb-14 md:pb-16"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
            }}
          >
            <ThreeDScrollTriggerContainer className="space-y-4 sm:space-y-5 md:space-y-6">
              {/* Row 1 - Frontend */}
              <div>
                <div className="flex items-center justify-center gap-2 mb-2.5">
                  <span className="h-px w-6 bg-sky-400/30" />
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-sky-300/75 font-space-grotesk">
                    Frontend
                  </span>
                  <span className="h-px w-6 bg-sky-400/30" />
                </div>
                <ThreeDScrollTriggerRow baseVelocity={4.5} direction={1} className="py-1">
                  {FRONTEND_SKILLS.map((item) => (
                    <SkillTile key={item.name} item={item} />
                  ))}
                </ThreeDScrollTriggerRow>
              </div>

              {/* Row 2 - Backend & DB */}
              <div>
                <div className="flex items-center justify-center gap-2 mb-2.5">
                  <span className="h-px w-6 bg-indigo-400/30" />
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-indigo-300/75 font-space-grotesk">
                    Backend & Database
                  </span>
                  <span className="h-px w-6 bg-indigo-400/30" />
                </div>
                <ThreeDScrollTriggerRow baseVelocity={3} direction={-1} className="py-1">
                  {BACKEND_SKILLS.map((item) => (
                    <SkillTile key={item.name} item={item} />
                  ))}
                </ThreeDScrollTriggerRow>
              </div>

              {/* Row 3 - Tools */}
              <div>
                <div className="flex items-center justify-center gap-2 mb-2.5">
                  <span className="h-px w-6 bg-slate-400/30" />
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-slate-300/75 font-space-grotesk">
                    Tools & Workflow
                  </span>
                  <span className="h-px w-6 bg-slate-400/30" />
                </div>
                <ThreeDScrollTriggerRow baseVelocity={5} direction={1} className="py-1">
                  {TOOL_SKILLS.map((item) => (
                    <SkillTile key={item.name} item={item} />
                  ))}
                </ThreeDScrollTriggerRow>
              </div>
            </ThreeDScrollTriggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarqueSkills;
