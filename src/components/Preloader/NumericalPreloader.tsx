"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface NumericalPreloaderProps {
    visible: boolean;
    mode?: "full" | "transition" | "exit";
    skipFormation?: boolean;
    onReveal?: () => void;
    onComplete?: () => void;
}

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

    // Store callbacks in refs so they don't trigger useEffect re-runs
    const onRevealRef = useRef(onReveal);
    const onCompleteRef = useRef(onComplete);
    onRevealRef.current = onReveal;
    onCompleteRef.current = onComplete;

    useEffect(() => {
        if (!visible) return;

        const counter3 = counter3Ref.current;

        // Populate counter3 (0–100 effect)
        if (counter3 && counter3.children.length === 0) {
            for (let i = 0; i < 2; i++) {
                for (let j = 0; j < 10; j++) {
                    const div = document.createElement("div");
                    div.className = "num h-[80px]";
                    div.textContent = j.toString();
                    counter3.appendChild(div);
                }
            }
            const finalDiv = document.createElement("div");
            finalDiv.className = "num h-[80px]";
            finalDiv.textContent = "0";
            counter3.appendChild(finalDiv);
        }

        const tl = gsap.timeline({
            onComplete: () => {
                if (onCompleteRef.current) onCompleteRef.current();
            },
        });

        const animateCounter = (
            counter: HTMLElement | null,
            duration: number,
            delay = 0
        ) => {
            if (!counter) return;
            const numElements = counter.querySelectorAll(".num");
            if (numElements.length === 0) return;
            const numHeight = (numElements[0] as HTMLElement).clientHeight || 100;
            const totalDistance = (numElements.length - 1) * numHeight;
            tl.to(counter, { y: -totalDistance, duration, ease: "power2.inOut" }, delay);
        };

        // ============================================================
        // MODE: EXIT (Cover the screen with L-shape zooming IN)
        // ============================================================
        if (mode === "exit") {
            // Start state: screen transparent, L-shape huge and invisible
            tl.set(loadingScreenRef.current, { opacity: 0, pointerEvents: "auto" });
            tl.set(loaderContainerRef.current, { background: "none", scale: 100, rotate: 30, x: 3000, y: 1200 });
            tl.set(loader1Ref.current, { boxShadow: "none", opacity: 0, rotate: 90, y: -30, x: 0 });
            tl.set(loader2Ref.current, { boxShadow: "none", opacity: 0, rotate: 0, x: -45, y: 45 });

            // Fade in the black screen
            tl.to(loadingScreenRef.current, {
                opacity: 1, duration: 0.6, ease: "power2.inOut",
            }, 0);

            // Zoom the L-shape IN from huge to normal
            tl.to(loaderContainerRef.current, {
                scale: 1, rotate: 0, x: 0, y: 0,
                duration: 1.0, ease: "expo.inOut",
            }, 0);

            // Fade in the bars
            tl.to([loader1Ref.current, loader2Ref.current], {
                opacity: 1, duration: 0.8, ease: "expo.out",
            }, 0.2);
        }

        // ============================================================
        // MODE: FULL (Initial 0-100% counter + L-shape + zoom out)
        // ============================================================
        else if (mode === "full") {
            // Counter animations
            animateCounter(counter3, 3.5, 0);
            animateCounter(counter2Ref.current, 4, 0);
            animateCounter(counter1Ref.current, 1.2, 2.8);

            // Loader fill
            tl.fromTo(loader1Ref.current, { width: 0 }, { width: 120, duration: 4, ease: "expo.inOut" }, 0);
            tl.fromTo(loader2Ref.current, { width: 0 }, { width: 60, duration: 4, ease: "expo.inOut" }, 0);

            // Remove digits
            tl.to(".digit-anim", { top: "-120px", stagger: { amount: 0.2 }, duration: 0.8, ease: "expo.inOut" }, 4);
            tl.set(loaderContainerRef.current, { background: "none" }, 3.95);
            tl.set([loader1Ref.current, loader2Ref.current], { boxShadow: "none" }, 3.95);

            // L-shape formation (mathematically centered on X/Y axis)
            tl.to(loader1Ref.current, { rotate: 90, y: -30, x: 0, duration: 0.5, ease: "power4.out" }, 4);
            tl.to(loader2Ref.current, { x: -45, y: 45, duration: 0.5, ease: "power4.out" }, 4);
            // Start rotation immediately with formation for a fluid feel (30 deg)
            tl.to(loaderContainerRef.current, { rotate: 30, duration: 1.6, ease: "expo.inOut" }, 4);

            // Zoom expansion (reveal content)
            tl.to(loaderContainerRef.current, {
                scale: 100, x: 3000, y: 1200,
                duration: 1.2, ease: "expo.inOut",
                onStart: () => { if (onRevealRef.current) onRevealRef.current(); },
            }, 4.4);

            // Fade out screen
            tl.to(loadingScreenRef.current, {
                opacity: 0, duration: 0.8, ease: "power2.inOut",
                onStart: () => {
                    if (loadingScreenRef.current)
                        loadingScreenRef.current.style.pointerEvents = "none";
                },
            }, 4.7);
        }

        // ============================================================
        // MODE: TRANSITION (Entrance - L-shape already formed, zoom out)
        // ============================================================
        else if (mode === "transition") {
            // No snap/glitch! Using the smaller L-shape already formed during EXIT.
            tl.set(loadingScreenRef.current, { opacity: 1, pointerEvents: "auto" });
            tl.set(loaderContainerRef.current, { background: "none", opacity: 1, scale: 1, rotate: 0, x: 0, y: 0 });

            // Bars stay in their smaller L-shape position (mathematically centered)
            tl.set(loader1Ref.current, { width: 120, height: 30, rotate: 90, y: -30, x: 0, opacity: 1, boxShadow: "none" });
            tl.set(loader2Ref.current, { width: 60, height: 30, rotate: 0, x: -45, y: 45, opacity: 1, boxShadow: "none" });

            // Start rotation immediately for a fluid feel (30 deg)
            tl.to(loaderContainerRef.current, { rotate: 30, duration: 1.6, ease: "expo.inOut" }, 0);

            // Smooth zoom expansion to reveal content (Delayed to create pre-zoom tilt)
            tl.to(loaderContainerRef.current, {
                scale: 100, x: 3000, y: 1200,
                duration: 1.2, ease: "expo.inOut",
                onStart: () => { if (onRevealRef.current) onRevealRef.current(); },
            }, 0.4);

            // Fade out screen with a nice overlap
            tl.to(loadingScreenRef.current, {
                opacity: 0, duration: 0.8, ease: "power2.inOut",
                onStart: () => {
                    if (loadingScreenRef.current)
                        loadingScreenRef.current.style.pointerEvents = "none";
                },
            }, 0.8); // Starts midway through zoom for a smooth reveal
        }

        return () => {
            tl.kill();
        };
    }, [visible, mode, skipFormation]);

    return (
        <div
            ref={loadingScreenRef}
            className="fixed inset-0 z-[200000] flex items-center justify-center bg-black text-white overflow-hidden pointer-events-auto"
        >
            <div
                ref={loaderContainerRef}
                className="absolute top-1/2 left-1/2 w-[180px] h-[30px] -translate-x-1/2 -translate-y-1/2 flex items-center bg-neutral-800"
            >
                <div
                    ref={loader1Ref}
                    className="relative bg-white w-[120px] h-[30px] origin-center shadow-lg"
                />
                <div
                    ref={loader2Ref}
                    className="relative bg-white w-[60px] h-[30px] origin-center shadow-lg"
                />
            </div>

            {mode === "full" && (
                <div
                    className="fixed left-12 bottom-12 flex h-[80px] text-[80px] leading-[82px] font-normal overflow-hidden"
                    style={{
                        clipPath: "polygon(0 0, 100% 0, 100% 80px, 0 80px)",
                    }}
                >
                    <div ref={counter1Ref} className="digit-anim relative -top-3">
                        <div className="num h-[80px]">0</div>
                        <div className="num h-[80px] relative left-3">1</div>
                    </div>

                    <div ref={counter2Ref} className="digit-anim relative -top-3">
                        <div className="num h-[80px]">0</div>
                        <div className="num h-[80px] relative left-2.5">1</div>
                        {[2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
                            <div key={n} className="num h-[80px]">
                                {n}
                            </div>
                        ))}
                    </div>

                    <div ref={counter3Ref} className="digit-anim relative -top-3" />
                </div>
            )}
        </div>
    );
}