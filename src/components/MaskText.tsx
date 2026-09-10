"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface MaskTextProps {
  phrases?: string[];
  text?: string;
  className?: string;
  lineClassName?: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  delay?: number;
  duration?: number;
  once?: boolean;
  margin?: string;
  inView?: boolean;
}

export function MaskText({
  phrases,
  text,
  className = "",
  lineClassName = "",
  tag = "p",
  delay = 0,
  duration = 0.75,
  once = true,
  margin = "0px 0px -5% 0px",
  inView,
}: MaskTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const autoInView = useInView(containerRef, {
    once,
    margin: margin as any,
  });

  const shouldAnimate = inView !== undefined ? inView : autoInView;
  const items = phrases ? phrases : text ? [text] : [];

  const animation = {
    initial: { y: "100%", opacity: 0 },
    enter: (i: number) => ({
      y: "0%",
      opacity: 1,
      transition: {
        duration,
        ease: [0.33, 1, 0.68, 1], // Olivier Larose's signature custom bezier curve
        delay: delay + i * 0.075,
      },
    }),
  };

  const MotionComponent = (motion as any)[tag] || motion.p;

  return (
    <div ref={containerRef} className={cn("flex flex-col", className)}>
      {items.map((item, index) => (
        <div key={index} className="overflow-hidden leading-tight py-[2px]">
          <MotionComponent
            custom={index}
            variants={animation}
            initial="initial"
            animate={shouldAnimate ? "enter" : "initial"}
            className={lineClassName}
          >
            {item}
          </MotionComponent>
        </div>
      ))}
    </div>
  );
}

export default MaskText;
