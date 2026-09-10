"use client";
import React, { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useAllBlogsQuery } from "@/components/redux/features/blogs/blogsApi";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Clock,
  ArrowUpRight,
  Sparkles,
  BookOpen,
  Search,
  X,
  Send,
  Calendar,
} from "lucide-react";
import { Orbitron, Inter } from "next/font/google";
import { toast } from "sonner";
import { MaskText } from "../MaskText";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

/* ─── helpers ─────────────────────────────────────────── */
const readTime = (html: string = "") => {
  const words = html.replace(/<[^>]*>/g, "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

const formatDate = (iso: string) => {
  if (!iso) return "Recently published";
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const getCategoryEmoji = (category: string = "") => {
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

/* ─── Noise texture SVG ───────────────────────────────── */
const NoiseBg = () => (
  <svg
    className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.02] dark:opacity-[0.04]"
    aria-hidden
  >
    <filter id="noise">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.65"
        numOctaves="3"
        stitchTiles="stitch"
      />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noise)" />
  </svg>
);

/* ─── Desktop Plant & Monitor Vector Illustration ─────── */
const DesktopMockup = () => {
  return (
    <div className="relative w-full max-w-[540px] aspect-[4/3] flex items-center justify-center select-none">
      {/* Decorative dots in background */}
      <div className="absolute right-2 top-2 w-24 h-24 grid grid-cols-4 gap-2 opacity-15">
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400"
          />
        ))}
      </div>
      <div className="absolute left-2 bottom-2 w-24 h-24 grid grid-cols-4 gap-2 opacity-15">
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400"
          />
        ))}
      </div>

      {/* Floating subtle halo glow */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-purple-500/10 via-indigo-500/10 to-blue-500/10 blur-2xl pointer-events-none" />

      <Image
        src="/blogs_mockup.png"
        alt="Blogs Mockup Illustration"
        width={540}
        height={405}
        className="object-contain filter drop-shadow-[0_20px_40px_rgba(108,43,217,0.12)] relative z-10 transition-transform duration-500 hover:scale-[1.02]"
        priority
      />
    </div>
  );
};

