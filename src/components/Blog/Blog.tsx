"use client";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useAllBlogsQuery } from "@/components/redux/features/blogs/blogsApi";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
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

const getCategoryEmoji = (category: string) => {
  const cat = category.toLowerCase();
  if (cat.includes("react")) return "⚛️";
  if (cat.includes("next")) return "🌐";
  if (cat.includes("js") || cat.includes("javascript")) return "🟨";
  if (cat.includes("typescript") || cat.includes("ts")) return "📘";
  if (cat.includes("design") || cat.includes("ui") || cat.includes("ux")) return "🎨";
  if (cat.includes("dev") || cat.includes("code") || cat.includes("programming")) return "💻";
  if (cat.includes("tutorial")) return "💡";
  if (cat.includes("thought") || cat.includes("personal")) return "📓";
  if (cat.includes("experiment") || cat.includes("lab")) return "🚀";
  if (cat.includes("web3") || cat.includes("blockchain")) return "🪙";
  return "📝";
};

/* ─── Desktop Plant & Monitor Vector Illustration ─────── */
const DesktopMockup = () => {
  return (
    <div className="relative w-full max-w-[580px] aspect-[4/3] flex items-center justify-center select-none">
      {/* Decorative dots in background */}
      <div className="absolute right-0 top-0 w-24 h-24 grid grid-cols-4 gap-2 opacity-10">
        {Array.from({ length: 16 }).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
        ))}
      </div>
      <div className="absolute left-0 bottom-0 w-24 h-24 grid grid-cols-4 gap-2 opacity-10">
        {Array.from({ length: 16 }).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
        ))}
      </div>

      <Image
        src="/blogs_mockup.png"
        alt="Blogs Mockup Illustration"
        width={580}
        height={435}
        className="object-contain filter drop-shadow-2xl relative z-10 animate-pulse-subtle"
        priority
      />
    </div>
  );
};

