import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { COMPANY, SOCIAL_LINKS } from "../data/company";
import VhoisBrandLogo from "./VhoisBrandLogo";

const footerLinks = {
  Solutions: [
    { name: "Sales Call Analytics", path: "/sales-call-analytics" },
    { name: "AI Call Monitoring", path: "/ai-call-monitoring" },
    { name: "Indian Speech Analytics", path: "/indian-language-speech-analytics" },
    { name: "Agent Intelligence", path: "/agent-intelligence" },
  ],
  Product: [
    { name: "Platform", path: "/platform" },
    { name: "Use Cases", path: "/use-cases" },
    { name: "Pricing", path: "/pricing" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ],
  Resources: [
    { name: "Blogs", path: "/blog" },
    { name: "Free Tools", path: "/tools" },
    { name: "QA ROI Calculator", path: "/tools/call-qa-roi-calculator" },
    { name: "Sales Scorecard", path: "/tools/sales-call-scorecard" },
    { name: "Compare", path: "/compare" },
  ],
  Trust: [
    { name: "Security & Privacy", path: "/security" },
    { name: "Technology", path: "/technology" },
    { name: "Developers", path: "/developers" },
    { name: "Privacy", path: "/privacy" },
    { name: "Terms", path: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative mt-0 border-t border-gray-200 bg-gray-50">
      <div className="page-bleed py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center mb-3 group" aria-label="Vhois AI home">
              <VhoisBrandLogo
                variant="full"
                tone="light"
                height={40}
                className="transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </Link>
            <p className="text-gray-600 text-xs mb-3 max-w-sm leading-relaxed">
              {COMPANY.description}
            </p>
            <a href={`mailto:${COMPANY.email}`} className="link-email inline-flex items-center gap-2 text-xs">
              <Mail className="w-3.5 h-3.5 text-primary-500 shrink-0" strokeWidth={1.5} />
              {COMPANY.email}
            </a>
            <div className="flex gap-2 mt-4">
              {[
                { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
                { icon: Instagram, href: SOCIAL_LINKS.instagram, label: "Instagram" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-1.5 rounded-md border border-gray-200 text-gray-500 hover:text-primary-600 hover:border-primary-200 hover:bg-primary-50 transition-colors bg-white shadow-sm"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <p className="font-mono text-[9px] uppercase tracking-widest mb-2.5 text-gray-500 font-bold">
                  {category}
                </p>
                <ul className="space-y-1.5">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="text-[13px] text-gray-600 hover:text-primary-600 transition-colors font-medium"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-8 pt-4 border-t border-gray-200 text-[10px] text-gray-400 text-center sm:text-left font-medium">
          © {new Date().getFullYear()} {COMPANY.legalName} · {COMPANY.jurisdiction} ·{" "}
          <a href={COMPANY.website} className="hover:text-primary-600 transition-colors font-mono">
            {COMPANY.domain}
          </a>
        </p>
      </div>
    </footer>
  );
}
