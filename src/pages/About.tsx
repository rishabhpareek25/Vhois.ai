import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  Headphones,
  Landmark,
  Layers,
  Lock,
  Mail,
  MapPin,
  PhoneCall,
  Plug,
  Radio,
  Scale,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Video,
  X,
} from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { COMPANY } from "../data/company";
import VhoisBrandLogo from "../components/VhoisBrandLogo";
import JsonLd from "../components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "../lib/seoConfig";

const ORG_STREAMS = [
  { label: "Support Calls", icon: PhoneCall, color: "text-sky-600 bg-sky-50 border-sky-200", dot: "bg-sky-500" },
  { label: "Sales Demos", icon: TrendingUp, color: "text-primary-600 bg-primary-50 border-primary-200", dot: "bg-primary-600" },
  { label: "Boardrooms", icon: Building2, color: "text-violet-600 bg-violet-50 border-violet-200", dot: "bg-violet-600" },
  { label: "Zoom & Teams", icon: Video, color: "text-indigo-600 bg-indigo-50 border-indigo-200", dot: "bg-indigo-500" },
  { label: "Branch Desks", icon: MapPin, color: "text-emerald-600 bg-emerald-50 border-emerald-200", dot: "bg-emerald-500" },
  { label: "HR & Legal", icon: Scale, color: "text-amber-600 bg-amber-50 border-amber-200", dot: "bg-amber-500" },
];

interface DeptShowcase {
  id: string;
  label: string;
  icon: typeof Headphones;
  channelType: string;
  headline: string;
  metricValue: string;
  metricLabel: string;
  speakerA: { name: string; text: string; tone: string };
  speakerB: { name: string; text: string; tone: string };
  outcomes: string[];
}

const DEPARTMENTS: DeptShowcase[] = [
  {
    id: "support",
    label: "Contact Centers",
    icon: Headphones,
    channelType: "Inbound & Outbound Telephony",
    headline: "100% automated QA & escalation radar on every support call.",
    metricValue: "100%",
    metricLabel: "Calls Audited",
    speakerA: {
      name: "Customer",
      text: "Sir, mera refund abhi tak credit nahi hua. 48 hours bola gaya tha.",
      tone: "border-l-sky-500 text-sky-700",
    },
    speakerB: {
      name: "Support Agent",
      text: "Order #4821 ka hold clear kar diya hai, priority credit SMS 2 minute mein aa jayega.",
      tone: "border-l-primary-600 text-primary-700",
    },
    outcomes: ["QA Score: 96/100", "SLA Disclosed ✓", "CRM Ticket Synced"],
  },
  {
    id: "meetings",
    label: "Boardrooms & Ops",
    icon: Building2,
    channelType: "Physical Conference Rooms & Virtual Syncs",
    headline: "Decisions, owners & accountability, even from a single room mic.",
    metricValue: "Zero",
    metricLabel: "Lost Action Items",
    speakerA: {
      name: "COO (Room Mic)",
      text: "Let's lock Q3 onboarding across Mumbai and Bengaluru branches by the 18th.",
      tone: "border-l-violet-500 text-violet-700",
    },
    speakerB: {
      name: "Regional Lead",
      text: "Confirmed. Infrastructure sign-off goes out tomorrow morning.",
      tone: "border-l-emerald-500 text-emerald-700",
    },
    outcomes: ["4 Room Voices Split", "Action Owner Assigned", "Searchable Archive"],
  },
  {
    id: "sales",
    label: "B2B Sales",
    icon: TrendingUp,
    channelType: "Zoom · Teams · Field Discovery Calls",
    headline: "Surface every buyer objection, competitor mention & commitment automatically.",
    metricValue: "3.2×",
    metricLabel: "Faster Coaching",
    speakerA: {
      name: "Enterprise Buyer",
      text: "We need India data residency and zero dialer replacement to move forward.",
      tone: "border-l-sky-500 text-sky-700",
    },
    speakerB: {
      name: "Account Exec",
      text: "Both are built in out of the box. I'll send the security brief right after this call.",
      tone: "border-l-primary-600 text-primary-700",
    },
    outcomes: ["Objection Logged", "Talk Ratio 44% / 56%", "Next Step Synced"],
  },
  {
    id: "bfsi",
    label: "BFSI & Compliance",
    icon: Landmark,
    channelType: "Advisory Calls & Branch Counters",
    headline: "Verify mandatory regulatory disclosures across every customer conversation.",
    metricValue: "0",
    metricLabel: "Compliance Blindspots",
    speakerA: {
      name: "Advisor",
      text: "Policy lock-in is 3 years and returns are market-linked. Confirming you've understood.",
      tone: "border-l-primary-600 text-primary-700",
    },
    speakerB: {
      name: "Client",
      text: "Yes, completely clear. Please go ahead with the application.",
      tone: "border-l-emerald-500 text-emerald-700",
    },
    outcomes: ["Consent Timestamped", "Mis-selling Risk: Low", "Audit Pack Ready"],
  },
  {
    id: "branch",
    label: "Branch & Field",
    icon: MapPin,
    channelType: "In-Person Desks · Showrooms · On-Ground",
    headline: "Capture high-value offline conversations with the same clarity as digital calls.",
    metricValue: "-29 dB",
    metricLabel: "Lobby Noise Cut",
    speakerA: {
      name: "Walk-in Client",
      text: "Can I upgrade my fleet plan today without downtime for existing vehicles?",
      tone: "border-l-sky-500 text-sky-700",
    },
    speakerB: {
      name: "Branch Manager",
      text: "Yes, zero downtime migration starts immediately once KYC is verified.",
      tone: "border-l-emerald-500 text-emerald-700",
    },
    outcomes: ["Counter Noise Stripped", "Walk-in Intent Captured", "Auto CRM Entry"],
  },
  {
    id: "legal",
    label: "Legal & HR",
    icon: Users,
    channelType: "Interviews · Reviews · Formal Proceedings",
    headline: "Speaker-attributed, evidence-backed records teams can search and trust.",
    metricValue: "99.2%",
    metricLabel: "Speaker Precision",
    speakerA: {
      name: "Panel Chair",
      text: "Recording formally for governance review. Please state the delivery milestone.",
      tone: "border-l-violet-500 text-violet-700",
    },
    speakerB: {
      name: "Vendor Counsel",
      text: "Final acceptance testing completes on Day 14 per Clause 6.2.",
      tone: "border-l-primary-600 text-primary-700",
    },
    outcomes: ["Exact Speaker Lock", "Clause Referenced", "Immutable Audit Log"],
  },
];

