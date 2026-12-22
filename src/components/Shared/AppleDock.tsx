"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  MotionValue,
} from "framer-motion";
import { usePathname } from "next/navigation";
import { Home, FolderKanban, BookOpen, Send, Github, Linkedin } from "lucide-react";
import { usePreloader } from "../Preloader/PreloaderContext";

interface DockItemData {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  isExternal?: boolean;
  colorClass: string;
  activeColorClass: string;
  activeTooltipClass?: string;
  activeNotchClass?: string;
}

const DOCK_ITEMS: DockItemData[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    icon: Home,
    colorClass:
      "bg-white dark:bg-[#151923] text-blue-600 dark:text-blue-400 border-zinc-200 dark:border-white/10 hover:border-blue-500/50 hover:text-blue-500 shadow-sm",
    activeColorClass:
      "bg-gradient-to-tr from-blue-600 to-blue-500 text-white border-blue-600 shadow-[0_0_18px_rgba(37,99,235,0.5)]",
    activeTooltipClass:
      "bg-blue-600 text-white border-blue-400 shadow-[0_6px_20px_rgba(37,99,235,0.45)]",
    activeNotchClass:
      "bg-blue-600 border-r border-b border-blue-400",
  },
  {
    id: "projects",
    label: "Projects",
    href: "/projects",
    icon: FolderKanban,
    colorClass:
      "bg-white dark:bg-[#151923] text-purple-600 dark:text-purple-400 border-zinc-200 dark:border-white/10 hover:border-purple-500/50 hover:text-purple-500 shadow-sm",
    activeColorClass:
      "bg-gradient-to-tr from-purple-600 to-purple-500 text-white border-purple-600 shadow-[0_0_18px_rgba(147,51,234,0.5)]",
    activeTooltipClass:
      "bg-purple-600 text-white border-purple-400 shadow-[0_6px_20px_rgba(147,51,234,0.45)]",
    activeNotchClass:
      "bg-purple-600 border-r border-b border-purple-400",
  },
  {
    id: "blogs",
    label: "Blogs",
    href: "/blogs",
    icon: BookOpen,
    colorClass:
      "bg-white dark:bg-[#151923] text-emerald-600 dark:text-emerald-400 border-zinc-200 dark:border-white/10 hover:border-emerald-500/50 hover:text-emerald-500 shadow-sm",
    activeColorClass:
      "bg-gradient-to-tr from-emerald-600 to-emerald-500 text-white border-emerald-500 shadow-[0_0_18px_rgba(5,150,105,0.5)]",
    activeTooltipClass:
      "bg-emerald-600 text-white border-emerald-400 shadow-[0_6px_20px_rgba(5,150,105,0.45)]",
    activeNotchClass:
      "bg-emerald-600 border-r border-b border-emerald-400",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    icon: Send,
    colorClass:
      "bg-white dark:bg-[#151923] text-rose-600 dark:text-rose-400 border-zinc-200 dark:border-white/10 hover:border-rose-500/50 hover:text-rose-500 shadow-sm",
    activeColorClass:
      "bg-gradient-to-tr from-rose-600 to-rose-500 text-white border-rose-500 shadow-[0_0_18px_rgba(225,29,72,0.5)]",
    activeTooltipClass:
      "bg-rose-600 text-white border-rose-400 shadow-[0_6px_20px_rgba(225,29,72,0.45)]",
    activeNotchClass:
      "bg-rose-600 border-r border-b border-rose-400",
  },
];

const DOCK_SOCIALS: DockItemData[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/MBappy-404",
    icon: Github,
    isExternal: true,
    colorClass:
      "bg-white dark:bg-[#151923] text-zinc-800 dark:text-zinc-200 border-zinc-200 dark:border-white/10 hover:border-zinc-400 dark:hover:border-white/30 shadow-sm",
    activeColorClass:
      "bg-zinc-800 text-white border-zinc-800",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/dev-saroarjahan",
    icon: Linkedin,
    isExternal: true,
    colorClass:
      "bg-white dark:bg-[#151923] text-[#0a66c2] dark:text-[#388de0] border-zinc-200 dark:border-white/10 hover:border-[#0a66c2]/50 shadow-sm",
    activeColorClass:
      "bg-[#0a66c2] text-white border-[#0a66c2]",
  },
];

interface DockItemProps {
  item: DockItemData;
  mouseX: MotionValue<number>;
  isActive: boolean;
  onNavigate: (href: string, isExternal?: boolean) => void;
}

