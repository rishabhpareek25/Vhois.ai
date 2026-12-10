import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Download,
  Info,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { usePageMeta } from "../../hooks/usePageMeta";
import JsonLd from "../../components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  canonicalFor,
  SITE_URL,
  type FaqItem,
} from "../../lib/seoConfig";

const FAQS: FaqItem[] = [
  {
    question: "How is manual call center QA cost calculated?",
    answer:
      "Annual manual QA payroll is calculated directly from your inputs: QA Analysts multiplied by Monthly Cost per Analyst multiplied by 12 months. Effective cost per manually audited call divides monthly QA payroll by the number of calls audited per month.",
  },
  {
    question: "Why does the calculator apply a 1.8x listening time multiplier?",
    answer:
      "In real QA operations, evaluating a 6-minute recording rarely takes 6 minutes. Analysts pause, rewind unclear moments, score rubrics, and log coaching notes. You can adjust this multiplier inside the Assumptions drawer to match your floor.",
  },
  {
    question: "Are the risk exposure figures guaranteed savings?",
    answer:
      "No. The risk exposure card is an illustrative model based on editable assumptions (default 0.4% of unreviewed calls containing an avoidable escalation or compliance miss). Adjust those assumptions to reflect your own ticket and compliance economics.",
  },
];

type Currency = "INR" | "USD";

function formatMoney(amountInr: number, currency: Currency): string {
  if (currency === "USD") {
    const usd = Math.round(amountInr / 84);
    return `$${usd.toLocaleString("en-US")}`;
  }
  if (amountInr >= 10000000) {
    return `₹${(amountInr / 10000000).toFixed(2)} Cr`;
  }
  if (amountInr >= 100000) {
    return `₹${(amountInr / 100000).toFixed(2)} L`;
  }
  return `₹${Math.round(amountInr).toLocaleString("en-IN")}`;
}