const ENTERPRISE_STANDARDS = [
  {
    icon: ShieldCheck,
    tag: "Security & Governance",
    title: "Enterprise-grade protection",
    description:
      "End-to-end encryption in transit and at rest, role-based access controls, and complete audit trails built for regulated industries.",
    bullets: ["SOC 2-aligned controls", "Granular RBAC & audit logs"],
  },
  {
    icon: Lock,
    tag: "Data Sovereignty",
    title: "Your data stays exclusively yours",
    description:
      "Strict single-tenant isolation with India-first residency options and configurable retention windows. Never shared across tenants.",
    bullets: ["Single-tenant isolation", "Configurable retention"],
  },
  {
    icon: Plug,
    tag: "Zero Disruption",
    title: "Works with every tool you own",
    description:
      "Deploy across dialers, cloud meeting apps, physical conference mics, and CRMs in 48 hours with zero rip-and-replace.",
    bullets: ["Dialers, Zoom, Teams & Rooms", "Automated CRM & webhooks"],
  },
  {
    icon: FileCheck2,
    tag: "Evidence-Backed AI",
    title: "Every insight verifiable in 1 click",
    description:
      "Every QA score, risk alert, and executive summary links directly to the exact speaker turn and millisecond timestamp.",
    bullets: ["Zero black-box guesswork", "Audit-ready proof trail"],
  },
];

