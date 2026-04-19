"use client";
import { motion } from "framer-motion";
import { useForm, SubmitHandler, UseFormRegisterReturn } from "react-hook-form";
import { useTheme } from "next-themes";
import { useState } from "react";
import { Loader2, Mail, MapPin, Clock, ArrowUpRight, Send } from "lucide-react";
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

// ── Reusable input field ──────────────────────────────────────────────────────
const Field = ({
  label,
  id,
  type = "text",
  placeholder,
  error,
  isDark,
  registration,
}: {
  label: string;
  id: string;
  type?: string;
  placeholder: string;
  error?: string;
  isDark: boolean;
  registration: UseFormRegisterReturn;
}) => (
  <div className="flex flex-col gap-1.5">
    <label
      htmlFor={id}
      className="text-xs font-semibold uppercase tracking-widest"
      style={{ color: isDark ? "#64748b" : "#94a3b8", fontFamily: "var(--font-inter)" }}
    >
      {label}
    </label>
    <input
      id={id}
      type={type}
      {...registration}
      placeholder={placeholder}
      className="w-full px-4 py-3.5 rounded-xl text-sm transition-all duration-200 focus:outline-none"
      style={{
        backgroundColor: isDark ? "rgba(255,255,255,0.04)" : "#f8fafc",
        border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid #e2e8f0",
        color: isDark ? "#f1f5f9" : "#0f172a",
        fontFamily: "var(--font-inter)",
      }}
      onFocus={(e) => {
        e.target.style.borderColor = "#8b5cf6";
        e.target.style.boxShadow = "0 0 0 4px rgba(139,92,246,0.1)";
        e.target.style.backgroundColor = isDark ? "rgba(139,92,246,0.05)" : "#faf8ff";
      }}
      onBlur={(e) => {
        e.target.style.borderColor = isDark ? "rgba(255,255,255,0.08)" : "#e2e8f0";
        e.target.style.boxShadow = "none";
        e.target.style.backgroundColor = isDark ? "rgba(255,255,255,0.04)" : "#f8fafc";
      }}
    />
    {error && (
      <p className="text-xs text-red-400 mt-0.5" style={{ fontFamily: "var(--font-inter)" }}>
        {error}
      </p>
    )}
  </div>
);

