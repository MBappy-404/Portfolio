"use client";
import React, { useRef, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Loader2, Sparkles, Send } from "lucide-react";
import { useForm, SubmitHandler, UseFormRegisterReturn } from "react-hook-form";
import { toast } from "sonner";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAddMessageMutation } from "../redux/features/contact/contactApi";
import { CloudShader } from "../ui/cloud-shader";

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

const Contact = () => {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);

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

  // ── GSAP Coordinated Animations ──
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header Entrance
      if (headerRef.current) {
        const headerChildren = headerRef.current.children;
        gsap.fromTo(
          headerChildren,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 2. Left Column Coordinated Reveal
      if (leftColRef.current) {
        const tlLeft = gsap.timeline({
          scrollTrigger: {
            trigger: leftColRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        });

        // Left Column: Heading & Subtitle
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

        // Left Column: Interactive Contact Cards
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

      // 3. Right Column Form Card Reveal
      if (formCardRef.current) {
        gsap.fromTo(
          formCardRef.current,
          { opacity: 0, y: 30, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: formCardRef.current,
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
    <div>
      <style jsx>{`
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

        .animate-border {
          animation: border-spin 6s linear infinite;
        }
      `}</style>

      <section
        id="contact"
        ref={containerRef}
        data-dark-section="true"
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
          {/* Section Header */}
          <div ref={headerRef} className="flex flex-col gap-2 items-center text-center mb-10 sm:mb-16 md:mb-20">
            <div className="overflow-hidden">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-[#a78bfa] text-xs font-bold uppercase tracking-widest font-space-grotesk">
                <Send className="w-3.5 h-3.5 text-purple-400" />
                <span>Get In Touch</span>
              </div>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white font-space-grotesk tracking-tight text-center mt-1">
              Let&apos;s Work Together
            </h2>
            <div className="w-14 sm:w-16 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full mt-2" />
          </div>

          {/* Main 2-Column Content Grid */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-14 max-w-7xl mx-auto"
          >
            {/* Left Column (5 Cols) */}
            <div ref={leftColRef} className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 text-left">
              <div className="space-y-2 sm:space-y-3">
                <h3 className="contact-reveal-text text-2xl sm:text-3xl font-bold text-white font-space-grotesk leading-snug">
                  Ready to bring your ideas to life?
                </h3>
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
            <div ref={formCardRef} className="lg:col-span-7 w-full">
              <div className="p-5 sm:p-8 md:p-10 [background:linear-gradient(45deg,#080b11,theme(colors.gray.900),#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.gray.600/.20)_80%,theme(colors.indigo.500)_86%,theme(colors.indigo.300)_90%,theme(colors.indigo.500)_94%,theme(colors.slate.600/.48))_border-box] rounded-2xl sm:rounded-3xl border border-transparent animate-border shadow-2xl">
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

export default Contact;
