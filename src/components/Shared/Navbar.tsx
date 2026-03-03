"use client";

import React, { useLayoutEffect, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";
import { ThemeToggle } from "../theme-toggle";
import HamburgerMenuOverlay from "../AnimatedMenu";

// Safe useLayoutEffect for Next.js (avoids SSR warnings)
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const pathname = usePathname();

  // TypeScript Fix: Explicitly type the refs
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  // TypeScript Fix: Initialize ref array correctly
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // 1. Handle Scroll Visibility
  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const header = headerRef.current;

      // Initial state: Hidden (moved up by 100% of its height)
      gsap.set(header, { yPercent: -100, opacity: 0 });

      ScrollTrigger.create({
        start: "top top",
        end: 99999,
        onUpdate: (self) => {
          const currentScroll = self.scroll();

          // LOGIC:
          // 1. If we are at the very top ( < 100px), HIDE the navbar.
          // 2. If we are scrolled down ( > 100px), SHOW the navbar.

          if (currentScroll < 100) {
            // We are at the top -> Hide
            gsap.to(header, {
              yPercent: -100,
              opacity: 0,
              duration: 0.3,
              ease: "power2.out",
              overwrite: true, // Important: overwrite previous animations
            });
          } else {
            // We are scrolled down -> Show
            gsap.to(header, {
              yPercent: 0,
              opacity: 1,
              duration: 0.3,
              ease: "power2.out",
              overwrite: true,
            });
          }
        },
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  // 2. Handle the "Sliding Pill" (Active State Animation)
  const moveIndicator = (element: HTMLElement | null) => {
    if (!element || !indicatorRef.current) return;

    const { offsetLeft, offsetWidth } = element;

    gsap.to(indicatorRef.current, {
      x: offsetLeft,
      width: offsetWidth,
      duration: 0.5,
      ease: "elastic.out(1, 0.75)",
      opacity: 1,
      overwrite: "auto",
    });
  };

  // Move indicator to active route on path change
  useEffect(() => {
    // Find the index of the current path
    const activeIndex = navLinks.findIndex((link) => link.href === pathname);

    // Pass the DOM element to the mover function
    if (activeIndex !== -1 && linkRefs.current[activeIndex]) {
      moveIndicator(linkRefs.current[activeIndex]);
    } else if (indicatorRef.current) {
      // Hide if no match
      gsap.to(indicatorRef.current, { opacity: 0, duration: 0.3 });
    }
  }, [pathname]);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-[999] py-4 flex justify-center w-full opacity-0" // Added opacity-0 to prevent flash before JS loads
    >
      <div
        className={cn(
          "relative flex items-center justify-between",
          "w-[95%] md:w-auto md:min-w-[700px] max-w-5xl",
          "px-4 py-2 rounded-full",
          "bg-white/70 dark:bg-black/60 backdrop-blur-md",
          "border border-white/20 dark:border-white/10",
          "shadow-[0_4px_20px_-2px_rgba(0,0,0,0.1)] dark:shadow-[0_4px_20px_-2px_rgba(255,255,255,0.05)]",
          "transition-all duration-300",
        )}
      >
        {/* --- Logo Section --- */}
        <div className="flex-shrink-0 mr-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-lg group-hover:scale-105 transition-transform duration-300">
              <Sparkles size={16} />
            </div>
            <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white group-hover:text-indigo-500 transition-colors">
              Bappy
            </span>
          </Link>
        </div>

        {/* --- Desktop Navigation --- */}
        <nav
          ref={navRef}
          className="hidden md:flex relative items-center bg-transparent"
        >
          {/* The Sliding Indicator */}
          <div
            ref={indicatorRef}
            className="absolute h-9 rounded-full bg-gray-100 dark:bg-white/10 -z-10 top-1/2 -translate-y-1/2 left-0 pointer-events-none opacity-0"
          />

          {navLinks.map((link, index) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                // TS Fix: Cast to specific element type if needed, but 'el' usually infers correctly now
                ref={(el) => {
                  linkRefs.current[index] = el;
                }}
                onMouseEnter={(e) => moveIndicator(e.currentTarget)}
                onMouseLeave={() => {
                  const activeIdx = navLinks.findIndex(
                    (l) => l.href === pathname,
                  );
                  if (activeIdx !== -1)
                    moveIndicator(linkRefs.current[activeIdx]);
                  else if (indicatorRef.current)
                    gsap.to(indicatorRef.current, { opacity: 0 });
                }}
                className={cn(
                  "relative px-5 py-2 text-sm font-medium transition-colors duration-300",
                  isActive
                    ? "text-black dark:text-white"
                    : "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white",
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* --- Right Actions --- */}
        <div className="flex items-center gap-3 ml-auto md:ml-8 pl-4 border-l border-gray-200 dark:border-white/10">
          <ThemeToggle />

          <div className="md:hidden">
            <HamburgerMenuOverlay
              items={navLinks.map((n) => ({ label: n.name, href: n.href }))}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
