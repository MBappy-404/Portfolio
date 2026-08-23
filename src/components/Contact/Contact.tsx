"use client";
import { motion } from "framer-motion";
import { useForm, SubmitHandler, UseFormRegisterReturn } from "react-hook-form";
import { useState } from "react";
import { Loader2, Mail, MapPin, Clock, ArrowUpRight, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useAddMessageMutation } from "../redux/features/contact/contactApi";
import { Orbitron, Inter } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-orbitron",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

type FormValues = {
  name: string;
  email: string;
  message: string;
  subject: string;
};

// ── Reusable input field (Always Dark styled for the form section) ───────────────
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
  <div className="flex flex-col gap-1.5">
    <label
      htmlFor={id}
      className="text-xs font-semibold uppercase tracking-widest text-[11px] text-slate-400 font-sans"
    >
      {label}
    </label>
    <input
      id={id}
      type={type}
      {...registration}
      placeholder={placeholder}
      className="w-full px-4 py-3.5 rounded-xl text-sm transition-all duration-200 focus:outline-none placeholder-slate-500 bg-white/[0.03] border border-white/[0.08] text-[#f1f5f9] font-sans"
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

// ── Main component ────────────────────────────────────────────────────────────
const ContactPage = () => {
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

  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  const infoItems = [
    {
      icon: <Mail size={18} />,
      label: "Email Me",
      value: "muhammadbappy989@gmail.com",
      link: "mailto:muhammadbappy989@gmail.com"
    },
    {
      icon: <MapPin size={18} />,
      label: "My Location",
      value: "Rajshahi, Bangladesh"
    },
    {
      icon: <Clock size={18} />,
      label: "Available Hours",
      value: "Mon - Fri, 9AM - 6PM"
    },
  ];

  return (
    <div className={`transition-colors duration-300 ${orbitron.variable} ${inter.variable}`}>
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

      {/* ── SECTION 1: HERO & INFO GRID (WHITE BACKGROUND) ── */}
      <section
        className="min-h-screen flex flex-col justify-center pt-32 pb-24 relative overflow-hidden bg-white text-slate-900"
        style={{ backgroundColor: "#ffffff" }}
      >
        {/* Soft light ambient glows */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-[130px] animate-[pulse_10s_infinite]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[120px] animate-[pulse_12s_infinite_2s]" />
        </div>

        <div className="container mx-auto px-2 sm:px-6 max-w-6xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto mb-14"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/5 border border-purple-500/10 text-purple-600 text-xs font-semibold uppercase tracking-[0.2em] mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Get in Touch</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-slate-900 mb-6 font-orbitron leading-tight">
              Let's Build{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600">
                Something Great
              </span>
            </h1>

            <p className="text-slate-500 font-sans text-sm md:text-base leading-relaxed">
              Have a project in mind, want to collaborate, or just say hello? Reach out using the details below or fill out the form. Let's create something premium and impactful together.
            </p>
          </motion.div>

          {/* 3 Premium Light Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-5xl mx-auto">
            {infoItems.map((item, i) => {
              const cardContent = (
                <>
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">
                    {item.label}
                  </h3>
                  <p className="text-base font-semibold text-slate-800 font-sans break-all">
                    {item.value}
                  </p>
                </>
              );

              return item.link ? (
                <motion.a
                  key={i}
                  href={item.link}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  custom={i}
                  className="relative group rounded-2xl p-6 bg-white border border-slate-100 shadow-[0_15px_35px_rgba(0,0,0,0.02)] hover:border-purple-500/40 transition-all duration-300 backdrop-blur-md overflow-hidden block cursor-pointer"
                >
                  {cardContent}
                </motion.a>
              ) : (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  custom={i}
                  className="relative group rounded-2xl p-6 bg-white border border-slate-100 shadow-[0_15px_35px_rgba(0,0,0,0.02)] hover:border-purple-500/40 transition-all duration-300 backdrop-blur-md overflow-hidden"
                >
                  {cardContent}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 2: CONTACT GRID (BLACK BACKGROUND) ── */}
      <section
        className="py-24 relative overflow-hidden text-white"
        style={{ backgroundColor: "#020617" }}
      >
        {/* Soft dark ambient glows */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-purple-900/10 blur-[130px] animate-[pulse_10s_infinite]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-indigo-900/10 blur-[120px] animate-[pulse_12s_infinite_2s]" />
        </div>

        <div className="container mx-auto px-2 sm:px-6 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 max-w-7xl mx-auto">

            {/* Left Column: Text & Info Details */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-4"
            >
              <h2 className="text-3xl md:text-4xl font-bold font-orbitron uppercase tracking-tight text-white leading-tight">
                Ready to bring <br className="hidden md:block" /> your ideas to life?
              </h2>

              <p className="text-slate-400 font-sans">
                Want to connect or ask something? Drop me a line!
              </p>

              <div className="space-y-6 mt-4">
                <div className="flex items-start gap-4">
                  <div className="size-10 rounded-full bg-purple-500/10 flex items-center justify-center mt-1 flex-shrink-0">
                    <Mail className="size-5 text-[#8b5cf6]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white font-sans">Email</h4>
                    <a
                      href="mailto:muhammadbappy989@gmail.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-[#8b5cf6] transition-colors font-sans"
                    >
                      muhammadbappy989@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="size-10 rounded-full bg-purple-500/10 flex items-center justify-center mt-1 flex-shrink-0">
                    <svg className="size-5 text-[#8b5cf6] fill-[#8b5cf6]" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-white font-sans">LinkedIn</h4>
                    <a
                      href="https://www.linkedin.com/in/saroar-jahan-bappy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-[#8b5cf6] transition-colors font-sans"
                    >
                      linkedin.com/in/saroar-jahan-bappy
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="size-10 rounded-full bg-purple-500/10 flex items-center justify-center mt-1 flex-shrink-0">
                    <svg className="size-5 text-[#8b5cf6] fill-[#8b5cf6]" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-white font-sans">GitHub</h4>
                    <a
                      href="https://github.com/MBappy-404"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-[#8b5cf6] transition-colors font-sans"
                    >
                      github.com/MBappy-404
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Glowing Conic Border Form Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="p-[1px] [background:linear-gradient(45deg,#080b11,theme(colors.slate.900),#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.800/.30)_80%,theme(colors.purple.500)_86%,theme(colors.indigo.400)_90%,theme(colors.purple.500)_94%,theme(colors.slate.800/.50))_border-box] rounded-3xl border border-transparent animate-contact-border shadow-2xl">
                <div className="bg-slate-950/70 p-6 md:p-10 rounded-[23px] backdrop-blur-xl">
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="message"
                        className="text-xs font-semibold uppercase tracking-widest text-[11px] text-slate-400 font-sans"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        {...register("message", {
                          required: "Message is required",
                          minLength: { value: 20, message: "At least 20 characters" },
                        })}
                        placeholder="Tell me about your project..."
                        className="w-full resize-none px-4 py-3.5 rounded-xl text-sm transition-all duration-200 focus:outline-none placeholder-slate-500 bg-white/[0.03] border border-white/[0.08] text-[#f1f5f9] font-sans"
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

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative cursor-pointer w-full py-4 rounded-xl font-semibold text-sm tracking-wide text-white flex items-center justify-center gap-2.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed overflow-hidden bg-gradient-to-r from-purple-600 to-indigo-600 shadow-[0_10px_25px_-5px_rgba(124,58,237,0.3)] hover:shadow-[0_15px_30px_rgba(124,58,237,0.4)]"
                      onMouseEnter={(e) => {
                        if (!isSubmitting) {
                          const el = e.currentTarget;
                          el.style.transform = "translateY(-1px)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget;
                        el.style.transform = "translateY(0)";
                      }}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send
                            size={14}
                            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                          />
                        </>
                      )}
                    </button>

                    {/* Success Message */}
                    {submitSuccess && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5"
                      >
                        <span className="w-2 h-2 rounded-full flex-shrink-0 bg-emerald-500" />
                        <p className="text-sm font-medium text-emerald-400 font-sans">
                          Your message has been sent. I'll get back to you soon!
                        </p>
                      </motion.div>
                    )}

                  </form>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
