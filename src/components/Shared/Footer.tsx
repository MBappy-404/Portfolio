"use client";

import React from "react";
import TransitionLink from "../Preloader/TransitionLink";
import {
  Github,
  Mail,
  Linkedin,
  Facebook,
  Twitter,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about-section" },
  { name: "Projects", href: "/projects" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/saroar-jahan-bappy",
    icon: Linkedin,
    handle: "in/saroar-jahan-bappy",
    color: "hover:border-blue-500/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.12)]",
    iconBg: "bg-blue-500/10 text-blue-400 group-hover:bg-blue-600 group-hover:text-white",
  },
  {
    name: "GitHub",
    href: "https://github.com/MBappy-404",
    icon: Github,
    handle: "@MBappy-404",
    color: "hover:border-purple-500/40 hover:shadow-[0_0_15px_rgba(168,85,247,0.12)]",
    iconBg: "bg-purple-500/10 text-purple-400 group-hover:bg-purple-600 group-hover:text-white",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/dev.saroarjahan",
    icon: Facebook,
    handle: "dev.saroarjahan",
    color: "hover:border-indigo-500/40 hover:shadow-[0_0_15px_rgba(99,102,241,0.12)]",
    iconBg: "bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/dev_saroarjahan",
    icon: Twitter,
    handle: "@dev_saroarjahan",
    color: "hover:border-sky-500/40 hover:shadow-[0_0_15px_rgba(14,165,233,0.12)]",
    iconBg: "bg-sky-500/10 text-sky-400 group-hover:bg-sky-500 group-hover:text-white",
  },
  {
    name: "Email",
    href: "mailto:muhammadbappy989@gmail.com",
    icon: Mail,
    handle: "muhammadbappy989@gmail.com",
    color: "hover:border-emerald-500/40 hover:shadow-[0_0_15px_rgba(16,185,129,0.12)]",
    iconBg: "bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white",
  },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#060713] text-white border-t border-purple-500/20 overflow-hidden select-none">
      {/* ── Top Neon Accent Line ── */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/60 to-transparent z-20" />

      {/* ── Dot Grid Pattern Overlay (Aceternity UI Signature Vibe) ── */}
      <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px] opacity-40 z-0" />

      {/* ── Atmospheric Ambient Glows (Prevents pitch-black look) ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[650px] h-[220px] bg-purple-600/15 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 right-[10%] w-[450px] h-[300px] bg-indigo-600/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-[10%] w-[400px] h-[280px] bg-purple-900/10 rounded-full blur-[130px]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pt-14 pb-10 relative z-10">
        {/* ── MAIN 3-COLUMN FOOTER ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/[0.08]">
          {/* Column 1: Brand Info (5 cols on LG) */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <div>
              <TransitionLink href="/" className="inline-block group mb-3">
                <span className="text-3xl sm:text-4xl font-extrabold font-space-grotesk bg-gradient-to-r from-white via-purple-200 to-indigo-300 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 inline-block tracking-tight">
                  Bappy<span className="text-purple-400">.</span>
                </span>
              </TransitionLink>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm font-sans">
                Full-Stack Software Engineer & UI Specialist building fast, accessible, and high-impact web applications.
              </p>
            </div>
          </div>

          {/* Column 2: Quick Navigation (2 cols on LG) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-4 flex items-center gap-2 font-space-grotesk">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm font-sans">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <TransitionLink
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group py-0.5"
                  >
                    <span className="h-px w-0 bg-purple-400 transition-all duration-300 group-hover:w-2.5" />
                    <span>{link.name}</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Social & Connect Cards (5 cols on LG) */}
          <div className="lg:col-span-5">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-4 flex items-center gap-2 font-space-grotesk">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              Connect With Me
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 sm:p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07] text-slate-400 hover:text-white transition-all duration-300 flex items-center justify-between group cursor-pointer hover:-translate-y-0.5 ${social.color}`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 flex-shrink-0 ${social.iconBg}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors font-sans">
                          {social.name}
                        </p>
                        <p className="text-[10px] text-slate-400 truncate group-hover:text-slate-300 transition-colors font-sans">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-purple-400 flex-shrink-0 ml-1" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── BOTTOM BAR (COPYRIGHT & BACK TO TOP) ── */}
        <div className="pt-6 pb-4 sm:pb-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-sans border-b border-white/[0.04]">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Saroar Jahan Bappy.</span>
            <span>•</span>
            <span>All rights reserved.</span>
          </div>

          <div>
            <button
              onClick={scrollToTop}
              className="px-4 py-2 rounded-full bg-white/[0.04] hover:bg-purple-600/20 border border-white/10 hover:border-purple-500/40 text-slate-300 hover:text-white transition-all flex items-center gap-2 cursor-pointer active:scale-95 group shadow-sm"
              title="Scroll smoothly back to top"
            >
              <span className="font-medium">Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 text-purple-400" />
            </button>
          </div>
        </div>

        {/* ── ACETERNITY UI STYLE SIGNATURE BIG TEXT: BAPPY ── */}
        <div className="pointer-events-none relative mx-auto -mb-[8%] sm:-mb-[9%] md:-mb-[10%] lg:-mb-[11%] flex max-w-[1400px] items-center justify-center gap-2 px-4 pb-2 text-center select-none overflow-hidden">
          {/* Ambient glow behind the text */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[140px] bg-purple-600/15 blur-[120px] rounded-full pointer-events-none" />

          {/* Giant Typography */}
          <div className="animate-[pulse_6s_infinite] relative text-[5.5rem] xs:text-[7rem] sm:text-[11rem] md:text-[15rem] lg:text-[19rem] xl:text-[23rem] 2xl:text-[27rem] font-black tracking-tighter uppercase font-space-grotesk leading-none text-transparent bg-clip-text bg-gradient-to-b from-white/[0.22] via-purple-300/[0.10] to-transparent drop-shadow-[0_15px_35px_rgba(168,85,247,0.12)] selection:bg-transparent">
            BAPPY
          </div>

          {/* Bottom gradient fade-out line to merge seamlessly with bottom edge */}
          <div className="absolute bottom-0 left-0 z-20 h-[32%] w-full bg-gradient-to-b from-transparent via-[#060713]/80 to-[#060713]" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