/* ─── Featured (first) blog card ─────────────────────── */
const FeaturedCard = ({ blog }: { blog: any }) => {
  return (
    <Link href={`/blogs/${blog?._id}`} className="block col-span-full group">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[32px] md:rounded-[40px] border border-gray-200 dark:border-white/10 bg-white/95 dark:bg-[#0c0b16]/95 backdrop-blur-md p-6 sm:p-8 lg:p-10 flex flex-col-reverse lg:flex-row gap-8 lg:gap-12 items-center shadow-sm hover:border-purple-500/50 dark:hover:border-purple-500/50 transition-colors duration-300 transform-gpu"
      >
        {/* Left Column (Content) */}
        <div className="flex-1 flex flex-col justify-between gap-5 w-full text-left font-sans">
          <div className="space-y-4">
            {/* Top Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-[0.16em] uppercase bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300 border border-purple-500/20 font-orbitron">
                <Sparkles size={12} className="animate-pulse" />
                Featured Article
              </span>
              {blog?.category && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 border border-gray-200 dark:border-white/[0.08]">
                  <span>{getCategoryEmoji(blog?.category)}</span>
                  <span>{capitalizeCategory(blog?.category)}</span>
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white leading-[1.2] tracking-tight group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors duration-300 font-space-grotesk">
              {blog?.title}
            </h3>

            {/* Excerpt */}
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed line-clamp-3 font-sans font-normal">
              {blog?.description?.replace(/<[^>]*>/g, "").slice(0, 220)}...
            </p>
          </div>

          {/* Footer Metadata & CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-gray-100 dark:border-white/[0.08] w-full font-sans">
            <div className="flex items-center gap-5 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-purple-500" />
                {readTime(blog?.description)} min read
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {formatDate(blog?.createdAt)}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-xs tracking-wider uppercase bg-purple-600 text-white group-hover:bg-purple-700 shadow-sm transition-all duration-300 font-sans">
              <span>Read Full Article</span>
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
              />
            </div>
          </div>
        </div>

        {/* Right Column (Image) */}
        <div className="w-full lg:w-[48%] aspect-[16/10] relative rounded-2xl md:rounded-[28px] overflow-hidden flex-shrink-0 bg-slate-100 dark:bg-slate-900 border border-gray-200 dark:border-white/10 shadow-sm">
          <div className="h-full w-full relative overflow-hidden">
            {blog?.blogImage ? (
              <Image
                src={blog?.blogImage}
                alt={blog?.title || "Blog cover"}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-indigo-500/20">
                <BookOpen className="w-12 h-12 text-purple-400" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

/* ─── Secondary blog card ─────────────────────────────── */
const BlogCard = ({ blog, index }: { blog: any; index: number }) => {
  return (
    <Link href={`/blogs/${blog?._id}`} className="block h-full group">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.55,
          ease: [0.22, 1, 0.36, 1],
          delay: Math.min((index % 3) * 0.08, 0.24),
        }}
        className="relative flex flex-col h-full overflow-hidden rounded-[28px] border border-gray-200 dark:border-white/10 bg-white/90 dark:bg-[#0c0b16]/90 backdrop-blur-sm shadow-sm hover:border-purple-500/50 dark:hover:border-purple-500/50 transition-colors duration-300 transform-gpu"
      >
        {/* Image Container */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-gray-100 dark:border-white/5">
          <div className="h-full w-full relative overflow-hidden">
            {blog?.blogImage ? (
              <Image
                src={blog?.blogImage}
                alt={blog?.title || "Blog post cover"}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-500/10 to-indigo-500/10">
                <BookOpen className="w-8 h-8 text-purple-400" />
              </div>
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

          {/* Category overlay badge */}
          {blog?.category && (
            <div className="absolute bottom-3.5 left-3.5 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-black/60 backdrop-blur-md text-white border border-white/15 shadow-sm font-sans">
                <span>{getCategoryEmoji(blog?.category)}</span>
                <span>{capitalizeCategory(blog?.category)}</span>
              </span>
            </div>
          )}

          {/* Index stamp */}
          <div
            className="absolute top-3.5 right-3.5 text-4xl font-black text-white/20 leading-none pointer-events-none select-none font-orbitron"
          >
            {String(index + 2).padStart(2, "0")}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex flex-col flex-1 p-6 gap-3.5 text-left font-sans">
          {/* Reading Time */}
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-sans">
            <span className="flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-purple-500" />
              {readTime(blog?.description)} min read
            </span>
            <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
              {formatDate(blog?.createdAt)}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug tracking-tight line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors duration-200 font-space-grotesk">
            {blog?.title}
          </h3>

          {/* Excerpt */}
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 flex-1 font-sans font-normal">
            {blog?.description?.replace(/<[^>]*>/g, "").slice(0, 140)}...
          </p>

          {/* Footer Action */}
          <div className="flex items-center justify-between pt-3.5 border-t border-gray-100 dark:border-white/[0.08] mt-auto">
            <span className="text-xs text-purple-600 dark:text-purple-400 font-bold uppercase tracking-wider group-hover:underline">
              Read Article
            </span>
            <div className="w-8 h-8 rounded-full bg-purple-50 dark:bg-purple-950/40 flex items-center justify-center text-purple-600 dark:text-purple-300 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

/* ─── Skeleton ────────────────────────────────────────── */
const Skeleton = ({ featured = false }: { featured?: boolean }) => (
  <div
    className={`animate-pulse rounded-[32px] bg-slate-200/70 dark:bg-white/[0.05] border border-gray-200 dark:border-white/[0.06] overflow-hidden ${featured ? "col-span-full h-[420px]" : "h-[390px]"
      }`}
  />
);

/* ─── Main Page ───────────────────────────────────────── */
const BlogsPage = () => {
  const pathname = usePathname();
  const { data: blogsData, isLoading } = useAllBlogsQuery([]);
  const [isMounted, setIsMounted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const blogs = useMemo(() => {
    return blogsData?.data?.slice()?.reverse() ?? [];
  }, [blogsData]);

  // Dynamic Categories list with count
  const categoriesWithCounts = useMemo(() => {
    const counts: Record<string, number> = { All: blogs.length };
    blogs.forEach((b: any) => {
      const cat = capitalizeCategory(b.category || "General");
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [blogs]);

  const categoryList = useMemo(() => {
    return Object.keys(categoriesWithCounts);
  }, [categoriesWithCounts]);

  // Filter logic
  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog: any) => {
      const matchesCategory =
        selectedCategory === "All" ||
        capitalizeCategory(blog?.category) === selectedCategory;
      const matchesSearch =
        blog?.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog?.description?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [blogs, selectedCategory, searchQuery]);

  const featured = filteredBlogs[0];
  const rest = filteredBlogs.slice(1);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    toast.success("Thank you for subscribing to new articles!");
    setNewsletterEmail("");
  };

  return (
    <div
      className={`relative min-h-screen overflow-hidden pt-32 md:pt-40 pb-24 transition-colors duration-300 bg-[#F8F9FA] dark:bg-[#06060c] ${orbitron.variable} ${inter.variable}`}
    >
      <NoiseBg />

      {/* Ambient background glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-0">
        <div className="absolute -top-60 left-1/4 w-[650px] h-[650px] rounded-full bg-purple-600/10 dark:bg-purple-600/15 blur-[140px]" />
        <div className="absolute top-1/3 right-[-10%] w-[550px] h-[550px] rounded-full bg-indigo-600/8 dark:bg-indigo-600/10 blur-[130px]" />
        <div className="absolute bottom-10 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/8 dark:bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 md:px-8 max-w-7xl">
        {/* ── HEADER BANNER ── */}
        <div className="mb-16 md:mb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column (Text Content) */}
          <motion.div
            key={`banner-${pathname}`}
            initial={{ opacity: 0, x: -40 }}
            animate={isMounted ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left gap-6"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/25 bg-purple-500/10 dark:bg-purple-500/15 backdrop-blur-md">
              <Sparkles size={14} className="text-purple-600 dark:text-purple-400 animate-pulse" />
              <span
                className="text-xs font-bold tracking-[0.25em] text-purple-700 dark:text-purple-300 uppercase"
                style={{ fontFamily: "var(--font-orbitron), sans-serif" }}
              >
                Articles & Insights
              </span>
              {blogs.length > 0 && (
                <span className="ml-1 text-[11px] font-semibold text-purple-600/80 dark:text-purple-400/80">
                  ✦ {blogs.length} Posts
                </span>
              )}
            </div>

            {/* Headline */}
            <MaskText
              phrases={["My Blogs."]}
              tag="h1"
              lineClassName="text-5xl sm:text-6xl md:text-7xl font-black text-slate-900 dark:text-white uppercase tracking-tight leading-[0.95] font-space-grotesk"
              delay={0.05}
            />

            {/* Subtitle */}
            <MaskText
              phrases={[
                "Deep dives, practical tutorials, and architectural insights",
                "from real-world engineering and UI design.",
              ]}
              tag="p"
              lineClassName="text-slate-600 dark:text-slate-400 text-base md:text-lg max-w-lg leading-relaxed font-sans"
              delay={0.15}
            />

            {/* Interactive Topic Pills */}
            <div className="flex flex-wrap gap-2.5 mt-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              {[
                { label: "Development", emoji: "</>" },
                { label: "Tutorials", emoji: "💡" },
                { label: "Thoughts", emoji: "📓" },
                { label: "Experiments", emoji: "🚀" },
              ].map((topic) => {
                const isActive =
                  selectedCategory.toLowerCase() === topic.label.toLowerCase();
                return (
                  <button
                    key={topic.label}
                    onClick={() => {
                      // If exists in category list, filter by it
                      const matchingCat = categoryList.find(
                        (c) => c.toLowerCase() === topic.label.toLowerCase()
                      );
                      if (matchingCat) {
                        setSelectedCategory(matchingCat);
                      } else {
                        setSearchQuery(topic.label);
                      }
                    }}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full border transition-all duration-200 cursor-pointer ${isActive
                        ? "bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-600/20"
                        : "bg-white/80 dark:bg-white/[0.04] border-slate-200/90 dark:border-white/[0.08] hover:bg-purple-50 dark:hover:bg-white/[0.08] hover:border-purple-300 dark:hover:border-purple-500/30 shadow-sm"
                      }`}
                  >
                    <span className="text-purple-600 dark:text-purple-400 font-mono">
                      {topic.emoji}
                    </span>
                    <span>{topic.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column (Illustration Mockup) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isMounted ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="lg:col-span-6 flex justify-center items-center w-full"
          >
            <DesktopMockup />
          </motion.div>
        </div>

        {/* ── FEATURED BLOG CARD ── */}
        <div className="mb-14">
          {isLoading ? (
            <Skeleton featured />
          ) : (
            featured && <FeaturedCard blog={featured} />
          )}
        </div>

        {/* ── FILTER & SEARCH ROW ── */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-8 pt-6 border-t border-slate-200 dark:border-white/[0.08] w-full">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 items-center">
            {categoryList.map((cat) => {
              const isSelected =
                selectedCategory.toLowerCase() === cat.toLowerCase();
              const count = categoriesWithCounts[cat] || 0;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase cursor-pointer transition-all duration-300 flex items-center gap-2 ${isSelected
                      ? "bg-purple-600 text-white shadow-md shadow-purple-600/25"
                      : "bg-white/80 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-200/90 dark:border-white/[0.08] hover:bg-slate-50 dark:hover:bg-white/[0.08]"
                    }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${isSelected
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 dark:bg-white/[0.08] text-slate-500 dark:text-slate-400"
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input with Clear Button */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search articles, keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 rounded-full border border-slate-200/90 dark:border-white/[0.08] bg-white/90 dark:bg-white/[0.04] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 shadow-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* ── ARTICLES SECTION HEADER ── */}
        {filteredBlogs.length > 0 && (
          <div className="flex items-center gap-4 py-6">
            <div className="flex-1 h-px bg-slate-200 dark:bg-white/[0.08]" />
            <span
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-slate-500 dark:text-slate-400"
              style={{ fontFamily: "var(--font-orbitron), sans-serif" }}
            >
              <BookOpen size={13} className="text-purple-500" />
              {selectedCategory !== "All"
                ? `${selectedCategory} Articles (${filteredBlogs.length})`
                : `All Articles (${filteredBlogs.length})`}
            </span>
            <div className="flex-1 h-px bg-slate-200 dark:bg-white/[0.08]" />
          </div>
        )}

        {/* ── BLOG GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {isLoading ? (
            <>
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} />
              ))}
            </>
          ) : filteredBlogs.length === 0 ? (
            <div className="col-span-full py-20 px-4 text-center rounded-[32px] border border-dashed border-slate-200 dark:border-white/10 bg-white/40 dark:bg-white/[0.02]">
              <div className="w-14 h-14 mx-auto rounded-full bg-purple-500/10 text-purple-600 flex items-center justify-center mb-4">
                <Search size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                No matching articles found
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                We couldn&apos;t find any articles matching &ldquo;{searchQuery || selectedCategory}&rdquo;. Try another term or reset filters.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-5 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-600 text-white hover:bg-purple-700 shadow-sm transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 w-full p-8 sm:p-10 md:p-12 rounded-[32px] md:rounded-[40px] border border-gray-200 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0b16]/95 backdrop-blur-md flex flex-col lg:flex-row gap-8 items-center justify-between shadow-sm hover:border-purple-500/40 transition-colors duration-300"
        >
          <div className="flex items-center gap-5 w-full lg:w-auto text-left">
            {/* Envelope Icon Circle */}
            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300 flex items-center justify-center flex-shrink-0">
              <Send size={24} />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                Stay updated on new articles
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Get high-quality tutorials and web development insights delivered directly.
              </p>
            </div>
          </div>

          <form
            className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto max-w-md"
            onSubmit={handleNewsletterSubmit}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="px-5 py-3 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.04] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all w-full sm:w-72"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold tracking-wider uppercase transition-colors shadow-md shadow-purple-600/25 whitespace-nowrap cursor-pointer"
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