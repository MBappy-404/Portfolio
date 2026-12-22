"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollToTop() {
  const pathname = usePathname();
  const lenis = useLenis();

  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;

    window.history.scrollRestoration = "manual";

    // Respect explicit hash navigation (e.g. /#about-section)
    if (window.location.hash) return;

    ScrollTrigger.clearScrollMemory();

    const resetToTop = () => {
      if (lenis) {
        lenis.stop();
        lenis.scrollTo(0, { immediate: true, force: true });
        lenis.resize();
        lenis.start();
      }
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    };

    // 1. Reset immediately before paint
    resetToTop();

    // 2. Re-confirm on next frame after new route layout/pin-spacers settle
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      resetToTop();
      raf2 = requestAnimationFrame(() => {
        resetToTop();
        ScrollTrigger.refresh();
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [pathname, lenis]);

  return null;
}
