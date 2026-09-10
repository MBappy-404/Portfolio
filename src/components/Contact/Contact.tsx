"use client";
import React, { useRef, useLayoutEffect, useState } from "react";
import { useForm, SubmitHandler, UseFormRegisterReturn } from "react-hook-form";
import Link from "next/link";
import Image from "next/image";
import {
  Loader2,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
} from "lucide-react";
import { toast } from "sonner";
import { useAddMessageMutation } from "../redux/features/contact/contactApi";
import { Inter } from "next/font/google";
import { MaskText } from "../MaskText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CloudShader } from "../ui/cloud-shader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type FormValues = {
  name: string;
  email: string;
  message: string;
  subject: string;
};

// ── Reusable input field ──────────────────────────────
const Field = ({
  label,
  id,
  type = "text",
  placeholder,
  error,
  registration,
}: {
  label: string;
  id: string;
  type?: string;
  placeholder: string;
  error?: string;
  registration: UseFormRegisterReturn;
}) => (
  <div className="flex flex-col gap-1.5 text-left">
    <label
      htmlFor={id}
      className="text-xs font-semibold uppercase tracking-wider text-[11px] text-slate-400 font-sans"
    >
      {label}
    </label>
    <input
      id={id}
      type={type}
      {...registration}
      placeholder={placeholder}
      className="w-full px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl text-sm transition-all duration-200 focus:outline-none placeholder-slate-500 bg-white/[0.04] border border-white/[0.08] text-[#f1f5f9] font-sans"
      onFocus={(e) => {
        e.target.style.borderColor = "#8b5cf6";
        e.target.style.boxShadow = "0 0 0 4px rgba(139,92,246,0.1)";
        e.target.style.backgroundColor = "rgba(139,92,246,0.05)";
      }}
      onBlur={(e) => {
        e.target.style.borderColor = "rgba(255,255,255,0.08)";
        e.target.style.boxShadow = "none";
        e.target.style.backgroundColor = "rgba(255,255,255,0.03)";
      }}
    />
    {error && (
      <p className="text-xs text-red-400 mt-0.5 font-sans">
        {error}
      </p>
    )}
  </div>
);

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "muhammadbappy989@gmail.com",
    href: "mailto:muhammadbappy989@gmail.com",
    actionText: "Send Mail",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/saroar-jahan-bappy",
    href: "https://www.linkedin.com/in/saroar-jahan-bappy",
    actionText: "Connect",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/MBappy-404",
    href: "https://github.com/MBappy-404",
    actionText: "View Code",
  },
];

const infoItems = [
  {
    icon: <Mail size={18} />,
    label: "Email Me",
    value: "muhammadbappy989@gmail.com",
    link: "mailto:muhammadbappy989@gmail.com",
  },
  {
    icon: <MapPin size={18} />,
    label: "My Location",
    value: "Rajshahi, Bangladesh",
  },
  {
    icon: <Clock size={18} />,
    label: "Available Hours",
    value: "Mon - Fri, 9AM - 6PM",
  },
];

