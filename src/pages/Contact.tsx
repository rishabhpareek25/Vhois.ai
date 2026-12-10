import { motion } from "framer-motion";
import { useState } from "react";
import {
  Send,
  CheckCircle,
  Linkedin,
  Instagram,
  Mail,
  Rocket,
  Plug,
  Handshake,
  MessageCircle,
  Clock,
} from "lucide-react";
import Button from "../components/ui/Button";
import { usePageMeta } from "../hooks/usePageMeta";
import { COMPANY, SOCIAL_LINKS } from "../data/company";
import { submitContact } from "../lib/contactApi";
import JsonLd from "../components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "../lib/seoConfig";

const USE_CASES = [
  "Call Center / Agent Audit",
  "AI Calling Company",
  "Enterprise Meetings",
  "Legal / Courtroom",
  "Government / Public Meetings",
  "Partnership",
  "Other",
] as const;

const QUICK_TOPICS = [
  {
    id: "demo",
    label: "Book a Demo",
    icon: Rocket,
    useCase: "Call Center / Agent Audit",
  },
  {
    id: "integration",
    label: "Integration",
    icon: Plug,
    useCase: "AI Calling Company",
  },
  {
    id: "partnership",
    label: "Partnership",
    icon: Handshake,
    useCase: "Partnership",
  },
  {
    id: "general",
    label: "General",
    icon: MessageCircle,
    useCase: "Other",
  },
] as const;

const inputClass =
  "w-full px-3.5 py-2.5 rounded-xl bg-gray-50/90 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15 transition-all text-sm";

export default function Contact() {
  usePageMeta(
    "Book a Demo & Contact Enterprise Sales | VhoisAI",
    "Schedule a live demo of VhoisAI on your own sales or support recordings. Talk to our enterprise team about AI call monitoring, QA automation, and integrations.",
    { exactTitle: true, canonicalPath: "/contact" }
  );

  const [activeTopic, setActiveTopic] = useState<string>("demo");
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    role: "",
    useCase: "Call Center / Agent Audit",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectTopic = (topicId: string, useCase: string) => {
    setActiveTopic(topicId);
    setFormData((prev) => ({ ...prev, useCase }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await submitContact({
        name: formData.name,
        company: formData.company,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        useCase: formData.useCase,
        message: formData.message,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] pt-20 sm:pt-24 pb-10 sm:pb-14 bg-gradient-to-b from-white via-[#f8faff] to-white flex items-center">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      {/* Subtle Ambient Light Halo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[260px] bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.06),transparent_72%)] pointer-events-none" />

      <div className="relative z-10 page-bleed w-full">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* LEFT COLUMN: Ultra-Crisp Minimal Intro + Quick Topic Picker */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 space-y-5 lg:pt-2"
          >
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-200/80 text-[11px] font-bold uppercase tracking-[0.16em] text-primary-700">
                <Clock className="w-3 h-3 text-primary-600" />
                Replies within 24 hrs
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] text-gray-900 tracking-tight leading-[1.1]">
                Let&apos;s talk{" "}
                <span className="text-gradient">voice intelligence.</span>
              </h1>

              <p className="text-sm sm:text-base text-gray-500 leading-relaxed max-w-md">
                Pick a topic and send a quick note straight to our product team.
              </p>
            </div>

            {/* Interactive 4-Chip Topic Selector (Pre-fills Use Case) */}
            <div>
              <p className="text-[10.5px] font-mono font-bold uppercase tracking-widest text-gray-400 mb-2">
                I&apos;m reaching out about
              </p>
              <div className="grid grid-cols-2 gap-2">
                {QUICK_TOPICS.map((topic) => {
                  const Icon = topic.icon;
                  const isActive = activeTopic === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleSelectTopic(topic.id, topic.useCase)}
                      className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all text-left ${
                        isActive
                          ? "bg-primary-600 text-white border-primary-600 shadow-glow-primary"
                          : "bg-white text-gray-700 border-gray-200 hover:border-primary-300 hover:text-primary-700"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-white" : "text-primary-600"
                        }`}
                      />
                      <span className="truncate">{topic.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact Direct Contact Bar (Desktop left col) */}
            <div className="hidden lg:block pt-3 border-t border-gray-200/80 space-y-3">
              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
              >
                <Mail className="w-4 h-4" />
                {COMPANY.email}
              </a>
              <div className="flex items-center gap-2.5">
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Vhois AI on LinkedIn"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 hover:text-primary-600 hover:border-primary-200 text-xs font-medium transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Vhois AI on Instagram"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 hover:text-primary-600 hover:border-primary-200 text-xs font-medium transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  Instagram
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Above-the-Fold Instant Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-7 rounded-2xl sm:rounded-3xl border border-gray-200/90 bg-white shadow-[0_20px_60px_-20px_rgba(15,23,42,0.10)] p-5 sm:p-7"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center min-h-[340px] text-center py-6">
                <CheckCircle className="w-14 h-14 text-emerald-500 mb-4" strokeWidth={1.5} />
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 mb-2">
                  Message received
                </h2>
                <p className="text-sm text-gray-500 max-w-sm mb-6 leading-relaxed">
                  Thanks for reaching out. Our team will reply within 24 hours.
                </p>
                <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={inputClass}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={inputClass}
                      placeholder="you@company.com"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5"
                    >
                      Company
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className={inputClass}
                      placeholder="Company name"
                      autoComplete="organization"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5"
                    >
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={inputClass}
                      placeholder="+91 ..."
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="contact-role"
                      className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5"
                    >
                      Role
                    </label>
                    <input
                      id="contact-role"
                      type="text"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className={inputClass}
                      placeholder="e.g. Head of Operations"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-usecase"
                      className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5"
                    >
                      Use Case *
                    </label>
                    <select
                      id="contact-usecase"
                      required
                      value={formData.useCase}
                      onChange={(e) => setFormData({ ...formData, useCase: e.target.value })}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" disabled>
                        Select use case
                      </option>
                      {USE_CASES.map((uc) => (
                        <option key={uc} value={uc}>
                          {uc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={3}
                    maxLength={2000}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`${inputClass} resize-none`}
                    placeholder="Share your call volume, languages, or what you want to solve..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full sm:w-auto px-6"
                    disabled={submitting}
                    loading={submitting}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                  <span className="text-[11px] text-gray-400 text-center sm:text-right">
                    No spam · Direct response from our team
                  </span>
                </div>

                {error && (
                  <p className="text-xs text-red-500 font-mono" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}
          </motion.div>

          {/* Compact Direct Contact Footer on Mobile */}
          <div className="lg:hidden flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-200/80">
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600"
            >
              <Mail className="w-3.5 h-3.5" />
              {COMPANY.email}
            </a>
            <div className="flex items-center gap-2">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vhois AI on LinkedIn"
                className="p-2 rounded-lg border border-gray-200 bg-white text-gray-600"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vhois AI on Instagram"
                className="p-2 rounded-lg border border-gray-200 bg-white text-gray-600"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
