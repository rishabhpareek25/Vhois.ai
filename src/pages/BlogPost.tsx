import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Hash,
  Link2,
  ListOrdered,
  MessageSquareText,
  Quote,
  Share2,
  Sparkles,
  ThumbsUp,
  Type,
} from "lucide-react";
import { getBlogPostBySlug, ALL_BLOG_POSTS } from "../lib/blogPosts";
import { usePageMeta } from "../hooks/usePageMeta";
import JsonLd from "../components/seo/JsonLd";
import ArticleAudioPlayer from "../components/blog/ArticleAudioPlayer";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  canonicalFor,
  OG_IMAGE_URL,
  SITE_URL,
} from "../lib/seoConfig";
import NotFound from "./NotFound";

type FontScale = "sm" | "md" | "lg";

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 64);
}

function getCategoryCta(category: string): {
  badge: string;
  headline: string;
  subcopy: string;
  primaryLabel: string;
} {
  const lower = category.toLowerCase();
  if (lower.includes("bfsi") || lower.includes("compliance")) {
    return {
      badge: "Enterprise Compliance & Governance",
      headline: "Audit 100% of Hinglish & English calls with confidence",
      subcopy:
        "See how regulated teams verify mandatory disclosures, enforce single-tenant India data residency, and retrieve timestamped proof in seconds.",
      primaryLabel: "Schedule a Compliance Walkthrough",
    };
  }
  if (lower.includes("sales")) {
    return {
      badge: "Multilingual Revenue Intelligence",
      headline: "Turn your top 10% closers into your team-wide playbook",
      subcopy:
        "Capture every discovery call, negotiation, and boardroom meeting across Hindi, Hinglish, and English, with zero manual CRM notes.",
      primaryLabel: "Book a Sales Intelligence Demo",
    };
  }
  if (lower.includes("buyer")) {
    return {
      badge: "14-Day Real-Call Evaluation",
      headline: "Test Vhois AI on your own hardest Hinglish & English calls",
      subcopy:
        "Skip polished demo scripts. Bring 5 real recordings from your sales or support floor and benchmark attribution, QA scoring, and insights side by side.",
      primaryLabel: "Start a Live Evaluation",
    };
  }
  if (lower.includes("contact center") || lower.includes("qa")) {
    return {
      badge: "100% Automated Call QA",
      headline: "Replace 2% manual sampling with 100% AI call intelligence",
      subcopy:
        "Connect your existing cloud dialer or telephony stack in 48 hours and unlock automated QA scorecards, churn alerts, and empathy coaching.",
      primaryLabel: "See 100% QA in Action",
    };
  }
  return {
    badge: "Unified Conversation Intelligence",
    headline: "Bring phone calls, virtual meetings & physical rooms into one brain",
    subcopy:
      "Discover how enterprise teams across India and APAC turn every spoken conversation into searchable, compliant institutional memory.",
    primaryLabel: "Book an Enterprise Demo",
  };
}

function renderInline(text: string): ReactNode[] {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isInternal = href.startsWith("/");
      if (isInternal) {
        return (
          <Link
            key={idx}
            to={href}
            className="font-medium text-primary-600 underline decoration-primary-300 decoration-[1.5px] underline-offset-4 hover:text-primary-700 hover:decoration-primary-600 transition-colors"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-baseline gap-0.5 font-medium text-primary-600 underline decoration-primary-300 decoration-[1.5px] underline-offset-4 hover:text-primary-700 hover:decoration-primary-600 transition-colors"
        >
          <span>{label}</span>
          <ArrowUpRight className="w-3 h-3 inline shrink-0 translate-y-[1px] opacity-75" />
        </a>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-gray-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic text-gray-800">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded-md bg-gray-100 border border-gray-200/70 text-primary-700 font-mono text-[0.86em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function MarkdownArticleBody({
  markdown,
  fontScale,
  onCopySection,
  copiedSection,
}: {
  markdown: string;
  fontScale: FontScale;
  onCopySection: (id: string) => void;
  copiedSection: string | null;
}) {
  const blocks: ReactNode[] = [];
  const lines = markdown.split("\n");
  let i = 0;
  let sectionIndex = 0;
  let seenFirstParagraph = false;

  const bodyTextClass =
    fontScale === "lg"
      ? "text-[18px] sm:text-[19px] leading-[1.85]"
      : fontScale === "sm"
        ? "text-[15px] sm:text-[15.5px] leading-[1.72]"
        : "text-base sm:text-[17px] leading-[1.8]";

  while (i < lines.length) {
    const line = lines[i].trimEnd();

    if (!line.trim()) {
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      sectionIndex += 1;
      const headingText = line.slice(3).trim();
      const headingId = slugifyHeading(headingText);
      const numLabel = sectionIndex < 10 ? `0${sectionIndex}` : `${sectionIndex}`;
      blocks.push(
        <div key={`h2-${i}`} className="group scroll-mt-28 mt-12 mb-4 pt-6 border-t border-gray-100 first:mt-6 first:pt-0 first:border-t-0" id={headingId}>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-primary-50 border border-primary-100 text-[11px] font-mono font-bold text-primary-700">
              {numLabel}
            </span>
            <button
              type="button"
              onClick={() => onCopySection(headingId)}
              title="Copy link to this section"
              className="opacity-0 group-hover:opacity-100 focus:opacity-100 inline-flex items-center gap-1 text-[11px] font-mono text-gray-400 hover:text-primary-600 transition-all"
            >
              {copiedSection === headingId ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-600">Copied</span>
                </>
              ) : (
                <>
                  <Hash className="w-3 h-3" />
                  <span>Copy link</span>
                </>
              )}
            </button>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-[1.75rem] text-gray-900 tracking-tight leading-snug">
            {headingText}
          </h2>
        </div>
      );
      i++;
      continue;
    }

    if (line.startsWith("### ")) {
      const subText = line.slice(4).trim();
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="font-display font-bold text-lg sm:text-xl text-gray-900 tracking-tight mt-8 mb-3 flex items-center gap-2"
        >
          <span className="w-1.5 h-5 rounded-full bg-primary-500 shrink-0" />
          <span>{subText}</span>
        </h3>
      );
      i++;
      continue;
    }

    // Markdown Table
    if (line.startsWith("|") && lines[i + 1]?.trim().startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const parseRow = (row: string) =>
        row
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());

      const headers = parseRow(tableLines[0]);
      const dataRows = tableLines.slice(2).map(parseRow);

      blocks.push(
        <div
          key={`tbl-${i}`}
          className="my-7 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50/90 border-b border-gray-200">
                  {headers.map((h, hIdx) => (
                    <th
                      key={hIdx}
                      className={`px-4 py-3.5 font-bold text-xs uppercase tracking-wider ${
                        hIdx === 1
                          ? "text-primary-700 bg-primary-50/50"
                          : "text-gray-700"
                      }`}
                    >
                      {renderInline(h)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {dataRows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50/70 transition-colors">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3.5 leading-relaxed align-top ${
                          cIdx === 0
                            ? "font-medium text-gray-900"
                            : cIdx === 1
                              ? "text-gray-800 bg-primary-50/20"
                              : "text-gray-600"
                        }`}
                      >
                        {renderInline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
      continue;
    }

    // Unordered list
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="my-5 space-y-3">
          {items.map((item, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-3 p-3 rounded-xl bg-slate-50/60 border border-gray-100 hover:border-primary-200/80 hover:bg-primary-50/25 transition-colors text-gray-700 ${bodyTextClass}`}
            >
              <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-1.5" />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ""));
        i++;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="my-5 space-y-3">
          {items.map((item, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-gray-200/80 shadow-2xs hover:border-primary-300/80 transition-colors text-gray-700 ${bodyTextClass}`}
            >
              <span className="w-7 h-7 rounded-lg bg-primary-50 border border-primary-200 text-primary-700 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className="my-7 relative overflow-hidden rounded-2xl border border-primary-200/90 bg-gradient-to-br from-primary-50/70 via-white to-sky-50/50 p-5 sm:p-6 shadow-xs"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-primary-600/10 text-primary-700 flex items-center justify-center shrink-0 mt-0.5">
              <Quote className="w-4 h-4" />
            </div>
            <p className="text-base sm:text-[17px] text-gray-800 leading-relaxed font-medium">
              {renderInline(quoteLines.join(" "))}
            </p>
          </div>
        </blockquote>
      );
      continue;
    }

    // Standalone Markdown image: ![alt](src)
    const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const [, alt, src] = imgMatch;
      blocks.push(
        <figure
          key={`img-${i}`}
          className="my-8 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-sm group"
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full aspect-[16/9] object-cover transition-transform duration-500 group-hover:scale-[1.015]"
          />
          {alt && (
            <figcaption className="px-4 py-3 text-xs text-gray-500 bg-white border-t border-gray-100 flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-primary-500 shrink-0" />
              <span>{alt}</span>
            </figcaption>
          )}
        </figure>
      );
      i++;
      continue;
    }

    // Paragraph
    const paraLines: string[] = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith("#") &&
      !lines[i].startsWith("|") &&
      !lines[i].startsWith("- ") &&
      !lines[i].startsWith("> ") &&
      !lines[i].trim().startsWith("![") &&
      !/^\d+\.\s/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    const isLead = !seenFirstParagraph && sectionIndex === 0;
    seenFirstParagraph = true;
    blocks.push(
      <p
        key={`p-${i}`}
        className={
          isLead
            ? "my-5 text-lg sm:text-[19px] text-gray-800 leading-[1.78] font-normal"
            : `my-4 text-gray-700 ${bodyTextClass}`
        }
      >
        {renderInline(paraLines.join(" "))}
      </p>
    );
  }

  return <>{blocks}</>;
}

export default function BlogPost({ slug }: { slug: string }) {
  const post = getBlogPostBySlug(slug);
  const [copied, setCopied] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [activeHeading, setActiveHeading] = useState<string>("");
  const [fontScale, setFontScale] = useState<FontScale>("md");
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({ 0: true });
  const [feedback, setFeedback] = useState<"helpful" | "insightful" | null>(null);

  usePageMeta(
    post ? post.title : "Article Not Found",
    post ? post.description : "Vhois AI conversation intelligence blog.",
    {
      canonicalPath: post ? `/blog/${post.slug}` : "/blog",
      ogType: "article",
      image: post ? `${SITE_URL}${post.coverImage}` : OG_IMAGE_URL,
    }
  );

  const headings = useMemo(() => {
    if (!post) return [];
    return post.body
      .split("\n")
      .filter((l) => l.startsWith("## "))
      .map((l) => {
        const text = l.slice(3).trim();
        return { text, id: slugifyHeading(text) };
      });
  }, [post]);

  const wordCount = useMemo(() => {
    if (!post) return 0;
    return `${post.directAnswer} ${post.body}`
      .replace(/[#*`|>_-]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
  }, [post]);

  // Reading progress + scroll spy
  useEffect(() => {
    if (!post || typeof window === "undefined") return;

    const saved = window.localStorage.getItem(`vhois_blog_feedback_${post.slug}`);
    if (saved === "helpful" || saved === "insightful") {
      setFeedback(saved);
    } else {
      setFeedback(null);
    }
    setOpenFaqs({ 0: true });

    const handleScroll = () => {
      const docEl = document.documentElement;
      const scrollTop = window.scrollY || docEl.scrollTop;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)));
      setReadProgress(pct);

      let current = headings[0]?.id || "";
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = h.id;
          }
        }
      }
      setActiveHeading(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [post, headings]);

  if (!post) {
    return <NotFound />;
  }

  const canonicalUrl = canonicalFor(`/blog/${post.slug}`);
  const cta = getCategoryCta(post.category);

  // Prioritize same-category related posts, then newest posts (up to 3)
  const related = [
    ...ALL_BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...ALL_BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 3);

  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(canonicalUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopySummary = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard && post.directAnswer) {
      void navigator.clipboard.writeText(`${post.title}\n\n${post.directAnswer}\n\n${canonicalUrl}`);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    }
  };

  const handleCopySection = (id: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(`${canonicalUrl}#${id}`);
      setCopiedSection(id);
      window.setTimeout(() => setCopiedSection(null), 1800);
    }
  };

  const handleJumpTo = (id: string) => {
    if (typeof document === "undefined") return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveHeading(id);
    }
  };

  const handleFeedback = (choice: "helpful" | "insightful") => {
    setFeedback(choice);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(`vhois_blog_feedback_${post.slug}`, choice);
    }
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const allFaqsOpen = post.faqs.length > 0 && post.faqs.every((_, idx) => !!openFaqs[idx]);
  const handleToggleAllFaqs = () => {
    const nextState: Record<number, boolean> = {};
    post.faqs.forEach((_, idx) => {
      nextState[idx] = !allFaqsOpen;
    });
    setOpenFaqs(nextState);
  };

  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonicalUrl)}`;
  const xShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(canonicalUrl)}`;
  const askChatGptUrl = `https://chatgpt.com/?q=${encodeURIComponent(`Summarize the key enterprise takeaways from this Vhois AI guide: ${canonicalUrl}`)}`;
  const askPerplexityUrl = `https://www.perplexity.ai/search?q=${encodeURIComponent(`Summarize key takeaways from ${canonicalUrl}`)}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: `${SITE_URL}${post.coverImage}`,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    wordCount,
    author: {
      "@type": "Organization",
      name: post.author,
      url: `${SITE_URL}/`,
    },
    publisher: {
      "@type": "Organization",
      name: "Vhois AI",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/brand-assets/vhois-mark-trimmed.png`,
      },
    },
    mainEntityOfPage: canonicalUrl,
  };

  return (
    <article className="min-h-screen bg-white pb-20">
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      {post.faqs.length > 0 && <JsonLd data={buildFaqJsonLd(post.faqs)} />}

      {/* Fixed Top Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-primary-600 via-sky-500 to-teal-400 transition-[width] duration-150 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Editorial Hero Section */}
      <div className="relative bg-gradient-to-b from-slate-50/95 via-white to-white pt-24 sm:pt-28 pb-8 border-b border-gray-100">
        <div className="page-bleed max-w-6xl mx-auto">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-gray-500 mb-6">
            <Link to="/" className="hover:text-primary-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
            <Link to="/blog" className="hover:text-primary-600 transition-colors">
              Insights
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
            <span className="text-primary-700 font-semibold">{post.category}</span>
          </nav>

          {/* Meta Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-xs font-bold text-primary-700">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-gray-200 text-xs text-gray-600 font-mono">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              {post.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-gray-200 text-xs text-gray-600 font-mono">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              {post.readTime}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-gray-200 text-xs text-gray-500 font-mono">
              <BookOpen className="w-3.5 h-3.5 text-gray-400" />
              {wordCount.toLocaleString()} words
            </span>
          </div>

          {/* Headline + Deck */}
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.9rem] text-gray-900 tracking-tight leading-[1.1] max-w-4xl">
            {post.title}
          </h1>

          {post.description && (
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl">
              {post.description}
            </p>
          )}

          {/* Author & Quick Share Strip */}
          <div className="mt-6 pt-5 border-t border-gray-200/70 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-600 to-sky-500 text-white font-display font-bold text-sm flex items-center justify-center shadow-sm">
                VA
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-gray-900">{post.author}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary-600" />
                </div>
                <span className="text-xs text-gray-500">
                  Enterprise Conversation Intelligence Research
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-gray-200 text-xs font-semibold text-gray-700 hover:border-primary-300 hover:text-primary-700 shadow-2xs transition-colors"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Link2 className="w-3.5 h-3.5" />
                )}
                {copied ? "Link Copied" : "Copy Link"}
              </button>
              <a
                href={linkedInShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-gray-200 text-xs font-semibold text-gray-700 hover:border-primary-300 hover:text-primary-700 shadow-2xs transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                LinkedIn
              </a>
              <a
                href={xShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-gray-200 text-xs font-semibold text-gray-700 hover:border-primary-300 hover:text-primary-700 shadow-2xs transition-colors"
              >
                Post on X
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="page-bleed max-w-6xl mx-auto pt-8">
        {/* Cinematic Cover Frame */}
        <div className="relative mb-7 rounded-3xl overflow-hidden border border-gray-200/90 shadow-lg shadow-slate-900/5 aspect-[16/9] max-h-[520px] w-full bg-slate-100 group">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
            <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-mono font-bold text-gray-900 shadow-sm">
              VHOIS INSIGHTS · {post.category.toUpperCase()}
            </span>
            <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-slate-900/75 backdrop-blur-md text-[11px] font-mono font-semibold text-white">
              {post.readTime}
            </span>
          </div>
        </div>

        {/* Interactive Voice Audio Reader (Works Automatically on Every Post) */}
        <ArticleAudioPlayer
          title={post.title}
          directAnswer={post.directAnswer}
          body={post.body}
        />

        {/* Two-Column Editorial Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] gap-10 xl:gap-12 items-start">
          {/* Left: Primary Article Canvas */}
          <div className="min-w-0">
            {/* Interactive Executive Summary (AEO Direct Answer) */}
            {post.directAnswer && (
              <div className="rounded-2xl border border-primary-200/90 bg-gradient-to-br from-primary-50/75 via-white to-sky-50/50 p-5 sm:p-6 mb-8 shadow-sm">
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-primary-700">
                    <Sparkles className="w-3.5 h-3.5" />
                    Executive Brief · Key Takeaway
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 border border-primary-200/80 text-[11px] font-semibold text-primary-700 hover:bg-primary-50 transition-colors"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy brief</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm sm:text-[15.5px] text-gray-800 leading-relaxed font-medium">
                  {post.directAnswer}
                </p>
              </div>
            )}

            {/* Mobile Collapsible Table of Contents */}
            {headings.length > 0 && (
              <details className="lg:hidden rounded-2xl border border-gray-200/90 bg-slate-50/70 p-4 mb-8 group">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-gray-700">
                    <ListOrdered className="w-4 h-4 text-primary-600" />
                    Jump to section ({headings.length})
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-400 transition-transform group-open:rotate-180" />
                </summary>
                <ul className="mt-3 pt-3 border-t border-gray-200/70 space-y-2">
                  {headings.map((h, idx) => (
                    <li key={h.id}>
                      <button
                        type="button"
                        onClick={() => handleJumpTo(h.id)}
                        className="w-full text-left text-sm text-gray-700 hover:text-primary-600 font-medium flex items-start gap-2 transition-colors"
                      >
                        <span className="text-[11px] font-mono text-primary-600 font-bold mt-0.5">
                          0{idx + 1}.
                        </span>
                        <span>{h.text}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </details>
            )}

            {/* Rich Markdown Body */}
            <div className="border-b border-gray-100 pb-10">
              <MarkdownArticleBody
                markdown={post.body}
                fontScale={fontScale}
                onCopySection={handleCopySection}
                copiedSection={copiedSection}
              />
            </div>

            {/* Interactive Accordion FAQ Section */}
            {post.faqs.length > 0 && (
              <section className="py-10 border-b border-gray-100">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-primary-600">
                      Quick Answers
                    </span>
                    <h2 className="font-display font-bold text-2xl text-gray-900 mt-0.5">
                      Frequently Asked Questions
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={handleToggleAllFaqs}
                    className="text-xs font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                  >
                    {allFaqsOpen ? "Collapse all" : "Expand all"}
                  </button>
                </div>

                <div className="space-y-3">
                  {post.faqs.map((faq, idx) => {
                    const isOpen = !!openFaqs[idx];
                    return (
                      <div
                        key={faq.question}
                        className={`rounded-2xl border transition-all ${
                          isOpen
                            ? "border-primary-200 bg-primary-50/20 shadow-xs"
                            : "border-gray-200/90 bg-white hover:border-gray-300"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleFaq(idx)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-4 p-5 text-left"
                        >
                          <h3 className="font-display font-bold text-base sm:text-[17px] text-gray-900">
                            {faq.question}
                          </h3>
                          <ChevronDown
                            className={`w-5 h-5 text-primary-600 shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <div
                          className={`px-5 pb-5 text-sm sm:text-[15.5px] text-gray-700 leading-relaxed ${
                            isOpen ? "block" : "hidden"
                          }`}
                        >
                          {faq.answer}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Interactive Reader Pulse Feedback */}
            <div className="my-8 rounded-2xl border border-gray-200/90 bg-slate-50/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-sm sm:text-base text-gray-900">
                  {feedback
                    ? "Thanks for reading! Glad this guide was useful."
                    : "Was this enterprise guide helpful?"}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {feedback
                    ? "Share it with your leadership or RevOps team using the link above."
                    : "Your signal helps our research team prioritize deeper playbooks."}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleFeedback("helpful")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                    feedback === "helpful"
                      ? "bg-primary-600 text-white border-primary-600 shadow-sm"
                      : "bg-white text-gray-700 border-gray-200 hover:border-primary-300 hover:text-primary-700"
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  Helpful
                </button>
                <button
                  type="button"
                  onClick={() => handleFeedback("insightful")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                    feedback === "insightful"
                      ? "bg-primary-600 text-white border-primary-600 shadow-sm"
                      : "bg-white text-gray-700 border-gray-200 hover:border-primary-300 hover:text-primary-700"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Insightful
                </button>
              </div>
            </div>

            {/* Category-Aware Enterprise Conversion Banner */}
            <div className="mt-8 rounded-3xl border border-primary-200/90 bg-gradient-to-br from-slate-900 via-slate-900 to-primary-950 p-7 sm:p-9 text-white shadow-xl shadow-slate-900/10 relative overflow-hidden">
              <div
                className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary-500/20 blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono font-bold uppercase tracking-wider text-sky-300 mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                {cta.badge}
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight leading-tight max-w-2xl">
                {cta.headline}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {cta.subcopy}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary-500 hover:bg-primary-400 text-white text-sm font-bold shadow-lg shadow-primary-500/25 transition-all"
                >
                  {cta.primaryLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-semibold transition-colors"
                >
                  Explore Pricing
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Sticky Interactive Reader Sidebar (Desktop) */}
          <aside className="hidden lg:block sticky top-24 space-y-5">
            {/* Scroll-Spy TOC + Live Progress */}
            {headings.length > 0 && (
              <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-gray-500">
                    <ListOrdered className="w-3.5 h-3.5 text-primary-600" />
                    On This Page
                  </span>
                  <span className="text-[11px] font-mono font-bold text-primary-700 bg-primary-50 px-2 py-0.5 rounded-full">
                    {readProgress}%
                  </span>
                </div>

                <div className="h-1 w-full rounded-full bg-gray-100 mb-4 overflow-hidden">
                  <div
                    className="h-full bg-primary-600 rounded-full transition-all duration-150"
                    style={{ width: `${readProgress}%` }}
                  />
                </div>

                <nav aria-label="Table of contents" className="space-y-1">
                  {headings.map((h, idx) => {
                    const isActive = activeHeading === h.id;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => handleJumpTo(h.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs leading-snug transition-all flex items-start gap-2 ${
                          isActive
                            ? "bg-primary-50 text-primary-700 font-semibold border-l-2 border-primary-600"
                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] mt-0.5 shrink-0 ${
                            isActive ? "text-primary-600 font-bold" : "text-gray-400"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span>{h.text}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            )}

            {/* Reading Comfort Controls */}
            <div className="rounded-2xl border border-gray-200/90 bg-white p-4 shadow-xs flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600">
                <Type className="w-3.5 h-3.5 text-primary-600" />
                Text Size
              </span>
              <div className="inline-flex rounded-full bg-gray-100 p-0.5 border border-gray-200/80">
                {(["sm", "md", "lg"] as FontScale[]).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setFontScale(size)}
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                      fontScale === size
                        ? "bg-white text-primary-700 shadow-2xs"
                        : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    {size === "sm" ? "A-" : size === "md" ? "A" : "A+"}
                  </button>
                ))}
              </div>
            </div>

            {/* Ask AI About This Guide (AEO Virality Card) */}
            <div className="rounded-2xl border border-gray-200/90 bg-slate-50/70 p-4">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-gray-500 mb-2.5">
                <MessageSquareText className="w-3.5 h-3.5 text-primary-600" />
                Summarize with AI
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={askChatGptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-white border border-gray-200 text-xs font-semibold text-gray-700 hover:border-primary-300 hover:text-primary-700 transition-colors"
                >
                  ChatGPT
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href={askPerplexityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-white border border-gray-200 text-xs font-semibold text-gray-700 hover:border-primary-300 hover:text-primary-700 transition-colors"
                >
                  Perplexity
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </div>
            </div>

            {/* Compact Sticky Enterprise Demo Card */}
            <div className="rounded-2xl border border-primary-200 bg-gradient-to-br from-primary-50/80 via-white to-sky-50/60 p-5 shadow-xs">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-primary-700">
                Vhois AI Platform
              </span>
              <h4 className="font-display font-bold text-base text-gray-900 mt-1 leading-snug">
                See Vhois AI on your real Hinglish & English calls
              </h4>
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                Unify telephony, Zoom/Teams, and offline rooms with 100% automated QA.
              </p>
              <Link
                to="/contact"
                className="mt-4 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm transition-colors"
              >
                Book a Live Demo
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>

        {/* Continue Reading: 3-Card Rich Visual Grid */}
        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-gray-200/80">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-primary-600">
                  Keep Exploring
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 mt-1">
                  Continue Reading
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                View all {ALL_BLOG_POSTS.length} insights
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  className="group rounded-2xl border border-gray-200/90 bg-white overflow-hidden shadow-xs hover:shadow-lg hover:border-primary-300/80 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 relative">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold text-primary-700 shadow-xs">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-gray-500 mb-2">
                      <span>{item.publishedAt}</span>
                      <span>·</span>
                      <span>{item.readTime}</span>
                    </div>
                    <h3 className="font-display font-bold text-base text-gray-900 group-hover:text-primary-600 transition-colors leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-gray-600 leading-relaxed line-clamp-2 flex-1">
                      {item.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary-600">
                      Read article
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
