import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { HOME_FAQS } from "../../lib/seoConfig";

export default function HomeFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-12 sm:py-16 bg-white border-t border-gray-100">
      <div className="page-bleed max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary-600 mb-2">
            Frequently Asked Questions
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight">
            Frequently Asked Questions About Conversation Intelligence
          </h2>
        </div>

        <div className="space-y-3">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-gray-200/90 bg-gray-50/50 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-white/80 transition-colors"
                >
                  <h3 className="font-semibold text-sm sm:text-base text-gray-900">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-primary-600" : ""
                    }`}
                  />
                </button>
                {/* Always rendered in DOM for full Googlebot & AEO FAQ crawlability */}
                <div
                  className={
                    isOpen
                      ? "px-5 pb-4 text-sm text-gray-600 leading-relaxed"
                      : "hidden"
                  }
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