export default function About() {
  usePageMeta(
    "About VhoisAI | Enterprise Conversation Intelligence Company",
    "Learn how VhoisAI unifies phone calls, virtual meetings, and physical rooms into one enterprise conversation intelligence platform built for Indian and global teams.",
    { exactTitle: true, canonicalPath: "/about" }
  );

  const [activeDeptIdx, setActiveDeptIdx] = useState(0);
  const activeDept = DEPARTMENTS[activeDeptIdx];

  return (
    <div className="min-h-screen bg-white pt-20 sm:pt-24 pb-16 sm:pb-24">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      {/* =========================================================
          1. VISUALLY ALIVE EXECUTIVE HERO (Split: Conviction + Live Org Hub)
         ========================================================= */}
      <section className="relative pt-6 sm:pt-8 pb-14 sm:pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[380px] bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.08),rgba(14,165,233,0.04),transparent_72%)] pointer-events-none" />

        <div className="page-bleed relative z-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left 7 Cols: Bold Executive Positioning */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-50 border border-primary-200/80 text-[11px] font-bold uppercase tracking-[0.18em] text-primary-700">
                <Layers className="w-3.5 h-3.5 text-primary-600" />
                One Solution · Every Organization Conversation
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] text-gray-900 tracking-tight leading-[1.06]">
                Not just calls.{" "}
                <span className="text-gradient">Every conversation</span> inside your organization.
              </h1>

              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl">
                Support floors, sales meetings, executive boardrooms, branch counters, and field
                visits: <strong>{COMPANY.name}</strong> unifies every spoken interaction across your
                entire company into one searchable, compliant intelligence platform.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/contact">
                  <button
                    type="button"
                    className="px-6 py-3.5 bg-primary-600 text-white text-sm sm:text-base font-semibold rounded-xl shadow-glow-primary hover:bg-primary-700 transition-all inline-flex items-center gap-2 group"
                  >
                    Request a Demo
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </Link>
                <Link to="/agent-intelligence">
                  <button
                    type="button"
                    className="px-6 py-3.5 bg-white text-gray-800 text-sm sm:text-base font-semibold rounded-xl border border-gray-200 hover:border-primary-300 hover:text-primary-700 transition-all shadow-sm"
                  >
                    Explore Agent Intelligence
                  </button>
                </Link>
              </div>
            </motion.div>

            {/* Right 5 Cols: Living Visual "One Organization Hub" Widget */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl border border-gray-200/90 bg-gradient-to-b from-white via-[#f8faff] to-white p-5 sm:p-6 shadow-[0_24px_65px_-20px_rgba(79,70,229,0.16)] overflow-hidden">
                {/* Subtle studio dot grid */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-55"
                  style={{
                    backgroundImage: "radial-gradient(rgba(79, 70, 229, 0.12) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />

                <div className="relative z-10 space-y-4">
                  {/* Top Live Org Bar */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wider text-primary-700 bg-white px-2.5 py-1 rounded-full border border-primary-200/80 shadow-sm">
                      <Radio className="w-3 h-3 text-primary-600 animate-pulse" />
                      Enterprise Speech Fabric
                    </span>
                    <span className="text-[10.5px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                      6 Channels · 1 Brain
                    </span>
                  </div>

                  {/* 6 Org-Wide Conversation Chips Grid */}
                  <div className="grid grid-cols-2 gap-2">
                    {ORG_STREAMS.map((s) => {
                      const Icon = s.icon;
                      return (
                        <div
                          key={s.label}
                          className="rounded-xl bg-white/95 border border-gray-200/80 px-3 py-2.5 flex items-center gap-2.5 shadow-sm"
                        >
                          <div className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${s.color}`}>
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-gray-900 truncate">{s.label}</div>
                            <div className="flex items-center gap-1 mt-0.5">
                              <span className={`w-1.5 h-1.5 rounded-full ${s.dot} animate-pulse`} />
                              <span className="text-[9.5px] font-mono text-gray-400">Active</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Unified Center Core Footer Strip */}
                  <div className="rounded-2xl border border-primary-200 bg-gradient-to-r from-primary-600 via-indigo-600 to-primary-700 p-3.5 text-white flex items-center justify-between gap-3 shadow-glow-primary">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm">
                        <VhoisBrandLogo variant="compact" tone="light" height={24} />
                      </div>
                      <div>
                        <div className="text-xs font-bold tracking-tight">One Unified Vhois AI</div>
                        <div className="text-[10px] text-indigo-100 font-mono">
                          Online · Offline · Multilingual
                        </div>
                      </div>
                    </div>
                    <div className="flex items-end gap-[2px] h-5 shrink-0 pr-1">
                      {[35, 80, 55, 100, 45, 90, 60, 75].map((h, i) => (
                        <motion.span
                          key={i}
                          className="w-[2px] rounded-full bg-white/90"
                          animate={{ height: [`${h * 0.35}%`, `${h}%`, `${h * 0.4}%`] }}
                          transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.08 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 4-Metric Executive Strip */}
          <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { value: "100%", label: "Org-Wide Visibility", sub: "Calls, meetings & rooms", tone: "text-primary-600" },
              { value: "1 Platform", label: "Replaces 5 Point Tools", sub: "Zero fragmented silos", tone: "text-violet-600" },
              { value: "HI ↔ EN+", label: "Real-World Audio", sub: "Code-switched & noisy", tone: "text-sky-600" },
              { value: "48 hrs", label: "Zero-Disruption Setup", sub: "No system replacements", tone: "text-emerald-600" },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-gray-200/90 bg-white px-4 sm:px-5 py-4 shadow-sm hover:border-primary-200 transition-colors"
              >
                <div className={`font-display font-bold text-2xl sm:text-3xl ${m.tone}`}>{m.value}</div>
                <div className="text-xs sm:text-sm font-bold text-gray-900 mt-1">{m.label}</div>
                <div className="text-[11px] text-gray-500 mt-0.5">{m.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          2. INTERACTIVE "EVERY DEPARTMENT, ONE VHOIS AI" EXPLORER
         ========================================================= */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-gray-50/80 via-[#f8faff] to-white border-y border-gray-100">
        <div className="page-bleed max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600">
              Beyond Contact Centers
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight mt-2">
              Every team speaks. One platform captures it all.
            </h2>
          </div>

          {/* Interactive Department Pills */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
            {DEPARTMENTS.map((dept, idx) => {
              const Icon = dept.icon;
              const isActive = activeDeptIdx === idx;
              return (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => setActiveDeptIdx(idx)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                    isActive
                      ? "bg-primary-600 text-white border-primary-600 shadow-glow-primary"
                      : "bg-white text-gray-600 border-gray-200 hover:border-primary-300 hover:text-primary-700"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {dept.label}
                </button>
              );
            })}
          </div>

          {/* Dynamic Department Live Visual Preview Card */}
          <div className="rounded-3xl border border-gray-200/90 bg-white shadow-[0_24px_60px_-22px_rgba(15,23,42,0.10)] p-5 sm:p-8 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDept.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                {/* Left 5 cols: Department Headline + KPI */}
                <div className="lg:col-span-5 space-y-4">
                  <span className="inline-block text-[10.5px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-primary-700">
                    {activeDept.channelType}
                  </span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight leading-snug">
                    {activeDept.headline}
                  </h3>
                  <div className="inline-flex items-baseline gap-2.5 rounded-2xl bg-gray-50 border border-gray-200/80 px-4 py-3">
                    <span className="font-display font-bold text-3xl text-primary-600">
                      {activeDept.metricValue}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      {activeDept.metricLabel}
                    </span>
                  </div>
                </div>

                {/* Right 7 cols: Live Captured Conversation Card */}
                <div className="lg:col-span-7 rounded-2xl border border-gray-200/80 bg-slate-50/70 p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-gray-500">
                    <span className="inline-flex items-center gap-1.5 font-bold text-gray-700">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Captured by Vhois AI
                    </span>
                    <span>Speaker-Attributed · Live</span>
                  </div>

                  <div className="space-y-2.5">
                    {[activeDept.speakerA, activeDept.speakerB].map((sp) => (
                      <div
                        key={sp.name}
                        className={`rounded-xl bg-white border border-gray-200/80 border-l-4 px-3.5 py-2.5 shadow-sm ${sp.tone}`}
                      >
                        <div className="text-[11px] font-bold uppercase tracking-wider mb-0.5">
                          {sp.name}
                        </div>
                        <p className="text-xs sm:text-sm text-gray-800 font-medium leading-relaxed">
                          "{sp.text}"
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeDept.outcomes.map((o) => (
                      <span
                        key={o}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-700"
                      >
                        <CheckCircle2 className="w-3 h-3 shrink-0" />
                        {o}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. ONE UNIFIED SOLUTION VS FRAGMENTED TOOLS
         ========================================================= */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="page-bleed max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600">
              Consolidate Your Stack
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight mt-2">
              Stop stitching 5 tools together for one company.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Fragmented Stack */}
            <div className="rounded-3xl border border-rose-200/90 bg-gradient-to-b from-rose-50/50 to-white p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
                  <X className="w-3.5 h-3.5" />
                  Fragmented Point Tools
                </span>
                <span className="text-[10.5px] font-mono font-bold text-rose-500">SILOED</span>
              </div>
              <div className="space-y-2.5">
                {[
                  "One bot only for Zoom / Teams meetings",
                  "Separate call-center recorder with no AI QA",
                  "Zero capture for physical boardrooms & branches",
                  "Disconnected transcripts nobody searches",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl bg-white border border-rose-100 px-3.5 py-2.5 text-sm text-gray-600"
                  >
                    <X className="w-4 h-4 text-rose-400 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* One Solution: Vhois AI */}
            <div className="rounded-3xl border-2 border-primary-500 bg-white p-6 sm:p-8 shadow-[0_20px_50px_-18px_rgba(79,70,229,0.20)] space-y-5 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-primary-500/10 blur-2xl pointer-events-none" />
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-bold shadow-sm">
                  <Check className="w-3.5 h-3.5" />
                  One Solution · {COMPANY.name}
                </span>
                <span className="text-[10.5px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  ORG-WIDE
                </span>
              </div>
              <div className="relative z-10 space-y-2.5">
                {[
                  "Calls, virtual meetings, boardrooms & branch desks in one core",
                  "Diarization-first accuracy built for Hindi, English & Hinglish",
                  "100% automated QA, compliance alerts & sentiment tracking",
                  "One searchable institutional memory synced straight to CRM",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl bg-primary-50/45 border border-primary-100 px-3.5 py-2.5 text-sm font-semibold text-gray-900"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. ENTERPRISE GOVERNANCE & SECURITY STANDARDS
         ========================================================= */}
      <section className="py-14 sm:py-20 bg-gray-50/70 border-y border-gray-100">
        <div className="page-bleed max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600">
              Enterprise Standards
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight mt-2">
              Built for CISO, compliance &amp; procurement sign-off.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {ENTERPRISE_STANDARDS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="rounded-3xl border border-gray-200/90 bg-white p-6 shadow-sm hover:border-primary-200 transition-colors flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <div className="w-10 h-10 rounded-xl bg-primary-50 border border-primary-100 text-primary-600 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gray-50 border border-gray-200 text-gray-600">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-gray-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100">
                    {item.bullets.map((b) => (
                      <span
                        key={b}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200/80 px-2.5 py-1 rounded-full"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        {b}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. EXECUTIVE CLOSING CTA
         ========================================================= */}
      <section className="pt-14 sm:pt-16 pb-4 bg-white">
        <div className="page-bleed max-w-6xl mx-auto">
          <div className="rounded-3xl border border-primary-200 bg-gradient-to-br from-primary-50/90 via-white to-sky-50/80 p-7 sm:p-11 shadow-soft-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-primary-200 text-[11px] font-mono font-bold uppercase tracking-widest text-primary-700">
                <Sparkles className="w-3.5 h-3.5" />
                One Platform for Your Entire Company
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-4xl text-gray-900 tracking-tight leading-tight">
                Unify every call, meeting, and room with {COMPANY.name}.
              </h2>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs sm:text-sm text-gray-600 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-primary-600" />
                  Replies within 24 hours
                </span>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex items-center gap-1.5 text-primary-700 hover:underline font-semibold"
                >
                  <Mail className="w-4 h-4" />
                  {COMPANY.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link to="/contact">
                <button
                  type="button"
                  className="px-6 py-3.5 bg-primary-600 text-white text-sm font-semibold rounded-xl shadow-glow-primary hover:bg-primary-700 transition-all inline-flex items-center gap-2 group"
                >
                  Request a Demo
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </Link>
              <Link to="/pricing">
                <button
                  type="button"
                  className="px-5 py-3.5 bg-white text-gray-800 text-sm font-semibold rounded-xl border border-gray-200 hover:border-primary-300 hover:text-primary-700 transition-all"
                >
                  View Plans
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
