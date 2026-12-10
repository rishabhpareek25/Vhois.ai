import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Scale,
  XCircle,
} from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import JsonLd from "../components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, type FaqItem } from "../lib/seoConfig";

type ComparisonKey = "recording" | "manual_qa" | "speech_to_text" | "western_bots";

interface ComparisonTrack {
  id: ComparisonKey;
  tabLabel: string;
  heading: string;
  summary: string;
  otherLabel: string;
  rows: { criteria: string; other: string; vhois: string }[];
  whenOtherFits: string;
  whenVhoisFits: string;
}

const TRACKS: ComparisonTrack[] = [
  {
    id: "recording",
    tabLabel: "vs. Call Recording",
    heading: "Conversation Intelligence vs. Traditional Call Recording Software",
    summary:
      "Call recorders only archive raw audio files for storage. An enterprise conversation intelligence platform turns every recording into searchable transcripts, buying signals, compliance alerts, and coaching scorecards automatically.",
    otherLabel: "Traditional Call Recording",
    rows: [
      {
        criteria: "Primary function",
        other: "Stores raw MP3/WAV files in folders",
        vhois: "Extracts revenue signals, QA scores & compliance proof",
      },
      {
        criteria: "How managers find issues",
        other: "Manual listening after customer complaints",
        vhois: "Instant search & automated anomaly alerts across 100% of calls",
      },
      {
        criteria: "Speaker separation",
        other: "None; mixed audio track",
        vhois: "Diarization-first attribution with exact speaker timestamps",
      },
      {
        criteria: "Hinglish & regional visibility",
        other: "Requires bilingual staff to replay recordings",
        vhois: "Native Hinglish, Hindi, English & regional comprehension",
      },
    ],
    whenOtherFits:
      "You only need basic legal archival storage and never plan to review calls for sales coaching, QA, or compliance.",
    whenVhoisFits:
      "You want every phone call, virtual meeting, and physical conversation to actively drive higher sales conversion, lower churn, and 100% QA compliance.",
  },
  {
    id: "manual_qa",
    tabLabel: "vs. Manual Call QA",
    heading: "AI Call Monitoring vs. Manual 2% Call Quality Assurance",
    summary:
      "Human QA analysts do high-value coaching, not repetitive listening. Automating first-pass scoring across 100% of calls lets supervisors spend their time fixing root causes instead of hunting through random recordings.",
    otherLabel: "Manual Call Sampling (1%–2%)",
    rows: [
      {
        criteria: "Percentage of calls audited",
        other: "1% to 2% random monthly sample",
        vhois: "100% of every inbound and outbound call",
      },
      {
        criteria: "Speed of escalation detection",
        other: "Days or weeks after the call",
        vhois: "Minutes after call completion",
      },
      {
        criteria: "Rubric objectivity",
        other: "Varies across individual QA reviewers",
        vhois: "Consistent weighted scoring linked to exact timestamps",
      },
      {
        criteria: "Scaling across new languages",
        other: "Must hire dedicated bilingual QA headcount",
        vhois: "Unified multilingual analytics across every regional desk",
      },
    ],
    whenOtherFits:
      "A very small team handling fewer than 50 calls per week where a founder listens to every call personally.",
    whenVhoisFits:
      "Growing sales floors, BPOs, and BFSI contact centers handling thousands of calls where a 98% QA blindspot creates churn or regulatory exposure.",
  },
  {
    id: "speech_to_text",
    tabLabel: "vs. Speech-to-Text",
    heading: "Conversation Intelligence vs. Basic Speech-to-Text Transcription",
    summary:
      "Speech-to-text converts audio waves into walls of raw text. Conversation intelligence understands who spoke, why the customer hesitated, which mandatory disclosures were skipped, and what action the rep needs to take next.",
    otherLabel: "Basic Speech-to-Text / Note Apps",
    rows: [
      {
        criteria: "Overlapping speakers",
        other: "Flattens simultaneous speech into merged paragraphs",
        vhois: "Separates overlapping speakers cleanly before scoring",
      },
      {
        criteria: "Business workflows",
        other: "Outputs plain text or generic 5-bullet notes",
        vhois: "Custom QA rubrics, buying signals, risk flags & CRM summaries",
      },
      {
        criteria: "Noisy call floors",
        other: "Designed for clean studio or quiet home mics",
        vhois: "Built for call-floor chatter, dialers & branch lobbies",
      },
      {
        criteria: "Enterprise governance",
        other: "Consumer SaaS sharing defaults",
        vhois: "RBAC, single-tenant options & India-first data residency",
      },
    ],
    whenOtherFits:
      "Individual creators or students transcribing a clean podcast or solo voice memo.",
    whenVhoisFits:
      "Enterprise sales, support, and compliance leaders who need verifiable business outcomes, not just raw transcripts.",
  },
  {
    id: "western_bots",
    tabLabel: "vs. Western-Only Tools",
    heading: "VhoisAI vs. Western-Only Revenue Intelligence Platforms",
    summary:
      "Global platforms built for Silicon Valley SaaS teams excel on clean US English Zoom calls, but struggle when Indian and APAC enterprises need Hinglish fluency, contact center telephony QA, offline room capture, and India data residency.",
    otherLabel: "Western-Only Meeting Platforms",
    rows: [
      {
        criteria: "Hinglish & Indian accents",
        other: "English-first; drops accuracy on code-switching",
        vhois: "Native mid-sentence Hindi-English & regional accuracy",
      },
      {
        criteria: "Online + offline coverage",
        other: "Virtual video meetings only",
        vhois: "Cloud telephony, Zoom/Teams/Meet & physical boardrooms/branches",
      },
      {
        criteria: "Sales + Contact Center QA",
        other: "Sales-only; requires separate QA tool for support/BFSI",
        vhois: "Unified platform for sales, support, collections & leadership",
      },
      {
        criteria: "Data residency & pricing fit",
        other: "US/EU defaults with high USD seat minimums",
        vhois: "India-first governance & transparent INR-aligned enterprise tiers",
      },
    ],
    whenOtherFits:
      "A US-only inside sales team speaking exclusively American English on scheduled video calls.",
    whenVhoisFits:
      "Indian and global enterprises operating across noisy telephony, Hinglish/multilingual buyers, physical rooms, and strict compliance standards.",
  },
];

