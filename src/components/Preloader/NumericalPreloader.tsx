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
                    div.className = "num h-[100px]";
                    div.textContent = j.toString();
                    counter3.appendChild(div);
                }
            }
            const finalDiv = document.createElement("div");
            finalDiv.className = "num h-[100px]";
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
            tl.set(loaderContainerRef.current, { background: "none", scale: 60, rotate: 45, x: 2500, y: 1000 });
            tl.set(loader1Ref.current, { boxShadow: "none", opacity: 0, rotate: 90, y: -50, x: 0 });
            tl.set(loader2Ref.current, { boxShadow: "none", opacity: 0, rotate: 0, x: -75, y: 75 });

            // Fade in the black screen
            tl.to(loadingScreenRef.current, {
                opacity: 1, duration: 0.6, ease: "power2.inOut",
            }, 0);

            // Zoom the L-shape IN from huge to normal
            tl.to(loaderContainerRef.current, {
                scale: 1, rotate: 0, x: 0, y: 0,
                duration: 1.2, ease: "power3.inOut",
            }, 0);

            // Fade in the bars
            tl.to([loader1Ref.current, loader2Ref.current], {
                opacity: 1, duration: 0.8, ease: "power2.out",
            }, 0.2);
        }

        // ============================================================
        // MODE: FULL (Initial 0-100% counter + L-shape + zoom out)
        // ============================================================
        else if (mode === "full") {
            // Counter animations
            animateCounter(counter3, 5, 0);
            animateCounter(counter2Ref.current, 6, 0);
            animateCounter(counter1Ref.current, 2, 4);

            // Loader fill
            tl.fromTo(loader1Ref.current, { width: 0 }, { width: 200, duration: 6, ease: "power2.inOut" }, 0);
            tl.fromTo(loader2Ref.current, { width: 0 }, { width: 100, duration: 6, ease: "power2.inOut" }, 0);

            // Remove digits
            tl.to(".digit-anim", { top: "-150px", stagger: { amount: 0.25 }, duration: 0.8, ease: "power4.inOut" }, 6);
            tl.set(loaderContainerRef.current, { background: "none" }, 5.95);
            tl.set([loader1Ref.current, loader2Ref.current], { boxShadow: "none" }, 5.95);

            // L-shape formation
            tl.to(loader1Ref.current, { rotate: 90, y: -50, duration: 0.5, ease: "power3.out" }, 6);
            tl.to(loader2Ref.current, { x: -75, y: 75, duration: 0.5, ease: "power3.out" }, 6);

            // Zoom expansion (reveal content)
            tl.to(loaderContainerRef.current, {
                scale: 60, rotate: 45, x: 2500, y: 1000,
                duration: 1.0, ease: "power2.inOut",
                onStart: () => { if (onRevealRef.current) onRevealRef.current(); },
            }, 6.6);

            // Fade out screen
            tl.to(loadingScreenRef.current, {
                opacity: 0, duration: 0.6, ease: "power2.inOut",
                onStart: () => {
                    if (loadingScreenRef.current)
                        loadingScreenRef.current.style.pointerEvents = "none";
                },
            }, 6.9);
        }

        // ============================================================
        // MODE: TRANSITION (Entrance - L-shape already formed, zoom out)
        // ============================================================
        else if (mode === "transition") {
            // HARD RESET: Force everything into the correct starting state
            // This is critical because the previous exit animation left DOM in a specific state
            tl.set(loadingScreenRef.current, { opacity: 1, pointerEvents: "auto" });
            tl.set(loaderContainerRef.current, {
                background: "none", opacity: 1,
                scale: 1, rotate: 0, x: 0, y: 0,
            });
            tl.set(loader1Ref.current, {
                width: 200, height: 50,
                rotate: 90, y: -50, x: 0,
                opacity: 1, boxShadow: "none",
            });
            tl.set(loader2Ref.current, {
                width: 100, height: 50,
                rotate: 0, x: -75, y: 75,
                opacity: 1, boxShadow: "none",
            });

            // Tiny pause so the sets are applied before animation starts
            tl.to({}, { duration: 0.05 });

            // Zoom expansion (reveal content)
            tl.to(loaderContainerRef.current, {
                scale: 60, rotate: 45, x: 2500, y: 1000,
                duration: 1.0, ease: "power2.inOut",
                onStart: () => { if (onRevealRef.current) onRevealRef.current(); },
            });

            // Fade out screen
            tl.to(loadingScreenRef.current, {
                opacity: 0, duration: 0.6, ease: "power2.inOut",
                onStart: () => {
                    if (loadingScreenRef.current)
                        loadingScreenRef.current.style.pointerEvents = "none";
                },
            }, "-=0.4"); // Overlap with zoom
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
                className="absolute top-1/2 left-1/2 w-[300px] h-[50px] -translate-x-1/2 -translate-y-1/2 flex items-center bg-neutral-800"
            >
                <div
                    ref={loader1Ref}
                    className="relative bg-white w-[200px] h-[50px] origin-center shadow-lg"
                />
                <div
                    ref={loader2Ref}
                    className="relative bg-white w-[100px] h-[50px] origin-center shadow-lg"
                />
            </div>

            {mode === "full" && (
                <div
                    className="fixed left-12 bottom-12 flex h-[100px] text-[100px] leading-[102px] font-normal overflow-hidden"
                    style={{
                        clipPath: "polygon(0 0, 100% 0, 100% 100px, 0 100px)",
                    }}
                >
                    <div ref={counter1Ref} className="digit-anim relative -top-3">
                        <div className="num h-[100px]">0</div>
                        <div className="num h-[100px] relative left-3">1</div>
                    </div>

                    <div ref={counter2Ref} className="digit-anim relative -top-3">
                        <div className="num h-[100px]">0</div>
                        <div className="num h-[100px] relative left-2.5">1</div>
                        {[2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
                            <div key={n} className="num h-[100px]">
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