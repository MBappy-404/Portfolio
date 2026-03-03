"use client";

import React, { useCallback, useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import NumericalPreloader from "./NumericalPreloader";

export default function PreloaderManager({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  // Preloader lifecycle control
  const startPreloader = () => {
    setLoading(true);
    setShowContent(false);
    console.log("PreloaderManager: Preloader cycle initiated.");
  };

  useEffect(() => {
    // Logic for initial load
    if (loading && !showContent) {
      startPreloader();
    }
  }, []); // Run once on mount

  useEffect(() => {
    // Logic for pathname changes
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      startPreloader();
    }
  }, [pathname]);

  const handleReveal = useCallback(() => {
    console.log("PreloaderManager: Content reveal triggered.");
    setShowContent(true);
  }, []);

  const handleComplete = useCallback(() => {
    console.log("PreloaderManager: Preloader cleanup triggered.");
    setLoading(false);
  }, []);

  return (
    <div className={loading ? "pointer-events-none" : "pointer-events-auto"}>
      {loading && (
        <NumericalPreloader
          visible={loading}
          onReveal={handleReveal}
          onComplete={handleComplete}
        />
      )}
      <div
        className={`relative transition-opacity duration-1000 ${showContent ? "opacity-100" : "opacity-0"
          }`}
      >
        {children}
      </div>
    </div>
  );
}
