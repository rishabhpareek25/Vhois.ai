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

export default function ToolsHub() {
  usePageMeta(
    "Free Conversation Intelligence & Call QA Tools | VhoisAI",
    "Free interactive tools for sales leaders and contact center QA managers: Call Center QA ROI Calculator, Sales Call Scorecard Builder, Platform Comparisons, and Security Trust Center.",
    { exactTitle: true, canonicalPath: "/tools" }
  );

  return (
    <div className="min-h-screen bg-white pb-24 overflow-x-clip">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Free Tools", path: "/tools" },
        ])}
      />

      {/* Ambient Mesh Hero */}
      <section className="relative pt-24 sm:pt-28 pb-14 bg-gradient-to-b from-[#f5f8ff] via-white to-white border-b border-gray-100 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-50"
          style={{
            backgroundImage: "radial-gradient(rgba(79, 70, 229, 0.11) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative z-10 page-bleed max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-primary-200 text-xs font-bold text-primary-700 shadow-xs mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Free Interactive Utilities · Zero Signup Gates
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 tracking-tight leading-[1.08]">
              Interactive tools for <span className="text-gradient">Sales &amp; QA Leaders.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              Practical, ungated calculators, downloadable QA scorecards, and factual buyer comparisons designed to help enterprise teams model conversation ROI transparently.
            </p>
          </div>
        </div>
      </section>

      {/* Asymmetric Showcase Bento Grid */}
      <section className="py-14">
        <div className="page-bleed max-w-6xl mx-auto space-y-6">
          {/* Primary Featured Interactive Tools */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Tool 1: ROI Calculator */}
            <Link
              to="/tools/call-qa-roi-calculator"
              className="group relative rounded-3xl bg-gradient-to-br from-slate-900 via-[#0e1735] to-slate-950 p-8 text-white shadow-xl overflow-hidden flex flex-col justify-between min-h-[340px]"
            >
              <div className="absolute -top-20 -right-20 w-56 h-56 bg-primary-500/25 blur-3xl rounded-full pointer-events-none group-hover:bg-primary-500/35 transition-colors" />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-sky-300">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-mono font-bold text-sky-300">
                    INR ₹ &amp; USD $ · Transparent Math
                  </span>
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-white leading-snug">
                  Call Center QA Cost &amp; Blindspot Calculator
                </h2>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  Model your annual unaudited call blindspot, manual cost per graded call, QA hours reclaimed, and editable risk assumptions with CSV export.
                </p>

                {/* Mini visual bar preview */}
                <div className="mt-6 rounded-2xl bg-white/[0.06] border border-white/10 p-4">
                  <div className="flex justify-between text-[11px] font-mono text-slate-300 mb-2">
                    <span>Audited: 2%</span>
                    <span className="text-rose-300">Unaudited Blindspot: 98%</span>
                  </div>
                  <div className="h-2 rounded-full bg-rose-500/30 overflow-hidden">
                    <div className="h-full w-[12%] rounded-full bg-sky-400" />
                  </div>
                </div>
              </div>

              <span className="relative z-10 mt-6 inline-flex items-center gap-2 text-sm font-bold text-sky-300">
                Launch Interactive Calculator
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            {/* Tool 2: Sales Scorecard */}
            <Link
              to="/tools/sales-call-scorecard"
              className="group relative rounded-3xl bg-gradient-to-br from-primary-50/70 via-white to-sky-50/50 border border-primary-200/90 p-8 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between min-h-[340px]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-primary-600 text-white flex items-center justify-center shadow-md shadow-primary-600/20">
                    <ClipboardCheck className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white border border-primary-200 text-[11px] font-mono font-bold text-primary-700">
                    4 Industry Presets · CSV Export
                  </span>
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 group-hover:text-primary-700 transition-colors leading-snug">
                  Sales Call Audit &amp; QA Scorecard Builder
                </h2>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  Grade B2B sales, BFSI advisory, support, or collections calls interactively, generate instant coaching notes, and export a weighted template for Excel or Google Sheets.
                </p>

                {/* Mini preview score chips */}
                <div className="mt-6 grid grid-cols-3 gap-2.5">
                  {[
                    { label: "Discovery", score: "25%" },
                    { label: "Objections", score: "20%" },
                    { label: "Closing", score: "15%" },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="rounded-xl bg-white/90 border border-primary-100 p-3 text-center"
                    >
                      <div className="font-mono text-sm font-bold text-primary-700">{c.score}</div>
                      <div className="text-[11px] text-gray-500 mt-0.5">{c.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary-600">
                Build &amp; Export Scorecard
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>

          {/* Secondary Strategic Resources Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              to="/compare"
              className="group rounded-3xl border border-gray-200/90 bg-white p-7 hover:border-primary-300 hover:shadow-md transition-all flex items-start gap-5"
            >
              <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-gray-900 group-hover:text-primary-600 transition-colors">
                  Category Comparison Studio
                </h3>
                <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                  Honest comparisons against call recording, manual 2% call QA, speech-to-text, and Western-only tools.
                </p>
              </div>
            </Link>

            <Link
              to="/security"
              className="group rounded-3xl border border-gray-200/90 bg-white p-7 hover:border-emerald-300 hover:shadow-md transition-all flex items-start gap-5"
            >
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-gray-900 group-hover:text-emerald-700 transition-colors">
                  Enterprise Security &amp; Trust Center
                </h3>
                <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                  Explore encryption controls, data ownership commitments, RBAC governance, and India-region deployment options.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
