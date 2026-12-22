"use client";

import React, { useLayoutEffect, useRef, useEffect, useState, useCallback } from "react";
import TransitionLink from "../Preloader/TransitionLink";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { Sparkles, X, ArrowRight, FolderKanban, BookOpen, Menu, Home, Mail, MessageSquare, Briefcase, Send } from "lucide-react";
import { usePreloader } from "../Preloader/PreloaderContext";
import AppleDock from "./AppleDock";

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
  const [scrolled, setScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showNavbar, setShowNavbar] = useState(pathname !== "/");
  const [showMobileNavbar, setShowMobileNavbar] = useState(pathname !== "/");
  // Combined passive scroll handler (avoids layout thrashing & duplicate scroll listeners)
  useEffect(() => {
    const isHome = pathname === "/";
    if (!isHome) {
      setShowMobileNavbar(true);
      setShowNavbar(true);
    }

    let mobileTriggerY = 200;
    const updateTriggerY = () => {
      const aboutEl = document.getElementById("about-section");
      if (aboutEl) {
        const docTop = aboutEl.getBoundingClientRect().top + window.scrollY;
        mobileTriggerY = Math.max(120, docTop - window.innerHeight * 0.85);
      } else {
        mobileTriggerY = 200;
      }
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      const nextScrolled = currentScrollY > 40;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      if (isHome) {
        const nextShowNav = currentScrollY > 150;
        setShowNavbar((prev) => (prev === nextShowNav ? prev : nextShowNav));

        const nextMobileNav = currentScrollY >= mobileTriggerY;
        setShowMobileNavbar((prev) => (prev === nextMobileNav ? prev : nextMobileNav));
      }
    };

    updateTriggerY();
    handleScroll();

    const handleResize = () => {
      updateTriggerY();
      handleScroll();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [pathname]);

  const isCollapsed = scrolled && !isHovered;

  const { navigateWithTransition, isExiting } = usePreloader();

  // Refs
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileLinksRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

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

  // 3. Mobile Menu Animations (Apple Dynamic Island Morphing Style)
  const openMobileMenu = useCallback(() => {
    setMobileMenuOpen(true);
    document.body.style.overflow = "hidden";

    const overlay = overlayRef.current;
    const menu = mobileMenuRef.current;
    const links = mobileLinksRef.current?.querySelectorAll(".mobile-nav-link");

    if (!overlay || !menu) return;

    gsap.killTweensOf([overlay, menu, ...(links ? Array.from(links) : [])]);

    // 1. Overlay setup & backdrop blur
    gsap.set(overlay, { visibility: "visible", pointerEvents: "all" });
    gsap.to(overlay, {
      opacity: 1,
      duration: 0.45,
      ease: "power2.out",
    });

    // 2. Dynamic Island Card Springs Open with elastic morph
    gsap.fromTo(
      menu,
      {
        scale: 0.4,
        y: 60,
        opacity: 0,
        borderRadius: "60px",
      },
      {
        scale: 1,
        y: 0,
        opacity: 1,
        borderRadius: "36px",
        duration: 0.55,
        ease: "back.out(1.35)",
        force3D: true,
      }
    );

    // 3. Staggered links flow in
    if (links && links.length > 0) {
      gsap.fromTo(
        links,
        { opacity: 0, y: 20, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          stagger: 0.05,
          delay: 0.1,
          ease: "power3.out",
          force3D: true,
        }
      );
    }
  }, []);

  const closeMobileMenu = useCallback(() => {
    const overlay = overlayRef.current;
    const menu = mobileMenuRef.current;
    const links = mobileLinksRef.current?.querySelectorAll(".mobile-nav-link");

    if (!overlay || !menu) return;

    gsap.killTweensOf([overlay, menu, ...(links ? Array.from(links) : [])]);

    // 1. Links smoothly compress
    if (links && links.length > 0) {
      gsap.to(links, {
        opacity: 0,
        y: -10,
        scale: 0.94,
        duration: 0.22,
        stagger: 0.02,
        ease: "power2.in",
        force3D: true,
      });
    }

    // 2. Dynamic Island Card Morphs/Contracts smoothly into a pill
    gsap.to(menu, {
      scale: 0.38,
      y: 70,
      opacity: 0,
      borderRadius: "60px",
      duration: 0.45,
      ease: "expo.inOut",
      force3D: true,
    });

    // 3. Overlay fades out
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.45,
      ease: "power2.inOut",
      onComplete: () => {
        setMobileMenuOpen(false);
        document.body.style.overflow = "";
        gsap.set(overlay, { visibility: "hidden", pointerEvents: "none" });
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
    if (isDifferentPage && !isExiting) {
      setMobileMenuOpen(false);
      document.body.style.overflow = "";
      if (overlayRef.current) {
        gsap.set(overlayRef.current, { opacity: 0, visibility: "hidden", pointerEvents: "none" });
      }
      navigateWithTransition(href);
    } else {
      closeMobileMenu();
    }
  };

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
        
        .signature-logo {
          font-family: 'Dancing Script', cursive;
        }
      `}</style>

      {/* ── DESKTOP TOP NAVBAR COMMENTED OUT (USING BOTTOM APPLE DOCK) ── */}
      {/*
      <header
        ref={headerRef}
        className="fixed top-4 left-0 right-0 z-[999] hidden md:flex justify-center w-full opacity-0"
      >
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => {
            if (scrolled) {
              setIsHovered((prev) => !prev);
            }
          }}
          className={cn(
            "relative flex items-center justify-between transition-[width,height,padding,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] select-none overflow-hidden will-change-[width,height]",
            isOverDark ? "border border-white/25" : "border border-white/10",
            isCollapsed
              ? cn(
                "w-[100px] h-10 px-3 rounded-full shadow-[0_6px_25px_rgba(0,0,0,0.35)] cursor-pointer hover:border-violet-500/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.35)]",
                isOverDark ? "bg-zinc-900/90 backdrop-blur-xl" : "bg-black/90 backdrop-blur-xl"
              )
              : "w-[92%] md:w-[560px] h-14 px-5 rounded-full bg-white/85 dark:bg-[#07070c]/90 backdrop-blur-2xl shadow-[0_12px_40px_-8px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.15)]"
          )}
        >
          <div
            className={cn(
              "flex-shrink-0 h-9 flex items-center relative transition-[width,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              isCollapsed
                ? "w-full justify-center"
                : "w-[80px] justify-start"
            )}
          >
            <span
              className={cn(
                "absolute text-xs font-bold uppercase tracking-widest text-white font-sans whitespace-nowrap transition-all duration-300 ease-out",
                isCollapsed
                  ? "opacity-100 scale-100 delay-150"
                  : "opacity-0 scale-75 -translate-x-4 pointer-events-none duration-150"
              )}
            >
              Menu
            </span>

            <TransitionLink
              href="/"
              className={cn(
                "absolute flex items-center whitespace-nowrap transition-all duration-400 ease-out",
                isCollapsed
                  ? "opacity-0 scale-75 translate-x-4 pointer-events-none duration-150"
                  : "opacity-100 scale-100 delay-100"
              )}
            >
              <span className="signature-logo text-2xl md:text-3xl font-bold bg-gradient-to-r from-violet-600 via-purple-500 to-indigo-600 bg-clip-text text-transparent group-hover:scale-105 transition-all duration-300">
                Bappy
              </span>
            </TransitionLink>
          </div>

          <nav
            ref={navRef}
            className={cn(
              "hidden md:flex relative items-center bg-transparent origin-right whitespace-nowrap transition-all ease-[cubic-bezier(0.16,1,0.3,1)]",
              isCollapsed
                ? "opacity-0 scale-95 pointer-events-none -translate-x-3 duration-200"
                : "opacity-100 scale-100 pointer-events-auto translate-x-0 duration-400 delay-100 ml-auto"
            )}
          >
            <div
              ref={indicatorRef}
              className="absolute h-9 rounded-full bg-gray-100 dark:bg-white/10 -z-10 top-1/2 -translate-y-1/2 left-0 pointer-events-none opacity-0 transition-opacity"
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
        </div>
      </header>
      */}

      {/* === FROSTED GLASS MOBILE BOTTOM DOCK (MOBILE ONLY - FIXED WHITE) === */}
      <nav
        className={cn(
          "fixed bottom-0 left-0 right-0 z-[999] md:hidden w-full backdrop-blur-md rounded-t-[24px] pt-2 pb-3 px-2 select-none",
          "transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] transform-gpu will-change-transform",
          showMobileNavbar
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-[120%] opacity-0 pointer-events-none",
          "bg-white/95 border-t border-black/[0.08] shadow-[0_-4px_20px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)]"
        )}
      >
        <div className="grid grid-cols-5 items-center justify-items-center w-full max-w-md mx-auto relative">

          {/* Item 1: Home */}
          <TransitionLink
            href="/"
            className="flex flex-col items-center justify-center py-1 group cursor-pointer w-full"
          >
            <Home
              className={cn(
                "w-5 h-5 transition-all duration-300 group-active:scale-90",
                pathname === "/"
                  ? "text-violet-600 drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]"
                  : "text-zinc-500 hover:text-zinc-900"
              )}
            />
            <span
              className={cn(
                "text-[10px] font-semibold tracking-wider font-sans mt-1 transition-colors duration-300",
                pathname === "/"
                  ? "text-violet-600 font-bold"
                  : "text-zinc-500 group-hover:text-zinc-900"
              )}
            >
              Home
            </span>
          </TransitionLink>

          {/* Item 2: Projects */}
          <TransitionLink
            href="/projects"
            className="flex flex-col items-center justify-center py-1 group cursor-pointer w-full"
          >
            <FolderKanban
              className={cn(
                "w-5 h-5 transition-all duration-300 group-active:scale-90",
                pathname.startsWith("/projects")
                  ? "text-violet-600 drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]"
                  : "text-zinc-500 hover:text-zinc-900"
              )}
            />
            <span
              className={cn(
                "text-[10px] font-semibold tracking-wider font-sans mt-1 transition-colors duration-300",
                pathname.startsWith("/projects")
                  ? "text-violet-600 font-bold"
                  : "text-zinc-500 group-hover:text-zinc-900"
              )}
            >
              Projects
            </span>
          </TransitionLink>

          {/* Item 3: Center Raised Glowing Contact Button */}
          <div className="relative -top-5 flex flex-col items-center justify-center z-20">
            <div className="p-1 rounded-2xl border transition-colors duration-300 bg-white border-black/10 shadow-[0_8px_25px_rgba(139,92,246,0.3)]">
              <div className="p-[2px] rounded-xl bg-gradient-to-tr from-[#6c2bd9] via-[#8b5cf6] to-[#a78bfa] shadow-[0_0_15px_rgba(139,92,246,0.6)]">
                <TransitionLink
                  href="/contact"
                  className="w-12 h-12 rounded-[14px] bg-gradient-to-b from-violet-600 via-indigo-600 to-indigo-700 flex items-center justify-center active:scale-95 transition-transform group"
                  aria-label="Contact Me"
                >
                  <MessageSquare className="w-6 h-6 text-white fill-white/20 transition-transform duration-300 group-hover:scale-110" />
                </TransitionLink>
              </div>
            </div>
          </div>

          {/* Item 4: Blogs */}
          <TransitionLink
            href="/blogs"
            className="flex flex-col items-center justify-center py-1 group cursor-pointer w-full"
          >
            <BookOpen
              className={cn(
                "w-5 h-5 transition-all duration-300 group-active:scale-90",
                pathname.startsWith("/blogs")
                  ? "text-violet-600 drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]"
                  : "text-zinc-500 hover:text-zinc-900"
              )}
            />
            <span
              className={cn(
                "text-[10px] font-semibold tracking-wider font-sans mt-1 transition-colors duration-300",
                pathname.startsWith("/blogs")
                  ? "text-violet-600 font-bold"
                  : "text-zinc-500 group-hover:text-zinc-900"
              )}
            >
              Blogs
            </span>
          </TransitionLink>

          {/* Item 5: More */}
          <button
            onClick={openMobileMenu}
            className="flex flex-col items-center justify-center py-1 group cursor-pointer w-full"
          >
            <Menu
              className="w-5 h-5 transition-colors duration-300 group-active:scale-90 text-zinc-500 group-hover:text-zinc-900"
            />
            <span
              className="text-[10px] font-semibold tracking-wider font-sans mt-1 transition-colors duration-300 text-zinc-500 group-hover:text-zinc-900"
            >
              More
            </span>
          </button>

        </div>
      </nav>

      {/* === APPLE DYNAMIC ISLAND STYLE MOBILE MENU (MODAL & BACKDROP) === */}
      <div
        ref={overlayRef}
        onClick={closeMobileMenu}
        className={cn(
          "fixed inset-0 z-[1001] bg-black/75 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6",
          "invisible pointer-events-none" // Hidden by default, toggled via GSAP
        )}
      >
        <div
          ref={mobileMenuRef}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-sm sm:max-w-md bg-gradient-to-b from-[#141522]/95 via-[#0b0c16]/98 to-[#040408] border border-white/15 rounded-[36px] p-8 sm:p-10 shadow-[0_20px_70px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.2),0_0_40px_rgba(139,92,246,0.25)] flex flex-col items-center select-none overflow-hidden transform-gpu will-change-transform"
          style={{
            fontFamily: "var(--font-orbitron), sans-serif",
          }}
        >
          {/* Subtle Dynamic Island Notch / Pill Indicator */}
          <div className="w-12 h-1.5 rounded-full bg-white/20 mb-6" />

          {/* Navigation Links centered */}
          <div
            ref={mobileLinksRef}
            className="w-full flex flex-col items-center justify-center gap-5 text-center z-10 my-2"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <button
                  key={link.href}
                  onClick={() => handleMobileLinkClick(link.href)}
                  className="mobile-nav-link relative group block w-full outline-none py-1.5 active:scale-95 transition-transform"
                >
                  <div className="flex flex-col items-center">
                    <span className={cn(
                      "text-2xl sm:text-3xl font-bold uppercase tracking-wider transition-colors duration-300",
                      isActive
                        ? "text-white drop-shadow-[0_0_15px_rgba(167,139,250,0.8)]"
                        : "text-white/60 hover:text-white"
                    )}>
                      {link.name}
                    </span>

                    {/* Decorative active indicator */}
                    {isActive && (
                      <div className="h-0.5 w-12 bg-gradient-to-r from-violet-400 to-indigo-400 rounded-full mt-1.5 shadow-[0_0_10px_rgba(167,139,250,0.9)]" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Close Button Inside Modal */}
          <button
            onClick={closeMobileMenu}
            className="mt-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 active:scale-90 transition-all border border-white/15 cursor-pointer z-30 shadow-lg group"
            aria-label="Close menu"
          >
            <X size={22} className="text-white group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>
      </div>

      {/* === DESKTOP APPLE DOCK NAVIGATION (macOS Proximity Magnification) === */}
      <AppleDock />
    </>
  );
};

export default Navbar;
