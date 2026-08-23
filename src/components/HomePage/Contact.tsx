"use client";
import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail, Loader2 } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { useForm, SubmitHandler, UseFormRegisterReturn } from "react-hook-form";
import { toast } from "sonner";
import { useAddMessageMutation } from "../redux/features/contact/contactApi";

type FormValues = {
  name: string;
  email: string;
  message: string;
  subject: string;
};

// ── Reusable input field (Always Dark styled) ──────────────────────────────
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

const Contact = () => {
  const targetRef = useRef(null);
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

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  // Parallax effects
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -300]);

  const springY1 = useSpring(y1, { stiffness: 100, damping: 30 });
  const springY2 = useSpring(y2, { stiffness: 100, damping: 25 });
  const springY3 = useSpring(y3, { stiffness: 100, damping: 20 });

  return (
    <div>
      <style jsx>{`
        @property --border-angle {
          syntax: "<angle>";
          inherits: true;
          initial-value: 0deg;
        }

        /* * Keyframes for the border animation.
         * We animate the --border-angle custom property from 0deg to 360deg.
         * This changing angle is used in the conic-gradient background of the card,
         * creating the effect of a rotating highlight.
        */
        @keyframes border-spin {
          100% {
            --border-angle: 360deg;
          }
        }

        /* * The .animate-border class applies the animation.
         * The animation 'border-spin' runs for 6 seconds, is linear, and repeats infinitely.
        */
        .animate-border {
            animation: border-spin 6s linear infinite;
        }
      `}</style>
      <section id="contact" data-dark-section="true" className="py-32 relative bg-[#020617] text-white">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            style={{ y: springY3 }}
            className="absolute top-[30%] right-1/4 w-96 h-96 bg-[#6c2bd9]/10 rounded-full blur-3xl"
          />
          <motion.div
            style={{ y: springY2 }}
            className="absolute bottom-[10%] left-[15%] w-96 h-96 bg-[#c957d1]/13 rounded-full blur-3xl"
          />
        </div>

        <div className="mx-auto px-2 sm:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-2 items-center text-center mb-16"
          >
            <span className="text-[#a78bfa] text-sm font-medium uppercase tracking-wider font-orbitron">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white font-orbitron">
              Let's Work Together
            </h2>
            <div className="w-16 h-1 bg-[#6c2bd9]/50 rounded-full mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-4"
            >
              <h3 className="text-2xl font-bold text-white">
                Ready to bring your ideas to life?
              </h3>

              <p className="text-slate-400">
                Want to connect or ask something? Drop me a line!
              </p>

              <div className="space-y-6 mt-4">
                <div className="flex items-start gap-4">
                  <div className="size-10 rounded-full bg-[#6c2bd9]/10 flex items-center justify-center mt-1 flex-shrink-0">
                    <Mail className="size-5 text-[#6c2bd9]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white">Email</h4>
                    <Link
                      href="mailto:muhammadbappy989@gmail.com"
                      target="_blank"
                      className="text-slate-400 hover:text-[#6c2bd9] transition-colors"
                    >
                      muhammadbappy989@gmail.com
                    </Link>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="size-10 rounded-full bg-[#6c2bd9]/10 flex items-center justify-center mt-1 flex-shrink-0">
                    <Linkedin className="size-5 text-[#6c2bd9]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white">LinkedIn</h4>
                    <Link
                      href="https://www.linkedin.com/in/saroar-jahan-bappy"
                      target="_blank"
                      className="text-slate-400 hover:text-[#6c2bd9] transition-colors"
                    >
                      linkedin.com/in/saroar-jahan-bappy
                    </Link>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="size-10 rounded-full bg-[#6c2bd9]/10 flex items-center justify-center mt-1 flex-shrink-0">
                    <Github className="size-5 text-[#6c2bd9]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white">GitHub</h4>
                    <Link
                      href="https://github.com/MBappy-404"
                      target="_blank"
                      className="text-slate-400 hover:text-[#6c2bd9] transition-colors"
                    >
                      github.com/MBappy-404
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="p-5 md:p-8 [background:linear-gradient(45deg,#080b11,theme(colors.gray.900),#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.gray.600/.20)_80%,theme(colors.indigo.500)_86%,theme(colors.indigo.300)_90%,theme(colors.indigo.500)_94%,theme(colors.slate.600/.48))_border-box] rounded-2xl border border-transparent animate-border shadow-2xl">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          Send Message{" "}
                          <ArrowRight
                            size={16}
                            className="group-hover:translate-x-1 transition-transform"
                          />
                        </span>
                        <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                      </>
                    )}
                  </button>

                  {/* Success Message */}
                  {submitSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 mt-4"
                    >
                      <span className="w-2 h-2 rounded-full flex-shrink-0 bg-emerald-500" />
                      <p className="text-sm font-medium text-emerald-400 font-sans">
                        Your message has been sent. I'll get back to you soon!
                      </p>
                    </motion.div>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