function DockItem({ item, mouseX, isActive, onNavigate }: DockItemProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Proximity distance calculation from cursor to center of this button
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Icon box scales BOTH width and height from 44px to 68px within 130px distance
  const sizeSync = useTransform(distance, [-130, 0, 130], [44, 68, 44]);
  const size = useSpring(sizeSync, {
    mass: 0.1,
    stiffness: 170,
    damping: 14,
  });

  // Icon symbol inside scales in smooth proportion (20px to 30px)
  const iconSize = useTransform(size, [44, 68], [20, 30]);

  const IconComponent = item.icon;

  return (
    <div className="relative flex flex-col items-center justify-end">
      {/* High-Clarity Fixed-Altitude Tooltip with Downward Arrow Notch */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 3, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 2, scale: 0.95 }}
            transition={{ duration: 0.12, ease: "easeOut" }}
            className={`absolute bottom-[82px] left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wider font-sans shadow-xl whitespace-nowrap pointer-events-none z-50 select-none flex flex-col items-center border ${isActive && item.activeTooltipClass
              ? item.activeTooltipClass
              : "text-white bg-zinc-900/95 dark:bg-zinc-800/95 backdrop-blur-xl border-white/20"
              }`}
          >
            <span>{item.label}</span>
            {/* Downward arrow notch pointing directly at the box */}
            <span
              className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 border-r border-b ${isActive && item.activeNotchClass
                ? item.activeNotchClass
                : "bg-zinc-900 dark:bg-zinc-800 border-white/20"
                }`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Magnifying Icon Box Button (Both Width and Height grow upwards, aligned to bottom) */}
      <motion.button
        ref={ref}
        style={{ width: size, height: size }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onNavigate(item.href, item.isExternal)}
        aria-label={item.label}
        className={`relative z-10 rounded-xl border flex items-center justify-center cursor-pointer select-none transition-colors duration-150 overflow-visible shadow-xs hover:shadow-md ${isActive ? item.activeColorClass : item.colorClass
          }`}
      >
        <motion.div
          style={{ width: iconSize, height: iconSize }}
          className="flex items-center justify-center"
        >
          <IconComponent className="w-full h-full text-current" />
        </motion.div>
      </motion.button>
    </div>
  );
}

export default function AppleDock() {
  const mouseX = useMotionValue(Infinity);
  const pathname = usePathname();
  const { navigateWithTransition, isExiting } = usePreloader();
  const [isVisible, setIsVisible] = useState(pathname !== "/");

  useEffect(() => {
    if (pathname !== "/") {
      setIsVisible(true);
      return;
    }

    let triggerY = 300;
    const updateTriggerY = () => {
      const aboutEl = document.getElementById("about-section");
      if (aboutEl) {
        const docTop = aboutEl.getBoundingClientRect().top + window.scrollY;
        triggerY = Math.max(120, docTop - window.innerHeight * 0.82);
      } else {
        triggerY = 300;
      }
    };

    const checkScroll = () => {
      const next = window.scrollY >= triggerY;
      setIsVisible((prev) => (prev === next ? prev : next));
    };

    updateTriggerY();
    checkScroll();

    const handleResize = () => {
      updateTriggerY();
      checkScroll();
    };

    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [pathname]);

  const handleNavigate = (href: string, isExternal?: boolean) => {
    if (isExternal) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }

    if (pathname !== href && !isExiting) {
      navigateWithTransition(href);
    }
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[999] hidden md:flex items-end justify-center pointer-events-none select-none">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        initial={false}
        animate={{
          y: isVisible ? 0 : 96,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          duration: 0.36,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{ pointerEvents: isVisible ? "auto" : "none" }}
        className="relative flex items-end h-[68px] gap-2.5 px-3.5 pb-2.5 rounded-2xl overflow-visible will-change-transform transform-gpu"
      >
        {/* === MINIMAL 2-COLOR NEON BORDER GLOW (Violet + Cyan, Soft Atmospheric Aura) === */}
        <div className="absolute -inset-[2.5px] rounded-[18.5px] overflow-hidden -z-20 pointer-events-none blur-[6px] opacity-80 flex items-center justify-center">
          <div
            className="w-[150%] aspect-square shrink-0 origin-center bg-[conic-gradient(from_0deg,transparent_0_270deg,#8b5cf6_315deg,#00f5ff_360deg)] animate-[spin_4.5s_linear_infinite] will-change-transform"
            style={{ animationPlayState: isVisible ? "running" : "paused" }}
          />
        </div>

        {/* === MINIMAL 2-COLOR SHARP BORDER BEAM (Circulating Violet to Electric Cyan ray) === */}
        <div className="absolute -inset-[1.5px] rounded-[17.5px] overflow-hidden -z-10 pointer-events-none p-[1.5px] flex items-center justify-center">
          <div
            className="w-[150%] aspect-square shrink-0 origin-center bg-[conic-gradient(from_0deg,transparent_0_270deg,#8b5cf6_315deg,#00f5ff_360deg)] animate-[spin_4.5s_linear_infinite] will-change-transform"
            style={{ animationPlayState: isVisible ? "running" : "paused" }}
          />
        </div>

        {/* === ORIGINAL DOCK BACKGROUND BODY (Pure surface with light blur for 60fps scroll) === */}
        <div className="absolute inset-0 rounded-2xl bg-white/95 dark:bg-[#0c0f18]/95 backdrop-blur-md border border-zinc-200/80 dark:border-white/15 shadow-[0_20px_45px_-10px_rgba(0,0,0,0.18),0_2px_6px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] dark:shadow-[0_25px_50px_-10px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.18)] z-0 pointer-events-none" />

        {/* Navigation Route Boxes */}
        {DOCK_ITEMS.map((item) => (
          <DockItem
            key={item.id}
            item={item}
            mouseX={mouseX}
            isActive={pathname === item.href}
            onNavigate={handleNavigate}
          />
        ))}

        {/* Sleek Vertical Divider */}
        <div className="relative z-10 w-[1px] h-8 bg-zinc-300 dark:bg-white/20 mx-1 self-center rounded-full" />

        {/* Social Link Boxes */}
        {DOCK_SOCIALS.map((item) => (
          <DockItem
            key={item.id}
            item={item}
            mouseX={mouseX}
            isActive={false}
            onNavigate={handleNavigate}
          />
        ))}
      </motion.div>
    </div>
  );
}
