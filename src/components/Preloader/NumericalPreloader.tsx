"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface NumericalPreloaderProps {
    visible: boolean;
    mode?: "full" | "transition" | "exit";
    skipFormation?: boolean;
    onReveal?: () => void;
    onComplete?: () => void;
}

const COUNTER3_DIGITS = [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
    0,
];

export default function NumericalPreloader({
    visible,
    mode = "full",
    skipFormation = false,
    onReveal,
    onComplete,
}: NumericalPreloaderProps) {
    const counter1Ref = useRef<HTMLDivElement>(null);
    const counter2Ref = useRef<HTMLDivElement>(null);
    const counter3Ref = useRef<HTMLDivElement>(null);
    const loader1Ref = useRef<HTMLDivElement>(null);
    const loader2Ref = useRef<HTMLDivElement>(null);
    const loaderContainerRef = useRef<HTMLDivElement>(null);
    const loadingScreenRef = useRef<HTMLDivElement>(null);
    const loadingLabelRef = useRef<HTMLDivElement>(null);

    // Store callbacks in refs so they don't trigger useEffect re-runs
    const onRevealRef = useRef(onReveal);
    const onCompleteRef = useRef(onComplete);
    onRevealRef.current = onReveal;
    onCompleteRef.current = onComplete;

    useEffect(() => {
        if (!visible) return;

        // Keep exact same visual trajectory (x = scale * 25, y = scale * 10),
        // while avoiding ~10x wasted GPU texture VRAM on smaller mobile screens.
        const isMobile = window.innerWidth < 768;
        const zoomScale = isMobile ? 58 : 180;
        const zoomX = zoomScale * 25;
        const zoomY = zoomScale * 10;

        const tl = gsap.timeline({
            onComplete: () => {
                if (onCompleteRef.current) onCompleteRef.current();
            },
        });

        const animateCounter = (
            counter: HTMLElement | null,
            steps: number,
            duration: number,
            delay = 0
        ) => {
            if (!counter) return;
            // Fixed 80px step avoids forced clientHeight layout reflow on mount
            const totalDistance = steps * 80;
            tl.to(counter, { y: -totalDistance, duration, ease: "power2.inOut", force3D: true }, delay);
        };

        // ============================================================
        // MODE: EXIT (Cover the screen with L-shape zooming IN)
        // ============================================================
        if (mode === "exit") {
            tl.set(loadingScreenRef.current, { opacity: 0, pointerEvents: "auto" });
            tl.set(loaderContainerRef.current, { background: "none", scale: zoomScale, rotate: 30, x: zoomX, y: zoomY, force3D: true });
            tl.set(loader1Ref.current, { boxShadow: "none", opacity: 0, rotate: 90, y: -23, x: 0, force3D: true });
            tl.set(loader2Ref.current, { boxShadow: "none", opacity: 0, rotate: 0, x: -35, y: 35, force3D: true });

            tl.to(loadingScreenRef.current, {
                opacity: 1, duration: 0.5, ease: "power2.inOut",
            }, 0);

            tl.to(loaderContainerRef.current, {
                scale: 1, rotate: 0, x: 0, y: 0,
                duration: 0.75, ease: "expo.inOut",
                force3D: true,
            }, 0);

            tl.to([loader1Ref.current, loader2Ref.current], {
                opacity: 1, duration: 0.6, ease: "power2.out",
            }, 0.05);
        }

        // ============================================================
        // MODE: FULL (Initial Website Load: 0-100% -> L-Shape Forms -> Deep 3D Zoom Out)
        // ============================================================
        else if (mode === "full") {
            // 1. Counter animations (0% -> 100%, pure GPU translateY)
            animateCounter(counter3Ref.current, COUNTER3_DIGITS.length - 1, 3.5, 0);
            animateCounter(counter2Ref.current, 10, 4, 0);
            animateCounter(counter1Ref.current, 1, 1.2, 2.8);

            // GPU-only scaleX bar fill (zero per-frame width layout reflow)
            tl.set([loader1Ref.current, loader2Ref.current], {
                scaleX: 0,
                transformOrigin: "left center",
                force3D: true,
            }, 0);
            tl.to(loader1Ref.current, { scaleX: 1, duration: 2.6, ease: "power2.in", force3D: true }, 0);
            tl.to(loader2Ref.current, { scaleX: 1, duration: 1.4, ease: "power2.out", force3D: true }, 2.6);

            // 2. Remove digits (GPU y instead of layout-thrashing top) and "Loading" text at 4.0s
            tl.to(".digit-anim", { y: "-=120", stagger: { amount: 0.2 }, duration: 0.8, ease: "expo.inOut", force3D: true }, 4);
            if (loadingLabelRef.current) {
                tl.to(loadingLabelRef.current, { opacity: 0, duration: 0.4, ease: "power2.out", force3D: true }, 4);
            }
            tl.set(loaderContainerRef.current, { background: "none" }, 3.95);
            tl.set([loader1Ref.current, loader2Ref.current], {
                boxShadow: "none",
                transformOrigin: "center center",
            }, 3.95);

            // 3. Compact L-shape forms cleanly (untouched geometry)
            tl.to(loader1Ref.current, { rotate: 90, y: -23, x: 0, duration: 0.5, ease: "power4.out", force3D: true }, 4);
            tl.to(loader2Ref.current, { x: -35, y: 35, duration: 0.5, ease: "power4.out", force3D: true }, 4);

            // 4. Fluid 30 deg rotation starts immediately with formation
            tl.to(loaderContainerRef.current, { rotate: 30, duration: 1.5, ease: "expo.inOut", force3D: true }, 4);

            // 5. L-shape zooms deep through the camera to completely cover 100% of full screen
            tl.to(loaderContainerRef.current, {
                scale: zoomScale, x: zoomX, y: zoomY,
                duration: 1.2, ease: "expo.inOut",
                force3D: true,
                onStart: () => { if (onRevealRef.current) onRevealRef.current(); },
            }, 4.4);

            // 6. Screen fades to transparent
            tl.to(loadingScreenRef.current, {
                opacity: 0, duration: 0.8, ease: "power2.inOut",
                onStart: () => {
                    if (loadingScreenRef.current)
                        loadingScreenRef.current.style.pointerEvents = "none";
                },
            }, 4.7);
        }

        // ============================================================
        // MODE: TRANSITION (Page Entrance: Pure smooth L-shape 3D Zoom Out)
        // ============================================================
        else if (mode === "transition") {
            tl.set(loadingScreenRef.current, { opacity: 1, pointerEvents: "auto" });
            tl.set(loaderContainerRef.current, { background: "none", opacity: 1, scale: 1, rotate: 0, x: 0, y: 0, force3D: true });

            // Bars strictly in compact L-shape position
            tl.set(loader1Ref.current, { width: 92, height: 24, rotate: 90, y: -23, x: 0, opacity: 1, boxShadow: "none", force3D: true });
            tl.set(loader2Ref.current, { width: 48, height: 24, rotate: 0, x: -35, y: 35, opacity: 1, boxShadow: "none", force3D: true });

            // 1. Fluid 30 deg rotation
            tl.to(loaderContainerRef.current, { rotate: 30, duration: 1.1, ease: "expo.inOut", force3D: true }, 0);

            // 2. Deep zoom expansion to reveal new page content (100% full screen cover)
            tl.to(loaderContainerRef.current, {
                scale: zoomScale, x: zoomX, y: zoomY,
                duration: 1.05, ease: "expo.inOut",
                force3D: true,
                onStart: () => { if (onRevealRef.current) onRevealRef.current(); },
            }, 0.25);

            // 3. Fade out screen
            tl.to(loadingScreenRef.current, {
                opacity: 0, duration: 0.7, ease: "power2.inOut",
                onStart: () => {
                    if (loadingScreenRef.current)
                        loadingScreenRef.current.style.pointerEvents = "none";
                },
            }, 0.55);
        }

        return () => {
            tl.kill();
        };
    }, [visible, mode, skipFormation]);

    return (
        <div
            ref={loadingScreenRef}
            className="fixed inset-0 z-[200000] flex items-center justify-center bg-black text-white overflow-hidden pointer-events-auto touch-none select-none font-sans will-change-[opacity]"
        >
            <div
                ref={loaderContainerRef}
                className={`absolute top-1/2 left-1/2 w-[140px] h-[24px] -translate-x-1/2 -translate-y-1/2 flex items-center ${mode === "full" ? "bg-neutral-800" : "bg-transparent"} transform-gpu will-change-transform [backface-visibility:hidden]`}
            >
                <div
                    ref={loader1Ref}
                    className="relative bg-white w-[92px] h-[24px] origin-center transform-gpu will-change-transform [backface-visibility:hidden]"
                />
                <div
                    ref={loader2Ref}
                    className="relative bg-white w-[48px] h-[24px] origin-center transform-gpu will-change-transform [backface-visibility:hidden]"
                />
            </div>

            {/* "Loading" text beneath the loading bar on initial full load */}
            {mode === "full" && (
                <div
                    ref={loadingLabelRef}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-[30px] text-white/90 text-xs sm:text-sm font-medium tracking-[0.25em] uppercase select-none pointer-events-none will-change-transform"
                >
                    Loading
                </div>
            )}

            {mode === "full" && (
                <div className="fixed left-12 bottom-12 flex h-[80px] text-[80px] leading-[82px] font-normal overflow-hidden">
                    <div ref={counter1Ref} className="digit-anim relative -top-3 will-change-transform">
                        <div className="num h-[80px]">0</div>
                        <div className="num h-[80px] relative left-3">1</div>
                    </div>

                    <div ref={counter2Ref} className="digit-anim relative -top-3 will-change-transform">
                        <div className="num h-[80px]">0</div>
                        <div className="num h-[80px] relative left-2.5">1</div>
                        {[2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
                            <div key={n} className="num h-[80px]">
                                {n}
                            </div>
                        ))}
                    </div>

                    <div ref={counter3Ref} className="digit-anim relative -top-3 will-change-transform">
                        {COUNTER3_DIGITS.map((n, i) => (
                            <div key={i} className="num h-[80px]">
                                {n}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
