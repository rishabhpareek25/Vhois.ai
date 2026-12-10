import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Calendar, Clock, Search, Sparkles } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { ALL_BLOG_POSTS } from "../lib/blogPosts";
import JsonLd from "../components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "../lib/seoConfig";

export default function Blog() {
  usePageMeta(
    "Conversation Intelligence & Sales Analytics Blog | VhoisAI",
    "Enterprise playbooks, buyer guides, and compliance checklists on conversation intelligence, sales call analytics, AI call QA, DPDP compliance, and Hinglish speech AI.",
    { exactTitle: true, canonicalPath: "/blog" }
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    ALL_BLOG_POSTS.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, []);

  const posts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_BLOG_POSTS.filter((p) => {
      if (activeCategory !== "All" && p.category !== activeCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const showFeatured = activeCategory === "All" && !searchQuery.trim() && posts.length > 0;
  const featured = showFeatured ? posts[0] : null;
  const gridPosts = showFeatured ? posts.slice(1) : posts;

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#f8faff] to-white pt-24 sm:pt-28 pb-20">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blog" },
        ])}
      />

      <div className="page-bleed max-w-6xl mx-auto">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-primary-200/80 shadow-sm text-[11px] font-bold uppercase tracking-[0.18em] text-primary-700 mb-4">
              <BookOpen className="w-3.5 h-3.5 text-primary-600" />
              Vhois AI Blogs &amp; Research
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 tracking-tight leading-[1.08]">
              Conversation intelligence,{" "}
              <span className="text-gradient">from the field.</span>
            </h1>
            <p className="mt-3 text-base sm:text-lg text-gray-500 leading-relaxed">
              Practical playbooks, comparisons, and benchmarks on diarization-first audio AI, 100% call QA, and enterprise speech infrastructure.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15 shadow-sm"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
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
          <span className="hidden sm:inline-block text-xs font-mono text-gray-400 shrink-0">
            {posts.length} article{posts.length === 1 ? "" : "s"}
          </span>
        </div>

        {/* Featured Article Hero Card */}
        {featured && (
          <Link
            to={`/blog/${featured.slug}`}
            className="group mb-8 rounded-3xl border border-gray-200/90 bg-white shadow-soft hover:border-primary-300 hover:shadow-xl transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-6 relative bg-slate-50 overflow-hidden aspect-[16/9] lg:aspect-auto">
              <img
                src={featured.coverImage}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                loading="eager"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-600 text-white text-[10.5px] font-bold uppercase tracking-wider">
                    <Sparkles className="w-3 h-3" />
                    Featured
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-primary-50 border border-primary-100 text-[11px] font-bold text-primary-700">
                    {featured.category}
                  </span>
                </div>

                <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 group-hover:text-primary-600 transition-colors leading-tight">
                  {featured.title}
                </h2>

                <p className="text-sm sm:text-base text-gray-600 leading-relaxed line-clamp-3">
                  {featured.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-3 text-xs text-gray-500 font-mono">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {featured.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {featured.readTime}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary-600">
                  Read guide
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Articles Grid */}
        {gridPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {gridPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group rounded-3xl border border-gray-200/90 bg-white shadow-soft hover:border-primary-300 hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] bg-slate-50 overflow-hidden border-b border-gray-100">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-6 space-y-3">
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

                    <h2 className="font-display font-bold text-xl text-gray-900 group-hover:text-primary-600 transition-colors leading-snug">
                      {post.title}
                    </h2>

                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                      {post.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-primary-600 bg-gray-50/40">
                  <span>{post.author}</span>
                  <span className="inline-flex items-center gap-1">
                    Read article
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          !featured && (
            <div className="rounded-3xl border border-gray-200 bg-white p-12 text-center mb-14">
              <p className="text-sm font-mono text-gray-500">
                No matching articles found. Try clearing your filter.
              </p>
            </div>
          )
        )}

        {/* Bottom CTA */}
        <div className="rounded-3xl border border-primary-200/80 bg-gradient-to-r from-primary-50/85 via-white to-sky-50/75 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-soft">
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
