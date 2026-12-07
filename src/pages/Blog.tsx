import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { ALL_BLOG_POSTS } from "../lib/blogPosts";
import JsonLd from "../components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "../lib/seoConfig";

export default function Blog() {
  usePageMeta(
    "Insights & Blog",
    "Research, architecture guides, and benchmarks on speaker diarization, Hinglish speech intelligence, and 100% contact center QA."
  );

  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    ALL_BLOG_POSTS.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, []);

  const posts = useMemo(() => {
    if (activeCategory === "All") return ALL_BLOG_POSTS;
    return ALL_BLOG_POSTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-white pt-24 sm:pt-28 pb-20">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <div className="page-bleed max-w-6xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-50 border border-primary-200/80 text-[11px] font-bold uppercase tracking-[0.18em] text-primary-700 mb-4">
            <BookOpen className="w-3.5 h-3.5 text-primary-600" />
            Vhois AI Insights
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 tracking-tight leading-[1.08]">
            Conversation intelligence,{" "}
            <span className="text-gradient">from the field.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
            Practical guides and benchmarks on diarization-first audio AI, 100% call QA, and enterprise speech infrastructure across India.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                  active
                    ? "bg-primary-600 text-white border-primary-600 shadow-glow-primary"
                    : "bg-white text-gray-600 border-gray-200 hover:border-primary-300 hover:text-primary-700"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group rounded-3xl border border-gray-200/90 bg-white p-6 sm:p-7 shadow-soft hover:border-primary-300 hover:shadow-lg transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-primary-50 border border-primary-100 text-[11px] font-bold text-primary-700">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-gray-400 font-mono">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                <h2 className="font-display font-bold text-xl sm:text-2xl text-gray-900 group-hover:text-primary-600 transition-colors leading-snug">
                  {post.title}
                </h2>

                <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                  {post.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-xs font-semibold text-primary-600">
                <span>Read full guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="rounded-3xl border border-primary-200/80 bg-gradient-to-r from-primary-50/80 via-white to-sky-50/70 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-soft">
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-gray-900">
              See Vhois AI on your own calls and meetings
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Book a tailored walkthrough with our product team.
            </p>
          </div>
          <Link to="/contact" className="shrink-0">
            <button
              type="button"
              className="px-6 py-3 bg-primary-600 text-white text-sm font-semibold rounded-xl shadow-glow-primary hover:bg-primary-700 transition-all inline-flex items-center gap-2"
            >
              Request a Demo
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
