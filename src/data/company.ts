/** Single source of truth — align AWS Activate application with these values */
export const COMPANY = {
  name: "VhoisAI",
  legalName: "Vhois AI",
  domain: "www.vhoisai.in",
  website: "https://www.vhoisai.in/",
  email: "info@vhoisai.in",
  tagline: "Enterprise Conversation Intelligence Platform",
  description:
    "VhoisAI is an Enterprise Conversation Intelligence Platform that helps businesses analyze 100% of sales calls, monitor customer conversations, automate call quality assurance, and detect revenue leakage across English, Hindi, Hinglish, and regional Indian languages.",
  jurisdiction: "India",
  productSummary:
    "Enterprise conversation intelligence, sales call analytics, AI call monitoring, and 100% automated quality assurance across phone calls, virtual meetings, and physical rooms.",
} as const;

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/vhoisai/",
  instagram: "https://www.instagram.com/vhoisai/",
} as const;

export const OFFICIAL_EMAIL = COMPANY.email;
