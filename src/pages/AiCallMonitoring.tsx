import SolutionLandingPage, {
  type SolutionPageConfig,
} from "../components/solutions/SolutionLandingPage";

const CONFIG: SolutionPageConfig = {
  path: "/ai-call-monitoring",
  breadcrumbName: "AI Call Monitoring",
  seoTitle: "AI Call Monitoring & Automated Call QA Software | VhoisAI",
  seoDescription:
    "Replace 2% manual sampling with 100% AI call monitoring and automated call quality assurance software. Score every agent call, flag compliance breaches, and cut escalations.",
  serviceType: "AI Call Monitoring & Automated Call Quality Assurance Software",
  eyebrow: "AI Call Monitoring & Call QA Software",
  h1Lead: "AI Call Monitoring that audits",
  h1Highlight: "100% of every call.",
  heroSummary:
    "Manual quality teams can only review 1% to 2% of customer calls, leaving 98% of risk, churn, and coaching opportunities invisible. VhoisAI connects to your existing telephony stack to monitor every inbound, outbound, support, and collections call automatically.",
  heroSignals: [
    "100% Automated Call QA",
    "Real-Time Compliance Alerts",
    "Objective Agent Scorecards",
    "48-Hour Dialer Integration",
  ],
  problemHeading: "The 98% blindspot hidden inside manual call quality assurance",
  problemIntro:
    "Randomly sampling a handful of recordings per agent every week leaves contact center leaders reacting to escalations days or weeks after damage is already done.",
  problemBullets: [
    "Skipped mandatory KYC, fee, or lock-in disclosures discovered only after customer complaints.",
    "Silent customer churn signals and unresolved repeat tickets buried inside unreviewed call queues.",
    "Subjective QA scoring that creates friction between supervisors and frontline agents.",
    "High QA overhead trying to hire bilingual reviewers across Hindi, Hinglish, English, and regional desks.",
  ],
  capabilitiesHeading: "Complete AI call monitoring and call quality assurance in one platform",
  capabilities: [
    {
      num: "01",
      title: "100% Automated QA Scorecards",
      description:
        "Evaluate every call automatically against your custom rubrics, greeting, verification, empathy, script adherence, and resolution.",
    },
    {
      num: "02",
      title: "Compliance & Disclosure Guardrails",
      description:
        "Flag missing regulatory statements, unauthorized promises, or policy deviations immediately with timestamped audio evidence.",
    },
    {
      num: "03",
      title: "Tone & Conduct Monitoring",
      description:
        "Detect escalation spikes, frustration, or aggressive conduct across support and collections floors before complaints reach leadership.",
    },
    {
      num: "04",
      title: "Silent Churn & Escalation Radar",
      description:
        "Identify customers mentioning cancellation, competitor switches, or repeated unresolved issues so retention teams intervene same day.",
    },
    {
      num: "05",
      title: "Agent Performance Intelligence",
      description:
        "Rank team-wide strengths and skill gaps objectively, surfacing the exact 5% of calls where manager coaching creates maximum lift.",
    },
    {
      num: "06",
      title: "Zero-Rip-and-Replace Deployment",
      description:
        "Plug directly into your existing cloud dialers, telephony providers, and CRM workflows without disrupting frontline operations.",
    },
  ],
  stepsHeading: "How contact centers move from 2% sampling to 100% AI call monitoring",
  steps: [
    {
      step: "Step 01 · Connect",
      title: "Ingest calls from your existing stack",
      description:
        "Connect cloud telephony, contact center dialers, or call recordings securely with single-tenant governance and India data residency options.",
    },
    {
      step: "Step 02 · Score",
      title: "Audit every call against your rubric",
      description:
        "Apply custom QA scorecards, compliance checklists, and sentiment analysis automatically across English, Hindi, Hinglish, and regional calls.",
    },
    {
      step: "Step 03 · Resolve & Coach",
      title: "Act on exceptions in minutes",
      description:
        "Supervisors focus on high-priority alerts and targeted agent coaching instead of spending hours manually listening to routine calls.",
    },
  ],
  comparisonHeading: "Manual call QA sampling vs. VhoisAI automated call monitoring",
  comparisonSubheading:
    "Give every QA manager 50× more coverage while making scoring fairer and faster for agents.",
  legacyColumnLabel: "Manual Call Sampling (1%–2%)",
  vhoisColumnLabel: "VhoisAI 100% AI Call Monitoring",
  comparisonRows: [
    {
      dimension: "Audit coverage",
      legacy: "1% to 2% random call sampling",
      vhois: "100% of every inbound and outbound call",
    },
    {
      dimension: "Time to detect risk",
      legacy: "Days or weeks after escalations",
      vhois: "Minutes after call completion",
    },
    {
      dimension: "Scoring consistency",
      legacy: "Varies across individual QA reviewers",
      vhois: "Consistent rubric scoring with timestamped proof",
    },
    {
      dimension: "Multilingual floor coverage",
      legacy: "Requires dedicated bilingual QA headcount per region",
      vhois: "Unified Hindi, Hinglish, English & regional monitoring",
    },
  ],
  faqs: [
    {
      question: "How does AI call monitoring software work?",
      answer:
        "AI call monitoring connects to your telephony or dialer recordings, separates speakers cleanly, analyzes 100% of spoken interactions against your custom QA and compliance rubrics, and alerts supervisors to missed disclosures, escalations, or coaching opportunities.",
    },
    {
      question: "Do we need to replace our current dialer or contact center software?",
      answer:
        "No. VhoisAI integrates alongside your existing cloud telephony, dialer, and CRM systems with zero disruption to agent workflows.",
    },
    {
      question: "Can VhoisAI monitor collections and BFSI compliance calls?",
      answer:
        "Yes. VhoisAI is designed to support BFSI and NBFC teams with multilingual call monitoring and automated quality assurance, helping audit advisory, onboarding, and collections calls for mandatory disclosures, verbal consent, and policy-compliant conduct.",
    },
  ],
  relatedLinks: [
    {
      tag: "Contact Center Guide",
      label: "How Indian Contact Centers Move from 2% Manual Audits to 100% AI Call QA",
      href: "/blog/from-2-percent-to-100-percent-ai-call-qa-indian-contact-centers",
    },
    {
      tag: "Collections & CX",
      label: "How AI Speech Analytics Transforms Collections Empathy & Customer Retention",
      href: "/blog/ai-speech-analytics-for-collections-and-customer-retention-india",
    },
    {
      tag: "Flagship Module",
      label: "Explore VhoisAI Agent Intelligence Platform",
      href: "/agent-intelligence",
    },
  ],
  ctaHeadline: "Audit 100% of your contact center calls starting this week",
  ctaSubcopy:
    "Test VhoisAI on your own QA rubric and real recordings to see missed compliance flags and coaching insights in minutes.",
};

export default function AiCallMonitoring() {
  return <SolutionLandingPage config={CONFIG} />;
}
