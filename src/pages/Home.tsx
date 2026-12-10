import HorizontalSpectrumVisualizer from "../components/HorizontalSpectrumVisualizer";
import AgentSurveillanceShowcase from "../components/home/AgentSurveillanceShowcase";
import HomeHero from "../components/home/HomeHero";
import ProblemSolution, { HowItWorksStrip } from "../components/home/ProblemSolution";
import HomeVerticals from "../components/home/HomeVerticals";
import HomeClosingCta from "../components/home/HomeClosingCta";
import HomeFaqSection from "../components/home/HomeFaqSection";
import { usePageMeta } from "../hooks/usePageMeta";
import { COMPANY } from "../data/company";
import JsonLd from "../components/seo/JsonLd";
import { buildFaqJsonLd, HOME_FAQS } from "../lib/seoConfig";

import OmnichannelCapture from "../components/home/OmnichannelCapture";
// Temporarily commented out in favor of scroll-driven exploded diarization showcase
// import LiveTranscriptionDemo from "../components/home/LiveTranscriptionDemo";
import DiarizationExplodedShowcase from "../components/home/DiarizationExplodedShowcase";

export default function Home() {
  usePageMeta(
    "VhoisAI | Enterprise Conversation Intelligence Platform",
    "VhoisAI helps businesses analyze 100% of sales calls, monitor customer conversations, identify missed revenue opportunities, and automate call QA with AI.",
    { exactTitle: true, canonicalPath: "/" }
  );

  return (
    <div className="relative bg-white selection:bg-primary-500/30 selection:text-primary-900">
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />
      {/* 1. Who we are + the pain, instant clarity */}
      <HomeHero />

      {/* 2. Pipeline animation immediately below the hero */}
      <HowItWorksStrip />

      {/* 3. Interactive live transcription + diarization demo (kept in codebase, commented out) */}
      {/* <LiveTranscriptionDemo /> */}

      {/* 3. Scroll-driven exploded view of speaker diarization mechanism */}
      <DiarizationExplodedShowcase />

      {/* 4. The Intelligence Gap */}
      <ProblemSolution />

      {/* 5. Omnichannel Speaker Identification (Online & Offline) */}
      <OmnichannelCapture />

      {/* 6. Flagship product dashboard */}
      <AgentSurveillanceShowcase />

      {/* 7. Proof of tech, Indian audio */}
      <section className="relative py-16 sm:py-20 bg-white">
        {/* Subtle blur separator */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        <div className="page-bleed mb-8 sm:mb-12 text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gray-400 mb-4">
            Proof
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
            Built for India’s noisy, code-switched audio
          </h2>
        </div>
        <HorizontalSpectrumVisualizer />
      </section>

      {/* 8. Verticals */}
      <HomeVerticals />

      {/* 9. Visible FAQ matching FAQPage JSON-LD */}
      <HomeFaqSection />

      <HomeClosingCta />
    </div>
  );
}