// ── Main component ────────────────────────────────────────────────────────────
const ContactPage = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroHeaderRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>();

  const [addMessage] = useAddMessageMutation();

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsSubmitting(true);
    try {
      await addMessage(data).unwrap();
      reset();
      setSubmitSuccess(true);
      toast.success("Message sent successfully!");
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── GSAP Animations ─────────────────────────────────────────────────────────
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Header Entry
      if (heroHeaderRef.current) {
        gsap.fromTo(
          heroHeaderRef.current,
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 0.1 }
        );
      }

      // 2. Info Cards Entry Stagger
      if (cardsContainerRef.current) {
        const cards = cardsContainerRef.current.children;
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power2.out",
            delay: 0.35,
          }
        );
      }

      // 3. Section 2 Left Column Coordinated Reveal
      if (leftColRef.current) {
        const tlLeft = gsap.timeline({
          scrollTrigger: {
            trigger: leftColRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        });

        // Left Column Texts
        const leftTexts = leftColRef.current.querySelectorAll(".contact-reveal-text");
        if (leftTexts.length) {
          tlLeft.fromTo(
            leftTexts,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: "power3.out",
            },
            0
          );
        }

        // Left Column Interactive Cards
        const cards = leftColRef.current.querySelectorAll(".contact-method-card");
        if (cards.length) {
          tlLeft.fromTo(
            cards,
            { opacity: 0, x: -25, scale: 0.98 },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: "power2.out",
            },
            0.1
          );
        }
      }

      // 4. Section 2 Right Column Form Card Reveal
      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { opacity: 0, y: 30, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rightColRef.current,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={`transition-colors duration-300 ${inter.variable}`}>
      <style jsx global>{`
        @property --border-angle {
          syntax: "<angle>";
          inherits: true;
          initial-value: 0deg;
        }

        @keyframes border-spin {
          100% {
            --border-angle: 360deg;
          }
        }

        .animate-contact-border {
          animation: border-spin 6s linear infinite;
        }
      `}</style>

      {/* ── SECTION 1: HERO & SUMMARY DETAILS (WITH 3D CONTACT BG COVER) ── */}
      <section
        className="pt-24 sm:pt-32 md:pt-36 pb-14 sm:pb-20 relative overflow-hidden bg-white text-slate-900 border-b border-slate-100 select-none"
      >
        {/* Full Background Cover Image */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
          <Image
            src="/contact_bg.webp"
            alt="Contact Background Cover"
            fill
            sizes="100vw"
            quality={95}
            className="object-cover object-center"
            priority
          />
          {/* Subtle gradient vignette to blend top/bottom smoothly and ensure clean contrast */}
          <div className="absolute inset-0 bg-white/20 backdrop-blur-[0.5px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white/95" />
        </div>

        {/* Subtle decorative glows */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-[1]" aria-hidden>
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-[130px] animate-[pulse_10s_infinite]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[120px] animate-[pulse_12s_infinite_2s]" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 max-w-6xl relative z-10 text-center">
          <div
            ref={heroHeaderRef}
            className="max-w-2xl mx-auto mb-8 sm:mb-14"
          >
            <div className="overflow-hidden mb-3.5 sm:mb-5">
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-purple-500/5 border border-purple-500/15 text-purple-600 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] font-space-grotesk">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Get in Touch</span>
                <span className="ml-1 text-[10px] sm:text-[11px] font-semibold text-purple-600/80">
                  ✦ Available for Hire
                </span>
              </div>
            </div>

            <MaskText
              phrases={["Let's Build", "Something Great"]}
              tag="h1"
              lineClassName="text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-slate-900 font-space-grotesk leading-[1.15] text-center"
              delay={0.05}
            />

            <div className="mt-3 sm:mt-4">
              <MaskText
                phrases={[
                  "Have a project in mind, want to collaborate, or just say hello?",
                  "Reach out using the details below or fill out the form.",
                  "Let's create something premium and impactful together.",
                ]}
                tag="p"
                lineClassName="text-slate-500 font-sans text-xs sm:text-sm md:text-base leading-relaxed text-center"
                delay={0.18}
              />
            </div>
          </div>

          {/* 3 Premium Light Info Cards - Compact & responsive horizontal layout on mobile */}
          <div
            ref={cardsContainerRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6 text-center max-w-5xl mx-auto"
          >
            {infoItems.map((item, i) => {
              const cardContent = (
                <>
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-600 mb-0 sm:mb-4 sm:mx-auto flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider sm:tracking-widest text-slate-400 mb-0.5 sm:mb-1.5 font-space-grotesk">
                      {item.label}
                    </h3>
                    <p className="text-xs sm:text-base font-semibold text-slate-800 font-sans truncate sm:break-all">
                      {item.value}
                    </p>
                  </div>
                </>
              );

              return item.link ? (
                <a
                  key={i}
                  href={item.link}
                  className="relative group rounded-xl sm:rounded-2xl p-3.5 sm:p-7 bg-white/80 border border-white/90 shadow-[0_8px_25px_rgba(0,0,0,0.03)] hover:border-purple-500/40 hover:bg-white/95 active:scale-[0.99] transition-all duration-300 backdrop-blur-md overflow-hidden flex flex-row sm:flex-col items-center text-left sm:text-center gap-3.5 sm:gap-0 cursor-pointer"
                >
                  {cardContent}
                </a>
              ) : (
                <div
                  key={i}
                  className="relative group rounded-xl sm:rounded-2xl p-3.5 sm:p-7 bg-white/80 border border-white/90 shadow-[0_8px_25px_rgba(0,0,0,0.03)] hover:border-purple-500/40 hover:bg-white/95 active:scale-[0.99] transition-all duration-300 backdrop-blur-md overflow-hidden flex flex-row sm:flex-col items-center text-left sm:text-center gap-3.5 sm:gap-0"
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 2: CONTACT GRID (HOME PAGE STYLE) ── */}
      <section
        className="py-16 sm:py-24 md:py-32 relative bg-[#020617] text-white overflow-hidden"
      >
        {/* Cloud Shader Cosmic Ambient Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-50">
          <CloudShader
            className="w-full h-full min-h-full"
            speed={0.6}
            count={5}
            cloudColor="#a855f7"
            skyTopColor="#0b0618"
            skyBottomColor="#020617"
          />
          {/* Subtle gradient overlay to blend seamlessly with surrounding dark sections */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-transparent to-[#020617] pointer-events-none" />
        </div>

        {/* Ambient atmospheric glows */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-[#6c2bd9]/10 rounded-full blur-[140px] animate-[pulse_8s_infinite]" />
          <div className="absolute bottom-[10%] left-[10%] w-[450px] h-[450px] bg-[#c957d1]/10 rounded-full blur-[130px] animate-[pulse_10s_infinite_2s]" />
        </div>

        <div className="mx-auto px-4 sm:px-6 md:px-8 max-w-7xl relative z-10">
          {/* Main 2-Column Content Grid */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-14 max-w-7xl mx-auto"
          >
            {/* Left Column (5 Cols) */}
            <div ref={leftColRef} className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 text-left">
              <div className="space-y-2 sm:space-y-3">
                <h2 className="contact-reveal-text text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-space-grotesk leading-snug">
                  Ready to bring your ideas to life?
                </h2>
                <p className="contact-reveal-text text-slate-400 font-sans text-xs sm:text-sm md:text-base leading-relaxed">
                  Have a project in mind, want to collaborate, or just want to say hello? Drop me a message or connect directly through the channels below.
                </p>
              </div>

              {/* Interactive Contact Cards */}
              <div className="space-y-3 pt-1 sm:pt-2">
                {contactMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <Link
                      key={method.label}
                      href={method.href}
                      target={method.href.startsWith("mailto") ? undefined : "_blank"}
                      className="contact-method-card group p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:border-purple-500/40 hover:bg-white/[0.08] active:scale-[0.98] transition-all duration-300 flex items-center justify-between shadow-sm hover:shadow-[0_10px_30px_rgba(168,85,247,0.12)] hover:-translate-y-0.5 cursor-pointer"
                    >
                      <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-purple-500/20 group-hover:text-purple-300 transition-all duration-300">
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-purple-400/80 font-space-grotesk block">
                            {method.label}
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-white/90 group-hover:text-white transition-colors truncate block font-sans">
                            {method.value}
                          </span>
                        </div>
                      </div>

                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:bg-purple-600 group-hover:border-purple-500 flex-shrink-0 ml-2.5 sm:ml-3 transition-all duration-300">
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right Column (7 Cols) - Contact Form Card */}
            <div ref={rightColRef} className="lg:col-span-7 w-full">
              <div className="p-5 sm:p-8 md:p-10 [background:linear-gradient(45deg,#080b11,theme(colors.gray.900),#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.gray.600/.20)_80%,theme(colors.indigo.500)_86%,theme(colors.indigo.300)_90%,theme(colors.indigo.500)_94%,theme(colors.slate.600/.48))_border-box] rounded-2xl sm:rounded-3xl border border-transparent animate-contact-border shadow-2xl">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <Field
                      label="Name"
                      id="name"
                      placeholder="Your name"
                      error={errors.name?.message}
                      registration={register("name", { required: "Name is required" })}
                    />
                    <Field
                      label="Email"
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      error={errors.email?.message}
                      registration={register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address",
                        },
                      })}
                    />
                  </div>

                  <Field
                    label="Subject"
                    id="subject"
                    placeholder="What's this about?"
                    error={errors.subject?.message}
                    registration={register("subject", { required: "Subject is required" })}
                  />

                  {/* Textarea */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label
                      htmlFor="message"
                      className="text-xs font-semibold uppercase tracking-wider text-[11px] text-slate-400 font-sans"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      {...register("message", {
                        required: "Message is required",
                        minLength: { value: 10, message: "At least 10 characters" },
                      })}
                      placeholder="Tell me about your project, timeline, or goals..."
                      className="w-full resize-none px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl text-sm transition-all duration-200 focus:outline-none placeholder-slate-500 bg-white/[0.04] border border-white/[0.08] text-[#f1f5f9] font-sans"
                      style={{ lineHeight: 1.7 }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#8b5cf6";
                        e.target.style.boxShadow = "0 0 0 4px rgba(139,92,246,0.1)";
                        e.target.style.backgroundColor = "rgba(139,92,246,0.05)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "rgba(255,255,255,0.08)";
                        e.target.style.boxShadow = "none";
                        e.target.style.backgroundColor = "rgba(255,255,255,0.03)";
                      }}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-400 mt-0.5 font-sans">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative cursor-pointer w-full py-3.5 sm:py-4 rounded-xl font-semibold text-sm tracking-wide text-white flex items-center justify-center gap-2.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99] overflow-hidden bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 shadow-[0_10px_25px_-5px_rgba(124,58,237,0.35)] hover:shadow-[0_15px_30px_rgba(124,58,237,0.5)] border border-white/10 mt-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <span className="relative z-10 flex items-center justify-center gap-2 font-space-grotesk font-bold">
                          Send Message
                          <ArrowRight
                            size={16}
                            className="group-hover:translate-x-1 transition-transform duration-300"
                          />
                        </span>
                        <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                      </>
                    )}
                  </button>

                  {/* Success Message */}
                  {submitSuccess && (
                    <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 mt-3 animate-in fade-in duration-300">
                      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0 bg-emerald-400 animate-pulse" />
                      <p className="text-sm font-medium text-emerald-300 font-sans">
                        Your message has been sent successfully! I&apos;ll get back to you shortly.
                      </p>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
