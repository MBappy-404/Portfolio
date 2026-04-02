"use client";

import React, { useLayoutEffect, useRef, useEffect, useState, useCallback } from "react";
import TransitionLink from "../Preloader/TransitionLink";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { Sparkles, X, ArrowRight } from "lucide-react";
import { ThemeToggle } from "../theme-toggle";
import { usePreloader } from "../Preloader/PreloaderContext";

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { navigateWithTransition, isExiting } = usePreloader();

  // Refs
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileLinksRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // 1. Handle Scroll Visibility
  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const header = headerRef.current;
      const isMobile = window.innerWidth < 768;
      
      // Initial state: Hidden (moved up/down based on device)
      gsap.set(header, { 
        yPercent: isMobile ? 100 : -100, 
        opacity: 0,
        bottom: isMobile ? "1rem" : "auto", 
        top: isMobile ? "auto" : "0"
      });

      ScrollTrigger.create({
        start: "top top",
        end: 99999,
        onUpdate: (self) => {
          const isMobileNow = window.innerWidth < 768;
          
          // FOR MOBILE: Hide on scroll down, show on scroll up
          if (isMobileNow) {
            if (self.direction === 1) { // Scrolling Down
              gsap.to(header, {
                yPercent: 100, opacity: 0,
                duration: 0.4, ease: "power2.out", overwrite: true,
              });
            } else { // Scrolling Up
              gsap.to(header, {
                yPercent: 0, opacity: 1,
                duration: 0.4, ease: "power2.out", overwrite: true,
              });
            }
          } 
          // FOR DESKTOP: Current logic (Hide at top, show on scroll)
          else {
            const currentScroll = self.scroll();
            if (currentScroll < 100) {
              gsap.to(header, {
                yPercent: -100, opacity: 0,
                duration: 0.3, ease: "power2.out", overwrite: true,
              });
            } else {
              gsap.to(header, {
                yPercent: 0, opacity: 1,
                duration: 0.3, ease: "power2.out", overwrite: true,
              });
            }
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
      x: offsetLeft, width: offsetWidth,
      duration: 0.5, ease: "elastic.out(1, 0.75)",
      opacity: 1, overwrite: "auto",
    });
  };

  useEffect(() => {
    const activeIndex = navLinks.findIndex((link) => link.href === pathname);
    if (activeIndex !== -1 && linkRefs.current[activeIndex]) {
      moveIndicator(linkRefs.current[activeIndex]);
    } else if (indicatorRef.current) {
      gsap.to(indicatorRef.current, { opacity: 0, duration: 0.3 });
    }
  }, [pathname]);

  // 3. Mobile Menu Animations
  const openMobileMenu = useCallback(() => {
    setMobileMenuOpen(true);
    document.body.style.overflow = "hidden";

    // Show menu with expanding circle clip-path from BOTTOM RIGHT
    gsap.set(mobileMenuRef.current, { visibility: "visible", pointerEvents: "all" });
    gsap.to(mobileMenuRef.current, {
      clipPath: "circle(150% at calc(100% - 40px) calc(100% - 40px))",
      duration: 0.8,
      ease: "power3.inOut"
    });

    // Stagger animate menu items with scale and opacity
    const items = mobileLinksRef.current?.children;
    if (items) {
      gsap.fromTo(
        items,
        { scale: 0.85, opacity: 0, y: 30 },
        {
          scale: 1, opacity: 1, y: 0,
          duration: 0.6,
          ease: "back.out(1.4)",
          stagger: 0.1,
          delay: 0.3
        }
      );
    }
  }, []);

  const closeMobileMenu = useCallback(() => {
    gsap.to(mobileMenuRef.current, {
      clipPath: "circle(0% at calc(100% - 40px) calc(100% - 40px))",
      duration: 0.6,
      ease: "power3.inOut",
      onComplete: () => {
        setMobileMenuOpen(false);
        document.body.style.overflow = "";
        gsap.set(mobileMenuRef.current, { visibility: "hidden", pointerEvents: "none" });
      },
    });
  }, []);

  // Close on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) closeMobileMenu();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [mobileMenuOpen, closeMobileMenu]);

  // Handle mobile link click
  const handleMobileLinkClick = (href: string) => {
    const isDifferentPage = pathname !== href;
    closeMobileMenu();
    if (isDifferentPage && !isExiting) {
      setTimeout(() => {
        navigateWithTransition(href);
      }, 350); // Wait for menu close animation
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className="fixed md:top-0 md:bottom-auto bottom-4 left-0 right-0 z-[999] md:py-4 py-0 flex justify-center w-full opacity-0"
      >
        <div
          className={cn(
            "relative flex items-center justify-between",
            "w-[92%] md:w-auto md:min-w-[700px] max-w-5xl",
            "px-4 py-2.5 rounded-full",
            "bg-white/70 dark:bg-black/60 backdrop-blur-xl",
            "border border-white/20 dark:border-white/10",
            "shadow-[0_8px_32px_-4px_rgba(0,0,0,0.1)] dark:shadow-[0_8px_32px_-4px_rgba(255,255,255,0.05)]",
            "transition-all duration-300",
          )}
        >
          {/* --- Logo Section --- */}
          <div className="flex-shrink-0 md:mr-8">
            <TransitionLink href="/" className="flex items-center gap-2 group">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-lg group-hover:scale-105 transition-transform duration-300">
                <Sparkles size={16} />
              </div>
              <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white group-hover:text-indigo-500 transition-colors">
                Bappy
              </span>
            </TransitionLink>
          </div>

          {/* --- Desktop Navigation --- */}
          <nav
            ref={navRef}
            className="hidden md:flex relative items-center bg-transparent"
          >
            <div
              ref={indicatorRef}
              className="absolute h-9 rounded-full bg-gray-100 dark:bg-white/10 -z-10 top-1/2 -translate-y-1/2 left-0 pointer-events-none opacity-0"
            />

            {navLinks.map((link, index) => {
              const isActive = pathname === link.href;
              return (
                <TransitionLink
                  key={link.href}
                  href={link.href}
                  ref={(el) => {
                    linkRefs.current[index] = el as any;
                  }}
                  onMouseEnter={(e) => moveIndicator(e.currentTarget)}
                  onMouseLeave={() => {
                    const activeIdx = navLinks.findIndex((l) => l.href === pathname);
                    if (activeIdx !== -1) moveIndicator(linkRefs.current[activeIdx]);
                    else if (indicatorRef.current) gsap.to(indicatorRef.current, { opacity: 0 });
                  }}
                  className={cn(
                    "relative px-5 py-2 text-sm font-medium transition-colors duration-300",
                    isActive
                      ? "text-black dark:text-white"
                      : "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white",
                  )}
                >
                  {link.name}
                </TransitionLink>
              );
            })}
          </nav>

          {/* --- Right Actions --- */}
          <div className="flex items-center gap-3 ml-auto md:ml-8 pl-4 border-l border-gray-200 dark:border-white/10">
            <ThemeToggle />

            {/* Mobile Menu Button */}
            <button
              className="md:hidden relative w-9 h-9 flex items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-md active:scale-95 transition-transform"
              onClick={openMobileMenu}
              aria-label="Open menu"
            >
              <div className="flex flex-col gap-[5px]">
                <span className="block w-4 h-[2px] bg-white rounded-full" />
                <span className="block w-3 h-[2px] bg-white rounded-full" />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* === MOBILE MENU (Fancy Full-Screen Overlay) === */}
      <div
        ref={mobileMenuRef}
        className={cn(
          "fixed inset-0 z-[1001] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-8",
          "invisible pointer-events-none" // Hidden by default, toggled via GSAP
        )}
        style={{
          clipPath: "circle(0% at top right)",
          fontFamily: "var(--font-orbitron), sans-serif",
        }}
      >
        {/* Close Button Inside Overlay */}
        <button
          onClick={closeMobileMenu}
          className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all border border-white/10 group"
          aria-label="Close menu"
        >
          <X size={24} className="text-white transition-transform group-hover:rotate-90 duration-300" />
        </button>

        {/* Navigation Links centered */}
        <div 
          ref={mobileLinksRef} 
          className="w-full max-w-lg flex flex-col items-center justify-center gap-8 text-center"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <button
                key={link.href}
                onClick={() => handleMobileLinkClick(link.href)}
                className={cn(
                  "relative group block w-full outline-none",
                  "transition-all duration-300",
                )}
              >
                <div className="flex flex-col items-center">
                  <span className={cn(
                    "text-4xl md:text-6xl font-black tracking-tighter uppercase mb-2",
                    "transition-all duration-500",
                    isActive 
                      ? "text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500 scale-110" 
                      : "text-white/40 hover:text-white hover:scale-105"
                  )}>
                    {link.name}
                  </span>
                  
                  {/* Decorative line below */}
                  <div className={cn(
                    "h-1 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full transition-all duration-500 ease-out",
                    isActive ? "w-24 opacity-100" : "w-0 opacity-0 group-hover:w-16 group-hover:opacity-100"
                  )} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Social Links or Footer info in menu */}
        <div className="absolute bottom-12 flex flex-col items-center gap-4 opacity-50">
          <div className="h-px w-24 bg-white/20 mb-2"></div>
          <p className="text-[10px] text-white tracking-[0.3em] font-medium uppercase">
            Bappy Portfolio 2026
          </p>
        </div>
      </div>
    </>
  );
};

export default Navbar;
