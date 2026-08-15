"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, X, Sparkles } from "lucide-react";
import { Orbitron } from "next/font/google";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-orbitron",
});

interface PricingFeature {
  text: string;
  included: boolean;
}

interface PricingPlan {
  name: string;
  price: string;
  pricePeriod: string | null;
  description: string;
  features: PricingFeature[];
  buttonText: string;
  isPopular: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    name: "Starter Landing",
    price: "$199",
    pricePeriod: "one-time",
    description:
      "Best for startups & creators looking for a high-converting, animated landing page.",
    features: [
      { text: "Premium Custom UI/UX Design", included: true },
      { text: "Fully Responsive & Mobile Optimized", included: true },
      { text: "Interactive Fluid Animations", included: true },
      { text: "Basic SEO & Speed Optimization", included: true },
      { text: "Contact Form & Social Integration", included: true },
      { text: "Dynamic CMS & Content Management", included: false },
      { text: "Custom API & Secure Auth Integration", included: false },
    ],
    buttonText: "Start Starter Project",
    isPopular: false,
  },
  {
    name: "Professional SaaS",
    price: "$599",
    pricePeriod: "one-time",
    description:
      "For established businesses needing custom databases, dashboard panels, and secure portals.",
    features: [
      { text: "Premium Custom UI/UX Design", included: true },
      { text: "Fully Responsive & Mobile Optimized", included: true },
      { text: "Interactive Fluid Animations", included: true },
      { text: "Advanced SEO & Speed Optimization", included: true },
      { text: "Contact Form & Social Integration", included: true },
      { text: "Dynamic CMS & Content Management", included: true },
      { text: "Custom API & Secure Auth Integration", included: true },
    ],
    buttonText: "Start Professional Project",
    isPopular: true,
  },
  {
    name: "Enterprise Custom",
    price: "Custom",
    pricePeriod: null,
    description:
      "Tailored complex web platforms, analytics engines, and dedicated developer support.",
    features: [
      { text: "Premium Custom UI/UX Design", included: true },
      { text: "Fully Responsive & Mobile Optimized", included: true },
      { text: "Interactive Fluid Animations", included: true },
      { text: "Advanced SEO & Speed Optimization", included: true },
      { text: "Dynamic CMS & Content Management", included: true },
      { text: "Custom API & Secure Auth Integration", included: true },
      { text: "Priority Support & Maintenance", included: true },
    ],
    buttonText: "Request Quote",
    isPopular: false,
  },
];

export default function PricingSection() {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header Smooth Fade Up
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // 2. Staggered Cards Reveal
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll(".pricing-card-item");
        gsap.fromTo(
          cards,
          { opacity: 0, y: 60, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="pricing"
      ref={containerRef}
      className={`relative  py-32 px-2 md:px-6 overflow-hidden bg-slate-50 text-slate-900 ${orbitron.variable}`}
    >
      {/* Optimized Background Lighting Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-purple-200/20 rounded-full blur-[90px] pointer-events-none transform-gpu" />
        <div className="absolute bottom-1/4 left-1/3 w-[450px] h-[400px] bg-indigo-200/20 rounded-full blur-[80px] pointer-events-none transform-gpu" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f080_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f080_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-60" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col gap-2 items-center text-center mb-20 max-w-2xl mx-auto opacity-0"
        >
          <span className="text-[#6c2bd9] text-sm font-medium uppercase tracking-wider font-orbitron">
            Pricing Packages
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 font-orbitron">
            Flexible Service Pricing
          </h2>
          <div className="w-16 h-1 bg-[#6c2bd9]/50 rounded-full mt-4" />
          <p className="text-slate-500 font-sans text-sm md:text-base leading-relaxed mt-2">
            Get transparent, value-driven pricing. Every plan includes clean
            code architecture, pixel-perfect layout responsiveness, and modern
            development standards.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div
          ref={gridRef}
          className="pricing-grid grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
        >
          {pricingPlans.map((plan, index) => {
            return (
              <div
                key={index}
                className="pricing-card-item relative flex flex-col opacity-0 group/card transition-transform duration-300 ease-out hover:-translate-y-2.5"
              >
                {/* Popular card badge */}
                {plan.isPopular && (
                  <div className="absolute top-3 right-6 -translate-y-[25px] bg-purple-600 text-white text-[10px] font-black px-3.5 py-1 rounded-full uppercase tracking-wider font-sans shadow-md z-20 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div
                  className={`flex-1 relative rounded-3xl p-8 flex flex-col justify-between border transition-all duration-300 overflow-hidden bg-white ${plan.isPopular
                    ? "border-purple-500 shadow-[0_15px_40px_-5px_rgba(168,85,247,0.14)] z-10"
                    : "border-slate-200/80 hover:border-purple-400/50 shadow-xl hover:shadow-2xl"
                    }`}
                >
                  {/* Popular card top glow line */}
                  {plan.isPopular && (
                    <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500" />
                  )}

                  {/* Plan Info */}
                  <div>
                    <h3 className="text-xl font-bold uppercase tracking-wide text-slate-800 mb-2 font-orbitron">
                      {plan.name}
                    </h3>
                    <p className="text-slate-500 text-xs font-sans mb-8">
                      {plan.description}
                    </p>

                    <div className="flex items-baseline gap-1 mb-8 font-orbitron">
                      <span className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-700">
                        {plan.price}
                      </span>
                      {plan.pricePeriod && (
                        <span className="text-sm font-semibold uppercase text-slate-400 tracking-wider">
                          / {plan.pricePeriod}
                        </span>
                      )}
                    </div>

                    <div className="h-px bg-slate-100 w-full mb-8" />

                    {/* Features list */}
                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, fIdx) => (
                        <li
                          key={fIdx}
                          className={`flex items-start text-sm font-sans leading-relaxed ${feature.included ? "text-slate-600" : "text-slate-400"
                            }`}
                        >
                          {feature.included ? (
                            <div className="w-5 h-5 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                              <Check className="w-3.5 h-3.5 text-purple-600" />
                            </div>
                          ) : (
                            <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                              <X className="w-3 h-3 text-slate-300" />
                            </div>
                          )}
                          <span>{feature.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action button */}
                  <a href="#contact" className="w-full mt-4">
                    <button
                      className={`w-full py-4 px-6 rounded-2xl font-bold uppercase tracking-wider text-xs transition-all duration-300 cursor-pointer overflow-hidden relative group/btn ${plan.isPopular
                        ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_10px_25px_-5px_rgba(108,43,217,0.3)] hover:opacity-95"
                        : "border border-slate-200/80 hover:border-purple-400 hover:bg-slate-50 text-slate-800 bg-white"
                        }`}
                    >
                      {/* Gloss sheen effect */}
                      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover/btn:animate-[shine_1.5s_ease-in-out_infinite]" />
                      <span className="relative z-10">{plan.buttonText}</span>
                    </button>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx global>{`
        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }
      `}</style>
    </section>
  );
}
