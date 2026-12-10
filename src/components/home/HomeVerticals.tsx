import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, Headset, ShieldAlert, Globe } from "lucide-react";

const VERTICALS = [
  {
    num: "01",
    title: "Sales & Revenue Teams",
    hook: "Sales conversations hold buying signals, pricing objections, and missed follow-ups that never reach your CRM.",
    payoff: "Use AI sales call analytics to monitor deal progression, detect revenue leakage, and coach every rep from real winning calls.",
    href: "/sales-call-analytics",
    cta: "Sales Call Analytics",
    icon: TrendingUp,
    color: "blue",
  },
  {
    num: "02",
    title: "Customer Support & Call Centers",
    hook: "Manual QA teams can only review 1% to 2% of support calls, leaving service gaps and churn signals unnoticed.",
    payoff: "Automate 100% AI call monitoring and quality assurance scorecards across empathy, script adherence, and first-call resolution.",
    href: "/ai-call-monitoring",
    cta: "AI Call Monitoring",
    icon: Headset,
    color: "green",
  },
  {
    num: "03",
    title: "Financial Services & Compliance",
    hook: "Missed product disclosures or improper collections conduct across multilingual calls create serious regulatory exposure.",
    payoff: "Verify mandatory disclosures and conduct compliance automatically across 100% of Hindi, Hinglish, English, and regional calls.",
    href: "/indian-language-speech-analytics",
    cta: "Multilingual Analytics",
    icon: ShieldAlert,
    color: "red",
  },
  {
    num: "04",
    title: "Enterprise Leadership & Operations",
    hook: "Decisions made across Zoom meetings, contact centers, and physical boardrooms stay siloed in disconnected tools.",
    payoff: "Unify online calls and offline rooms into one searchable, speaker-attributed enterprise conversation intelligence platform.",
    href: "/platform",
    cta: "Explore Platform",
    icon: Globe,
    color: "amber",
  },
];

export default function HomeVerticals() {
  return (
    <section className="relative pt-12 pb-8 bg-white border-t border-gray-100">
      <div className="page-bleed">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
            Use Cases &amp; Industries
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight leading-tight">
            Conversation Intelligence for Teams That Depend on Customer Interactions
          </h2>
        </motion.div>

        <div className="flex flex-col">
          {VERTICALS.map((v, i) => {
            const Icon = v.icon;
            const iconBg =
              v.color === "blue"
                ? "bg-blue-50"
                : v.color === "green"
                  ? "bg-green-50"
                  : v.color === "red"
                    ? "bg-red-50"
                    : "bg-amber-50";
            const iconColor =
              v.color === "blue"
                ? "text-blue-600"
                : v.color === "green"
                  ? "text-green-600"
                  : v.color === "red"
                    ? "text-red-600"
                    : "text-amber-600";

            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group relative border-t border-gray-200 py-6 sm:py-8 hover:bg-gray-50/50 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start lg:items-center">
                  {/* Serial Number */}
                  <div className="lg:col-span-1 hidden lg:block">
                    <span
                      className={`text-3xl font-display font-bold ${iconColor} opacity-50 group-hover:opacity-100 transition-opacity`}
                    >
                      {v.num}
                    </span>
                  </div>

                  {/* Title & Hook | Single semantic H3 (no duplicate mobile/desktop headings) */}
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`text-xl font-display font-bold ${iconColor} lg:hidden`}>
                        {v.num}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                        {v.title}
                      </h3>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">{v.hook}</p>
                  </div>

                  {/* Payoff */}
                  <div className="lg:col-span-5 flex items-start gap-4 mt-2 lg:mt-0">
                    <div
                      className={`mt-1 p-2.5 rounded-xl ${iconBg} ${iconColor} shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-sm border border-white`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-gray-800 font-medium text-sm sm:text-base leading-relaxed">
                      {v.payoff}
                    </p>
                  </div>

                  {/* CTA */}
                  <div className="lg:col-span-2 flex lg:justify-end mt-4 lg:mt-0">
                    <Link
                      to={v.href}
                      className={`inline-flex items-center gap-2 text-sm font-bold text-gray-500 ${iconColor.replace("text-", "group-hover:text-")} transition-colors hover:gap-3`}
                    >
                      {v.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
