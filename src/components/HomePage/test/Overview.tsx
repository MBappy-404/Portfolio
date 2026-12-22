"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTransform, useScroll, useSpring, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Orbitron, Inter } from "next/font/google";
import { MaskText } from "@/components/MaskText";
import { Layers } from "lucide-react";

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

const images = [
  "1.jpg",
  "2.jpg",
  "3.jpg",
  "4.jpg",
  "5.jpg",
  "6.jpg",
  "7.jpg",
  "8.jpg",
  "9.jpg",
  "10.jpg",
  "11.jpg",
  "12.jpg",
];

export default function OverView() {
  const gallery = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  const { scrollYProgress } = useScroll({
    target: gallery,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    restDelta: 0.001,
  });

  const { height } = dimension;

  const y = useTransform(scrollYProgress, [0, 1], [0, height * 2]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, height * 3.3]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, height * 1.25]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, height * 3]);

  useEffect(() => {
    const resize = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", resize);
    resize();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !mainRef.current || !titleRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop Animation (>= 768px)
      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          mainRef.current,
          { clipPath: "inset(15% 15% 15% 15% round 40px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "expo.in",
            scrollTrigger: {
              trigger: mainRef.current,
              start: "top 80%",
              end: "top 20%",
              scrub: 0.3,
            }
          }
        );

        // Push title upward as gallery expands
        gsap.to(titleRef.current, {
          y: -150,
          opacity: 0,
          ease: "expo.in",
          scrollTrigger: {
            trigger: mainRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: 0.3,
          }
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className={`hidden md:block overview-wrapper ${inter.variable}`}>
      {/* Title & Subtitle */}
      <div ref={titleRef} className="pt-20 md:pt-60 lg:pt-72 pb-0 px-6 flex flex-col gap-2 items-center text-center relative z-10">
        <div className="overflow-hidden">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-[#6c2bd9] dark:text-purple-400 text-xs font-bold uppercase tracking-widest font-space-grotesk">
            <Layers className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span>Work Overview</span>
          </div>
        </div>
        <MaskText
          phrases={["Some of my works"]}
          tag="h2"
          lineClassName="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white font-space-grotesk text-center"
          delay={0.05}
        />
        <div className="w-16 h-1 bg-[#6c2bd9]/50 rounded-full mt-2.5" />
      </div>

      {/* Gallery Section */}
      <main
        ref={mainRef}
        data-dark-section="true"
        className="overview-section relative bg-white dark:bg-neutral-900 overflow-hidden mt-6 md:-mt-44"
      >
        <style jsx>{`
          .overview-section {
            clip-path: none;
          }
          @media (min-width: 768px) {
            .overview-section {
              clip-path: inset(15% 15% 15% 15% round 40px);
            }
          }
        `}</style>

        {/* Gallery */}
        <div
          ref={gallery}
          className="relative flex gap-[2vw] p-[2vw] h-[175vh] box-border overflow-hidden"
        >
          <Column images={[images[0], images[1], images[2]]} y={y} className="-top-[45%]" />
          <Column images={[images[3], images[4], images[5]]} y={y2} className="-top-[95%]" />
          <Column images={[images[6], images[7], images[8]]} y={y3} className="-top-[45%]" />
          <Column images={[images[9], images[10], images[11]]} y={y4} className="-top-[75%]" />
        </div>
        {/* Dark overlay with 2-line smooth responsive scroll opacity text */}
        <div className="absolute inset-0 bg-black/75 w-full h-full flex items-center justify-center z-20 pointer-events-none px-4 sm:px-6">
          <div className="sticky top-1/2 -translate-y-1/2 w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center select-none">
            <h3 className="font-space-grotesk font-bold text-xl sm:text-3xl md:text-4xl lg:text-5xl text-center leading-[1.25] tracking-tight uppercase flex flex-col items-center">
              <ScrollTextLine
                text="THIS IS MY PORTFOLIO GALLERY"
                progress={smoothProgress}
                rangeStart={0.20}
                rangeEnd={0.36}
              />
              <ScrollTextLine
                text="SHOWCASING MY CRAFTED WORKS"
                progress={smoothProgress}
                rangeStart={0.36}
                rangeEnd={0.52}
              />
            </h3>
          </div>
        </div>

      </main>
    </section>
  );
}

// ── 2-Line Scroll-based Character Opacity Reveal ───────────────────────────
const ScrollTextLine = ({
  text,
  progress,
  rangeStart,
  rangeEnd,
  className = "",
}: {
  text: string;
  progress: any;
  rangeStart: number;
  rangeEnd: number;
  className?: string;
}) => {
  const words = text.split(" ");
  const totalRange = rangeEnd - rangeStart;

  return (
    <span className={`flex flex-wrap justify-center items-center gap-x-2 sm:gap-x-3.5 md:gap-x-5 my-0.5 sm:my-1 ${className}`}>
      {words.map((word, i) => {
        const wordStart = rangeStart + (i / words.length) * totalRange;
        const wordEnd = wordStart + (1 / words.length) * totalRange;
        const amount = wordEnd - wordStart;
        const step = amount / word.length;

        return (
          <span key={i} className="inline-flex whitespace-nowrap my-0.5">
            {word.split("").map((char, j) => {
              const charStart = wordStart + j * step;
              const charEnd = wordStart + (j + 1) * step;
              return (
                <Char key={j} progress={progress} range={[charStart, charEnd]}>
                  {char}
                </Char>
              );
            })}
          </span>
        );
      })}
    </span>
  );
};

const Char = ({
  children,
  progress,
  range,
}: {
  children: string;
  progress: any;
  range: [number, number];
}) => {
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <span className="relative inline-block">
      {/* Ghost background character */}
      <span className="text-white/20 select-none">{children}</span>
      {/* Active illuminated character on scroll */}
      <motion.span
        style={{ opacity }}
        className="absolute inset-0 text-white select-none drop-shadow-[0_0_22px_rgba(255,255,255,0.4)] will-change-[opacity] transform-gpu"
      >
        {children}
      </motion.span>
    </span>
  );
};

type ColumnProps = {
  images: string[];
  y: any;
  className?: string;
};

const Column = ({ images, y, className }: ColumnProps) => {
  return (
    <motion.div
      style={{ y }}
      className={`relative flex flex-col gap-[2vw] w-1/4 min-w-[250px] ${className}`}
    >
      {images.map((src, i) => (
        <div key={i} className="relative w-full h-full rounded-[1vw] overflow-hidden">
          <Image
            src={`/${src}`}
            alt="gallery image"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 25vw"
            priority={i < 2}
          />
        </div>
      ))}
    </motion.div>
  );
};
