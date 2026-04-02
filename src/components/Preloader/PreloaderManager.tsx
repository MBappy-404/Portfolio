"use client";

import React, { useCallback, useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import NumericalPreloader from "./NumericalPreloader";
import { usePreloader } from "./PreloaderContext";

// Phase-based state machine:
// "initial" → "idle"
// "idle" → "exiting" → "waiting" → "entering" → "idle"
type Phase = "idle" | "initial" | "exiting" | "waiting" | "entering";

export default function PreloaderManager({
    children,
}: {
    children: React.ReactNode;
}) {
    const { isExiting, setExitComplete, clearTransition } = usePreloader();
    const [phase, setPhase] = useState<Phase>("initial");
    const [contentVisible, setContentVisible] = useState(false);
    const pathname = usePathname();
    const prevPathname = useRef(pathname);

    // --- DETECT WHEN CONTEXT TRIGGERS EXIT ---
    useEffect(() => {
        if (isExiting && phase === "idle") {
            setPhase("exiting");
            setContentVisible(false);
        }
    }, [isExiting, phase]);

    // --- DETECT PATHNAME CHANGE → START ENTRANCE ---
    useEffect(() => {
        if (prevPathname.current !== pathname) {
            prevPathname.current = pathname;
            // The page has actually changed. Start the entrance animation.
            if (phase === "waiting" || phase === "exiting") {
                setPhase("entering");
            }
        }
    }, [pathname, phase]);

    // --- CALLBACKS ---
    const handleReveal = useCallback(() => {
        console.log("PreloaderManager: Revealing content.");
        setContentVisible(true);
    }, []);

    const handleExitComplete = useCallback(() => {
        console.log("PreloaderManager: Exit animation done → navigating.");
        // Trigger navigation
        setExitComplete();
        // Move to "waiting" — the pathname effect will detect the change
        // and transition to "entering". The preloader stays mounted
        // because phase !== "idle".
        setPhase("waiting");
    }, [setExitComplete]);

    const handleEnterComplete = useCallback(() => {
        console.log("PreloaderManager: Enter animation done → idle.");
        setPhase("idle");
        clearTransition();
    }, [clearTransition]);

    const handleInitialComplete = useCallback(() => {
        console.log("PreloaderManager: Initial load complete → idle.");
        setPhase("idle");
    }, []);

    // --- DETERMINE WHAT TO SHOW ---
    const showPreloader = phase !== "idle";

    // Determine mode and callbacks based on current phase
    let preloaderMode: "full" | "exit" | "transition" = "full";
    let onComplete: (() => void) | undefined;

    if (phase === "initial") {
        preloaderMode = "full";
        onComplete = handleInitialComplete;
    } else if (phase === "exiting") {
        preloaderMode = "exit";
        onComplete = handleExitComplete;
    } else if (phase === "entering") {
        preloaderMode = "transition";
        onComplete = handleEnterComplete;
    } else if (phase === "waiting") {
        // Keep the screen covered while waiting for navigation
        preloaderMode = "exit";
        onComplete = undefined; // Don't fire anything — we're holding
    }

    return (
        <div className={showPreloader ? "pointer-events-none" : "pointer-events-auto"}>
            {showPreloader && (
                <NumericalPreloader
                    visible={true}
                    mode={preloaderMode}
                    skipFormation={phase === "entering"}
                    onReveal={handleReveal}
                    onComplete={onComplete}
                />
            )}
            <div
                className={`relative transition-opacity duration-300 ${contentVisible ? "opacity-100" : "opacity-0"}`}
            >
                {children}
            </div>
        </div>
    );
}
