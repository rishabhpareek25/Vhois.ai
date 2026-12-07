export type LayerAccent = "slate" | "indigo" | "violet" | "sky" | "emerald";

export interface ExplodedLayer {
  id: string;
  number: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  headline: string;
  summary: string;
  whyItMatters: string;
  metricValue: string;
  metricLabel: string;
  accent: LayerAccent;
}

export const EXPLODED_LAYERS: ExplodedLayer[] = [
  {
    id: "acoustic-shield",
    number: "01",
    shortLabel: "Noise Shield",
    eyebrow: "Layer 01 · Acoustic Isolation",
    title: "Real-world noise disappears before a word is read",
    headline: "Raw chaotic sound enters. Pure human voice survives.",
    summary:
      "Contact-center floor chatter, street traffic, fan hum, and patchy telecom audio are stripped away instantaneously while preserving natural vocal tone, interruptions, and emotional nuance.",
    whyItMatters:
      "Clean input prevents cascading transcription errors in busy Indian call floors and in-person rooms.",
    metricValue: "+24 dB",
    metricLabel: "Voice clarity lift",
    accent: "slate",
  },
  {
    id: "voiceprint-lock",
    number: "02",
    shortLabel: "Voiceprints",
    eyebrow: "Layer 02 · Acoustic Fingerprinting",
    title: "Every voice earns an instant, unique signature",
    headline: "Zero pre-enrollment. Millisecond speaker lock.",
    summary:
      "Each speaker's natural pitch, cadence, and vocal timbre are mapped into a distinct acoustic signature on the fly. Even when people talk over each other or switch rapidly, every voice stays locked to its identity.",
    whyItMatters:
      "Works on every new customer call immediately, with no voice training or prior recordings required.",
    metricValue: "99.2%",
    metricLabel: "Speaker lock accuracy",
    accent: "indigo",
  },
  {
    id: "diarization-prism",
    number: "03",
    shortLabel: "Diarization Split",
    eyebrow: "Layer 03 · Best-Practice Flow",
    title: "Separate voices first, never guess after transcription",
    headline: "Why Diarization-First is the gold standard.",
    summary:
      "Conventional tools flatten a whole call into one messy paragraph and guess who spoke afterward. Vhois splits overlapping audio into parallel, millisecond-accurate speaker swimlanes first, before a single word is transcribed.",
    whyItMatters:
      "Eliminates speaker bleed during interruptions so you always know who promised what.",
    metricValue: "0%",
    metricLabel: "Cross-speaker bleed",
    accent: "violet",
  },
  {
    id: "multilingual-lanes",
    number: "04",
    shortLabel: "Clean Speech",
    eyebrow: "Layer 04 · Code-Switched Transcription",
    title: "Hinglish & regional speech captured inside its true lane",
    headline: "Natural Indian conversations, crystal-clear attribution.",
    summary:
      "Because every voice already travels in its own clean lane, mid-sentence shifts between Hindi, English, and regional languages are captured accurately with exact timestamps and zero cross-talk distortion.",
    whyItMatters:
      "Turns real, unscripted customer calls into readable, searchable records teams actually trust.",
    metricValue: "Auto",
    metricLabel: "HI ↔ EN code-switching",
    accent: "sky",
  },
  {
    id: "action-intelligence",
    number: "05",
    shortLabel: "Business Action",
    eyebrow: "Layer 05 · Revenue, QA & Compliance",
    title: "Separated voices unlock 100% automated intelligence",
    headline: "From raw sound to scored, auditable business truth.",
    summary:
      "When you know exactly what the customer felt versus what the agent promised, every call automatically produces a QA scorecard, compliance verification, talk-ratio coaching, and CRM-ready next steps.",
    whyItMatters:
      "Audit 100% of calls instead of a 2% manual sample, catching churn risks and compliance misses immediately.",
    metricValue: "100%",
    metricLabel: "Automated call audit",
    accent: "emerald",
  },
];

export interface SampleTurn {
  id: string;
  speaker: "Customer" | "Agent" | "Supervisor";
  roleTag: string;
  time: string;
  languageTag: string;
  text: string;
  overlap?: boolean;
  sentiment?: string;
}

export const SAMPLE_CONVERSATION: SampleTurn[] = [
  {
    id: "t1",
    speaker: "Customer",
    roleTag: "Speaker A · Customer",
    time: "00:02.4",
    languageTag: "HI ↔ EN",
    text: "Sir, mera refund abhi tak credit nahi hua. I was promised 48 hours on Tuesday.",
    sentiment: "Frustrated",
  },
  {
    id: "t2",
    speaker: "Agent",
    roleTag: "Speaker B · Support Agent",
    time: "00:05.8",
    languageTag: "EN ↔ HI",
    text: "I completely understand, ma'am. Order #4821 ka hold clear kar diya hai, priority credit abhi trigger ho raha hai.",
    overlap: true,
    sentiment: "Empathetic",
  },
  {
    id: "t3",
    speaker: "Customer",
    roleTag: "Speaker A · Customer",
    time: "00:11.2",
    languageTag: "EN",
    text: "Okay, great. Will I get a confirmation message today?",
    sentiment: "Reassured",
  },
  {
    id: "t4",
    speaker: "Agent",
    roleTag: "Speaker B · Support Agent",
    time: "00:13.6",
    languageTag: "HI ↔ EN",
    text: "Yes, SMS aur email dono 2 minute mein aa jayenge. Anything else I can help with today?",
    sentiment: "Resolved",
  },
];

export const NAIVE_FLAT_TRANSCRIPT =
  "sir mera refund abhi tak credit nahi hua i was promised 48 hours on tuesday i completely understand maam order 4821 hold clear priority credit trigger okay great will i get confirmation message yes sms email 2 minute mein aa jayenge anything else";

export const BEST_PRACTICE_PILLARS = [
  {
    label: "Diarization-First Accuracy",
    title: "No more 'who said what' guesswork",
    description:
      "Separating acoustic identities before transcription prevents agent disclosures and customer objections from ever merging into one blurred blob.",
  },
  {
    label: "Built for Real Overlap",
    title: "Thrives when conversations get fast",
    description:
      "Real customers interrupt, switch between Hindi and English mid-sentence, and call from noisy places. Each lane stays intact under pressure.",
  },
  {
    label: "Audit-Ready by Design",
    title: "Instant trust for QA, Sales & Legal",
    description:
      "Every insight, from compliance checks and empathy scores to objection patterns and CRM summaries, links back to the exact speaker and exact second.",
  },
];
