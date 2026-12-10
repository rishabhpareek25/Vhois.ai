import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HomeHero() {
  return (
    <section className="relative pt-14 sm:pt-[68px] pb-3 overflow-hidden flex flex-col items-center justify-center bg-white">
      {/* Subtle Glow Behind Hero - Hidden on mobile for GPU performance */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[220px] bg-primary-500/10 blur-[100px] rounded-full pointer-events-none hidden md:block" />

      <div className="relative z-10 page-bleed flex flex-col items-center text-center">
        {/* Category Positioning Pill */}
        <div className="mb-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary-200 bg-white/60 backdrop-blur-md shadow-sm">
            <span className="flex items-center justify-center w-4 h-4 rounded-full bg-primary-100">
              <Sparkles className="w-2.5 h-2.5 text-primary-600" />
            </span>
            <span className="text-xs sm:text-[13px] font-medium text-primary-700 pr-1.5">
              Enterprise Conversation Intelligence Platform
            </span>
          </div>
        </div>

        {/* Single Semantic Primary H1 - Clean 2-Line Balance + Immediate LCP */}
        <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-[4.15rem] xl:text-[4.5rem] tracking-tighter leading-[1.06] text-gray-900 max-w-5xl mx-auto">
          Every conversation has{" "}
          <br className="hidden sm:inline" />
          <span className="relative inline-block">
            <span className="text-gradient">revenue signals.</span>
            <svg
              className="absolute -bottom-1.5 left-0 w-full h-2.5 text-primary-300/50"
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="3" />
            </svg>
          </span>{" "}
          Find them.
        </h1>

        {/* Crisp Category Sub-Headline */}
        <p className="mt-2.5 text-xs sm:text-sm font-semibold tracking-tight text-primary-700/90">
          Enterprise Conversation Intelligence for Sales, Customer Support &amp; Operations Teams
        </p>

        {/* First-100-Words High-Intent Positioning Copy */}
        <p className="mt-2 text-base sm:text-[17px] text-gray-500 max-w-2xl mx-auto leading-relaxed">
          <strong>VhoisAI</strong> helps enterprises analyze <strong>100% of customer conversations</strong>, across phone calls, virtual meetings, and physical rooms, to power{" "}
          <Link to="/sales-call-analytics" className="text-gray-800 font-semibold hover:text-primary-600 transition-colors">
            sales call analytics
          </Link>
          ,{" "}
          <Link to="/ai-call-monitoring" className="text-gray-800 font-semibold hover:text-primary-600 transition-colors">
            AI call monitoring
          </Link>
          , automated call QA, and missed revenue detection.
        </p>

        {/* Clean Crawlable CTA Links */}
        <div className="mt-4 flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          <Link
            to="/contact"
            className="relative w-full sm:w-auto px-7 py-2.5 bg-primary-600 text-white text-sm sm:text-[15px] font-semibold rounded-xl shadow-glow-primary hover:bg-primary-700 hover:shadow-glow-primary-lg transition-all overflow-hidden flex items-center justify-center gap-2 group"
          >
            <span className="absolute inset-0 w-full h-full -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-wave-flow" />
            Book a Demo
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/platform"
            className="w-full sm:w-auto px-7 py-2.5 bg-white text-gray-700 text-sm sm:text-[15px] font-semibold rounded-xl border border-gray-200 shadow-sm hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
          >
            Explore Platform
          </Link>
        </div>

        {/* Commercial Capability Signals */}
        <div className="mt-3.5 flex flex-wrap justify-center items-center gap-3.5 sm:gap-6">
          <Link
            to="/sales-call-analytics"
            className="flex items-center gap-1.5 text-gray-500 hover:text-primary-600 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span className="text-xs font-semibold uppercase tracking-wider">Sales Intelligence</span>
          </Link>
          <div className="w-px h-3.5 bg-gray-200 hidden sm:block" />
          <Link
            to="/ai-call-monitoring"
            className="flex items-center gap-1.5 text-gray-500 hover:text-primary-600 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            <span className="text-xs font-semibold uppercase tracking-wider">AI Call Monitoring</span>
          </Link>
          <div className="w-px h-3.5 bg-gray-200 hidden sm:block" />
          <Link
            to="/indian-language-speech-analytics"
            className="flex items-center gap-1.5 text-gray-500 hover:text-primary-600 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
            <span className="text-xs font-semibold uppercase tracking-wider">Hinglish &amp; Regional AI</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
