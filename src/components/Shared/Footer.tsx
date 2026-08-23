"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import TransitionLink from "../Preloader/TransitionLink";
import {
  Github,
  Mail,
  Linkedin,
  Facebook,
  Twitter,
  ArrowUpRight,
  ArrowUp,
  Globe,
  Send,
} from "lucide-react";
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/dev-saroarjahan/",
    icon: Linkedin,
    handle: "in/dev-saroarjahan",
  },
  {
    name: "GitHub",
    href: "https://github.com/MBappy-404",
    icon: Github,
    handle: "@MBappy-404",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/dev.saroarjahan",
    icon: Facebook,
    handle: "fb.com/dev.saroarjahan",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/dev_saroarjahan",
    icon: Twitter,
    handle: "@dev_saroarjahan",
  },
  {
    name: "Email",
    href: "mailto:muhammadbappy989@gmail.com",
    icon: Mail,
    handle: "muhammadbappy989@gmail.com",
  },
];

const Footer = () => {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#050509] text-white border-t border-white/10 overflow-hidden select-none">
      {/* Background Decorative Glows */}
      <div className="pointer-events-none absolute top-0 left-1/4 -translate-y-1/2 w-[500px] h-[300px] bg-violet-600/10 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 translate-y-1/2 w-[500px] h-[300px] bg-indigo-600/10 rounded-full blur-[140px]" />

      <div className="max-w-[1400px] mx-auto px-2 sm:px-8 lg:px-12 pt-16 pb-12">
        {/* === TOP CALL TO ACTION SECTION === */}
        <div className="relative rounded-3xl p-5 sm:p-12 md:p-16 mb-16 bg-gradient-to-b from-[#111222]/80 via-[#0a0b14]/90 to-[#05050a] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Available for New Opportunities
              </div>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight"
                style={{ fontFamily: "var(--font-orbitron), sans-serif" }}
              >
                Let’s create something{" "}
                <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                  extraordinary
                </span>{" "}
                together.
              </h2>
              <p className="text-gray-400 text-base sm:text-lg mt-4 max-w-xl">
                Have a project in mind, an idea to discuss, or just want to connect? Let’s build something impactful.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
              <TransitionLink
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#6c2bd9] via-[#7c3aed] to-[#4f46e5] text-white font-bold text-base shadow-[0_0_25px_rgba(108,43,217,0.5)] hover:shadow-[0_0_35px_rgba(108,43,217,0.8)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
              >
                <span>Get In Touch</span>
                <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </TransitionLink>

              <a
                href="mailto:muhammadbappy989@gmail.com"
                className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white font-medium text-base transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-[#a78bfa]" />
                <span>Copy Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* === MAIN FOOTER COLUMNS === */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          {/* Column 1: Brand & Bio (2 cols wide on LG) */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <TransitionLink href="/" className="inline-block group mb-4">
                <span className="signature-logo text-4xl font-bold bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 inline-block">
                  Bappy
                </span>
              </TransitionLink>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                Full-Stack Web Developer & UI/UX Specialist crafting high-performance, immersive digital experiences with modern web technologies.
              </p>
            </div>

            {/* Live Clock / Location Pill */}
            <div className="mt-6 inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 w-fit">
              <Globe className="w-4 h-4 text-violet-400 animate-spin-slow" />
              <div className="text-xs">
                <span className="text-gray-400">Dhaka, Bangladesh: </span>
                <span className="font-mono text-violet-300 font-semibold">{time || "00:00:00"}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links (1 col wide on LG) */}
          <div className="lg:col-span-1">
            <h3
              className="text-xs font-bold uppercase tracking-widest text-gray-300 mb-5 flex items-center gap-2"
              style={{ fontFamily: "var(--font-orbitron), sans-serif" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              Navigation
            </h3>
            <ul className="space-y-3.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <TransitionLink
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group py-0.5"
                  >
                    <span className="h-px w-0 bg-violet-400 transition-all duration-300 group-hover:w-3" />
                    <span>{link.name}</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Social Links & Connect (2 cols wide on LG) */}
          <div className="lg:col-span-2">
            <h3
              className="text-xs font-bold uppercase tracking-widest text-gray-300 mb-5 flex items-center gap-2"
              style={{ fontFamily: "var(--font-orbitron), sans-serif" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              Connect With Me
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-violet-500/30 text-gray-400 hover:text-white transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400 group-hover:scale-110 group-hover:bg-violet-500/20 transition-all flex-shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-200 group-hover:text-white transition-colors">{social.name}</p>
                        <p className="text-[11px] text-gray-500 truncate group-hover:text-gray-400 transition-colors">{social.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-violet-400 flex-shrink-0 ml-1" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* === BOTTOM BAR (COPYRIGHT & BACK TO TOP) === */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Saroar Jahan Bappy.</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all flex items-center gap-2 cursor-pointer active:scale-95 group"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 text-violet-400" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
