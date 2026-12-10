import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Check,
  ChevronRight,
  ClipboardCheck,
  Copy,
  Download,
  RotateCcw,
} from "lucide-react";
import { usePageMeta } from "../../hooks/usePageMeta";
import JsonLd from "../../components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  canonicalFor,
  SITE_URL,
  type FaqItem,
} from "../../lib/seoConfig";

interface RubricCriterion {
  id: string;
  category: string;
  label: string;
  weight: number;
  hint: string;
}

type PresetKey = "b2b_sales" | "bfsi_advisory" | "support_qa" | "collections";

const PRESETS: Record<
  PresetKey,
  { name: string; subtitle: string; criteria: RubricCriterion[] }
> = {
  b2b_sales: {
    name: "B2B Sales Discovery",
    subtitle: "For AE discovery, demo, and commercial negotiation calls",
    criteria: [
      {
        id: "opening",
        category: "Opening",
        label: "Clear agenda & recording notice set within first 60s",
        weight: 10,
        hint: "Sets expectations and obtains informed verbal recording consent.",
      },
      {
        id: "discovery",
        category: "Discovery",
        label: "Uncovered quantified pain & cost of inaction before pitching",
        weight: 25,
        hint: "Asked open-ended questions instead of jumping straight into a feature demo.",
      },
      {
        id: "ratio",
        category: "Listening",
        label: "Balanced talk-to-listen ratio (rep talked 40%–50%)",
        weight: 15,
        hint: "Allowed buyer to explain constraints without interrupting.",
      },
      {
        id: "objections",
        category: "Objections",
        label: "Handled pricing or competitor pushback with value framing",
        weight: 20,
        hint: "Anchored back to business ROI instead of immediately discounting.",
      },
      {
        id: "stakeholders",
        category: "Multi-Threading",
        label: "Identified decision makers, budget owner & timeline",
        weight: 15,
        hint: "Clarified procurement, InfoSec, or executive sign-off steps.",
      },
      {
        id: "next_step",
        category: "Closing",
        label: "Locked concrete calendar next step & owner on the call",
        weight: 15,
        hint: "Avoided vague 'I will email you next week' endings.",
      },
    ],
  },
  bfsi_advisory: {
    name: "BFSI & Insurance Advisory",
    subtitle: "For banks, NBFCs, fintechs & regulated advisory calls",
    criteria: [
      {
        id: "kyc",
        category: "Verification",
        label: "Verified customer identity & stated recording disclosure clearly",
        weight: 15,
        hint: "Mandatory compliance and DPDP notice check.",
      },
      {
        id: "needs",
        category: "Suitability",
        label: "Assessed customer financial goal & eligibility accurately",
        weight: 15,
        hint: "Avoided mis-selling unsuitable policies or loan structures.",
      },
      {
        id: "disclosures",
        category: "Compliance",
        label: "Stated fees, lock-in period, pre-closure charges & market risks",
        weight: 30,
        hint: "Zero skipped mandatory product disclosures (including in Hinglish).",
      },
      {
        id: "promises",
        category: "Conduct",
        label: "No unauthorized return guarantees or misleading assurances",
        weight: 20,
        hint: "Maintained strictly compliant, factual product language.",
      },
      {
        id: "consent",
        category: "Consent",
        label: "Captured unambiguous verbal acknowledgment from customer",
        weight: 20,
        hint: "Timestamped proof of informed buyer confirmation.",
      },
    ],
  },
  support_qa: {
    name: "Contact Center Support QA",
    subtitle: "For inbound support, escalation & retention desks",
    criteria: [
      {
        id: "greeting",
        category: "Opening",
        label: "Warm branded greeting & rapid issue acknowledgment",
        weight: 10,
        hint: "Set a calm, helpful tone in the opening 15 seconds.",
      },
      {
        id: "empathy",
        category: "Empathy",
        label: "Acknowledged customer frustration with genuine empathy",
        weight: 20,
        hint: "De-escalated emotion before walking through troubleshooting.",
      },
      {
        id: "accuracy",
        category: "Resolution",
        label: "Provided accurate first-call resolution or clear SLA timeline",
        weight: 30,
        hint: "Avoided contradictory instructions or unnecessary transfers.",
      },
      {
        id: "hold",
        category: "Etiquette",
        label: "Proper hold etiquette & zero dead air / abrupt interruptions",
        weight: 15,
        hint: "Informed customer before placing on hold and thanked them on return.",
      },
      {
        id: "churn",
        category: "Retention",
        label: "Recognized churn or escalation cues and offered proactive save",
        weight: 15,
        hint: "Spotted cancellation intent and escalated appropriately.",
      },
      {
        id: "recap",
        category: "Closing",
        label: "Confirmed resolution, ticket ID & asked for further questions",
        weight: 10,
        hint: "Closed cleanly with verified customer satisfaction.",
      },
    ],
  },
  collections: {
    name: "Empathetic Collections QA",
    subtitle: "For NBFC, bank & subscription recovery calls",
    criteria: [
      {
        id: "identity",
        category: "Compliance",
        label: "Proper caller identification & verification within permitted hours",
        weight: 20,
        hint: "Aligned with RBI Fair Practices Code calling norms.",
      },
      {
        id: "tone",
        category: "Conduct",
        label: "Respectful, non-coercive tone with zero threats or harassment",
        weight: 30,
        hint: "Critical regulatory & brand reputation guardrail.",
      },
      {
        id: "hardship",
        category: "Empathy",
        label: "Assessed genuine temporary hardship vs. avoidance professionally",
        weight: 20,
        hint: "Adapted repayment guidance based on borrower reality.",
      },
      {
        id: "ptp",
        category: "Commitment",
        label: "Captured clear Promise-to-Pay (PTP) amount, date & payment link",
        weight: 30,
        hint: "Confirmed exact channel and reminder schedule.",
      },
    ],
  },
};

