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
            tl.to(counter, { y: -totalDistance, duration, ease: "power2.inOut", force3D: true }, delay);
        };

        // ============================================================
        // MODE: EXIT (Cover the screen with L-shape zooming IN)
        // ============================================================
        if (mode === "exit") {
            // Start state: screen transparent, L-shape huge and invisible
            tl.set(loadingScreenRef.current, { opacity: 0, pointerEvents: "auto" });
            tl.set(loaderContainerRef.current, { background: "none", scale: 180, rotate: 30, x: 4500, y: 1800, force3D: true });
            tl.set(loader1Ref.current, { boxShadow: "none", opacity: 0, rotate: 90, y: -23, x: 0, force3D: true });
            tl.set(loader2Ref.current, { boxShadow: "none", opacity: 0, rotate: 0, x: -35, y: 35, force3D: true });

            // Fade in the black screen smoothly
            tl.to(loadingScreenRef.current, {
                opacity: 1, duration: 0.5, ease: "power2.inOut",
            }, 0);

            // Zoom the L-shape IN from huge to normal
            tl.to(loaderContainerRef.current, {
                scale: 1, rotate: 0, x: 0, y: 0,
                duration: 0.75, ease: "expo.inOut",
                force3D: true,
            }, 0);

            // Fade in the bars
            tl.to([loader1Ref.current, loader2Ref.current], {
                opacity: 1, duration: 0.6, ease: "power2.out",
            }, 0.05);
        }

        // ============================================================
        // MODE: FULL (Initial Website Load: 0-100% -> L-Shape Forms -> Deep 3D Zoom Out)
        // ============================================================
        else if (mode === "full") {
            // 1. Counter animations (0% -> 100%)
            animateCounter(counter3, 3.5, 0);
            animateCounter(counter2Ref.current, 4, 0);
            animateCounter(counter1Ref.current, 1.2, 2.8);

            // Loader bar fills (Compact 140px total: 92px + 48px)
            tl.fromTo(loader1Ref.current, { width: 0 }, { width: 92, duration: 4, ease: "expo.inOut", force3D: true }, 0);
            tl.fromTo(loader2Ref.current, { width: 0 }, { width: 48, duration: 4, ease: "expo.inOut", force3D: true }, 0);

            // 2. Remove digits and "Loading" text at 4.0s
            tl.to(".digit-anim", { top: "-120px", stagger: { amount: 0.2 }, duration: 0.8, ease: "expo.inOut", force3D: true }, 4);
            if (loadingLabelRef.current) {
                tl.to(loadingLabelRef.current, { opacity: 0, duration: 0.4, ease: "power2.out" }, 4);
            }
            tl.set(loaderContainerRef.current, { background: "none" }, 3.95);
            tl.set([loader1Ref.current, loader2Ref.current], { boxShadow: "none" }, 3.95);

            // 3. Compact L-shape forms cleanly
            tl.to(loader1Ref.current, { rotate: 90, y: -23, x: 0, duration: 0.5, ease: "power4.out", force3D: true }, 4);
            tl.to(loader2Ref.current, { x: -35, y: 35, duration: 0.5, ease: "power4.out", force3D: true }, 4);

            // 4. Fluid 30 deg rotation starts immediately with formation
            tl.to(loaderContainerRef.current, { rotate: 30, duration: 1.5, ease: "expo.inOut", force3D: true }, 4);

            // 5. L-shape zooms deep through the camera to completely cover 100% of full screen
            tl.to(loaderContainerRef.current, {
                scale: 180, x: 4500, y: 1800,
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
                scale: 180, x: 4500, y: 1800,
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
            className="fixed inset-0 z-[200000] flex items-center justify-center bg-black text-white overflow-hidden pointer-events-auto select-none font-sans will-change-[opacity]"
        >
            <div
                ref={loaderContainerRef}
                className={`absolute top-1/2 left-1/2 w-[140px] h-[24px] -translate-x-1/2 -translate-y-1/2 flex items-center ${mode === "full" ? "bg-neutral-800" : "bg-transparent"} transform-gpu will-change-transform [backface-visibility:hidden]`}
            >
                <div
                    ref={loader1Ref}
                    className="relative bg-white w-[92px] h-[24px] origin-center shadow-lg transform-gpu will-change-transform [backface-visibility:hidden]"
                />
                <div
                    ref={loader2Ref}
                    className="relative bg-white w-[48px] h-[24px] origin-center shadow-lg transform-gpu will-change-transform [backface-visibility:hidden]"
                />
            </div>

            {/* "Loading" text beneath the loading bar on initial full load */}
            {mode === "full" && (
                <div
                    ref={loadingLabelRef}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-[30px] text-white/90 text-xs sm:text-sm font-medium tracking-[0.25em] uppercase select-none pointer-events-none will-change-transform drop-shadow-[0_0_12px_rgba(255,255,255,0.6)]"
                >
                    Loading
                </div>
            )}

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