import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Database,
  FileCheck2,
  Globe,
  KeyRound,
  Lock,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import JsonLd from "../components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, type FaqItem } from "../lib/seoConfig";

const SECURITY_PILLARS = [
  {
    icon: Lock,
    title: "Encryption In Transit & At Rest",
    description:
      "All customer audio, transcripts, metadata, and API traffic are protected with strong industry-standard TLS encryption in transit and authenticated encryption at rest.",
  },
  {
    icon: Database,
    title: "Strict Tenant Isolation",
    description:
      "Enterprise customers can deploy with logical or single-tenant isolation so sensitive sales, BFSI, and boardroom conversations are never commingled across organizations.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Public Model-Training Guarantee",
    description:
      "Your customer audio and proprietary conversation transcripts are never shared with third parties or pooled to train public AI models.",
  },
  {
    icon: Globe,
    title: "India-First Data Residency",
    description:
      "Built for Indian regulated enterprises and global GCCs, supporting in-country India data residency aligned with statutory BFSI and corporate governance mandates.",
  },
  {
    icon: UserCheck,
    title: "Granular RBAC & Audit Logs",
    description:
      "Enforce least-privilege Role-Based Access Control across teams, departments, and auditors with complete immutable logs of who accessed or exported any recording.",
  },
  {
    icon: FileCheck2,
    title: "Configurable Retention & Erasure",
    description:
      "Configure custom retention windows (30 days, 90 days, 1 year, or statutory periods) alongside verifiable deletion workflows aligned with privacy rights.",
  },
];

const COMPLIANCE_READY = [
  "India Digital Personal Data Protection (DPDP) Act operational readiness",
  "BFSI & NBFC verbal disclosure & consent audit trail support",
  "Collections Fair Practices conduct monitoring & timestamped evidence",
  "PII handling and restricted download governance for frontline roles",
  "Single-tenant & custom enterprise deployment options",
  "Dedicated InfoSec & Vendor Risk Assessment (VRA) documentation on request",
];

const FAQS: FaqItem[] = [
  {
    question: "Does VhoisAI use our call recordings to train public AI models?",
    answer:
      "No. Customer audio recordings, transcripts, and business insights remain strictly owned by your organization and are never used to train shared or public third-party AI models.",
  },
  {
    question: "Can VhoisAI store all voice data inside India?",
    answer:
      "Yes. VhoisAI supports India-first data residency and single-tenant isolation options tailored for regulated Indian banks, NBFCs, insurers, healthcare groups, and enterprises.",
  },
  {
    question: "How does VhoisAI support India's DPDP Act for call recordings?",
    answer:
      "VhoisAI supports DPDP operational readiness through automated 100% recording-notice and consent verification, purpose-bound access controls (RBAC), configurable retention schedules, and auditable erasure workflows.",
  },
];

export default function SecurityTrust() {
  usePageMeta(
    "Enterprise Security, Privacy & DPDP Trust Center | VhoisAI",
    "Explore VhoisAI's enterprise security controls: encryption in transit and at rest, zero public AI training guarantee, single-tenant isolation, RBAC, and India data residency.",
    { exactTitle: true, canonicalPath: "/security" }
  );

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white pb-20">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Security & Trust Center", path: "/security" },
        ])}
      />
      <JsonLd data={buildFaqJsonLd(FAQS)} />

      {/* Hero */}
      <section className="pt-24 sm:pt-28 pb-14 bg-gradient-to-b from-slate-50/90 via-white to-white border-b border-gray-100">
        <div className="page-bleed max-w-5xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-6"
          >
            <Link to="/" className="hover:text-primary-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
            <span className="text-primary-700 font-semibold">Security &amp; Trust Center</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 mb-5">
            <ShieldCheck className="w-3.5 h-3.5" />
            Enterprise Security · Zero-Training Commitment · India Data Residency
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 tracking-tight leading-tight max-w-4xl">
            Security &amp; privacy engineered for{" "}
            <span className="text-gradient">regulated enterprises.</span>
          </h1>
          <p className="mt-4 text-base sm:text-xl text-gray-600 leading-relaxed max-w-3xl">
            Spoken conversations carry your most sensitive commercial, financial, and customer data. VhoisAI is built with defense-in-depth governance so CISOs, DPOs, and compliance officers can deploy conversation intelligence with complete confidence.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold shadow-glow-primary transition-all"
            >
              Request Security &amp; InfoSec Pack
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/blog/dpdp-act-call-recording-compliance-checklist-indian-enterprises"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-gray-200 hover:border-primary-300 text-gray-700 text-sm font-semibold transition-colors"
            >
              Read 2026 DPDP Call Compliance Checklist
            </Link>
          </div>
        </div>
      </section>

      {/* 6 Security Pillars */}
      <section className="py-14">
        <div className="page-bleed max-w-5xl mx-auto">
          <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600 mb-2">
            Defense-In-Depth Controls
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight mb-8">
            Core Enterprise Data Protection Safeguards
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SECURITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs hover:border-primary-200 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-50 border border-primary-100 text-primary-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-gray-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Regulatory & Governance Readiness */}
      <section className="py-12 bg-slate-50/70 border-y border-gray-100">
        <div className="page-bleed max-w-5xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-primary-600 mb-2">
            <KeyRound className="w-3.5 h-3.5" />
            Governance &amp; Compliance Alignment
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight mb-6">
            Built for Indian BFSI, Healthcare &amp; Global Enterprise Audits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {COMPLIANCE_READY.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 p-4 rounded-xl bg-white border border-gray-200/80 text-sm text-gray-700 font-medium shadow-2xs"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12">
        <div className="page-bleed max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-2xl text-gray-900 mb-6 text-center">
            Security &amp; Privacy FAQs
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
