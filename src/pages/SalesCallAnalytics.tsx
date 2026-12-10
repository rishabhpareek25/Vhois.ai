import SolutionLandingPage, {
  type SolutionPageConfig,
} from "../components/solutions/SolutionLandingPage";

const CONFIG: SolutionPageConfig = {
  path: "/sales-call-analytics",
  breadcrumbName: "Sales Call Analytics",
  seoTitle: "Sales Call Analytics Software & Revenue Intelligence | VhoisAI",
  seoDescription:
    "Analyze 100% of sales calls with AI. VhoisAI sales call analytics detects buying signals, pricing objections, missed follow-ups, and rep coaching moments.",
  serviceType: "Sales Call Analytics & Sales Performance Intelligence",
  eyebrow: "Sales Call Analytics Software",
  h1Lead: "AI Sales Call Analytics that uncovers",
  h1Highlight: "every revenue signal.",
  heroSummary:
    "Stop forecasting from incomplete CRM notes. VhoisAI analyzes 100% of your sales calls, discovery meetings, and in-person negotiations across English, Hindi, and Hinglish, revealing buying intent, pricing objections, missed follow-ups, and winning rep behaviors automatically.",
  heroSignals: [
    "100% Sales Call Coverage",
    "Buying Signal & Objection Tracking",
    "Missed Follow-Up Detection",
    "Hinglish & English Accuracy",
  ],
  problemHeading: "Your sales team is losing winnable deals in conversations nobody reviews",
  problemIntro:
    "When account executives and inside sales teams run hundreds of calls every week, sales managers can listen to fewer than 2%. Critical pipeline leaks stay hidden until the quarter closes.",
  problemBullets: [
    "Missed buying signals and late-stage urgency cues buried in 40-minute discovery calls.",
    "Sales representatives failing to follow up on promised proposals, SLAs, or security reviews.",
    "Pricing and competitor objections handled inconsistently across your sales floor.",
    "Long new-hire ramp times because top performers' Hinglish and English playbooks stay uncaptured.",
  ],
  capabilitiesHeading: "Everything revenue leaders need from sales call analytics software",
  capabilities: [
    {
      num: "01",
      title: "Buying Signal Detection",
      description:
        "Surface timeline commitments, budget discussions, stakeholder involvement, and expansion cues automatically across every call.",
    },
    {
      num: "02",
      title: "Objection & Competitor Tracking",
      description:
        "Track every mention of competitors, pricing pushback, and procurement blockers so leadership sees why deals really win or stall.",
    },
    {
      num: "03",
      title: "Missed Follow-Up Alerts",
      description:
        "Automatically flag unfulfilled rep promises, open action items, and stalled opportunities before buyers go cold.",
    },
    {
      num: "04",
      title: "Rep Performance Scorecards",
      description:
        "Benchmark talk-to-listen ratios, discovery depth, script adherence, and next-step discipline objectively across every rep.",
    },
    {
      num: "05",
      title: "AI-Powered Sales Coaching",
      description:
        "Turn top performers' best objection handling moments into searchable playlists that cut new sales rep ramp time dramatically.",
    },
    {
      num: "06",
      title: "Zero-Touch CRM Summaries",
      description:
        "Generate structured call recaps, stakeholder context, and next actions so reps spend their hours selling, not typing notes.",
    },
  ],
  stepsHeading: "How VhoisAI turns raw sales calls into predictable revenue execution",
  steps: [
    {
      step: "Step 01 · Capture",
      title: "Connect calls, Zoom/Teams & rooms",
      description:
        "Bring your cloud dialers, virtual sales meetings, and physical client discussions into one unified workspace without rip-and-replace.",
    },
    {
      step: "Step 02 · Analyze",
      title: "Extract speaker-attributed signals",
      description:
        "Separate overlapping voices cleanly across English, Hindi, and Hinglish to identify intent, objections, competitor mentions, and commitments.",
    },
    {
      step: "Step 03 · Coach & Close",
      title: "Scale what top closers do",
      description:
        "Equip sales managers with objective scorecards, deal risk alerts, and timestamped coaching clips tied directly to pipeline outcomes.",
    },
  ],
  comparisonHeading: "Move beyond meeting notes to true sales performance intelligence",
  comparisonSubheading:
    "Generic note-takers dump transcripts into folders. VhoisAI delivers structured revenue visibility across every language and channel.",
  legacyColumnLabel: "Basic Meeting Bots & Manual Notes",
  vhoisColumnLabel: "VhoisAI Sales Call Analytics",
  comparisonRows: [
    {
      dimension: "Output for sales leaders",
      legacy: "Unstructured transcripts nobody reads",
      vhois: "Buying signals, objection trends & rep scorecards",
    },
    {
      dimension: "Multilingual & Hinglish deals",
      legacy: "English-only; breaks during code-switching",
      vhois: "Native Hindi, Hinglish, English & regional accuracy",
    },
    {
      dimension: "Follow-up discipline",
      legacy: "Relies on reps manually updating CRM tasks",
      vhois: "Automatic missed follow-up & commitment detection",
    },
    {
      dimension: "Channel coverage",
      legacy: "Virtual video meetings only",
      vhois: "Cloud telephony, Zoom/Teams/Meet & physical rooms",
    },
  ],
  faqs: [
    {
      question: "What is sales call analytics software?",
      answer:
        "Sales call analytics software uses conversation intelligence AI to automatically record, speaker-attribute, and evaluate 100% of sales calls, surfacing buying intent, pricing objections, competitor mentions, rep talk ratios, and coaching insights.",
    },
    {
      question: "How is VhoisAI different from Western tools like Gong for Indian sales teams?",
      answer:
        "Western tools are built primarily for clean US English Zoom calls. VhoisAI is engineered for Indian and APAC B2B reality, handling natural Hinglish code-switching, telephony dialers, noisy sales floors, and offline executive meetings alongside virtual calls.",
    },
    {
      question: "Can VhoisAI detect missed follow-ups and deal risks automatically?",
      answer:
        "Yes. VhoisAI identifies verbal commitments made during calls, tracks whether pricing or technical objections were resolved, and flags deals requiring manager intervention.",
    },
  ],
  relatedLinks: [
    {
      tag: "Buyer Guide",
      label: "Top Gong Alternatives for Indian & APAC Enterprises (2026)",
      href: "/blog/gong-alternatives-for-indian-enterprises-2026",
    },
    {
      tag: "Sales Playbook",
      label: "Multilingual Sales Coaching Playbook Across Hindi, Hinglish & English",
      href: "/blog/multilingual-sales-coaching-playbook-hinglish-b2b-teams",
    },
    {
      tag: "Related Solution",
      label: "AI Call Monitoring & 100% Automated Call QA Software",
      href: "/ai-call-monitoring",
    },
  ],
  ctaHeadline: "See what your sales calls are really telling you",
  ctaSubcopy:
    "Bring 5 real English or Hinglish sales recordings and watch VhoisAI surface buying signals, objections, and coaching scorecards live.",
};

export default function SalesCallAnalytics() {
  return <SolutionLandingPage config={CONFIG} />;
}
