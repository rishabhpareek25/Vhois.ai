import SolutionLandingPage, {
  type SolutionPageConfig,
} from "../components/solutions/SolutionLandingPage";

const CONFIG: SolutionPageConfig = {
  path: "/indian-language-speech-analytics",
  breadcrumbName: "Indian Language Speech Analytics",
  seoTitle: "Indian Language & Hinglish Speech Analytics Software | VhoisAI",
  seoDescription:
    "Purpose-built Indian language speech analytics and Hinglish conversation intelligence. Handle mid-sentence code-switching, noisy call floors, and BFSI compliance cleanly.",
  serviceType: "Indian Language & Multilingual Speech Analytics Software",
  eyebrow: "Indian Language & Hinglish Speech Analytics",
  h1Lead: "Speech analytics engineered for",
  h1Highlight: "real Indian conversations.",
  heroSummary:
    "Western speech tools collapse the moment an Indian buyer switches mid-sentence between English, Hindi, and regional expressions on a noisy phone line. VhoisAI is built from day one for natural code-switching, Indian accents, overlapping speech, and India-first enterprise data residency.",
  heroSignals: [
    "Native Hinglish Code-Switching",
    "Diarization-First Speaker Attribution",
    "Noisy Call-Floor Resilience",
    "India Data Residency & DPDP Ready",
  ],
  problemHeading: "Why Western speech analytics breaks on Indian enterprise calls",
  problemIntro:
    "In Indian banking, insurance, fintech, healthcare, and B2B sales, customers never speak clean studio American English. Global tools miss half the business context inside every interaction.",
  problemBullets: [
    "Mid-sentence Hinglish switches ('processing fee kitna lagega?') get garbled into unusable text.",
    "Rapid interruptions and overlapping voices merge customer objections into the agent's transcript.",
    "Call-floor chatter, traffic horns, and branch lobby echo trigger massive keyword false positives.",
    "US/EU-only multi-tenant cloud storage creates friction for Indian CISOs, RBI rules, and DPDP Act governance.",
  ],
  capabilitiesHeading: "Multilingual conversation intelligence built for India and global teams",
  capabilities: [
    {
      num: "01",
      title: "Natural Hinglish & Regional Fluency",
      description:
        "Accurately capture mixed Hindi-English business conversations and Indian regional speech without forcing callers to stick to one language.",
    },
    {
      num: "02",
      title: "Diarization-First Attribution",
      description:
        "Separate overlapping voices cleanly so every compliance disclosure, verbal consent, and pricing commitment stays tied to the exact speaker.",
    },
    {
      num: "03",
      title: "Noisy Environment Resilience",
      description:
        "Maintain crisp accuracy across high-density contact center floors, mobile field sales calls, and busy bank branch counters.",
    },
    {
      num: "04",
      title: "BFSI & DPDP Governance",
      description:
        "Support India-first data residency, single-tenant isolation, role-based access controls, and verifiable consent audit trails.",
    },
    {
      num: "05",
      title: "Offline Branch & Boardroom Capture",
      description:
        "Extend multilingual intelligence beyond phone and Zoom into physical meeting rooms, advisory desks, and field visits.",
    },
    {
      num: "06",
      title: "Cross-Language Executive Reporting",
      description:
        "Roll up insights from Hindi, Hinglish, English, and regional calls into unified English executive dashboards and QA scorecards.",
    },
  ],
  stepsHeading: "How VhoisAI turns noisy multilingual audio into audit-ready intelligence",
  steps: [
    {
      step: "Step 01 · Capture Everywhere",
      title: "Phone, video & in-person audio",
      description:
        "Ingest calls from Indian cloud telephony, virtual meetings, or branch room microphones with built-in background noise suppression.",
    },
    {
      step: "Step 02 · Attribute & Understand",
      title: "Preserve speaker & code-switched intent",
      description:
        "Keep simultaneous interruptions separated by speaker and capture Hinglish financial, technical, and commercial terminology accurately.",
    },
    {
      step: "Step 03 · Govern & Act",
      title: "Audit, coach & stay compliant",
      description:
        "Deliver timestamped compliance proof, automated QA scores, and CRM insights inside a governed, India-first environment.",
    },
  ],
  comparisonHeading: "Global English-only tools vs. VhoisAI Indian language speech analytics",
  comparisonSubheading:
    "Benchmark on real noisy Hinglish recordings, not pre-recorded Western English demos.",
  legacyColumnLabel: "Western-First Speech Tools",
  vhoisColumnLabel: "VhoisAI Multilingual Platform",
  comparisonRows: [
    {
      dimension: "Hinglish code-switching",
      legacy: "Drops or mistranscribes mixed Hindi-English sentences",
      vhois: "Native mid-sentence code-switching comprehension",
    },
    {
      dimension: "Overlapping Indian calls",
      legacy: "Merges interruptions and misattributes speakers",
      vhois: "Diarization-first separation with timestamped attribution",
    },
    {
      dimension: "Offline branches & rooms",
      legacy: "Virtual video meetings only",
      vhois: "Unified online calls, meetings & physical rooms",
    },
    {
      dimension: "India data residency",
      legacy: "US/EU multi-tenant defaults",
      vhois: "India-first & single-tenant enterprise options",
    },
  ],
  faqs: [
    {
      question: "Why do global speech analytics tools struggle with Hinglish calls?",
      answer:
        "Most global tools are trained on monolingual Western English. When Indian callers mix English product terms with Hindi grammar and regional phrasing inside a noisy call, standard models lose accuracy and break downstream QA and compliance checks.",
    },
    {
      question: "Does VhoisAI support India data residency and DPDP Act compliance workflows?",
      answer:
        "Yes. VhoisAI supports India-first data residency, single-tenant isolation, role-based access controls, encryption in transit and at rest, and 100% automated consent and disclosure auditing.",
    },
    {
      question: "Can leadership view unified analytics across regional teams?",
      answer:
        "Yes. Regardless of whether a conversation happens in English, Hindi, Hinglish, or regional languages, VhoisAI rolls up QA scores, compliance flags, and deal signals into unified executive dashboards.",
    },
  ],
  relatedLinks: [
    {
      tag: "Compliance Guide",
      label: "BFSI Call Compliance & Hinglish Speech Intelligence in India",
      href: "/blog/bfsi-call-compliance-and-hinglish-speech-intelligence-india",
    },
    {
      tag: "2026 Checklist",
      label: "DPDP Act & Call Recording Compliance Checklist for Indian Enterprises",
      href: "/blog/dpdp-act-call-recording-compliance-checklist-indian-enterprises",
    },
    {
      tag: "Deep Dive",
      label: "Why Diarization-First Is the Gold Standard for Overlapping Indian Calls",
      href: "/blog/why-diarization-first-is-the-gold-standard-for-indian-calls",
    },
  ],
  ctaHeadline: "Benchmark VhoisAI on your real Hinglish & regional audio",
  ctaSubcopy:
    "Test your hardest call-floor or branch recordings and see the difference purpose-built Indian language speech analytics makes.",
};

export default function IndianLanguageSpeechAnalytics() {
  return <SolutionLandingPage config={CONFIG} />;
}