const FAQS: FaqItem[] = [
  {
    question: "What should a sales call audit scorecard include?",
    answer:
      "An effective sales call scorecard weights 5 to 6 observable behaviors: agenda and recording notice, discovery depth, talk-to-listen balance, objection handling, stakeholder qualification, and concrete next-step commitment.",
  },
  {
    question: "Can I export this QA scorecard template to Excel or Google Sheets?",
    answer:
      "Yes. Click 'Download CSV Scorecard' at any time to export the weighted rubric, scores, and coaching notes as a clean CSV file ready for Excel or Google Sheets.",
  },
  {
    question: "How do teams automate this scorecard across 100% of calls?",
    answer:
      "Manually grading calls with spreadsheets limits teams to 1%–2% coverage. VhoisAI runs your exact custom scorecard automatically across 100% of English, Hindi, and Hinglish calls.",
  },
];

export default function SalesCallScorecard() {
  usePageMeta(
    "Free Sales Call Audit Scorecard & Call QA Template Builder | VhoisAI",
    "Grade sales, support, BFSI, or collections calls interactively and download a weighted CSV QA scorecard template for Excel or Google Sheets, free, no signup.",
    { exactTitle: true, canonicalPath: "/tools/sales-call-scorecard" }
  );

  const [preset, setPreset] = useState<PresetKey>("b2b_sales");
  const [repName, setRepName] = useState("");
  const [scores, setScores] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);

  const activePreset = PRESETS[preset];

  const getScore = (id: string) => scores[id] ?? 4;

  const summary = useMemo(() => {
    let weightedSum = 0;
    let totalWeight = 0;
    const weakest: { label: string; score: number }[] = [];

    for (const c of activePreset.criteria) {
      const s = scores[c.id] ?? 4; // 1 to 5
      weightedSum += (s / 5) * c.weight;
      totalWeight += c.weight;
      if (s <= 3) {
        weakest.push({ label: c.label, score: s });
      }
    }
    const pct = totalWeight > 0 ? Math.round((weightedSum / totalWeight) * 100) : 0;
    const grade =
      pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B" : pct >= 60 ? "C" : "Needs Coaching";
    return { pct, grade, weakest };
  }, [activePreset, scores]);

  const handlePresetChange = (key: PresetKey) => {
    setPreset(key);
    setScores({});
  };

  const handleDownloadCsv = () => {
    const header = ["Category", "Criterion", "Weight (%)", "Score (1-5)", "Weighted Points"];
    const rows = activePreset.criteria.map((c) => {
      const s = getScore(c.id);
      const pts = ((s / 5) * c.weight).toFixed(1);
      return [c.category, c.label, String(c.weight), String(s), pts];
    });
    rows.push(["TOTAL", repName ? `Rep: ${repName}` : activePreset.name, "100", "", `${summary.pct}% (${summary.grade})`]);
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vhoisai-${preset}-scorecard.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyCoaching = () => {
    const lines = [
      `Call Audit Scorecard, ${activePreset.name}${repName ? ` (${repName})` : ""}`,
      `Overall Score: ${summary.pct}/100 (${summary.grade})`,
      "",
      ...activePreset.criteria.map((c) => `- [${getScore(c.id)}/5] ${c.category}: ${c.label}`),
      "",
      summary.weakest.length > 0
        ? `Coaching Focus Areas:\n${summary.weakest.map((w) => `* Improve: ${w.label} (${w.score}/5)`).join("\n")}`
        : "Coaching Focus: Strong execution across all weighted rubric criteria.",
    ];
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const toolJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "VhoisAI Sales Call Audit Scorecard & QA Template Builder",
    url: canonicalFor("/tools/sales-call-scorecard"),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    provider: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <JsonLd data={toolJsonLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Free Tools", path: "/tools" },
          { name: "Sales Call Audit Scorecard", path: "/tools/sales-call-scorecard" },
        ])}
      />
      <JsonLd data={buildFaqJsonLd(FAQS)} />

      {/* Header */}
      <section className="pt-24 sm:pt-28 pb-10 bg-gradient-to-b from-slate-50/90 via-white to-white border-b border-gray-100">
        <div className="page-bleed max-w-6xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-5"
          >
            <Link to="/" className="hover:text-primary-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
            <Link to="/tools" className="hover:text-primary-600 transition-colors">
              Free Tools
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
            <span className="text-primary-700 font-semibold">Sales Call Scorecard</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-xs font-bold text-primary-700 mb-3">
            <ClipboardCheck className="w-3.5 h-3.5" />
            Free Interactive QA Grader &amp; CSV Template
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-gray-900 tracking-tight leading-tight">
            Sales Call Audit &amp; <span className="text-gradient">QA Scorecard Builder</span>
          </h1>
          <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
            Pick an industry rubric, score a live call interactively, generate instant coaching notes, or download the weighted scorecard template as CSV for Excel and Google Sheets.
          </p>

          {/* Preset Tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => handlePresetChange(key)}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                  preset === key
                    ? "bg-primary-600 text-white border-primary-600 shadow-sm"
                    : "bg-white text-gray-700 border-gray-200 hover:border-primary-300"
                }`}
              >
                {PRESETS[key].name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Scorecard Builder */}
      <section className="py-10 sm:py-12">
        <div className="page-bleed max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Criteria Grader */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl border border-gray-200 bg-slate-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display font-bold text-base text-gray-900">
                  {activePreset.name} Rubric
                </h2>
                <p className="text-xs text-gray-500">{activePreset.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={repName}
                  onChange={(e) => setRepName(e.target.value)}
                  placeholder="Optional: Agent / Rep name"
                  className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-primary-500"
                />
                <button
                  type="button"
                  onClick={() => setScores({})}
                  title="Reset scores"
                  className="p-2 rounded-lg bg-white border border-gray-200 text-gray-500 hover:text-gray-900"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {activePreset.criteria.map((c) => {
              const current = getScore(c.id);
              return (
                <div
                  key={c.id}
                  className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs hover:border-primary-200 transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-2 py-0.5 rounded-md">
                        {c.category} · {c.weight}% weight
                      </span>
                      <h3 className="font-display font-bold text-base text-gray-900 mt-1.5">
                        {c.label}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">{c.hint}</p>
                    </div>

                    <div className="inline-flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-200 shrink-0">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setScores((prev) => ({ ...prev, [c.id]: n }))}
                          className={`w-8 h-8 rounded-lg text-xs font-mono font-bold transition-all ${
                            current === n
                              ? n >= 4
                                ? "bg-primary-600 text-white shadow-xs"
                                : n === 3
                                  ? "bg-amber-500 text-white shadow-xs"
                                  : "bg-rose-600 text-white shadow-xs"
                              : "text-gray-500 hover:bg-white hover:text-gray-900"
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Live Dark Radial Grade & Export Panel */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-[#0e1735] to-slate-950 p-6 text-white shadow-xl overflow-hidden">
              <div className="absolute -top-20 -right-20 w-48 h-48 bg-primary-500/25 blur-3xl rounded-full pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-sky-300">
                    <Award className="w-4 h-4" />
                    Weighted Call Score
                  </span>
                  <span className="px-3 py-1 rounded-full bg-primary-500/25 border border-primary-400/40 text-white text-xs font-mono font-bold">
                    {summary.grade}
                  </span>
                </div>

                {/* Animated SVG Radial Ring */}
                <div className="flex items-center gap-5 my-4">
                  <div className="relative w-24 h-24 shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="9" />
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="9"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 42}
                        strokeDashoffset={2 * Math.PI * 42 * (1 - summary.pct / 100)}
                        className="transition-all duration-300"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-display font-bold text-2xl text-white">
                        {summary.pct}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Rubric Attainment
                    </div>
                    <div className="font-display font-bold text-xl text-white mt-0.5">
                      {summary.pct}% / 100%
                    </div>
                    <p className="text-xs text-slate-300 mt-1">
                      {activePreset.criteria.length} weighted criteria active
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10">
                  <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Auto-Generated Coaching Focus
                  </p>
                  {summary.weakest.length === 0 ? (
                    <p className="text-xs text-emerald-300 bg-emerald-500/15 border border-emerald-400/25 rounded-xl p-3 font-medium">
                      Strong execution across all criteria. Consider saving this call to your team onboarding library.
                    </p>
                  ) : (
                    <ul className="space-y-1.5">
                      {summary.weakest.map((w) => (
                        <li
                          key={w.label}
                          className="text-xs text-rose-200 bg-rose-500/15 border border-rose-400/25 rounded-xl p-2.5 leading-snug"
                        >
                          <strong>[{w.score}/5]</strong> {w.label}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-5 space-y-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadCsv}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary-500 hover:bg-primary-400 text-white text-xs font-bold shadow-md transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download CSV Scorecard Template
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyCoaching}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Coaching Notes Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Coaching Summary</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-primary-200 bg-gradient-to-br from-primary-50/70 via-white to-sky-50/50 p-5">
              <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-primary-700">
                Automate This Rubric
              </p>
              <h3 className="font-display font-bold text-base text-gray-900 mt-1">
                Grade 100% of calls automatically with VhoisAI
              </h3>
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                Upload your exact scorecard and let VhoisAI grade every Hinglish &amp; English call in seconds.
              </p>
              <Link
                to="/contact"
                className="mt-4 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors"
              >
                Book a Live Demo
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
