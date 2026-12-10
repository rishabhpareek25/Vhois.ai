import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Sparkles,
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

export default function SolutionLandingPage({ config }: { config: SolutionPageConfig }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  usePageMeta(config.seoTitle, config.seoDescription, {
    exactTitle: true,
    canonicalPath: config.path,
  });

  return (
    <div className="min-h-screen bg-white pb-20">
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

      {/* Hero Section */}
      <section className="relative pt-24 sm:pt-28 pb-14 bg-gradient-to-b from-slate-50/90 via-white to-white border-b border-gray-100 overflow-hidden">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[240px] bg-primary-500/10 blur-[100px] rounded-full pointer-events-none hidden md:block" />
        <div className="relative z-10 page-bleed max-w-5xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-6"
          >
            <Link to="/" className="hover:text-primary-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
            <span className="text-primary-700 font-semibold">{config.breadcrumbName}</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary-200 bg-white/80 shadow-xs mb-5">
            <Sparkles className="w-3.5 h-3.5 text-primary-600" />
            <span className="text-xs font-semibold text-primary-700">{config.eyebrow}</span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.5rem] text-gray-900 tracking-tight leading-[1.08] max-w-4xl">
            {config.h1Lead}{" "}
            <span className="text-gradient">{config.h1Highlight}</span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-gray-600 leading-relaxed max-w-3xl">
            {config.heroSummary}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm sm:text-base font-semibold shadow-glow-primary transition-all"
            >
              Book a Live Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white border border-gray-200 hover:border-gray-300 text-gray-700 text-sm sm:text-base font-semibold shadow-xs transition-all"
            >
              View Enterprise Pricing
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {config.heroSignals.map((signal) => (
              <span
                key={signal}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-gray-200/90 text-xs font-semibold text-gray-700 shadow-2xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-primary-600 shrink-0" />
                {signal}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="page-bleed max-w-5xl mx-auto">
          <div className="rounded-3xl border border-gray-200/90 bg-slate-50/70 p-7 sm:p-10">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600 mb-2">
              The Visibility Gap
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight leading-snug max-w-3xl">
              {config.problemHeading}
            </h2>
            <p className="mt-3 text-base text-gray-600 leading-relaxed max-w-3xl">
              {config.problemIntro}
            </p>
            <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {config.problemBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-gray-200/80 text-sm text-gray-700 leading-relaxed shadow-2xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6 Capabilities Grid */}
      <section className="py-12 sm:py-16 bg-white border-t border-gray-100">
        <div className="page-bleed max-w-5xl mx-auto">
          <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600 mb-2">
            Core Capabilities
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-4xl text-gray-900 tracking-tight max-w-3xl mb-8">
            {config.capabilitiesHeading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {config.capabilities.map((cap) => (
              <div
                key={cap.num}
                className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs hover:shadow-md hover:border-primary-300/80 transition-all"
              >
                <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-primary-50 border border-primary-100 text-xs font-mono font-bold text-primary-700 mb-4">
                  {cap.num}
                </span>
                <h3 className="font-display font-bold text-lg text-gray-900 mb-2">
                  {cap.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works (3 Steps) */}
      <section className="py-12 sm:py-16 bg-slate-50/70 border-y border-gray-100">
        <div className="page-bleed max-w-5xl mx-auto">
          <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600 mb-2">
            How It Works
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight mb-8">
            {config.stepsHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {config.steps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs"
              >
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary-600">
                  {s.step}
                </span>
                <h3 className="font-display font-bold text-lg text-gray-900 mt-1.5 mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="page-bleed max-w-5xl mx-auto">
          <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600 mb-2">
            Why VhoisAI
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight max-w-3xl">
            {config.comparisonHeading}
          </h2>
          <p className="mt-2 text-base text-gray-600 max-w-2xl mb-7">
            {config.comparisonSubheading}
          </p>

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-gray-200">
                    <th className="px-5 py-3.5 font-bold text-xs uppercase tracking-wider text-gray-600">
                      Capability
                    </th>
                    <th className="px-5 py-3.5 font-bold text-xs uppercase tracking-wider text-gray-500">
                      {config.legacyColumnLabel}
                    </th>
                    <th className="px-5 py-3.5 font-bold text-xs uppercase tracking-wider text-primary-700 bg-primary-50/50">
                      {config.vhoisColumnLabel}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {config.comparisonRows.map((row) => (
                    <tr key={row.dimension} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-5 py-3.5 font-semibold text-gray-900">{row.dimension}</td>
                      <td className="px-5 py-3.5 text-gray-600">
                        <span className="inline-flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                          <span>{row.legacy}</span>
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-900 font-medium bg-primary-50/20">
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

      {/* Visible + Crawl-Ready FAQs */}
      <section className="py-12 sm:py-16 bg-white border-t border-gray-100">
        <div className="page-bleed max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600 mb-2">
              FAQ
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {config.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-gray-200/90 bg-gray-50/50 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-white/80 transition-colors"
                  >
                    <h3 className="font-semibold text-sm sm:text-base text-gray-900">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-primary-600" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={
                      isOpen ? "px-5 pb-4 text-sm text-gray-600 leading-relaxed" : "hidden"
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

      {/* Related Resources & Internal Cluster Links */}
      {config.relatedLinks.length > 0 && (
        <section className="py-10 bg-slate-50/60 border-t border-gray-100">
          <div className="page-bleed max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-primary-600 mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              Related Solutions &amp; Research Guides
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {config.relatedLinks.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="group rounded-2xl border border-gray-200 bg-white p-5 hover:border-primary-300 hover:shadow-sm transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary-600">
                      {item.tag}
                    </span>
                    <h3 className="font-display font-bold text-base text-gray-900 group-hover:text-primary-600 transition-colors mt-1 leading-snug">
                      {item.label}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary-600">
                    Explore
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Closing CTA */}
      <section className="pt-12">
        <div className="page-bleed max-w-5xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-primary-950 p-8 sm:p-11 text-white shadow-xl">
            <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight max-w-2xl leading-tight">
              {config.ctaHeadline}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              {config.ctaSubcopy}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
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
      </section>
    </div>
  );
}
