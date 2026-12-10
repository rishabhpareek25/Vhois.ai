import { COMPANY, SOCIAL_LINKS } from "../data/company";

export const SITE_URL = "https://www.vhoisai.in";
export const OG_IMAGE_URL = `${SITE_URL}/og-card.png`;

export interface FaqItem {
  question: string;
  answer: string;
}

export function canonicalFor(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean.replace(/\/$/, "")}`;
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "VhoisAI",
        alternateName: "Vhois AI",
        legalName: COMPANY.legalName,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand-assets/vhois-mark-trimmed.png`,
        },
        email: COMPANY.email,
        description:
          "Enterprise Conversation Intelligence Platform for analyzing sales calls, automating call quality assurance, monitoring customer conversations, and improving team performance across Indian and global languages.",
        areaServed: ["IN", "Global"],
        sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.instagram],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: COMPANY.email,
            availableLanguage: ["English", "Hindi"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "VhoisAI",
        alternateName: "Vhois AI",
        description: COMPANY.description,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: "VhoisAI Enterprise Conversation Intelligence Platform",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Conversation Intelligence & Sales Call Analytics",
        operatingSystem: "Web, Cloud, Enterprise API",
        url: `${SITE_URL}/`,
        description:
          "Enterprise Conversation Intelligence Platform for sales call analytics, AI call monitoring, 100% automated call quality assurance, missed follow-up detection, and multilingual Hinglish and Indian language speech analytics across phone calls, virtual meetings, and physical rooms.",
        publisher: { "@id": `${SITE_URL}/#organization` },
        featureList: [
          "AI call monitoring and 100% automated call quality assurance scorecards",
          "Sales call analytics for buying signals, objections, and deal progression",
          "Missed follow-up and revenue leakage detection across customer interactions",
          "Diarization-first speaker attribution with zero cross-speaker bleed",
          "Native Hindi, English, Hinglish, and regional Indian language speech analytics",
          "Unified capture across cloud telephony, Zoom, Teams, Meet, and physical rooms",
        ],
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/pricing`,
        },
      },
    ],
  };
}

export function buildSolutionJsonLd({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: serviceType,
    operatingSystem: "Web, Cloud, Enterprise API",
    url: canonicalFor(path),
    description,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: ["IN", "Global"],
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/pricing`,
    },
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalFor(item.path),
    })),
  };
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: "What is a conversation intelligence platform?",
    answer:
      "A conversation intelligence platform uses AI to capture, speaker-attribute, and analyze 100% of spoken customer interactions across phone calls, virtual meetings, and physical rooms, helping enterprises uncover buying signals, audit call quality, prevent revenue leakage, and improve team execution.",
  },
  {
    question: "What is AI-powered sales call analytics?",
    answer:
      "AI-powered sales call analytics automatically evaluates every sales conversation to identify customer intent, pricing objections, competitor mentions, missed follow-ups, and coaching opportunities, giving revenue leaders objective scorecards instead of relying on incomplete CRM notes.",
  },
  {
    question: "How does AI call monitoring and automated call QA work?",
    answer:
      "AI call monitoring connects to your existing cloud telephony, dialers, or meeting stack and scores 100% of calls against your custom quality rubrics, compliance disclosures, and empathy benchmarks, replacing 1% to 2% manual call sampling with instant, timestamped audit intelligence.",
  },
  {
    question: "Can VhoisAI analyze Hindi, Hinglish, and regional Indian language conversations?",
    answer:
      "Yes. VhoisAI is purpose-built for real-world Indian and global enterprise speech, handling mid-sentence Hindi-English code-switching (Hinglish), Indian accents, regional languages, and overlapping speakers in noisy contact centers and physical rooms.",
  },
  {
    question: "Who should use VhoisAI?",
    answer:
      "VhoisAI is built for B2B sales leaders, revenue operations teams, contact center QA managers, BFSI compliance and risk officers, and enterprise customer experience leaders who want full visibility across calls, virtual meetings, and in-person desks.",
  },
];
