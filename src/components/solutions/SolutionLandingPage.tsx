import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Radio,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { usePageMeta } from "../../hooks/usePageMeta";
import JsonLd from "../seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildSolutionJsonLd,
  type FaqItem,
} from "../../lib/seoConfig";

export interface SolutionCapability {
  num: string;
  title: string;
  description: string;
}

export interface SolutionStep {
  step: string;
  title: string;
  description: string;
}

export interface SolutionComparisonRow {
  dimension: string;
  legacy: string;
  vhois: string;
}

export interface SolutionRelatedLink {
  label: string;
  href: string;
  tag: string;
}

export interface SolutionPageConfig {
  path: string;
  breadcrumbName: string;
  seoTitle: string;
  seoDescription: string;
  serviceType: string;
  eyebrow: string;
  h1Lead: string;
  h1Highlight: string;
  heroSummary: string;
  heroSignals: string[];
  problemHeading: string;
  problemIntro: string;
  problemBullets: string[];
  capabilitiesHeading: string;
  capabilities: SolutionCapability[];
  stepsHeading: string;
  steps: SolutionStep[];
  comparisonHeading: string;
  comparisonSubheading: string;
  legacyColumnLabel: string;
  vhoisColumnLabel: string;
  comparisonRows: SolutionComparisonRow[];
  faqs: FaqItem[];
  relatedLinks: SolutionRelatedLink[];
  ctaHeadline: string;
  ctaSubcopy: string;
}

function getLivePreviewData(path: string) {
  if (path.includes("sales")) {
    return {
      header: "Sales Intelligence Console · Illustrative Preview",
      badge: "Buying Signal",
      scoreLabel: "Deal Execution Score",
      scoreValue: "92/100",
      turns: [
        {
          speaker: "Buyer (VP Ops)",
          lang: "Hinglish",
          text: "\"Budget Q2 ke liye approved hai, bas InfoSec review aur onboarding timeline clear chahiye.\"",
          tag: "Budget & Timeline Signal",
          tone: "emerald",
        },
        {
          speaker: "Account Executive",
          lang: "English",
          text: "\"I will send our security checklist today and book Thursday 3 PM with your CISO.\"",
          tag: "Next Step Locked",
          tone: "sky",
        },
      ],
      chips: ["Talk Ratio: 42% Rep", "Competitor: 1 Mention", "Follow-Up: Tracked"],
    };
  }
  if (path.includes("indian-language")) {
    return {
      header: "Multilingual Attribution View · Illustrative Preview",
      badge: "Hinglish + EN",
      scoreLabel: "Speaker Attribution",
      scoreValue: "Clean Lanes",
      turns: [
        {
          speaker: "Customer",
          lang: "HI + EN",
          text: "\"Pre-closure charges kitne lagenge agar main 18 months baad close karun?\"",
          tag: "Fee Inquiry Detected",
          tone: "amber",
        },
        {
          speaker: "Advisor",
          lang: "HI + EN",
          text: "\"Lock-in 12 months ka hai, uske baad zero pre-closure penalty apply hoti hai.\"",
          tag: "Mandatory Disclosure Verified",
          tone: "emerald",
        },
      ],
      chips: ["Code-Switch: Preserved", "Overlap: Separated", "Audit Proof: Timestamped"],
    };
  }
  return {
    header: "100% Automated Call QA · Illustrative Preview",
    badge: "Auto-Audited",
    scoreLabel: "QA Rubric Score",
    scoreValue: "94/100",
    turns: [
      {
        speaker: "Customer",
        lang: "Hinglish",
        text: "\"Yeh third time call kar raha hoon, billing issue abhi tak resolve nahi hua.\"",
        tag: "Churn & Escalation Risk",
        tone: "rose",
      },
      {
        speaker: "Support Specialist",
        lang: "HI + EN",
        text: "\"I completely understand your frustration. I am issuing the credit note right now with ticket #4821.\"",
        tag: "Empathy & Resolution Verified",
        tone: "emerald",
      },
    ],
    chips: ["Coverage: 100% Calls", "Consent Notice: Passed", "Escalation: Flagged"],
  };
}

