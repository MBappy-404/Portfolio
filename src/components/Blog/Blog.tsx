"use client";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useAllBlogsQuery } from "@/components/redux/features/blogs/blogsApi";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import parse from "html-react-parser";
import { Clock, ArrowUpRight, Sparkles, BookOpen } from "lucide-react";
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "500", "600", "700", "800", "900"],
});

/* ─── helpers ─────────────────────────────────────────── */
const readTime = (html: string = "") => {
  const words = html.replace(/<[^>]*>/g, "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

/* ─── Noise texture SVG ───────────────────────────────── */
const NoiseBg = () => (
  <svg className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.03] dark:opacity-[0.06]" aria-hidden>
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noise)" />
  </svg>
);

/* ─── Featured (first) blog card ─────────────────────── */
const FeaturedCard = ({ blog, index }: { blog: any; index: number }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative col-span-full overflow-hidden rounded-[32px] md:rounded-[48px] border border-white/10 dark:border-white/5 group cursor-pointer"
      style={{
        background: "linear-gradient(135deg, #0a0a0f 0%, #12101e 60%, #0d0d18 100%)",
        boxShadow: "0 40px 100px -20px rgba(108,43,217,0.25)",
      }}
    >
      {/* Background image */}
      <div className="relative h-[420px] md:h-[540px] w-full overflow-hidden">
        <motion.div
          animate={{ scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full"
        >
          <Image
            src={blog?.blogImage}
            alt={blog?.title}
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07060f] via-[#07060f]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07060f]/70 via-transparent to-transparent" />
      </div>

      {/* Text content pinned to bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-14 flex flex-col gap-4 md:gap-5">
        {/* Label row */}
        <div className="flex items-center gap-4">
          <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.18em] uppercase bg-[#6c2bd9]/30 text-[#c4a1ff] border border-[#6c2bd9]/40 backdrop-blur-sm">
            {blog?.category}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-white/40 font-medium tracking-wide">
            <Clock className="w-3.5 h-3.5" />
            {readTime(blog?.description)} min read
          </span>
          <span className="text-xs text-white/30 font-medium">{formatDate(blog?.createdAt)}</span>
        </div>

        <h3 className="text-3xl md:text-5xl font-black text-white leading-[1.05] tracking-tight max-w-3xl">
          {blog?.title}
        </h3>

        <p className="text-white/50 text-base md:text-lg leading-relaxed max-w-2xl line-clamp-2">
          {blog?.description?.replace(/<[^>]*>/g, "").slice(0, 160)}...
        </p>

        {/* CTA */}
        <Link
          href={`/blogs/${blog?._id}`}
          className="mt-2 self-start inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-bold text-sm tracking-widest uppercase bg-white text-[#0a0a0f] hover:bg-[#6c2bd9] hover:text-white transition-all duration-400 group/btn shadow-[0_0_40px_rgba(108,43,217,0.3)]"
        >
          Read Article
          <ArrowUpRight
            size={16}
            className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
          />
        </Link>
      </div>

      {/* Issue number watermark */}
      <div className="absolute top-8 right-8 md:top-12 md:right-12 font-black text-[80px] md:text-[120px] leading-none text-white/[0.04] select-none pointer-events-none"
        style={{ fontFamily: "var(--font-orbitron), sans-serif" }}
      >
        01
      </div>
    </motion.div>
  );
};

/* ─── Secondary blog card ─────────────────────────────── */
const BlogCard = ({ blog, index }: { blog: any; index: number }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex flex-col overflow-hidden rounded-[28px] border border-gray-200 dark:border-white/[0.07] group cursor-pointer transition-all duration-500"
      style={{
        background: "light-dark(#ffffff, #0d0c18)",
        boxShadow: hovered
          ? "0 30px 70px -15px rgba(108,43,217,0.22)"
          : "0 4px 30px rgba(0,0,0,0.06)",
      }}
    >
      {/* Image */}
      <div className="relative h-52 w-full overflow-hidden">
        <motion.div
          animate={{ scale: hovered ? 1.07 : 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full"
        >
          <Image
            src={blog?.blogImage}
            alt={blog?.title}
            fill
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Index stamp */}
        <div
          className="absolute top-4 right-4 text-5xl font-black text-white/[0.12] leading-none pointer-events-none select-none"
          style={{ fontFamily: "var(--font-orbitron), sans-serif" }}
        >
          {String(index + 2).padStart(2, "0")}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 md:p-7 gap-4">
        {/* Meta */}
        <div className="flex items-center justify-between">
          <span className="px-3 py-1 capitalize rounded-full text-[11px] font-bold tracking-[0.15em] uppercase bg-[#6c2bd9]/10 text-[#6c2bd9] dark:bg-[#6c2bd9]/20 dark:text-[#c4a1ff] border border-[#6c2bd9]/20">
            {blog?.category}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
            <Clock className="w-3 h-3" />
            {readTime(blog?.description)} min
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg md:text-xl font-extrabold text-gray-900 dark:text-white leading-snug tracking-tight">
          {blog?.title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3 flex-1">
          {blog?.description?.replace(/<[^>]*>/g, "").slice(0, 130)}...
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-white/[0.06] mt-auto">
          <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            {formatDate(blog?.createdAt)}
          </span>
          <Link
            href={`/blogs/${blog?._id}`}
            className="inline-flex items-center gap-1.5 text-[#6c2bd9] dark:text-[#c4a1ff] font-bold text-xs tracking-widest uppercase group/link hover:gap-2.5 transition-all duration-300"
          >
            Read More
            <ArrowUpRight
              size={14}
              className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
            />
          </Link>
        </div>
      </div>

      {/* Bottom border glow on hover */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#6c2bd9] to-transparent origin-center"
      />
    </motion.div>
  );
};

/* ─── Skeleton ────────────────────────────────────────── */
const Skeleton = ({ featured = false }: { featured?: boolean }) => (
  <div
    className={`animate-pulse rounded-[28px] bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] overflow-hidden ${featured ? "col-span-full h-[500px]" : "h-[380px]"}`}
  />
);

/* ─── Main Page ───────────────────────────────────────── */
const BlogsPage = () => {
  const pathname = usePathname();
  const { data: blogsData, isLoading } = useAllBlogsQuery([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  const blogs = blogsData?.data?.slice()?.reverse() ?? [];
  const featured = blogs[0];
  const rest = blogs.slice(1);

  return (
    <div
      className={`relative min-h-screen overflow-hidden pt-32 md:pt-40 pb-24 transition-colors duration-300 bg-[#F4F3F8] dark:bg-[#07060f] ${orbitron.variable}`}
    >
      <NoiseBg />

      {/* Ambient glow blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-0">
        <div className="absolute -top-60 left-1/4 w-[600px] h-[600px] rounded-full bg-[#6c2bd9]/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#4f46e5]/8 blur-[100px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8">

        {/* ── HEADER ── */}
        <motion.div
          key={`banner-${pathname}`}
          initial={{ opacity: 0, y: 60 }}
          animate={isMounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-24 flex flex-col items-center text-center gap-4"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isMounted ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#6c2bd9]/30 bg-[#6c2bd9]/10 backdrop-blur-sm"
          >
            <Sparkles size={14} className="text-[#a78bfa] animate-pulse" />
            <span className="text-xs font-bold tracking-[0.3em] text-[#a78bfa] uppercase"
              style={{ fontFamily: "var(--font-orbitron), sans-serif" }}>
              Thoughts & Articles
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isMounted ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white uppercase tracking-tighter leading-[0.88]"
            style={{ fontFamily: "var(--font-orbitron), sans-serif" }}
          >
            My{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6c2bd9] via-[#9f5cff] to-[#4f46e5]">
              Blog.
            </span>
          </motion.h1>

          {/* Subline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isMounted ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.38, duration: 0.8 }}
            className="text-gray-500 dark:text-gray-400 text-base md:text-lg max-w-md leading-relaxed"
          >
            Ideas, insights, and stories from my journey in design and development.
          </motion.p>

          {/* Decorative divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isMounted ? { scaleX: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#6c2bd9] to-transparent mt-2"
          />
        </motion.div>

        {/* ── BLOG GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-start">
          {isLoading ? (
            <>
              <Skeleton featured />
              {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} />)}
            </>
          ) : (
            <>
              {/* Featured post spans full width */}
              {featured && <FeaturedCard blog={featured} index={0} />}

              {/* Count chip between featured & rest */}
              {rest.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="col-span-full flex items-center gap-4 py-2"
                >
                  <div className="flex-1 h-px bg-gray-200 dark:bg-white/[0.06]" />
                  <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gray-400 dark:text-gray-500"
                    style={{ fontFamily: "var(--font-orbitron), sans-serif" }}>
                    <BookOpen size={13} />
                    More Articles
                  </span>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-white/[0.06]" />
                </motion.div>
              )}

              {/* Remaining cards */}
              {rest.map((blog: any, i: number) => (
                <BlogCard key={blog._id} blog={blog} index={i} />
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogsPage;