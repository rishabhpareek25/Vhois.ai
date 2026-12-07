import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Link2,
  ListOrdered,
  Sparkles,
  User,
} from "lucide-react";
import { getBlogPostBySlug, ALL_BLOG_POSTS } from "../lib/blogPosts";
import { usePageMeta } from "../hooks/usePageMeta";
import JsonLd from "../components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  canonicalFor,
  OG_IMAGE_URL,
  SITE_URL,
} from "../lib/seoConfig";
import NotFound from "./NotFound";

function renderInline(text: string): ReactNode[] {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g;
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
            className="font-medium text-primary-600 underline decoration-primary-300 underline-offset-2 hover:text-primary-700 hover:decoration-primary-600 transition-colors"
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
          className="font-medium text-primary-600 underline decoration-primary-300 underline-offset-2 hover:text-primary-700 hover:decoration-primary-600 transition-colors"
        >
          {label}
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
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-gray-100 text-primary-700 font-mono text-[0.88em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function MarkdownArticleBody({ markdown }: { markdown: string }) {
  const blocks: ReactNode[] = [];
  const lines = markdown.split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trimEnd();

    if (!line.trim()) {
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight mt-10 mb-4"
        >
          {line.slice(3)}
        </h2>
      );
      i++;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="font-display font-bold text-xl text-gray-900 tracking-tight mt-7 mb-3"
        >
          {line.slice(4)}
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
          className="my-6 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm"
        >
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {headers.map((h, hIdx) => (
                  <th key={hIdx} className="px-4 py-3 font-bold text-gray-900">
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {dataRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-primary-50/25">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 text-gray-700 leading-relaxed">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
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
        <ul key={`ul-${i}`} className="my-4 space-y-2.5 pl-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-base text-gray-700 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-1" />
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
        <ol key={`ol-${i}`} className="my-4 space-y-2.5 pl-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-base text-gray-700 leading-relaxed">
              <span className="w-6 h-6 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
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
          className="my-6 rounded-2xl border-l-4 border-primary-600 bg-primary-50/40 px-5 py-4 text-base text-gray-800 leading-relaxed"
        >
          {renderInline(quoteLines.join(" "))}
        </blockquote>
      );
      continue;
    }

    // Standalone Markdown image: ![alt](src)
    const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const [, alt, src] = imgMatch;
      blocks.push(
        <figure key={`img-${i}`} className="my-7 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-sm">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full aspect-[16/9] object-cover"
          />
          {alt && (
            <figcaption className="px-4 py-2.5 text-xs text-gray-500 bg-white border-t border-gray-100">
              {alt}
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
    blocks.push(
      <p key={`p-${i}`} className="my-4 text-base sm:text-[17px] text-gray-700 leading-[1.75]">
        {renderInline(paraLines.join(" "))}
      </p>
    );
  }

  return <>{blocks}</>;
}

export default function BlogPost({ slug }: { slug: string }) {
  const post = getBlogPostBySlug(slug);
  const [copied, setCopied] = useState(false);

  usePageMeta(
    post ? post.title : "Article Not Found",
    post ? post.description : "Vhois AI conversation intelligence blog.",
    {
      canonicalPath: post ? `/blog/${post.slug}` : "/blog",
      ogType: "article",
      image: post ? `${SITE_URL}${post.coverImage}` : OG_IMAGE_URL,
    }
  );

  if (!post) {
    return <NotFound />;
  }

  const related = ALL_BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  const headings = post.body
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => l.slice(3).trim());

  const handleCopyLink = () => {
    const url = canonicalFor(`/blog/${post.slug}`);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: `${SITE_URL}${post.coverImage}`,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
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
    mainEntityOfPage: canonicalFor(`/blog/${post.slug}`),
  };

  return (
    <article className="min-h-screen bg-white pt-24 sm:pt-28 pb-20">
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      {post.faqs.length > 0 && <JsonLd data={buildFaqJsonLd(post.faqs)} />}

      <div className="page-bleed max-w-4xl mx-auto">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-primary-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Insights
        </Link>

        {/* Article Header */}
        <header className="space-y-4 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-xs font-bold text-primary-700">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-gray-500 font-mono">
                <Calendar className="w-3.5 h-3.5" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-gray-500 font-mono">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                <User className="w-3.5 h-3.5" />
                {post.author}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-xs font-semibold text-gray-600 hover:border-primary-300 hover:text-primary-700 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Link2 className="w-3.5 h-3.5" />}
              {copied ? "Link copied" : "Share"}
            </button>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-gray-900 tracking-tight leading-[1.12]">
            {post.title}
          </h1>
        </header>

        {/* Cover Thumbnail */}
        <div className="mb-8 rounded-3xl overflow-hidden border border-gray-200/90 shadow-soft aspect-[16/9] bg-slate-50">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>

        {/* Answer-First AEO Summary Box */}
        {post.directAnswer && (
          <div className="rounded-2xl border border-primary-200 bg-gradient-to-br from-primary-50/80 via-white to-sky-50/60 p-5 sm:p-6 mb-7 shadow-sm">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-primary-700 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Quick Summary
            </div>
            <p className="text-sm sm:text-base text-gray-800 leading-relaxed font-medium">
              {post.directAnswer}
            </p>
          </div>
        )}

        {/* Table of Contents */}
        {headings.length > 0 && (
          <div className="rounded-2xl border border-gray-200/80 bg-gray-50/60 p-5 mb-8">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-gray-500 mb-2.5">
              <ListOrdered className="w-3.5 h-3.5 text-primary-600" />
              In this article
            </div>
            <ul className="space-y-1.5">
              {headings.map((h, idx) => (
                <li key={h} className="text-sm text-gray-700 font-medium flex items-center gap-2">
                  <span className="text-[11px] font-mono text-primary-600 font-bold">
                    0{idx + 1}.
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Markdown Body */}
        <div className="border-b border-gray-100 pb-10">
          <MarkdownArticleBody markdown={post.body} />
        </div>

        {/* Structured FAQ Section (Matches FAQPage JSON-LD) */}
        {post.faqs.length > 0 && (
          <section className="py-10 border-b border-gray-100">
            <h2 className="font-display font-bold text-2xl text-gray-900 mb-5">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3.5">
              {post.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-gray-200/90 bg-gray-50/70 p-5"
                >
                  <h3 className="font-bold text-base text-gray-900 mb-1.5">{faq.question}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA + Related Articles */}
        <div className="pt-10 space-y-8">
          <div className="rounded-3xl border border-primary-200/80 bg-gradient-to-r from-primary-50/80 via-white to-sky-50/70 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-soft">
            <div>
              <h2 className="font-display font-bold text-xl text-gray-900">
                Ready to see Vhois AI on your conversations?
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Book a live demo across your calls, meetings, or branch desks.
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

          {related.length > 0 && (
            <div>
              <h2 className="font-display font-bold text-lg text-gray-900 mb-4">
                More from Vhois AI
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    to={`/blog/${r.slug}`}
                    className="group rounded-2xl border border-gray-200 overflow-hidden hover:border-primary-300 transition-colors bg-white"
                  >
                    <div className="aspect-[16/9] bg-slate-50 overflow-hidden border-b border-gray-100">
                      <img
                        src={r.coverImage}
                        alt={r.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-[10.5px] font-bold text-primary-700 uppercase tracking-wider">
                        {r.category}
                      </span>
                      <h3 className="font-bold text-sm sm:text-base text-gray-900 mt-1 line-clamp-2 group-hover:text-primary-600 transition-colors">
                        {r.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