export default function CallQaCalculator() {
  usePageMeta(
    "Free Call Center QA Cost & ROI Calculator (INR & USD) | VhoisAI",
    "Calculate your annual manual call QA spend, unaudited call blindspot, and transparent ROI assumptions for 100% automated AI call quality assurance.",
    { exactTitle: true, canonicalPath: "/tools/call-qa-roi-calculator" }
  );

  // User Inputs
  const [currency, setCurrency] = useState<Currency>("INR");
  const [monthlyCalls, setMonthlyCalls] = useState(50000);
  const [avgDurationMin, setAvgDurationMin] = useState(6);
  const [samplePct, setSamplePct] = useState(2);
  const [qaTeamSize, setQaTeamSize] = useState(8);
  const [qaSalaryMonthlyInr, setQaSalaryMonthlyInr] = useState(45000);

  // Editable Illustrative Assumptions (100% transparent)
  const [showAssumptions, setShowAssumptions] = useState(false);
  const [listeningMultiplier, setListeningMultiplier] = useState(1.8);
  const [riskRatePct, setRiskRatePct] = useState(0.4);
  const [costPerIncidentInr, setCostPerIncidentInr] = useState(1800);
  const [timeReclaimedPct, setTimeReclaimedPct] = useState(75);

  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const metrics = useMemo(() => {
    const auditedMonthly = Math.round((monthlyCalls * samplePct) / 100);
    const unauditedMonthly = Math.max(0, monthlyCalls - auditedMonthly);
    const unauditedAnnual = unauditedMonthly * 12;
    const blindspotPct = Math.max(0, 100 - samplePct);

    const manualHoursMonthly = Math.round((auditedMonthly * avgDurationMin * listeningMultiplier) / 60);
    const monthlyQaPayrollInr = qaTeamSize * qaSalaryMonthlyInr;
    const annualQaPayrollInr = monthlyQaPayrollInr * 12;
    const costPerAuditedCallInr =
      auditedMonthly > 0 ? Math.round(monthlyQaPayrollInr / auditedMonthly) : 0;

    const riskCallsMonthly = Math.round(unauditedMonthly * (riskRatePct / 100));
    const estimatedRiskAnnualInr = riskCallsMonthly * 12 * costPerIncidentInr;

    const hoursSavedMonthly = Math.round((manualHoursMonthly * timeReclaimedPct) / 100);
    const coverageMultiplier = samplePct > 0 ? Math.round(100 / samplePct) : 100;

    return {
      auditedMonthly,
      unauditedMonthly,
      unauditedAnnual,
      blindspotPct,
      manualHoursMonthly,
      monthlyQaPayrollInr,
      annualQaPayrollInr,
      costPerAuditedCallInr,
      riskCallsMonthly,
      estimatedRiskAnnualInr,
      hoursSavedMonthly,
      coverageMultiplier,
    };
  }, [
    monthlyCalls,
    avgDurationMin,
    samplePct,
    qaTeamSize,
    qaSalaryMonthlyInr,
    listeningMultiplier,
    riskRatePct,
    costPerIncidentInr,
    timeReclaimedPct,
  ]);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const blindspotStroke = circumference * (metrics.blindspotPct / 100);

  const buildSummaryText = () =>
    [
      "VhoisAI Call Center QA Blindspot & Cost Model",
      "--- User Inputs ---",
      `Monthly Call Volume: ${monthlyCalls.toLocaleString()} calls (avg ${avgDurationMin} min)`,
      `Current Manual QA Sampling: ${samplePct}% (${metrics.auditedMonthly.toLocaleString()} calls/mo audited)`,
      `QA Team: ${qaTeamSize} analysts @ ${formatMoney(qaSalaryMonthlyInr, currency)}/mo each`,
      "--- Calculated Outputs ---",
      `Unaudited Call Blindspot: ${metrics.blindspotPct}% (${metrics.unauditedAnnual.toLocaleString()} calls/year unreviewed)`,
      `Annual Manual QA Payroll: ${formatMoney(metrics.annualQaPayrollInr, currency)} (~${formatMoney(metrics.costPerAuditedCallInr, currency)} per audited call)`,
      `Manual Listening Hours/Mo (${listeningMultiplier}x multiplier): ${metrics.manualHoursMonthly.toLocaleString()} hrs`,
      "--- Illustrative Model Assumptions ---",
      `Estimated Unreviewed Risk (${riskRatePct}% incident rate x ${formatMoney(costPerIncidentInr, currency)}): ${formatMoney(metrics.estimatedRiskAnnualInr, currency)}/year`,
      `Estimated QA Hours Reclaimed (${timeReclaimedPct}%): ~${metrics.hoursSavedMonthly.toLocaleString()} hrs/month`,
      `Generated via ${canonicalFor("/tools/call-qa-roi-calculator")}`,
    ].join("\n");

  const handleCopySummary = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownloadCsv = () => {
    const rows = [
      ["Category", "Metric", "Value"],
      ["User Input", "Monthly Call Volume", String(monthlyCalls)],
      ["User Input", "Average Call Duration (min)", String(avgDurationMin)],
      ["User Input", "Manual QA Sample Rate (%)", `${samplePct}%`],
      ["User Input", "QA Team Size", String(qaTeamSize)],
      ["User Input", "Avg Monthly Cost per Analyst", formatMoney(qaSalaryMonthlyInr, currency)],
      ["Calculated", "Unaudited Blindspot (%)", `${metrics.blindspotPct}%`],
      ["Calculated", "Annual Unaudited Calls", String(metrics.unauditedAnnual)],
      ["Calculated", "Annual Manual QA Payroll", formatMoney(metrics.annualQaPayrollInr, currency)],
      ["Calculated", "Cost per Manually Audited Call", formatMoney(metrics.costPerAuditedCallInr, currency)],
      ["Assumption", "Listening Time Multiplier", `${listeningMultiplier}x`],
      ["Assumption", "Manual Listening Hours / Month", String(metrics.manualHoursMonthly)],
      ["Assumption", "Illustrative Unreviewed Risk Rate (%)", `${riskRatePct}%`],
      ["Assumption", "Avg Cost per Missed Escalation", formatMoney(costPerIncidentInr, currency)],
      ["Illustrative Output", "Estimated Annual Risk Exposure", formatMoney(metrics.estimatedRiskAnnualInr, currency)],
      ["Illustrative Output", "QA Hours Reclaimed / Month", String(metrics.hoursSavedMonthly)],
    ];
    const csv = rows.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vhoisai-call-qa-roi-model.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const toolJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "VhoisAI Call Center QA Cost & ROI Calculator",
    url: canonicalFor("/tools/call-qa-roi-calculator"),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    provider: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <div className="min-h-screen bg-white pb-24 overflow-x-clip">
      <JsonLd data={toolJsonLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Free Tools", path: "/tools" },
          { name: "Call Center QA ROI Calculator", path: "/tools/call-qa-roi-calculator" },
        ])}
      />

      {/* Ambient Header */}
      <section className="relative pt-24 sm:pt-28 pb-12 bg-gradient-to-b from-[#f5f8ff] via-white to-white border-b border-gray-100">
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            backgroundImage: "radial-gradient(rgba(79, 70, 229, 0.11) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative z-10 page-bleed max-w-6xl mx-auto">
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
            <span className="text-primary-700 font-semibold">Call Center QA ROI Calculator</span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-primary-200 text-xs font-bold text-primary-700 shadow-xs mb-3">
                <Calculator className="w-3.5 h-3.5" />
                Free CFO-Ready Cost Model · Zero Signup
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-5xl text-gray-900 tracking-tight leading-[1.08]">
                Call Center QA Cost &amp; <span className="text-gradient">Blindspot Calculator</span>
              </h1>
              <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
                Quantify your annual manual QA payroll, effective cost per audited call, unaudited call blindspot, and editable risk assumptions with full formula transparency.
              </p>
            </div>

            <div className="inline-flex rounded-full bg-white p-1 border border-gray-200 shadow-xs">
              {(["INR", "USD"] as Currency[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    currency === c
                      ? "bg-slate-900 text-white shadow-xs"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {c === "INR" ? "₹ INR" : "$ USD"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Calculator Studio */}
      <section className="py-12">
        <div className="page-bleed max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Clean Sliders Panel */}
          <div className="lg:col-span-5 rounded-3xl border border-gray-200/90 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-primary-600">
                Step 1 · Your Floor Inputs
              </span>
              <h2 className="font-display font-bold text-xl text-gray-900 mt-0.5">
                Contact Center Parameters
              </h2>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-2">
                <label htmlFor="monthly-calls" className="text-sm font-semibold text-gray-800">
                  Monthly Call Volume
                </label>
                <span className="font-mono text-sm font-bold text-primary-700">
                  {monthlyCalls.toLocaleString()} calls
                </span>
              </div>
              <input
                id="monthly-calls"
                type="range"
                min={5000}
                max={500000}
                step={5000}
                value={monthlyCalls}
                onChange={(e) => setMonthlyCalls(Number(e.target.value))}
                className="w-full accent-primary-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-2">
                <label htmlFor="avg-duration" className="text-sm font-semibold text-gray-800">
                  Average Call Duration
                </label>
                <span className="font-mono text-sm font-bold text-primary-700">
                  {avgDurationMin} mins
                </span>
              </div>
              <input
                id="avg-duration"
                type="range"
                min={2}
                max={20}
                step={1}
                value={avgDurationMin}
                onChange={(e) => setAvgDurationMin(Number(e.target.value))}
                className="w-full accent-primary-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-2">
                <label htmlFor="sample-pct" className="text-sm font-semibold text-gray-800">
                  Current Manual QA Sample Rate
                </label>
                <span className="font-mono text-sm font-bold text-amber-600">{samplePct}%</span>
              </div>
              <input
                id="sample-pct"
                type="range"
                min={1}
                max={15}
                step={1}
                value={samplePct}
                onChange={(e) => setSamplePct(Number(e.target.value))}
                className="w-full accent-primary-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-2">
                <label htmlFor="qa-team" className="text-sm font-semibold text-gray-800">
                  Dedicated QA Analysts
                </label>
                <span className="font-mono text-sm font-bold text-primary-700">
                  {qaTeamSize} analysts
                </span>
              </div>
              <input
                id="qa-team"
                type="range"
                min={1}
                max={100}
                step={1}
                value={qaTeamSize}
                onChange={(e) => setQaTeamSize(Number(e.target.value))}
                className="w-full accent-primary-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-2">
                <label htmlFor="qa-salary" className="text-sm font-semibold text-gray-800">
                  Avg. Monthly Cost per QA Analyst
                </label>
                <span className="font-mono text-sm font-bold text-primary-700">
                  {formatMoney(qaSalaryMonthlyInr, currency)}/mo
                </span>
              </div>
              <input
                id="qa-salary"
                type="range"
                min={20000}
                max={150000}
                step={5000}
                value={qaSalaryMonthlyInr}
                onChange={(e) => setQaSalaryMonthlyInr(Number(e.target.value))}
                className="w-full accent-primary-600 cursor-pointer"
              />
            </div>

            {/* Editable Illustrative Assumptions Drawer */}
            <div className="pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setShowAssumptions((v) => !v)}
                className="w-full flex items-center justify-between text-xs font-bold text-gray-700 hover:text-primary-700 transition-colors"
              >
                <span className="inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-primary-600" />
                  Customize Illustrative Assumptions
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${showAssumptions ? "rotate-180" : ""}`}
                />
              </button>

              {showAssumptions && (
                <div className="mt-4 space-y-4 rounded-2xl bg-slate-50 p-4 border border-gray-200/80">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-gray-700">Manual Listening Multiplier</span>
                      <span className="font-mono font-bold text-primary-700">{listeningMultiplier}x</span>
                    </div>
                    <input
                      type="range"
                      min={1.2}
                      max={2.5}
                      step={0.1}
                      value={listeningMultiplier}
                      onChange={(e) => setListeningMultiplier(Number(e.target.value))}
                      className="w-full accent-primary-600"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-gray-700">Illustrative Risk Rate (% of unreviewed)</span>
                      <span className="font-mono font-bold text-primary-700">{riskRatePct}%</span>
                    </div>
                    <input
                      type="range"
                      min={0.1}
                      max={2.0}
                      step={0.1}
                      value={riskRatePct}
                      onChange={(e) => setRiskRatePct(Number(e.target.value))}
                      className="w-full accent-primary-600"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-gray-700">Avg. Cost per Missed Escalation</span>
                      <span className="font-mono font-bold text-primary-700">
                        {formatMoney(costPerIncidentInr, currency)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={500}
                      max={10000}
                      step={250}
                      value={costPerIncidentInr}
                      onChange={(e) => setCostPerIncidentInr(Number(e.target.value))}
                      className="w-full accent-primary-600"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-gray-700">Estimated QA Listening Time Reclaimed</span>
                      <span className="font-mono font-bold text-primary-700">{timeReclaimedPct}%</span>
                    </div>
                    <input
                      type="range"
                      min={40}
                      max={90}
                      step={5}
                      value={timeReclaimedPct}
                      onChange={(e) => setTimeReclaimedPct(Number(e.target.value))}
                      className="w-full accent-primary-600"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Executive Dark Visualizer + KPI Strip */}
          <div className="lg:col-span-7 space-y-5">
            {/* Dark Radial Blindspot Spotlight */}
            <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-[#0e1735] to-slate-950 p-6 sm:p-8 text-white shadow-xl overflow-hidden">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-rose-500/20 blur-3xl rounded-full pointer-events-none" />
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-6">
                {/* Animated SVG Radial Gauge */}
                <div className="relative w-32 h-32 shrink-0 mx-auto sm:mx-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
                    <circle
                      cx="64"
                      cy="64"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="12"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r={radius}
                      fill="none"
                      stroke="url(#blindspotGrad)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={circumference - blindspotStroke}
                      className="transition-all duration-500"
                    />
                    <defs>
                      <linearGradient id="blindspotGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#fb7185" />
                        <stop offset="100%" stopColor="#f59e0b" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display font-bold text-2xl text-white">
                      {metrics.blindspotPct}%
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-rose-300">
                      Unaudited
                    </span>
                  </div>
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-rose-300 mb-2">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Direct Input Calculation · Blindspot
                  </div>
                  <div className="font-display font-bold text-3xl sm:text-4xl text-white">
                    {metrics.unauditedAnnual.toLocaleString()}
                  </div>
                  <p className="text-sm text-slate-300 mt-1">
                    customer calls per year never reviewed ({metrics.auditedMonthly.toLocaleString()}/mo audited vs. {metrics.unauditedMonthly.toLocaleString()}/mo unreviewed)
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Clean KPI Cards (Distinguishing Direct Math vs Illustrative Model) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between text-xs font-semibold text-gray-500 mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-primary-600" />
                    Annual Manual QA Spend
                  </span>
                  <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                    Direct Math
                  </span>
                </div>
                <div className="font-display font-bold text-2xl sm:text-3xl text-gray-900">
                  {formatMoney(metrics.annualQaPayrollInr, currency)}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {formatMoney(metrics.costPerAuditedCallInr, currency)} effective payroll cost per manually graded call
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between text-xs font-semibold text-gray-500 mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-sky-600" />
                    QA Hours Reclaimed / Mo
                  </span>
                  <span className="text-[10px] font-mono bg-sky-50 text-sky-700 px-2 py-0.5 rounded">
                    Illustrative
                  </span>
                </div>
                <div className="font-display font-bold text-2xl sm:text-3xl text-gray-900">
                  {metrics.hoursSavedMonthly.toLocaleString()} hrs
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {timeReclaimedPct}% of {metrics.manualHoursMonthly.toLocaleString()} hrs/mo manual review time
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between text-xs font-semibold text-gray-500 mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-amber-600" />
                    Illustrative Risk Exposure / Yr
                  </span>
                  <span className="text-[10px] font-mono bg-amber-50 text-amber-700 px-2 py-0.5 rounded">
                    Editable Model
                  </span>
                </div>
                <div className="font-display font-bold text-2xl sm:text-3xl text-gray-900">
                  {formatMoney(metrics.estimatedRiskAnnualInr, currency)}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  ~{metrics.riskCallsMonthly.toLocaleString()} calls/mo at {riskRatePct}% assumption x {formatMoney(costPerIncidentInr, currency)}
                </p>
              </div>

              <div className="rounded-2xl border border-primary-200 bg-gradient-to-br from-primary-50/60 to-sky-50/40 p-5 shadow-2xs">
                <div className="flex items-center justify-between text-xs font-semibold text-primary-700 mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-primary-600" />
                    Coverage Multiplier
                  </span>
                  <span className="text-[10px] font-mono bg-white text-primary-700 px-2 py-0.5 rounded border border-primary-200">
                    Direct Math
                  </span>
                </div>
                <div className="font-display font-bold text-2xl sm:text-3xl text-primary-700">
                  {metrics.coverageMultiplier}× Coverage
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  Moving from {samplePct}% sampling to 100% automated QA visibility
                </p>
              </div>
            </div>

            {/* Action & Export Bar */}
            <div className="rounded-2xl border border-gray-200 bg-slate-50/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-700 hover:border-primary-300 hover:text-primary-700 transition-colors shadow-2xs"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied for CFO / Slack</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy CFO Summary</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-700 hover:border-primary-300 hover:text-primary-700 transition-colors shadow-2xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download CSV
                </button>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm transition-colors"
              >
                Benchmark on 10 Real Calls
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Methodology Section (CFO Auditability) */}
      <section className="py-12 bg-slate-50/70 border-y border-gray-100">
        <div className="page-bleed max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-primary-600 mb-2">
            <Info className="w-4 h-4" />
            Transparent Methodology
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight mb-6">
            How This Calculator Works (User Inputs vs. Illustrative Assumptions)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-gray-200/90 p-6">
              <h3 className="font-display font-bold text-base text-gray-900 mb-3">
                1. Direct Calculations (Strictly From Your Inputs)
              </h3>
              <ul className="space-y-2.5 text-sm text-gray-600 leading-relaxed">
                <li>
                  <strong className="text-gray-900">Annual Manual QA Spend:</strong> {qaTeamSize} analysts × {formatMoney(qaSalaryMonthlyInr, currency)}/mo × 12 = <strong className="text-gray-900">{formatMoney(metrics.annualQaPayrollInr, currency)}</strong>.
                </li>
                <li>
                  <strong className="text-gray-900">Cost per Audited Call:</strong> Monthly QA payroll ({formatMoney(metrics.monthlyQaPayrollInr, currency)}) ÷ {metrics.auditedMonthly.toLocaleString()} audited calls/mo = <strong className="text-gray-900">{formatMoney(metrics.costPerAuditedCallInr, currency)}</strong>.
                </li>
                <li>
                  <strong className="text-gray-900">Annual Unaudited Calls:</strong> {monthlyCalls.toLocaleString()} calls × (100% - {samplePct}%) × 12 = <strong className="text-gray-900">{metrics.unauditedAnnual.toLocaleString()} calls</strong>.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-gray-200/90 p-6">
              <h3 className="font-display font-bold text-base text-gray-900 mb-3">
                2. Illustrative Assumptions (Editable in Left Panel)
              </h3>
              <ul className="space-y-2.5 text-sm text-gray-600 leading-relaxed">
                <li>
                  <strong className="text-gray-900">Manual Listening Hours:</strong> {metrics.auditedMonthly.toLocaleString()} calls × {avgDurationMin} min × {listeningMultiplier}x review multiplier ÷ 60 = <strong className="text-gray-900">{metrics.manualHoursMonthly.toLocaleString()} hrs/mo</strong>.
                </li>
                <li>
                  <strong className="text-gray-900">Estimated Risk Exposure:</strong> {metrics.unauditedMonthly.toLocaleString()} unreviewed calls/mo × {riskRatePct}% illustrative incident rate × 12 months × {formatMoney(costPerIncidentInr, currency)} = <strong className="text-gray-900">{formatMoney(metrics.estimatedRiskAnnualInr, currency)}/yr</strong>.
                </li>
                <li>
                  <strong className="text-gray-900">Note:</strong> Risk exposure and reclaimed hours are planning estimates, not guaranteed contractual outcomes. Customize them above to match your internal finance model.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12">
        <div className="page-bleed max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-2xl text-gray-900 mb-6 text-center">
            Frequently Asked Questions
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