export default function SolutionLandingPage({ config }: { config: SolutionPageConfig }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeTurn, setActiveTurn] = useState<number>(0);
  const preview = getLivePreviewData(config.path);

  usePageMeta(config.seoTitle, config.seoDescription, {
    exactTitle: true,
    canonicalPath: config.path,
  });

  return (
    <div className="min-h-screen bg-white pb-24 overflow-x-clip">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: config.breadcrumbName, path: config.path },
        ])}
      />
      <JsonLd
        data={buildSolutionJsonLd({
          name: config.seoTitle,
          description: config.seoDescription,
          path: config.path,
          serviceType: config.serviceType,
        })}
      />
      {config.faqs.length > 0 && <JsonLd data={buildFaqJsonLd(config.faqs)} />}

      {/* Asymmetric Split Editorial Hero with Ambient Mesh + Interactive Console */}
      <section className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-hidden bg-gradient-to-b from-[#f5f8ff] via-white to-white border-b border-gray-100">
        <div
          className="absolute inset-0 pointer-events-none opacity-55"
          style={{
            backgroundImage: "radial-gradient(rgba(79, 70, 229, 0.11) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute -top-24 right-0 w-[520px] h-[420px] bg-primary-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[420px] h-[300px] bg-sky-400/10 blur-[110px] rounded-full pointer-events-none" />

        <div className="relative z-10 page-bleed max-w-6xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-7"
          >
            <Link to="/" className="hover:text-primary-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
            <span className="text-primary-700 font-semibold">{config.breadcrumbName}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary-200/90 bg-white/85 backdrop-blur-md shadow-xs mb-5">
                <span className="w-2 h-2 rounded-full bg-primary-600 animate-pulse" />
                <span className="text-xs font-semibold text-primary-700">{config.eyebrow}</span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl xl:text-[3.5rem] text-gray-900 tracking-tight leading-[1.06]">
                {config.h1Lead}{" "}
                <span className="text-gradient">{config.h1Highlight}</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl">
                {config.heroSummary}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm sm:text-base font-semibold shadow-glow-primary transition-all group"
                >
                  Book a Live Demo
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  to="/tools/call-qa-roi-calculator"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/90 border border-gray-200 hover:border-primary-300 text-gray-800 text-sm sm:text-base font-semibold shadow-xs transition-all"
                >
                  Calculate QA ROI
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-semibold text-gray-600">
                {config.heroSignals.map((signal) => (
                  <span key={signal} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary-600 shrink-0" />
                    {signal}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Interactive Signal Console */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-[#0d1630] to-slate-950 p-5 sm:p-6 text-white shadow-2xl shadow-slate-900/20 border border-white/10 overflow-hidden">
                <div className="absolute -top-20 -right-20 w-52 h-52 bg-primary-500/25 blur-3xl rounded-full pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                    <div className="flex items-center gap-2 min-w-0">
                      <Radio className="w-4 h-4 text-sky-400 shrink-0 animate-pulse" />
                      <span className="text-[11px] font-mono text-slate-300 truncate">
                        {preview.header}
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-500/20 border border-primary-400/30 text-[10px] font-mono font-bold text-sky-300 shrink-0">
                      {preview.badge}
                    </span>
                  </div>

                  {/* Interactive Speaker Turns */}
                  <div className="mt-4 space-y-3">
                    {preview.turns.map((turn, idx) => {
                      const selected = activeTurn === idx;
                      return (
                        <button
                          key={turn.speaker}
                          type="button"
                          onClick={() => setActiveTurn(idx)}
                          className={`w-full text-left rounded-2xl p-4 transition-all border ${
                            selected
                              ? "bg-white/[0.09] border-sky-400/40 shadow-lg"
                              : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-xs font-bold text-white">{turn.speaker}</span>
                            <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-white/5">
                              {turn.lang}
                            </span>
                          </div>
                          <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                            {turn.text}
                          </p>
                          <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-[10px] font-mono font-semibold text-emerald-300">
                            <Activity className="w-3 h-3" />
                            {turn.tag}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Score Strip */}
                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        {preview.scoreLabel}
                      </span>
                      <div className="font-display font-bold text-xl text-white">
                        {preview.scoreValue}
                      </div>
                    </div>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {preview.chips.map((c) => (
                        <span
                          key={c}
                          className="px-2 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-[10px] font-mono text-slate-200"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Problem Section (Open Asymmetric Split, Zero Box-in-Box) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="page-bleed max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600 mb-3">
              The Visibility Gap
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight leading-[1.12]">
              {config.problemHeading}
            </h2>
            <p className="mt-4 text-base text-gray-600 leading-relaxed">{config.problemIntro}</p>
          </div>

          <div className="lg:col-span-7 divide-y divide-gray-200/80 border-y border-gray-200/80">
            {config.problemBullets.map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="py-5 sm:py-6 flex items-start gap-4 group"
              >
                <span className="font-mono text-xs font-bold text-primary-600 bg-primary-50 border border-primary-100 rounded-lg px-2.5 py-1 shrink-0 mt-0.5">
                  0{idx + 1}
                </span>
                <p className="text-base text-gray-800 leading-relaxed font-medium group-hover:text-gray-950 transition-colors">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Bento Capabilities Grid */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-slate-50/80 via-white to-white border-t border-gray-100">
        <div className="page-bleed max-w-6xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600 mb-2">
              Core Capabilities
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight leading-tight">
              {config.capabilitiesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {config.capabilities.map((cap, idx) => {
              const isFeatured = idx === 0 || idx === 3;
              return (
                <motion.div
                  key={cap.num}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.04 }}
                  className={`group relative rounded-3xl p-7 transition-all duration-300 overflow-hidden ${
                    isFeatured
                      ? "md:col-span-3 bg-gradient-to-br from-white via-primary-50/35 to-sky-50/40 border border-primary-200/80 shadow-sm hover:shadow-lg"
                      : "md:col-span-3 lg:col-span-3 bg-white border border-gray-200/80 hover:border-primary-300/70 hover:shadow-md"
                  }`}
                >
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-primary-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-primary-700 bg-primary-50 border border-primary-100 px-2.5 py-1 rounded-lg">
                      {cap.num}
                    </span>
                    <TrendingUp className="w-4 h-4 text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-gray-900 mb-2.5 group-hover:text-primary-700 transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                    {cap.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark-Slate Spotlight: Connected 3-Step Workflow */}
      <section className="py-16 sm:py-20 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] bg-primary-600/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="relative z-10 page-bleed max-w-6xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-sky-400 mb-2">
              How It Works
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              {config.stepsHeading}
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              className="hidden md:block absolute top-11 left-12 right-12 h-px bg-gradient-to-r from-primary-500/50 via-sky-400/50 to-teal-400/50"
              aria-hidden="true"
            />
            {config.steps.map((s, idx) => (
              <div
                key={s.step}
                className="relative rounded-3xl bg-white/[0.04] backdrop-blur-md border border-white/10 p-7 hover:bg-white/[0.07] hover:border-sky-400/30 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-sky-500 text-white font-mono text-sm font-bold flex items-center justify-center shadow-lg shadow-primary-500/25 mb-5">
                  0{idx + 1}
                </div>
                <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-sky-300">
                  {s.step}
                </span>
                <h3 className="font-display font-bold text-xl text-white mt-1.5 mb-2.5">
                  {s.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="page-bleed max-w-6xl mx-auto">
          <div className="max-w-3xl mb-9">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600 mb-2">
              Side-by-Side Comparison
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
              {config.comparisonHeading}
            </h2>
            <p className="mt-3 text-base text-gray-600 leading-relaxed">
              {config.comparisonSubheading}
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-200/90 bg-white shadow-lg shadow-slate-900/5">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-gray-200">
                    <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-gray-600">
                      Capability
                    </th>
                    <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-gray-500">
                      {config.legacyColumnLabel}
                    </th>
                    <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-primary-700 bg-primary-50/70">
                      {config.vhoisColumnLabel}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {config.comparisonRows.map((row) => (
                    <tr key={row.dimension} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-6 py-4 font-semibold text-gray-900">{row.dimension}</td>
                      <td className="px-6 py-4 text-gray-600">
                        <span className="inline-flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                          <span>{row.legacy}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-900 font-medium bg-primary-50/25">
                        <span className="inline-flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                          <span>{row.vhois}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Accordion FAQs */}
      <section className="py-14 bg-slate-50/60 border-y border-gray-100">
        <div className="page-bleed max-w-4xl mx-auto">
          <div className="text-center mb-9">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600 mb-2">
              Common Questions
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-gray-200/90 border-y border-gray-200/90">
            {config.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 hover:text-primary-700 transition-colors"
                  >
                    <h3 className="font-display font-bold text-base sm:text-lg text-gray-900">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-primary-600 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={
                      isOpen ? "pb-5 text-sm sm:text-base text-gray-600 leading-relaxed" : "hidden"
                    }
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Cluster Guides */}
      {config.relatedLinks.length > 0 && (
        <section className="py-14 bg-white">
          <div className="page-bleed max-w-6xl mx-auto">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-primary-600">
                <BookOpen className="w-3.5 h-3.5" />
                Related Research &amp; Tools
              </div>
              <Link
                to="/security"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-primary-600 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Enterprise Security &amp; Trust Center
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {config.relatedLinks.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="group rounded-2xl border border-gray-200/80 bg-gradient-to-br from-white to-slate-50/70 p-6 hover:border-primary-300 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary-600">
                      {item.tag}
                    </span>
                    <h3 className="font-display font-bold text-base text-gray-900 group-hover:text-primary-600 transition-colors mt-1.5 leading-snug">
                      {item.label}
                    </h3>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-primary-600">
                    Read more
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Spotlight Closing CTA */}
      <section className="pt-4">
        <div className="page-bleed max-w-6xl mx-auto">
          <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-[#0d1633] to-primary-950 p-8 sm:p-12 text-white shadow-2xl overflow-hidden">
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-sky-500/20 blur-3xl rounded-full pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-sky-300 mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  Real-Call Evaluation
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight leading-tight">
                  {config.ctaHeadline}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {config.ctaSubcopy}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary-500 hover:bg-primary-400 text-white text-sm font-bold shadow-lg transition-colors"
                >
                  Book a Demo
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-semibold transition-colors"
                >
                  Explore Pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
