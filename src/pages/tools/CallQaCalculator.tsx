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
  ShieldAlert,
  Sparkles,
  TrendingUp,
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

const FAQS: FaqItem[] = [
  {
    question: "How is manual call center QA cost calculated?",
    answer:
      "Manual QA cost combines QA analyst salaries, the average time required to listen to and grade each recording (typically 1.8x the call duration including scorecard entry), and the hidden operational cost of unreviewed calls where compliance slips or customer churn goes undetected.",
  },
  {
    question: "What percentage of calls do most Indian contact centers audit manually?",
    answer:
      "Most contact centers and BPOs manually audit only 1% to 2% of total call volume, leaving 98% to 99% of customer interactions completely unexamined.",
  },
  {
    question: "How does moving to 100% AI call QA improve ROI?",
    answer:
      "Automated AI call monitoring scores 100% of inbound and outbound calls across English, Hindi, Hinglish, and regional languages, freeing QA leaders from routine listening so they can focus on high-risk compliance escalations and targeted agent coaching.",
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
    "Calculate the real cost of manual call auditing, your unaudited call blindspot, and ROI of moving from 2% sampling to 100% automated AI call QA.",
    { exactTitle: true, canonicalPath: "/tools/call-qa-roi-calculator" }
  );

  const [currency, setCurrency] = useState<Currency>("INR");
  const [monthlyCalls, setMonthlyCalls] = useState(50000);
  const [avgDurationMin, setAvgDurationMin] = useState(6);
  const [samplePct, setSamplePct] = useState(2);
  const [qaTeamSize, setQaTeamSize] = useState(8);
  const [qaSalaryMonthlyInr, setQaSalaryMonthlyInr] = useState(45000);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const metrics = useMemo(() => {
    const auditedMonthly = Math.round((monthlyCalls * samplePct) / 100);
    const unauditedMonthly = Math.max(0, monthlyCalls - auditedMonthly);
    const unauditedAnnual = unauditedMonthly * 12;
    const blindspotPct = Math.max(0, 100 - samplePct);

    // 1.8x multiplier accounts for listening, pausing, and filling spreadsheets
    const manualHoursMonthly = Math.round((auditedMonthly * avgDurationMin * 1.8) / 60);
    const annualQaPayrollInr = qaTeamSize * qaSalaryMonthlyInr * 12;
    const costPerAuditedCallInr =
      auditedMonthly > 0 ? Math.round((qaTeamSize * qaSalaryMonthlyInr) / auditedMonthly) : 0;

    // Conservative industry estimate: ~0.4% of unreviewed calls contain avoidable escalation/churn/compliance leakage
    const riskCallsMonthly = Math.round(unauditedMonthly * 0.004);
    const estimatedRiskAnnualInr = riskCallsMonthly * 12 * 1800;

    const hoursSavedMonthly = Math.round(manualHoursMonthly * 0.78);
    const coverageMultiplier = samplePct > 0 ? Math.round(100 / samplePct) : 100;

    return {
      auditedMonthly,
      unauditedMonthly,
      unauditedAnnual,
      blindspotPct,
      manualHoursMonthly,
      annualQaPayrollInr,
      costPerAuditedCallInr,
      riskCallsMonthly,
      estimatedRiskAnnualInr,
      hoursSavedMonthly,
      coverageMultiplier,
    };
  }, [monthlyCalls, avgDurationMin, samplePct, qaTeamSize, qaSalaryMonthlyInr]);

  const buildSummaryText = () =>
    [
      "VhoisAI Call Center QA Blindspot & ROI Estimate",
      `Monthly Call Volume: ${monthlyCalls.toLocaleString()} calls (avg ${avgDurationMin} min)`,
      `Current Manual QA Sampling: ${samplePct}% (${metrics.auditedMonthly.toLocaleString()} calls/mo audited)`,
      `Unaudited Call Blindspot: ${metrics.blindspotPct}% (${metrics.unauditedAnnual.toLocaleString()} calls/year unreviewed)`,
      `Current Annual QA Payroll: ${formatMoney(metrics.annualQaPayrollInr, currency)} (${qaTeamSize} analysts)`,
      `Effective Cost per Manually Audited Call: ${formatMoney(metrics.costPerAuditedCallInr, currency)}`,
      `Estimated Annual Risk Exposed in Unreviewed Calls: ${formatMoney(metrics.estimatedRiskAnnualInr, currency)}`,
      `With 100% AI Call QA: ${metrics.coverageMultiplier}x coverage increase & ~${metrics.hoursSavedMonthly.toLocaleString()} QA hours/month reclaimed`,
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
      ["Metric", "Value"],
      ["Monthly Call Volume", String(monthlyCalls)],
      ["Average Call Duration (min)", String(avgDurationMin)],
      ["Current Manual QA Sample Rate (%)", `${samplePct}%`],
      ["Unaudited Blindspot (%)", `${metrics.blindspotPct}%`],
      ["Annual Unaudited Calls", String(metrics.unauditedAnnual)],
      ["QA Team Size", String(qaTeamSize)],
      ["Annual Manual QA Payroll", formatMoney(metrics.annualQaPayrollInr, currency)],
      ["Cost per Manually Audited Call", formatMoney(metrics.costPerAuditedCallInr, currency)],
      ["Manual QA Listening Hours / Month", String(metrics.manualHoursMonthly)],
      ["Estimated QA Hours Reclaimed / Month (AI QA)", String(metrics.hoursSavedMonthly)],
      ["Coverage Lift with 100% AI QA", `${metrics.coverageMultiplier}x`],
      ["Estimated Annual Unreviewed Risk Exposure", formatMoney(metrics.estimatedRiskAnnualInr, currency)],
    ];
    const csv = rows.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vhoisai-call-qa-roi-estimate.csv";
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
    description:
      "Free interactive calculator to measure manual call auditing cost, unaudited call blindspot, and ROI of 100% AI call quality assurance.",
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <JsonLd data={toolJsonLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Free Tools", path: "/tools" },
          { name: "Call Center QA ROI Calculator", path: "/tools/call-qa-roi-calculator" },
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
            <span className="text-primary-700 font-semibold">Call Center QA ROI Calculator</span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-xs font-bold text-primary-700 mb-3">
                <Calculator className="w-3.5 h-3.5" />
                Free Interactive Tool · No Signup Required
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-5xl text-gray-900 tracking-tight leading-tight">
                Call Center QA Cost &amp; <span className="text-gradient">Blindspot Calculator</span>
              </h1>
              <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
                Quantify how many customer calls go unreviewed every year, what each manual audit really costs, and the ROI of moving to 100% automated AI call quality assurance.
              </p>
            </div>

            <div className="inline-flex rounded-full bg-gray-100 p-1 border border-gray-200 self-start">
              {(["INR", "USD"] as Currency[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    currency === c
                      ? "bg-white text-primary-700 shadow-xs"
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

      {/* Interactive Calculator Workspace */}
      <section className="py-10 sm:py-12">
        <div className="page-bleed max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Sliders */}
          <div className="lg:col-span-5 rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <h2 className="font-display font-bold text-xl text-gray-900">
                Your Contact Center Inputs
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Adjust sliders to match your current sales, support, or collections floor.
              </p>
            </div>

            {/* Monthly Calls */}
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
              <div className="flex justify-between text-[11px] font-mono text-gray-400 mt-1">
                <span>5K</span>
                <span>250K</span>
                <span>500K</span>
              </div>
            </div>

            {/* Avg Call Duration */}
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
              <div className="flex justify-between text-[11px] font-mono text-gray-400 mt-1">
                <span>2 min</span>
                <span>10 min</span>
                <span>20 min</span>
              </div>
            </div>

            {/* Current QA Sample Rate */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <label htmlFor="sample-pct" className="text-sm font-semibold text-gray-800">
                  Current Manual QA Audit Rate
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
              <div className="flex justify-between text-[11px] font-mono text-gray-400 mt-1">
                <span>1%</span>
                <span>5%</span>
                <span>15%</span>
              </div>
            </div>

            {/* QA Team Size */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <label htmlFor="qa-team" className="text-sm font-semibold text-gray-800">
                  Dedicated QA Analysts / Reviewers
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

            {/* Avg Monthly Cost per QA */}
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
          </div>

          {/* Right: Live Results Dashboard */}
          <div className="lg:col-span-7 space-y-5">
            {/* Blindspot Alert Banner */}
            <div className="rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50/70 via-white to-amber-50/40 p-6 sm:p-7 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-rose-700">
                  <AlertTriangle className="w-4 h-4" />
                  Your Unaudited QA Blindspot
                </span>
                <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-mono font-bold">
                  {metrics.blindspotPct}% Unreviewed
                </span>
              </div>

              <div className="font-display font-bold text-3xl sm:text-4xl text-gray-900">
                {metrics.unauditedAnnual.toLocaleString()}{" "}
                <span className="text-lg sm:text-xl font-medium text-gray-500">
                  calls / year never audited
                </span>
              </div>

              <div className="mt-4 h-3 w-full rounded-full bg-rose-100 overflow-hidden flex">
                <div
                  className="h-full bg-primary-600 transition-all duration-300"
                  style={{ width: `${Math.min(100, samplePct)}%` }}
                  title={`Audited: ${samplePct}%`}
                />
              </div>
              <div className="mt-2 flex justify-between text-xs font-medium text-gray-600">
                <span>Audited manually: {metrics.auditedMonthly.toLocaleString()}/mo ({samplePct}%)</span>
                <span>Blindspot: {metrics.unauditedMonthly.toLocaleString()}/mo ({metrics.blindspotPct}%)</span>
              </div>
            </div>

            {/* 4 Key KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-2">
                  <TrendingUp className="w-4 h-4 text-primary-600" />
                  Annual Manual QA Spend
                </div>
                <div className="font-display font-bold text-2xl sm:text-3xl text-gray-900">
                  {formatMoney(metrics.annualQaPayrollInr, currency)}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  ~{formatMoney(metrics.costPerAuditedCallInr, currency)} spent per manually graded call
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-2">
                  <Clock className="w-4 h-4 text-sky-600" />
                  QA Hours Reclaimed / Month
                </div>
                <div className="font-display font-bold text-2xl sm:text-3xl text-gray-900">
                  {metrics.hoursSavedMonthly.toLocaleString()} hrs
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Out of {metrics.manualHoursMonthly.toLocaleString()} hrs/mo manual listening overhead
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-2">
                  <ShieldAlert className="w-4 h-4 text-amber-600" />
                  Unreviewed Risk Exposure / Year
                </div>
                <div className="font-display font-bold text-2xl sm:text-3xl text-gray-900">
                  {formatMoney(metrics.estimatedRiskAnnualInr, currency)}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  ~{metrics.riskCallsMonthly.toLocaleString()} high-risk calls/mo hidden in blindspot
                </p>
              </div>

              <div className="rounded-2xl border border-primary-200 bg-primary-50/40 p-5 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold text-primary-700 mb-2">
                  <Sparkles className="w-4 h-4 text-primary-600" />
                  Coverage Lift with VhoisAI
                </div>
                <div className="font-display font-bold text-2xl sm:text-3xl text-primary-700">
                  {metrics.coverageMultiplier}× Coverage
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  Move from {samplePct}% sampling to 100% automated QA across Hinglish &amp; English
                </p>
              </div>
            </div>

            {/* Export & Share Bar */}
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
                      <span>Copy Executive Summary</span>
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
                Validate on 10 Real Calls
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 border-t border-gray-100">
        <div className="page-bleed max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-2xl text-gray-900 mb-6 text-center">
            Frequently Asked Questions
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
