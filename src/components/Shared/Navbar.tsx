"use client";

import React, { useLayoutEffect, useRef, useEffect, useState, useCallback } from "react";
import TransitionLink from "../Preloader/TransitionLink";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { Sparkles, X, ArrowRight, FolderKanban, BookOpen, Menu, Home, Mail, MessageSquare, Briefcase, Send } from "lucide-react";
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
  const [scrolled, setScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showNavbar, setShowNavbar] = useState(pathname !== "/");
  const [isOverDark, setIsOverDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isHome = pathname === "/";
      const currentScrollY = window.scrollY;

      if (currentScrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      if (isHome) {
        if (currentScrollY > 150) {
          setShowNavbar(true);
        } else {
          setShowNavbar(false);
        }
      } else {
        setShowNavbar(true);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const header = headerRef.current;
      const isMobile = window.innerWidth < 768;
      const isHome = pathname === "/";

      // Initial state
      gsap.set(header, {
        yPercent: isHome ? (isMobile ? 100 : -100) : 0,
        opacity: isHome ? 0 : 1,
        bottom: isMobile ? "1rem" : "auto",
        top: isMobile ? "auto" : "1rem",
        pointerEvents: isHome ? "none" : "auto"
      });

      // Entry animation (only run if NOT homepage)
      if (!isHome) {
        gsap.to(header, {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out"
        });
      }
    }, headerRef);

    return () => ctx.revert();
  }, [pathname]);

  // Animate Navbar in/out based on showNavbar state
  useEffect(() => {
    const header = headerRef.current;
    if (!header || pathname !== "/") return;

    const isMobile = window.innerWidth < 768;

    if (showNavbar) {
      gsap.to(header, {
        yPercent: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power2.out",
        overwrite: "auto",
        pointerEvents: "auto"
      });
    } else {
      gsap.to(header, {
        yPercent: isMobile ? 100 : -100,
        opacity: 0,
        duration: 0.5,
        ease: "power2.inOut",
        overwrite: "auto",
        pointerEvents: "none"
      });
    }
  }, [showNavbar, pathname]);

  // Dynamic ScrollTrigger to check if Navbar is scrolling over dark background sections
  useEffect(() => {
    if (pathname !== "/" || typeof window === "undefined") {
      setIsOverDark(false);
      return;
    }

    let triggers: ScrollTrigger[] = [];

    const timer = setTimeout(() => {
      const darkElements = Array.from(document.querySelectorAll("[data-dark-section='true']"));

      darkElements.forEach((el) => {
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: () => window.innerWidth < 768 ? "top bottom-=80px" : "top 80px",
          end: () => window.innerWidth < 768 ? "bottom bottom-=20px" : "bottom 20px",
          onToggle: () => {
            const anyActive = triggers.some((t) => t.isActive);
            setIsOverDark(anyActive);
          }
        });
        triggers.push(trigger);
      });

      ScrollTrigger.refresh();
    }, 1000);

    return () => {
      clearTimeout(timer);
      triggers.forEach((t) => t.kill());
    };
  }, [pathname]);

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

  // 3. Mobile Menu Animations (Simple & Clean)
  const openMobileMenu = useCallback(() => {
    setMobileMenuOpen(true);
    document.body.style.overflow = "hidden";

    const menu = mobileMenuRef.current;
    if (!menu) return;

    gsap.set(menu, { visibility: "visible", pointerEvents: "all" });
    gsap.fromTo(
      menu,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out"
      }
    );
  }, []);

  const closeMobileMenu = useCallback(() => {
    const menu = mobileMenuRef.current;
    if (!menu) return;

    gsap.to(menu, {
      opacity: 0,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        setMobileMenuOpen(false);
        document.body.style.overflow = "";
        gsap.set(menu, { visibility: "hidden", pointerEvents: "none" });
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
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
        
        .signature-logo {
          font-family: 'Dancing Script', cursive;
        }
      `}</style>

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
            "relative flex items-center justify-start transition-all duration-[750ms] ease-[cubic-bezier(0.25,1,0.5,1)] select-none overflow-hidden",
            isOverDark ? "border border-white/25" : "border border-white/10",
            isCollapsed
              ? cn(
                "w-[95px] h-10 px-3 rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.25)] cursor-pointer hover:border-violet-500/50 transition-colors duration-500",
                isOverDark ? "bg-zinc-800" : "bg-black"
              )
              : "w-[92%] md:w-[560px] h-14 px-5 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-xl shadow-[0_8px_32px_-4px_rgba(0,0,0,0.1)] dark:shadow-[0_8px_32px_-4px_rgba(255,255,255,0.05)]"
          )}
        >
          {/* --- Logo Section (Menu / Bappy Switcher) --- */}
          <div
            className={cn(
              "flex-shrink-0 h-9 flex items-center transition-all duration-[750ms] ease-[cubic-bezier(0.25,1,0.5,1)]",
              isCollapsed
                ? "relative left-1/2 -translate-x-1/2 w-[70px] justify-center"
                : "relative left-0 translate-x-0 w-[80px] justify-start"
            )}
          >
            {/* "Menu" Text (Shown when collapsed) */}
            <span
              className={cn(
                "absolute text-sm font-semibold tracking-wider text-white font-sans transition-all duration-[750ms] ease-[cubic-bezier(0.25,1,0.5,1)] whitespace-nowrap",
                isCollapsed
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-75 -translate-x-6 pointer-events-none"
              )}
            >
              Menu
            </span>

            {/* "Bappy" Cursive Logo (Shown when expanded) */}
            <TransitionLink
              href="/"
              className={cn(
                "absolute flex items-center transition-all duration-[750ms] ease-[cubic-bezier(0.25,1,0.5,1)] whitespace-nowrap",
                isCollapsed
                  ? "opacity-0 scale-75 translate-x-6 pointer-events-none"
                  : "opacity-100 scale-100"
              )}
            >
              <span className="signature-logo text-2xl md:text-3xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent group-hover:scale-105 transition-all duration-300">
                Bappy
              </span>
            </TransitionLink>
          </div>

          {/* --- Desktop Navigation --- */}
          <nav
            ref={navRef}
            className={cn(
              "hidden md:flex relative items-center bg-transparent transition-all duration-[750ms] ease-[cubic-bezier(0.25,1,0.5,1)] origin-center whitespace-nowrap",
              isCollapsed
                ? "max-w-0 opacity-0 pointer-events-none -translate-x-4 scale-75 overflow-hidden m-0 p-0"
                : "max-w-[420px] opacity-100 pointer-events-auto translate-x-0 scale-100 ml-auto"
            )}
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
        </div>
      </header>

      {/* === CLEAN & PREMIUM MOBILE BOTTOM DOCK (MOBILE ONLY) === */}
      <nav className="fixed bottom-0 left-0 right-0 z-[999] md:hidden pointer-events-auto w-full bg-[#050508]/95 backdrop-blur-2xl rounded-t-[24px] pt-2 pb-3 px-2 shadow-[inset_0_2px_12px_rgba(139,92,246,0.35),inset_0_1px_0_rgba(167,139,250,0.4)] select-none">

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
                  ? "text-[#a78bfa] drop-shadow-[0_0_8px_rgba(167,139,250,0.8)]"
                  : "text-gray-400 group-hover:text-white"
              )}
            />
            <span
              className={cn(
                "text-[10px] font-semibold tracking-wider font-sans mt-1 transition-colors duration-300",
                pathname === "/" ? "text-white font-bold" : "text-gray-400 group-hover:text-white"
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
                  ? "text-[#a78bfa] drop-shadow-[0_0_8px_rgba(167,139,250,0.8)]"
                  : "text-gray-400 group-hover:text-white"
              )}
            />
            <span
              className={cn(
                "text-[10px] font-semibold tracking-wider font-sans mt-1 transition-colors duration-300",
                pathname.startsWith("/projects") ? "text-white font-bold" : "text-gray-400 group-hover:text-white"
              )}
            >
              Projects
            </span>
          </TransitionLink>

          {/* Item 3: Center Raised Glowing Contact Button */}
          <div className="relative -top-5 flex flex-col items-center justify-center z-20">
            <div className="p-1 rounded-2xl bg-[#050508] border border-white/15 shadow-[0_0_20px_rgba(139,92,246,0.4)]">
              <div className="p-[2px] rounded-xl bg-gradient-to-tr from-[#6c2bd9] via-[#8b5cf6] to-[#a78bfa] shadow-[0_0_15px_rgba(139,92,246,0.6)]">
                <TransitionLink
                  href="/contact"
                  className="w-12 h-12 rounded-[14px] bg-gradient-to-b from-[#161824] to-[#06060a] flex items-center justify-center active:scale-95 transition-transform group"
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
                  ? "text-[#a78bfa] drop-shadow-[0_0_8px_rgba(167,139,250,0.8)]"
                  : "text-gray-400 group-hover:text-white"
              )}
            />
            <span
              className={cn(
                "text-[10px] font-semibold tracking-wider font-sans mt-1 transition-colors duration-300",
                pathname.startsWith("/blogs") ? "text-white font-bold" : "text-gray-400 group-hover:text-white"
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
            <Menu className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300 group-active:scale-90" />
            <span className="text-[10px] font-semibold tracking-wider font-sans mt-1 text-gray-400 group-hover:text-white transition-colors duration-300">
              More
            </span>
          </button>

        </div>
      </nav>

      {/* === MOBILE MENU (Fancy Full-Screen Overlay) === */}
      <div
        ref={mobileMenuRef}
        className={cn(
          "fixed inset-0 z-[1001] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-8",
          "invisible pointer-events-none" // Hidden by default, toggled via GSAP
        )}
        style={{
          fontFamily: "var(--font-orbitron), sans-serif",
        }}
      >
        {/* Navigation Links centered */}
        <div
          ref={mobileLinksRef}
          className="w-full max-w-lg flex flex-col items-center justify-center gap-7 text-center z-10"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <button
                key={link.href}
                onClick={() => handleMobileLinkClick(link.href)}
                className="relative group block w-full outline-none"
              >
                <div className="flex flex-col items-center">
                  <span className={cn(
                    "text-3xl md:text-5xl font-bold uppercase tracking-wider",
                    isActive
                      ? "text-white"
                      : "text-white/60 hover:text-white"
                  )}>
                    {link.name}
                  </span>

                  {/* Decorative line below */}
                  {isActive && (
                    <div className="h-0.5 w-16 bg-[#a78bfa] rounded-full mt-1.5" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Close Button Inside Overlay (Bottom Positioned) */}
        <button
          onClick={closeMobileMenu}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 active:scale-95 transition-all border border-white/15 cursor-pointer z-30 shadow-[0_0_20px_rgba(0,0,0,0.5)] group"
          aria-label="Close menu"
        >
          <X size={26} className="text-white" />
        </button>
      </div>
    </>
  );
};

export default Navbar;
