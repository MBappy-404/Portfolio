"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";

import ParticleBackground from "@/components/particle-background";
import HeroSection from "@/components/HomePage/Hero";
import Skills from "@/components/HomePage/Skills";
import Projects from "@/components/HomePage/Projects";
import Contact from "@/components/HomePage/Contact";
import Experience from "@/components/HomePage/Experience";
import PricingSection from "@/components/HomePage/Pricing";
import HelperAnimation from "@/components/HomePage/HelperAnimation";
import {
  ThreeDScrollTriggerContainer,
  ThreeDScrollTriggerRow,
} from "@/components/HomePage/test/MarqueOnScroll";
import MarqueSkills from "@/components/HomePage/MarqueSkills";
import MaskScroll from "@/components/HomePage/test/MaskScroll";
import OverView from "@/components/HomePage/test/Overview";

export default function Home() {
  const [scrollReady, setScrollReady] = useState(false);

  useEffect(() => {
    (async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default;
      const locomotiveScroll = new LocomotiveScroll();

      setTimeout(() => {
        setScrollReady(true);
        document.body.style.cursor = "default";
        window.scrollTo(0, 0);
      }, 500); // Shorter delay now that we have a global preloader
    })();
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-background via-background to-background/90 overflow-hidden">
      <ParticleBackground />

      <motion.div
        key="content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <HelperAnimation
          scrollReady={scrollReady}
          setScrollReady={setScrollReady}
        />
        {/* <MaskScroll /> */}
        {/* Other Sections */}

        <Experience />
        <MarqueSkills />
        {/* <Skills /> */}
        <OverView />
        <Projects />
        {/* <PricingSection /> */}
        <Contact />
      </motion.div>
    </div>
  );
}
