import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calculator,
  ClipboardCheck,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import JsonLd from "../components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "../lib/seoConfig";

const TOOLS = [
  {
    icon: Calculator,
    badge: "ROI & Cost Calculator",
    title: "Call Center QA Cost & Blindspot Calculator",
    description:
      "Measure how many customer calls go unaudited every year, your true manual cost per graded call (in INR ₹ or USD $), and the ROI of 100% automated AI QA.",
    href: "/tools/call-qa-roi-calculator",
    cta: "Launch Calculator",
    highlights: ["INR ₹ & USD $ support", "Executive CFO copy summary", "CSV export included"],
  },
  {
    icon: ClipboardCheck,
    badge: "Interactive Scorecard & Template",
    title: "Sales Call Audit & QA Scorecard Builder",
    description:
      "Score B2B sales, BFSI advisory, support, or collections calls interactively with weighted criteria, auto-generated coaching notes, and Excel/Sheets CSV export.",
    href: "/tools/sales-call-scorecard",
    cta: "Build & Export Scorecard",
    highlights: ["4 industry rubric presets", "Auto coaching focus", "Free CSV download"],
  },
  {
    icon: Scale,
    badge: "Buyer Comparison Hub",
    title: "Conversation Intelligence Category Comparisons",
    description:
      "Objective side-by-side comparisons: Conversation Intelligence vs. Call Recording, AI Call Monitoring vs. Manual QA, and India/Hinglish vs. Western-only tools.",
    href: "/compare",
    cta: "Compare Platforms",
    highlights: ["Factual side-by-side tables", "Clear buyer fit criteria", "2026 enterprise lens"],
  },
  {
    icon: ShieldCheck,
    badge: "InfoSec & Governance",
    title: "Enterprise Security & DPDP Trust Center",
    description:
      "Review VhoisAI's encryption standards, single-tenant isolation, zero-training data policy, India data residency options, and DPDP Act compliance readiness.",
    href: "/security",
    cta: "Explore Trust Center",
    highlights: ["Zero-training guarantee", "India-first data residency", "Audit-ready RBAC"],
  },
];

export default function ToolsHub() {
  usePageMeta(
    "Free Conversation Intelligence & Call QA Tools | VhoisAI",
    "Free interactive tools for sales leaders and contact center QA managers: Call Center QA ROI Calculator, Sales Call Scorecard Builder, Platform Comparisons, and Security Trust Center.",
    { exactTitle: true, canonicalPath: "/tools" }
  );

  return (
    <div className="min-h-screen bg-white pt-24 sm:pt-28 pb-20">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Free Tools", path: "/tools" },
        ])}
      />

      <div className="page-bleed max-w-6xl mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-xs font-bold text-primary-700 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Free Interactive Utilities · Zero Signup Gates
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 tracking-tight leading-tight">
            Free Tools for <span className="text-gradient">Sales &amp; QA Leaders</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
            Practical, ungated calculators, downloadable QA scorecards, and factual buyer comparisons built by VhoisAI to help enterprise teams quantify conversation ROI before buying software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                to={tool.href}
                className="group rounded-3xl border border-gray-200 bg-white p-7 shadow-xs hover:shadow-lg hover:border-primary-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-primary-50 border border-primary-100 text-primary-600 flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-slate-50 border border-gray-200 text-[11px] font-mono font-bold text-gray-600">
                      {tool.badge}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-2xl text-gray-900 group-hover:text-primary-600 transition-colors leading-snug">
                    {tool.title}
                  </h2>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">{tool.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {tool.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-1 rounded-lg bg-gray-50 border border-gray-100 text-xs font-medium text-gray-700"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-primary-600">
                  {tool.cta}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
