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
import { buildBreadcrumbJsonLd, type FaqItem } from "../lib/seoConfig";

const LAYERS = [
  {
    id: "encryption",
    label: "01. Transport & Storage",
    title: "Authenticated Encryption In Transit & At Rest",
    summary:
      "All web traffic, audio ingestion streams, transcripts, and stored enquiry metadata are encrypted in transit via TLS and protected with authenticated encryption at rest.",
    controls: [
      "TLS encryption across web, API, and audio ingestion endpoints",
      "Encrypted storage for call transcripts and contact records",
      "Strict separation between public site assets and private workspace data",
    ],
  },
  {
    id: "isolation",
    label: "02. Tenant & Residency",
    title: "Enterprise Isolation & Regional Deployment Options",
    summary:
      "VhoisAI supports isolated workspace access controls and dedicated India-region deployment configurations scoped per enterprise agreement.",
    controls: [
      "Logical tenant isolation standard; single-tenant deployment options for enterprise contracts",
      "India-region deployment options available to align with statutory data residency mandates",
      "Pre-deployment regional data-flow architecture review provided with your InfoSec team",
    ],
  },
  {
    id: "ai_governance",
    label: "03. AI Data Policy",
    title: "Customer Data Ownership & Zero Public Training",
    summary:
      "Your organization retains ownership of its audio recordings, transcripts, and analytics outputs. Customer audio is not pooled into public AI training datasets.",
    controls: [
      "Customer audio and transcripts remain private to your workspace",
      "Zero cross-customer sharing of conversation datasets",
      "Contractual data processing terms scoped during enterprise onboarding",
    ],
  },
  {
    id: "access",
    label: "04. Access & Retention",
    title: "Role-Based Access, Audit Trails & Configurable Retention",
    summary:
      "Keep frontline reps, supervisors, QA analysts, and compliance officers scoped to need-to-know permissions with configurable retention and deletion policies.",
    controls: [
      "Role-Based Access Control (RBAC) across teams and departments",
      "Audit logging of administrative access and data exports",
      "Configurable retention schedules and deletion workflows per enterprise policy",
    ],
  },
];

const SECURITY_PILLARS = [
  {
    icon: Lock,
    title: "Encryption In Transit & At Rest",
    description:
      "Industry-standard TLS encryption in transit and encrypted storage at rest for customer recordings, transcripts, and workspace records.",
  },
  {
    icon: Database,
    title: "Scoped Tenant Isolation",
    description:
      "Logical isolation across workspaces, with dedicated single-tenant deployment architecture available for enterprise agreements.",
  },
  {
    icon: ShieldCheck,
    title: "Customer Data Ownership",
    description:
      "Your proprietary sales, support, and advisory conversations remain strictly yours and are not pooled into public AI training datasets.",
  },
  {
    icon: Globe,
    title: "India-Region Deployment Options",
    description:
      "Enterprise customers with India data residency requirements can scope dedicated India-region data processing and storage during onboarding.",
  },
  {
    icon: UserCheck,
    title: "Role-Based Access & Logging",
    description:
      "Granular workspace permissions and administrative audit visibility so sensitive conversations stay restricted to authorized reviewers.",
  },
  {
    icon: FileCheck2,
    title: "Configurable Retention Policies",
    description:
      "Align audio and transcript retention windows with internal governance and applicable privacy regulations including India's DPDP framework.",
  },
];

const FAQS: FaqItem[] = [
  {
    question: "Does VhoisAI use our call recordings to train public AI models?",
    answer:
      "No. Customer audio recordings, transcripts, and analytics outputs remain owned by your organization and are not pooled into public AI training datasets.",
  },
  {
    question: "How is India data residency handled for regulated enterprises?",
    answer:
      "Enterprise deployments requiring India data residency can be scoped to run and store audio, transcripts, and metadata exclusively within India cloud regions, verified with your InfoSec team before go-live.",
  },
  {
    question: "Can our InfoSec team complete a Vendor Risk Assessment (VRA) before pilot?",
    answer:
      "Yes. Contact our enterprise team to review our exact data-flow diagram, encryption specifications, access controls, and contractual data handling terms during your security review.",
  },
];

export default function SecurityTrust() {
  usePageMeta(
    "Enterprise Security, Privacy & DPDP Trust Center | VhoisAI",
    "Review VhoisAI security controls, encryption standards, customer data ownership policy, RBAC governance, and India-region enterprise deployment options.",
    { exactTitle: true, canonicalPath: "/security" }
  );

  const [activeLayerId, setActiveLayerId] = useState(LAYERS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const activeLayer = LAYERS.find((l) => l.id === activeLayerId) || LAYERS[0];

  return (
    <div className="min-h-screen bg-white pb-24 overflow-x-clip">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Security & Trust Center", path: "/security" },
        ])}
      />

      {/* Dark Executive Trust Hero */}
      <section className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 bg-gradient-to-b from-slate-950 via-[#0b132b] to-slate-900 text-white overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[520px] h-[340px] bg-emerald-500/15 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[420px] h-[300px] bg-primary-600/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 page-bleed max-w-6xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-slate-400 mb-6"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-emerald-300 font-semibold">Security &amp; Trust Center</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-xs font-bold text-emerald-300 mb-5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Enterprise Trust &amp; Data Governance
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight leading-[1.08]">
                Security engineered for{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                  regulated conversations.
                </span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Every call carries sensitive commercial, financial, and customer data. We build VhoisAI with transparent security practices, clear data ownership, and configurable enterprise deployment models your InfoSec team can verify end to end.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold shadow-lg transition-colors"
                >
                  Request InfoSec Review
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/blog/dpdp-act-call-recording-compliance-checklist-indian-enterprises"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-semibold transition-colors"
                >
                  2026 DPDP Compliance Checklist
                </Link>
              </div>
            </div>

            {/* Interactive 4-Layer Defense Stack Explorer */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white/[0.05] backdrop-blur-md border border-white/10 p-5 sm:p-6">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-emerald-300 mb-4">
                  <KeyRound className="w-3.5 h-3.5" />
                  Interactive Security Layers
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  {LAYERS.map((layer) => (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      className={`text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition-all border ${
                        activeLayerId === layer.id
                          ? "bg-emerald-500/20 border-emerald-400/40 text-white"
                          : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white hover:bg-white/[0.06]"
                      }`}
                    >
                      {layer.label}
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl bg-slate-950/70 border border-white/10 p-4">
                  <h2 className="font-display font-bold text-base text-white">
                    {activeLayer.title}
                  </h2>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    {activeLayer.summary}
                  </p>
                  <ul className="mt-3.5 space-y-2">
                    {activeLayer.controls.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Architectural Pillars (No Boxy Borders) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="page-bleed max-w-6xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600 mb-2">
              Core Safeguards
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
              Transparent Controls You Can Audit Before Deployment
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-gray-200/80">
            {SECURITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-7 sm:p-8 border-r border-b border-gray-200/80 bg-white hover:bg-slate-50/70 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-5">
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

      {/* FAQs */}
      <section className="py-14 bg-slate-50/70 border-t border-gray-100">
        <div className="page-bleed max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 mb-8 text-center">
            Security &amp; Governance FAQs
          </h2>
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-center justify-between gap-4"
                  >
                    <h3 className="font-display font-bold text-base sm:text-lg text-gray-900">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-primary-600 shrink-0 transition-transform ${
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
    </div>
  );
}
