import { COMPANY, SOCIAL_LINKS } from "../data/company";

export const SITE_URL = "https://www.vhoisai.in";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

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
        name: COMPANY.name,
        legalName: COMPANY.legalName,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand-assets/vhois-mark-trimmed.png`,
        },
        email: COMPANY.email,
        description: COMPANY.description,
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
        name: COMPANY.name,
        description: COMPANY.description,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: COMPANY.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, Cloud, On-Premise API",
        url: `${SITE_URL}/`,
        description:
          "Enterprise conversation intelligence platform for calls, virtual meetings, boardrooms, and in-person desks. Features diarization-first speaker separation, Hinglish and Indian regional speech recognition, 100% automated QA auditing, compliance verification, and CRM sync.",
        publisher: { "@id": `${SITE_URL}/#organization` },
        featureList: [
          "Diarization-first speaker separation with zero cross-speaker bleed",
          "Hindi, English, Hinglish, and regional Indian language support",
          "100% automated call center QA auditing and compliance alerts",
          "Omnichannel capture across telephony, Zoom, Teams, Meet, and physical rooms",
          "Automated CRM summaries, sentiment tracking, and action items",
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
    question: "What is Vhois AI and how does it work?",
    answer:
      "Vhois AI is an enterprise conversation intelligence platform that captures calls, virtual meetings, boardrooms, and in-person desk conversations, separates speakers using diarization-first AI, transcribes noisy Hinglish and Indian regional speech accurately, and generates automated QA scorecards, compliance alerts, and CRM action items.",
  },
  {
    question: "Why is diarization-first speaker separation better than standard transcription?",
    answer:
      "Standard tools transcribe an entire call into one flat text block and guess who spoke afterward, which breaks whenever speakers interrupt or talk over each other. Vhois AI isolates acoustic voiceprints and splits speakers into parallel swimlanes before transcription, eliminating cross-speaker bleed.",
  },
  {
    question: "Does Vhois AI support Hinglish and Indian accents in noisy call centers?",
    answer:
      "Yes. Vhois AI includes an acoustic noise shield that strips call-floor chatter, traffic noise, and line echo while preserving natural vocal tone across Hindi, English, code-switched Hinglish, and regional Indian languages.",
  },
  {
    question: "Can Vhois AI capture both online meetings and offline physical rooms?",
    answer:
      "Yes. Vhois AI unifies cloud telephony, dialers, Zoom, Microsoft Teams, Google Meet, physical conference rooms, and branch desks inside one single platform.",
  },
];