/* ─── Featured (first) blog card ─────────────────────── */
const FeaturedCard = ({ blog }: { blog: any }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Link href={`/blogs/${blog?._id}`} className="block col-span-full">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative overflow-hidden rounded-[32px] md:rounded-[40px] border border-gray-200 dark:border-white/[0.07] group cursor-pointer p-6 md:p-8 flex flex-col-reverse lg:flex-row gap-8 items-center"
        style={{
          background: "light-dark(#ffffff, #0d0c18)",
          boxShadow: hovered
            ? "0 20px 40px -10px rgba(108,43,217,0.08)"
            : "0 4px 20px rgba(0,0,0,0.02)",
        }}
      >
        {/* Left Column (Content) */}
        <div className="flex-1 flex flex-col gap-4 md:gap-5 w-full text-left">
          <div>
            <span className="px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-[0.18em] uppercase bg-[#6c2bd9]/10 dark:bg-[#6c2bd9]/20 text-[#6c2bd9] dark:text-[#c4a1ff] border border-[#6c2bd9]/20">
              ✦ Featured
            </span>
          </div>

          <h3 className="text-2xl md:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight max-w-xl group-hover:text-[#6c2bd9] dark:group-hover:text-[#c4a1ff] transition-colors">
            {blog?.title}
          </h3>

          <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base leading-relaxed max-w-xl">
            {blog?.description?.replace(/<[^>]*>/g, "").slice(0, 180)}...
          </p>

          {/* Footer Metadata & CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-white/[0.06] w-full">
            <div className="flex items-center gap-4 text-xs text-gray-400 dark:text-gray-500 font-medium">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {readTime(blog?.description)} min read
              </span>
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                {formatDate(blog?.createdAt)}
              </span>
            </div>

            <div
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-xs tracking-wider uppercase bg-[#6c2bd9] text-white group-hover:bg-[#823cf0] transition-colors shadow-md group-hover:translate-x-1 transition-transform"
            >
              Read Article
              <ArrowUpRight size={14} />
            </div>
          </div>
        </div>

        {/* Right Column (Image) */}
        <div className="w-full lg:w-[50%] aspect-[16/10] relative rounded-2xl md:rounded-[24px] overflow-hidden flex-shrink-0">
          <motion.div
            animate={{ scale: hovered ? 1.05 : 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full relative"
          >
            <Image
              src={blog?.blogImage}
              alt={blog?.title}
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </motion.div>
    </Link>
  );
};

/* ─── Secondary blog card ─────────────────────────────── */
const BlogCard = ({ blog, index }: { blog: any; index: number }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Link href={`/blogs/${blog?._id}`} className="block h-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px" }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: (index % 3) * 0.12 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative flex flex-col h-full overflow-hidden rounded-[28px] border border-gray-200 dark:border-white/[0.07] group cursor-pointer transition-[box-shadow,border-color] duration-500"
        style={{
          background: "light-dark(#ffffff, #0d0c18)",
          boxShadow: hovered
            ? "0 10px 20px -6px rgba(108,43,217,0.06)"
            : "0 2px 10px rgba(0,0,0,0.015)",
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
        <div className="flex flex-col flex-1 p-6 md:p-7 gap-4 text-left">
          {/* Meta */}
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 capitalize rounded-full text-[11px] font-bold tracking-[0.15em] uppercase bg-[#6c2bd9]/10 text-[#6c2bd9] dark:bg-[#6c2bd9]/20 dark:text-[#c4a1ff] border border-[#6c2bd9]/20">
              {blog?.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
              <Clock className="w-3.5 h-3.5" />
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
            <div
              className="inline-flex items-center gap-1.5 text-[#6c2bd9] dark:text-[#c4a1ff] font-bold text-xs tracking-widest uppercase transition-all duration-300 group-hover:gap-2.5"
            >
              Read More
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </div>
          </div>
        </div>

        {/* Bottom border glow on hover */}
        <motion.div
          animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#6c2bd9] to-transparent origin-center"
        />
      </motion.div>
    </Link>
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
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  const blogs = blogsData?.data?.slice()?.reverse() ?? [];

  // Filter logic
  const filteredBlogs = blogs.filter((blog: any) => {
    const matchesCategory = selectedCategory === "All" || blog?.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = blog?.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog?.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featured = filteredBlogs[0];
  const rest = filteredBlogs.slice(1);

  // Capitalize helper for categories
  const capitalizeCategory = (cat: string) => {
    if (!cat) return "";
    const lower = cat.toLowerCase().trim();
    if (lower === "ui/ux") return "UI/UX";
    if (lower === "next.js") return "Next.js";
    if (lower === "react") return "React";
    if (lower === "javascript" || lower === "js") return "JavaScript";
    if (lower === "typescript" || lower === "ts") return "TypeScript";
    return cat
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  };

  // Dynamic Categories list from actual blog data
  const dynamicCategories = Array.from(
    new Set(blogs.map((b: any) => b.category).filter(Boolean).map((c: any) => c.trim()))
  ) as string[];
  const finalCategories = ["All", ...dynamicCategories.map((c) => capitalizeCategory(c))];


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
        <div className="mb-16 md:mb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column (Content) */}
          <motion.div
            key={`banner-${pathname}`}
            initial={{ opacity: 0, x: -50 }}
            animate={isMounted ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left gap-6"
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
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white uppercase tracking-tighter leading-[0.9]"
              style={{ fontFamily: "var(--font-orbitron), sans-serif" }}
            >
              My{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6c2bd9] via-[#9f5cff] to-[#4f46e5]">
                Blogs.
              </span>
            </h1>

            {/* Subline */}
            <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg max-w-lg leading-relaxed">
              Sharing ideas, tutorials, and insights from my journey in design and development.
            </p>

            {/* Horizontal Tabs */}
            <div className="flex flex-wrap gap-3 mt-2 text-xs font-bold text-gray-600 dark:text-gray-400">
              <span className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] shadow-sm">
                <span className="text-[#6c2bd9] font-mono">&lt;/&gt;</span> Development
              </span>
              <span className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] shadow-sm">
                <span>💡</span> Tutorials
              </span>
              <span className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] shadow-sm">
                <span>📓</span> Thoughts
              </span>
              <span className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] shadow-sm">
                <span>🚀</span> Experiments
              </span>
            </div>
          </motion.div>

          {/* Right Column (Illustration Mockup) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isMounted ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="lg:col-span-6 flex justify-center items-center w-full"
          >
            <DesktopMockup />
          </motion.div>
        </div>

        {/* ── FEATURED BLOG CARD ── */}
        <div className="mb-12">
          {isLoading ? (
            <Skeleton featured />
          ) : (
            featured && <FeaturedCard blog={featured} />
          )}
        </div>

        {/* ── FILTER & SEARCH ROW ── */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8 pt-4 border-t border-gray-200 dark:border-white/[0.06] w-full">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 items-center w-full md:w-auto">
            {finalCategories.map((cat) => {
              const isSelected = selectedCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase cursor-pointer transition-all duration-300 ${isSelected
                      ? "bg-[#6c2bd9] text-white shadow-md shadow-[#6c2bd9]/30"
                      : "bg-white dark:bg-white/[0.03] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/[0.06] hover:bg-gray-50 dark:hover:bg-white/[0.06]"
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-5 py-2.5 rounded-full border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.03] text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6c2bd9]/50 transition-all"
            />
            <svg
              className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* ── BLOG GRID ── */}
        {filteredBlogs.length > 0 && (
          <div className="flex items-center gap-4 py-6">
            <div className="flex-1 h-px bg-gray-200 dark:bg-white/[0.06]" />
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gray-400 dark:text-gray-500"
              style={{ fontFamily: "var(--font-orbitron), sans-serif" }}>
              <BookOpen size={13} />
              {selectedCategory !== "All" ? `${selectedCategory} Articles` : "More Articles"}
            </span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-white/[0.06]" />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {isLoading ? (
            <>
              {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} />)}
            </>
          ) : filteredBlogs.length === 0 ? (
            <div className="col-span-full py-16 text-center text-gray-400 dark:text-gray-500">
              No articles found matching your query or category filter.
            </div>
          ) : (
            <>
              {/* Remaining cards */}
              {rest.map((blog: any, i: number) => (
                <BlogCard key={blog._id} blog={blog} index={i} />
              ))}
            </>
          )}
        </div>

        {/* ── NEWSLETTER SECTION ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 w-full p-8 md:p-10 rounded-[32px] md:rounded-[40px] border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-[#0d0c18] flex flex-col md:flex-row gap-6 items-center justify-between"
          style={{
            boxShadow: "0 4px 20px rgba(0,0,0,0.015)",
          }}
        >
          <div className="flex items-center gap-5 w-full md:w-auto text-left">
            {/* Envelope Icon Circle */}
            <div className="w-14 h-14 rounded-full bg-[#6c2bd9]/10 text-[#6c2bd9] dark:bg-[#6c2bd9]/20 dark:text-[#c4a1ff] flex items-center justify-center flex-shrink-0">
              <svg
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">
                Stay in the loop
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Get the latest articles and insights straight to your inbox.
              </p>
            </div>
          </div>

          <form className="flex flex-col sm:flex-row gap-3 w-full md:w-auto max-w-md" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="px-5 py-3 rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.03] text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6c2bd9]/50 transition-all w-full sm:w-64"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#6c2bd9] hover:bg-[#823cf0] text-white text-sm font-bold tracking-wider uppercase transition-colors shadow-md shadow-[#6c2bd9]/20 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </motion.div>

      </div>
    </div>
  );
};

export default BlogsPage;