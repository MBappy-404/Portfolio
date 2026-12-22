"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, Star, Quote } from "lucide-react";

import { VideoAccordion, VideoAccordionCard } from "./VideoAccordion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const testimonials: VideoAccordionCard[] = [
  {
    id: "review-1",
    title: "Sarah Jenkins (CEO, TechHive)",
    video: "https://videos.pexels.com/video-files/9032400/9032400-hd_1920_1080_25fps.mp4",
    poster: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-2",
    title: "Alex Rivera (Product Owner, FlowState)",
    video: "https://videos.pexels.com/video-files/6774220/6774220-hd_1920_1080_30fps.mp4",
    poster: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-3",
    title: "Elena Rostova (CTO, Nexus Labs)",
    video: "https://videos.pexels.com/video-files/8135877/8135877-hd_1920_1080_25fps.mp4",
    poster: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-4",
    title: "Marcus Chen (Founder, Zenith Agency)",
    video: "https://videos.pexels.com/video-files/5377684/5377684-hd_1920_1080_25fps.mp4",
    poster: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-5",
    title: "David Kim (Lead Designer, Horizon)",
    video: "https://videos.pexels.com/video-files/4811865/4811865-hd_1920_1080_30fps.mp4",
    poster: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-6",
    title: "Sophia Martinez (VP Engineering, CloudScale)",
    video: "https://videos.pexels.com/video-files/7592608/7592608-uhd_1440_2496_30fps.mp4",
    poster: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-7",
    title: "Liam Vance (Founder, Stride AI)",
    video: "https://videos.pexels.com/video-files/856030/856030-hd_1920_1080_25fps.mp4",
    poster: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-8",
    title: "Chloe Bennett (Product Manager, Elevate)",
    video: "https://res.cloudinary.com/demo/video/upload/w_1200,q_auto/v1/elephants.mp4",
    poster: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-9",
    title: "James Wilson (Head of Product, Apex)",
    video: "https://videos.pexels.com/video-files/9032400/9032400-hd_1920_1080_25fps.mp4",
    poster: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-10",
    title: "Anna Schmidt (Founder, Veloce Studio)",
    video: "https://videos.pexels.com/video-files/6774220/6774220-hd_1920_1080_30fps.mp4",
    poster: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

const parallaxCards = [
  // Title — top center
  {
    scale: 3.2,
    top: "-36vh",
    left: "0",
    w: "40vw",
    type: "title" as const,
  },
  // Review 1 (Shomik Ujzaman — Crazy Artist Studio) — top left
  {
    scale: 7,
    top: "-12vh",
    left: "-32vw",
    w: "19vw",
    type: "review" as const,
    name: "Shomik Ujzaman",
    role: "CEO at Crazy Artist Studio",
    quote: "Bappy did an awesome job on my website! The design is sleek, clean, and super professional. He delivered exactly what I envisioned.",
    stars: 5,
  },
  // Review 2 (Abdullah Al Maruf — Arodesk) — top right
  {
    scale: 6.5,
    top: "-12vh",
    left: "32vw",
    w: "19vw",
    type: "review" as const,
    name: "Abdullah Al Maruf",
    role: "Web Designer at Arodesk",
    quote: "Demonstrated strong proficiency in JavaScript, HTML & CSS at Arodesk, building multiple projects with great dedication and quick learning abilities.",
    stars: 5,
  },
  // Review 3 (Jhanker Mahbub — Programming Hero) — bottom left
  {
    scale: 9,
    top: "16vh",
    left: "-23vw",
    w: "19vw",
    type: "review" as const,
    name: "Jhanker Mahbub",
    role: "CEO at Programming Hero",
    quote: "Hard-working, dedicated, and skilled in React & web tech. Finished assigned tasks on time—you did it, and we are proud of you!",
    stars: 5,
  },
  // Stat card — bottom right (closer to play icon, reduced width)
  {
    scale: 11,
    top: "16vh",
    left: "23vw",
    w: "14vw",
    type: "stat" as const,
  },
];

export default function ClientsReview() {
  const containerRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const revealWrapperRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const playTextRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const parallaxLayerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current || !pinWrapperRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        // === ENTRY ANIMATION — fade in section content before pin starts ===
        const entryTl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 90%",
            end: "top top",
            scrub: 0.5,
          }
        });

        // Fade in the pin wrapper content
        entryTl.fromTo(
          pinWrapperRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1, ease: "power2.out" },
          0
        );

        // === SCROLL-TRIGGERED ZOOM ANIMATION ===
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            pin: pinWrapperRef.current,
            anticipatePin: 1,
          }
        });

        tl.fromTo(
          revealWrapperRef.current,
          { clipPath: "circle(75px at 50% 58%)" },
          { clipPath: "circle(1800px at 50% 58%)", duration: 0.7, ease: "power2.inOut" },
          0
        );

        tl.fromTo(
          badgeRef.current,
          { scale: 1, xPercent: -50, yPercent: -50 },
          { scale: 50, xPercent: -50, yPercent: -50, duration: 0.65, ease: "power2.in" },
          0
        );

        tl.fromTo(
          badgeRef.current,
          { autoAlpha: 1 },
          { autoAlpha: 0, duration: 0.45, ease: "power2.in" },
          0.2
        );

        tl.fromTo(
          playTextRef.current,
          { scale: 1, filter: "invert(1) brightness(0)" },
          { scale: 2.2, filter: "invert(0) brightness(1)", duration: 0.5, ease: "power1.out" },
          0
        );

        parallaxLayerRefs.current.forEach((el, i) => {
          if (!el) return;
          tl.fromTo(
            el,
            { scale: 1 },
            { scale: parallaxCards[i].scale, duration: 0.55, ease: "power1.inOut" },
            0
          );
        });

        tl.fromTo(
          contentRef.current,
          { opacity: 0, scale: 0.85, y: 50 },
          { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: "power2.out" },
          0.45
        );
      });
    }, containerRef);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full md:h-[300vh] h-auto bg-[#05050f] md:bg-white text-slate-950 font-orbitron select-none py-12 md:py-0 overflow-hidden"
    >
      {/* ===== ANIMATED BACKGROUND (White theme for desktop parallax) ===== */}
      <div className="hidden md:block absolute inset-0 overflow-hidden">
        {/* Gradient orbs - lighter for white bg */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-[100px] animate-[pulse_8s_ease-in-out_infinite] transform-gpu will-change-transform" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-200/40 rounded-full blur-[80px] animate-[pulse_6s_ease-in-out_infinite_1s] transform-gpu will-change-transform" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-200/30 rounded-full blur-[110px] animate-[pulse_10s_ease-in-out_infinite_2s] transform-gpu will-change-transform" />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px"
        }} />

        {/* Floating particles - darker for white bg */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/50 rounded-full animate-[float_8s_ease-in-out_infinite]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <div
        ref={pinWrapperRef}
        className="w-full md:h-screen h-auto relative overflow-hidden flex flex-col justify-center items-center opacity-100 md:opacity-0"
      >
        {/* ===== PARALLAX ZOOM LAYERS ===== */}
        {parallaxCards.map((card, i) => (
          <div
            key={i}
            ref={(el) => { parallaxLayerRefs.current[i] = el; }}
            className="hidden md:flex absolute inset-0 w-full h-full items-center justify-center pointer-events-none z-[2] will-change-transform"
          >
            <div
              className="relative"
              style={{
                top: card.top,
                left: card.left,
                width: card.w,
              }}
            >
              {card.type === "title" && (
                <div className="text-center pb-6 flex flex-col gap-2 items-center">
                  <span className="text-[#6c2bd9] text-sm font-medium uppercase tracking-wider font-orbitron">
                    Client Feedback
                  </span>
                  <h2 className="text-4xl md:text-5xl font-bold text-slate-900 font-orbitron">
                    What Clients Say
                  </h2>
                  <div className="w-16 h-1 bg-[#6c2bd9]/50 rounded-full mt-4" />
                  <p className="text-zinc-500 font-sans text-xs md:text-sm max-w-md mt-2">
                    Scroll down to reveal the interactive reviews
                  </p>
                </div>
              )}

              {card.type === "review" && (
                <div className="group relative bg-white/80 backdrop-blur-xl rounded-2xl p-5 shadow-xl border border-slate-200/60 overflow-hidden">
                  {/* Animated border glow */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-[-1px] rounded-2xl bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500 opacity-50 blur-sm" />
                  </div>

                  {/* Quote icon */}
                  <div className="absolute top-3 right-3 opacity-10">
                    <Quote className="w-8 h-8 text-purple-600" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: card.stars }).map((_, s) => (
                        <Star key={s} className="w-4 h-4 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 font-sans italic mb-4 relative">
                      <span className="text-purple-400/50 text-lg">&ldquo;</span>
                      {card.quote}
                      <span className="text-purple-400/50 text-lg">&rdquo;</span>
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full blur-md opacity-30" />
                        <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white text-sm font-bold">
                          {card.name.charAt(0)}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800 font-sans">{card.name}</p>
                        <p className="text-xs text-slate-500 font-sans">{card.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {card.type === "stat" && (
                <div className="relative bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl p-5 shadow-2xl text-center overflow-hidden">
                  {/* Animated shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shine_3s_ease-in-out_infinite]" />

                  <div className="relative z-10">
                    <p className="text-5xl font-black text-white mb-1 drop-shadow-lg">4.9</p>
                    <div className="flex gap-1 justify-center mb-3">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="w-5 h-5 text-amber-300 fill-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]" />
                      ))}
                    </div>
                    <p className="text-sm text-white/90 font-sans font-medium">Average Rating</p>
                    <p className="text-xs text-white/60 font-sans mt-1">From 50+ Projects</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* ===== REVEAL MASK (DARK SECTION WITH FULL AMBIENT LIGHT VIBES) ===== */}
        <div
          ref={revealWrapperRef}
          data-dark-section="true"
          className="relative md:absolute md:inset-0 w-full min-h-full bg-[#05050f] z-[15] flex flex-col justify-center items-center overflow-hidden py-8 md:py-16 [clip-path:none] md:[clip-path:circle(75px_at_50%_58%)]"
        >
          {/* Mobile Lightweight Ambient Glow (Fast GPU performance) */}
          <div className="md:hidden absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(147,51,234,0.18),transparent_75%)] pointer-events-none" />

          {/* Desktop Ambient Glowing Orbs - Center, Left & Right */}
          <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-purple-600/30 rounded-full blur-[140px] pointer-events-none animate-[pulse_8s_ease-in-out_infinite]" />
          <div className="hidden md:block absolute top-1/3 -left-20 w-[650px] h-[600px] bg-purple-600/35 rounded-full blur-[140px] pointer-events-none animate-[pulse_7s_ease-in-out_infinite]" />
          <div className="hidden md:block absolute bottom-10 left-0 w-[550px] h-[400px] bg-indigo-600/30 rounded-full blur-[130px] pointer-events-none" />
          <div className="hidden md:block absolute top-1/3 -right-20 w-[650px] h-[600px] bg-violet-600/35 rounded-full blur-[140px] pointer-events-none animate-[pulse_9s_ease-in-out_infinite]" />
          <div className="hidden md:block absolute bottom-10 right-0 w-[550px] h-[400px] bg-purple-500/30 rounded-full blur-[130px] pointer-events-none" />

          {/* Futuristic Cyber Grid Pattern */}
          <div
            className="absolute inset-0 opacity-[0.06] md:opacity-[0.08] pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(rgba(168,85,247,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.4) 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }}
          />

          {/* Full-Width Balanced Horizontal Light Mesh */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_40%,rgba(147,51,234,0.18),transparent_70%)] pointer-events-none" />
          <div className="hidden md:block absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] pointer-events-none" />

          {/* Floating Subtle Ambient Particles (Desktop Only) */}
          <div className="hidden md:block absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1.5 h-1.5 bg-purple-400/40 rounded-full blur-[0.5px] animate-[float_10s_ease-in-out_infinite]"
                style={{
                  left: `${(i * 5 + 7) % 100}%`,
                  top: `${(i * 9 + 6) % 100}%`,
                  animationDelay: `${i * 0.5}s`,
                  animationDuration: `${7 + (i % 5)}s`,
                }}
              />
            ))}
          </div>

          <div
            ref={contentRef}
            className="relative z-10 w-full flex flex-col justify-center items-center px-2 sm:px-6 py-6 md:py-12"
          >
            <div className="text-center mb-8 md:mb-12 max-w-2xl flex flex-col gap-2 items-center">
              <span className="text-[#a78bfa] text-xs md:text-sm font-medium uppercase tracking-wider font-orbitron">
                Testimonials
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-orbitron">
                Client Reviews
              </h2>
              <div className="w-16 h-1 bg-[#6c2bd9]/50 rounded-full mt-2 sm:mt-3" />
              <p className="text-xs md:text-sm text-zinc-400 font-sans mt-2 leading-relaxed px-4">
                Hear from product owners and founders who partnered to build premium web experiences.
              </p>
            </div>
            <div className="w-full max-w-full px-2 sm:px-6 lg:px-8">
              <VideoAccordion cards={testimonials} />
            </div>
          </div>
        </div>

        {/* ===== PLAY BADGE ===== */}
        <div
          ref={badgeRef}
          className="hidden md:flex absolute top-[58%] left-1/2 items-center justify-center pointer-events-none z-30"
          style={{ transform: "translate(-50%, -50%)" }}
        >
          {/* Glow ring */}
          <div className="absolute w-[300px] h-[300px] md:w-[320px] md:h-[320px] rounded-full border border-slate-300/50 animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite]" />

          <div
            ref={playTextRef}
            className="w-[110px] h-[110px] md:w-[260px] md:h-[260px] flex items-center justify-center pointer-events-none"
          >
            <img
              src="/circle-text.svg"
              alt="rotating circular badge text"
              className="w-full h-full animate-[spin_25s_linear_infinite] opacity-80"
              style={{ filter: "invert(1) brightness(0)" }}
            />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[54px] h-[54px] md:w-[120px] md:h-[120px] flex justify-center items-center rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-indigo-600 to-cyan-600 animate-[gradient_3s_ease_infinite]" />
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-indigo-600/20 to-cyan-600/20 backdrop-blur-sm border-2 border-purple-400/50 shadow-[0_0_40px_rgba(168,85,247,0.4)]" />
            <Play className="relative z-10 w-5 h-5 md:w-10 md:h-10 fill-white text-white translate-x-[3px]" />
          </div>
        </div>
      </div>

      {/* ===== KEYFRAMES ===== */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-10px); }
          75% { transform: translateY(-30px) translateX(5px); }
        }
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </section>
  );
}