// ── Main component ────────────────────────────────────────────────────────────
const ContactPage = () => {
  const { theme } = useTheme();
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

  const isDark = theme === "dark";

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  const infoItems = [
    { icon: <Mail size={15} />, label: "Email", value: "hello@bappy.dev" },
    { icon: <MapPin size={15} />, label: "Location", value: "Rajshahi, Bangladesh" },
    { icon: <Clock size={15} />, label: "Response", value: "Within 24 hours" },
  ];

  return (
    <div
      className={`min-h-screen pt-28 pb-24 transition-colors duration-300 ${orbitron.variable} ${inter.variable}`}
      style={{ backgroundColor: isDark ? "#080c14" : "#f8fafc" }}
    >
      {/* Subtle ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full"
          style={{
            background: isDark
              ? "radial-gradient(circle at 70% 20%, rgba(139,92,246,0.1) 0%, transparent 55%)"
              : "radial-gradient(circle at 70% 20%, rgba(139,92,246,0.05) 0%, transparent 55%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full"
          style={{
            background: isDark
              ? "radial-gradient(circle at 30% 80%, rgba(99,102,241,0.08) 0%, transparent 55%)"
              : "radial-gradient(circle at 30% 80%, rgba(99,102,241,0.04) 0%, transparent 55%)",
          }}
        />
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">

        {/* ── Page header ──────────────────────────────────────────── */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mb-20"
        >
          <p
            className="text-xs font-bold tracking-[0.3em] uppercase mb-4"
            style={{ color: "#8b5cf6", fontFamily: "var(--font-inter)" }}
          >
            Get in Touch
          </p>
          <h1
            className={`text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] ${orbitron.className}`}
            style={{ color: isDark ? "#f1f5f9" : "#0f172a" }}
          >
            Say{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #8b5cf6, #6366f1)" }}
            >
              Hello.
            </span>
          </h1>
        </motion.div>

        {/* ── Two-column layout ─────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

          {/* LEFT — 2/5 */}
          <div className="lg:col-span-2 flex flex-col gap-10">
            <motion.p
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-base leading-relaxed"
              style={{ color: isDark ? "#64748b" : "#94a3b8", fontFamily: "var(--font-inter)" }}
            >
              Open to freelance projects, full-time roles, and creative
              collaborations. Fill in the form or reach out directly.
            </motion.p>

            <motion.div
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-5"
            >
              {infoItems.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: isDark ? "rgba(139,92,246,0.1)" : "rgba(139,92,246,0.07)",
                      color: "#8b5cf6",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p
                      className="text-[10px] font-semibold uppercase tracking-widest mb-0.5"
                      style={{ color: isDark ? "#334155" : "#c0c8d4", fontFamily: "var(--font-inter)" }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="text-sm font-medium"
                      style={{ color: isDark ? "#cbd5e1" : "#334155", fontFamily: "var(--font-inter)" }}
                    >
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>

            <div
              style={{
                height: 1,
                background: isDark
                  ? "linear-gradient(90deg, rgba(139,92,246,0.2), transparent)"
                  : "linear-gradient(90deg, rgba(139,92,246,0.12), transparent)",
              }}
            />

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex gap-3"
            >
              {["GitHub", "LinkedIn"].map((name) => (
                <a
                  key={name}
                  href={name === "GitHub" ? "https://github.com" : "https://linkedin.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300"
                  style={{
                    border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #e2e8f0",
                    color: isDark ? "#64748b" : "#94a3b8",
                    fontFamily: "var(--font-inter)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "#8b5cf6";
                    el.style.color = "#8b5cf6";
                    el.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = isDark ? "rgba(255,255,255,0.1)" : "#e2e8f0";
                    el.style.color = isDark ? "#64748b" : "#94a3b8";
                    el.style.transform = "translateY(0)";
                  }}
                >
                  {name}
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — 3/5 */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="lg:col-span-3"
          >
            <div
              className="rounded-2xl p-8 md:p-10"
              style={{
                backgroundColor: isDark ? "rgba(255,255,255,0.03)" : "#ffffff",
                border: isDark ? "1px solid rgba(255,255,255,0.07)" : "1px solid #eaeff6",
                boxShadow: isDark
                  ? "0 24px 60px -12px rgba(0,0,0,0.5)"
                  : "0 24px 60px -12px rgba(15,23,42,0.07)",
              }}
            >
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Field
                    label="Name"
                    id="name"
                    placeholder="Your name"
                    error={errors.name?.message}
                    isDark={isDark}
                    registration={register("name", { required: "Name is required" })}
                  />
                  <Field
                    label="Email"
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    error={errors.email?.message}
                    isDark={isDark}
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
                  isDark={isDark}
                  registration={register("subject", { required: "Subject is required" })}
                />

                {/* Textarea */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: isDark ? "#64748b" : "#94a3b8", fontFamily: "var(--font-inter)" }}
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
                    className="w-full resize-none px-4 py-3.5 rounded-xl text-sm transition-all duration-200 focus:outline-none"
                    style={{
                      backgroundColor: isDark ? "rgba(255,255,255,0.04)" : "#f8fafc",
                      border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid #e2e8f0",
                      color: isDark ? "#f1f5f9" : "#0f172a",
                      fontFamily: "var(--font-inter)",
                      lineHeight: 1.7,
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#8b5cf6";
                      e.target.style.boxShadow = "0 0 0 4px rgba(139,92,246,0.1)";
                      e.target.style.backgroundColor = isDark ? "rgba(139,92,246,0.05)" : "#faf8ff";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = isDark ? "rgba(255,255,255,0.08)" : "#e2e8f0";
                      e.target.style.boxShadow = "none";
                      e.target.style.backgroundColor = isDark ? "rgba(255,255,255,0.04)" : "#f8fafc";
                    }}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-400 mt-0.5" style={{ fontFamily: "var(--font-inter)" }}>
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full py-4 rounded-xl font-semibold text-sm tracking-wide text-white flex items-center justify-center gap-2.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed 0%, #6366f1 100%)",
                    boxShadow: "0 4px 20px -4px rgba(124,58,237,0.4)",
                    fontFamily: "var(--font-inter)",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSubmitting) {
                      const el = e.currentTarget;
                      el.style.boxShadow = "0 8px 30px -4px rgba(124,58,237,0.5)";
                      el.style.transform = "translateY(-1px)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.boxShadow = "0 4px 20px -4px rgba(124,58,237,0.4)";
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

                {/* Success */}
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 px-4 py-3.5 rounded-xl"
                    style={{
                      backgroundColor: "rgba(34,197,94,0.07)",
                      border: "1px solid rgba(34,197,94,0.2)",
                    }}
                  >
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: "#22c55e" }} />
                    <p
                      className="text-sm font-medium"
                      style={{ color: "#22c55e", fontFamily: "var(--font-inter)" }}
                    >
                      Your message has been sent. I'll get back to you soon!
                    </p>
                  </motion.div>
                )}

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;