const FAQS: FaqItem[] = [
  {
    question: "What is the main difference between call recording and conversation intelligence?",
    answer:
      "Call recording only saves raw audio files. Conversation intelligence automatically analyzes 100% of those calls, separating speakers, detecting buying signals, scoring QA rubrics, flagging missed compliance disclosures, and surfacing coaching insights.",
  },
  {
    question: "How should an enterprise choose an AI call monitoring platform in 2026?",
    answer:
      "Always test shortlisted platforms on 10 real, noisy recordings from your own floor, including natural Hinglish code-switching and rapid interruptions, and verify speaker attribution accuracy, QA rubric flexibility, and India data residency options.",
  },
];

export default function Compare() {
  usePageMeta(
    "Compare Conversation Intelligence vs Call Recording & Manual QA | VhoisAI",
    "Objective 2026 buyer comparisons: Conversation Intelligence vs. Call Recording, AI Call Monitoring vs. Manual QA, Speech-to-Text, and Western-only tools.",
    { exactTitle: true, canonicalPath: "/compare" }
  );

  const [activeId, setActiveId] = useState<ComparisonKey>("recording");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const active = TRACKS.find((t) => t.id === activeId) || TRACKS[0];

  return (
    <div className="min-h-screen bg-white pb-20">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Compare", path: "/compare" },
        ])}
      />
      <JsonLd data={buildFaqJsonLd(FAQS)} />

      {/* Header */}
      <section className="pt-24 sm:pt-28 pb-10 bg-gradient-to-b from-slate-50/90 via-white to-white border-b border-gray-100">
        <div className="page-bleed max-w-5xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-5"
          >
            <Link to="/" className="hover:text-primary-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
            <span className="text-primary-700 font-semibold">Compare</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-xs font-bold text-primary-700 mb-4">
            <Scale className="w-3.5 h-3.5" />
            2026 Enterprise Buyer Comparison Hub
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-gray-900 tracking-tight leading-tight max-w-4xl">
            How VhoisAI compares across{" "}
            <span className="text-gradient">conversation categories.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl">
            Honest, side-by-side comparisons to help RevOps, QA, and Compliance leaders decide when basic tools are enough, and when an Enterprise Conversation Intelligence Platform pays for itself.
          </p>

          {/* Interactive Track Tabs */}
          <div className="mt-7 flex flex-wrap gap-2">
            {TRACKS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveId(t.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                  activeId === t.id
                    ? "bg-primary-600 text-white border-primary-600 shadow-sm"
                    : "bg-white text-gray-700 border-gray-200 hover:border-primary-300"
                }`}
              >
                {t.tabLabel}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Active Comparison Matrix */}
      <section className="py-12">
        <div className="page-bleed max-w-5xl mx-auto">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight">
            {active.heading}
          </h2>
          <p className="mt-2.5 text-base text-gray-600 leading-relaxed max-w-3xl mb-7">
            {active.summary}
          </p>

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm mb-8">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-gray-200">
                    <th className="px-5 py-3.5 font-bold text-xs uppercase tracking-wider text-gray-600">
                      Evaluation Criteria
                    </th>
                    <th className="px-5 py-3.5 font-bold text-xs uppercase tracking-wider text-gray-500">
                      {active.otherLabel}
                    </th>
                    <th className="px-5 py-3.5 font-bold text-xs uppercase tracking-wider text-primary-700 bg-primary-50/50">
                      VhoisAI Platform
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {active.rows.map((r) => (
                    <tr key={r.criteria} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-5 py-3.5 font-semibold text-gray-900">{r.criteria}</td>
                      <td className="px-5 py-3.5 text-gray-600">
                        <span className="inline-flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                          <span>{r.other}</span>
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-900 font-medium bg-primary-50/20">
                        <span className="inline-flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                          <span>{r.vhois}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Honest Fit Callouts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
            <div className="rounded-2xl border border-gray-200 bg-slate-50/70 p-6">
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 mb-2">
                When {active.otherLabel} Is Enough
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">{active.whenOtherFits}</p>
            </div>
            <div className="rounded-2xl border border-primary-200 bg-primary-50/40 p-6">
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-primary-700 mb-2">
                When VhoisAI Wins
              </p>
              <p className="text-sm text-gray-800 font-medium leading-relaxed">
                {active.whenVhoisFits}
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="rounded-3xl bg-slate-900 p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-2xl">
                Run a fair 14-day bake-off on your real recordings
              </h3>
              <p className="text-sm text-slate-300 mt-1.5 max-w-xl">
                Test VhoisAI side by side against your current tool using noisy Hinglish &amp; English calls from your own floor.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary-500 hover:bg-primary-400 text-white text-sm font-bold transition-colors"
              >
                Book Evaluation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/tools/call-qa-roi-calculator"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-semibold transition-colors"
              >
                Calculate QA ROI
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-10 border-t border-gray-100">
        <div className="page-bleed max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-2xl text-gray-900 mb-6 text-center">
            Comparison FAQs
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-gray-200 bg-gray-50/50 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
                  >
                    <h3 className="font-semibold text-sm sm:text-base text-gray-900">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-500 shrink-0 transition-transform ${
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
    </div>
  );
}
