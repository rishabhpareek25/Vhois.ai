import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
} from "lucide-react";
import ExplodedStageView from "./diarization/ExplodedStageViews";

interface StageMeta {
  id: string;
  num: string;
  label: string;
  headline: string;
  badge: string;
}

const STAGES: StageMeta[] = [
  {
    id: "noise-shield",
    num: "01",
    label: "Raw Call",
    headline: "Strip real-world noise. Keep every human voice.",
    badge: "+24 dB Clarity",
  },
  {
    id: "voice-split",
    num: "02",
    label: "Voice Split",
    headline: "1 messy audio stream explodes into 3 clean speaker lanes.",
    badge: "99.4% Voice Lock",
  },
  {
    id: "best-practice",
    num: "03",
    label: "Best Practice",
    headline: "Separate voices first, never guess after transcription.",
    badge: "0% Speaker Bleed",
  },
  {
    id: "live-transcript",
    num: "04",
    label: "Transcript",
    headline: "Hinglish & English captured inside the right speaker lane.",
    badge: "HI ↔ EN Auto",
  },
  {
    id: "action-data",
    num: "05",
    label: "Intelligence",
    headline: "Clean voices unlock 100% automated QA, compliance & CRM.",
    badge: "100% Call Audit",
  },
];

function stageFromProgress(p: number) {
  if (p < 0.2) return 0;
  if (p < 0.4) return 1;
  if (p < 0.6) return 2;
  if (p < 0.8) return 3;
  return 4;
}

function ConversionBanner() {
  return (
    <div className="rounded-2xl border border-primary-200/80 bg-gradient-to-r from-primary-50/85 via-white to-sky-50/75 px-4 py-3.5 sm:px-6 sm:py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3.5 shadow-soft">
      <div className="min-w-0">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-primary-700 mb-0.5">
          <Sparkles className="w-3 h-3 shrink-0" />
          Try it on your real calls
        </div>
        <h3 className="font-display font-bold text-base sm:text-lg text-gray-900 tracking-tight leading-snug">
          Turn 100% of your conversations into auditable intelligence.
        </h3>
      </div>
      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <Link to="/contact">
          <button
            type="button"
            className="px-4 sm:px-5 py-2.5 bg-primary-600 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-glow-primary hover:bg-primary-700 transition-all inline-flex items-center gap-1.5 group"
          >
            Request a Demo
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </Link>
        <Link to="/agent-intelligence">
          <button
            type="button"
            className="px-4 py-2.5 bg-white text-gray-800 text-xs sm:text-sm font-semibold rounded-xl border border-gray-200 hover:border-primary-300 hover:text-primary-700 transition-all"
          >
            Explore Agent Intelligence
          </button>
        </Link>
      </div>
    </div>
  );
}

export default function DiarizationExplodedShowcase() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(1);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.3,
    restDelta: 0.0005,
  });

  const progressWidth = useTransform(smoothProgress, [0, 1], ["6%", "100%"]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const next = stageFromProgress(latest);
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const scrollToStage = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(STAGES.length - 1, index));
    const el = scrollRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const distance = el.offsetHeight - window.innerHeight;
    if (distance <= 0) return;

    const fraction = [0.06, 0.28, 0.5, 0.72, 0.94][clamped] ?? 0.5;
    window.scrollTo({ top: top + distance * fraction, behavior: "smooth" });
  }, []);

  const currentStage = STAGES[activeIndex];
  const currentMobileStage = STAGES[mobileIndex];
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    if (mq.addEventListener) {
      mq.addEventListener("change", sync);
      return () => mq.removeEventListener("change", sync);
    }
    return undefined;
  }, []);

  return (
    <section
      id="live-demo"
      aria-label="How speaker diarization works end to end"
      className="relative bg-white"
    >
      {/* Top subtle hairline separator */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-200/90 to-transparent" />

      {/* =========================================================
          MOBILE SECTION HEADER (Mounted only on <1024px to prevent duplicate SEO text)
         ========================================================= */}
      {isMobile && (
        <div className="lg:hidden relative pt-10 pb-3">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[180px] bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.06),transparent_72%)] pointer-events-none" />
          <div className="page-bleed relative z-10 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-primary-200/80 shadow-sm text-[10.5px] font-bold uppercase tracking-[0.18em] text-primary-700 mb-2.5">
              <Layers className="w-3.5 h-3.5 text-primary-600" />
              <span>Speaker Diarization · End to End</span>
            </div>

            <p
              aria-hidden="true"
              className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight leading-[1.08]"
            >
              One messy call.{" "}
              <span className="text-gradient">Five crystal-clear layers.</span>
            </p>
          </div>
        </div>
      )}

      {/* =========================================================
          DESKTOP EXPERIENCE: Unified 1-Window Sticky Exploded Stage
         ========================================================= */}
      <div ref={scrollRef} className="hidden lg:block relative h-[360vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col pt-[84px] xl:pt-[92px] pb-4 xl:pb-5 bg-gradient-to-b from-white via-[#f7f9ff] to-white">
          {/* Subtle Architectural Dot Grid & Soft Ambient Light */}
          <div
            className="absolute inset-0 pointer-events-none opacity-60"
            style={{
              backgroundImage: "radial-gradient(rgba(79, 70, 229, 0.10) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(ellipse,rgba(99,102,241,0.08),rgba(14,165,233,0.04),transparent_70%)] pointer-events-none" />

          <div className="page-bleed relative z-10 flex-1 min-h-0 flex flex-col">
            <div className="max-w-5xl w-full mx-auto flex-1 min-h-0 flex flex-col justify-between gap-2.5 xl:gap-3">
              {/* TOP BLOCK: Section Heading + Stepper + 1-Line Stage Headline */}
              <div className="shrink-0">
                <div className="text-center mb-2.5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white border border-primary-200/80 shadow-sm text-[10px] font-bold uppercase tracking-[0.18em] text-primary-700 mb-1.5">
                    <Layers className="w-3 h-3 text-primary-600" />
                    <span>Speaker Diarization · End to End</span>
                  </div>
                  <h2 className="font-display font-bold text-2xl xl:text-[2.15rem] text-gray-900 tracking-tight leading-tight">
                    One messy call.{" "}
                    <span className="text-gradient">Five crystal-clear layers.</span>
                  </h2>
                </div>

                <div className="flex flex-col items-center mb-2">
                  <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/90 shadow-soft">
                    {STAGES.map((stage, idx) => {
                      const isActive = activeIndex === idx;
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          onClick={() => scrollToStage(idx)}
                          className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                            isActive ? "text-white" : "text-gray-600 hover:text-gray-900"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="explodedActivePill"
                              transition={{ type: "spring", stiffness: 360, damping: 30 }}
                              className="absolute inset-0 rounded-full bg-primary-600 shadow-glow-primary"
                            />
                          )}
                          <span className="relative z-10 inline-flex items-center gap-1.5">
                            <span className="font-mono text-[10px] opacity-80">{stage.num}</span>
                            <span>{stage.label}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Ultra-thin scroll progress rail */}
                  <div className="w-64 h-1 rounded-full bg-gray-200/70 overflow-hidden mt-2">
                    <motion.div
                      style={{ width: progressWidth }}
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 via-primary-600 to-emerald-500"
                    />
                  </div>
                </div>

                {/* Minimal 1-Line Dynamic Stage Headline + KPI Badge */}
                <div className="text-center min-h-[30px] flex flex-col sm:flex-row items-center justify-center gap-2">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStage.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="flex items-center justify-center gap-2.5 flex-wrap"
                    >
                      <h3 className="font-display font-bold text-base xl:text-lg text-gray-800 tracking-tight">
                        {currentStage.headline}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-50 border border-primary-200 text-[11px] font-mono font-bold text-primary-700">
                        {currentStage.badge}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* MIDDLE BLOCK: Uniform Full-Height Interactive Stage Canvas */}
              <div className="relative flex-1 min-h-0 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.id}
                    initial={{ opacity: 0, y: 14, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.985 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full max-h-[420px] flex items-center"
                  >
                    <ExplodedStageView activeIndex={activeIndex} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* BOTTOM BLOCK: Anchored Step Controls + Conversion Banner */}
              <div className="shrink-0 space-y-2.5">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => scrollToStage(activeIndex - 1)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-gray-600 bg-white border border-gray-200 hover:border-primary-300 hover:text-primary-700 disabled:opacity-35 disabled:pointer-events-none transition-all shadow-sm"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Prev
                  </button>
                  <span className="text-[11px] font-mono text-gray-400">
                    Layer {currentStage.num} / 05 · Illustrative acoustic demo
                  </span>
                  <button
                    type="button"
                    disabled={activeIndex === STAGES.length - 1}
                    onClick={() => scrollToStage(activeIndex + 1)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-gray-600 bg-white border border-gray-200 hover:border-primary-300 hover:text-primary-700 disabled:opacity-35 disabled:pointer-events-none transition-all shadow-sm"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <ConversionBanner />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          MOBILE / TABLET EXPERIENCE: Tactile Light-Mode Stage Switcher
         ========================================================= */}
      {isMobile && (
      <div className="lg:hidden page-bleed py-6 bg-gradient-to-b from-white via-[#f8faff] to-white">
        <div className="flex items-center gap-2 overflow-x-auto pb-3 no-scrollbar">
          {STAGES.map((stage, idx) => {
            const isActive = mobileIndex === idx;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setMobileIndex(idx)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                  isActive
                    ? "bg-primary-600 text-white border-primary-600 shadow-sm"
                    : "bg-white text-gray-600 border-gray-200"
                }`}
              >
                <span className="font-mono text-[10px] opacity-80">{stage.num}</span>
                <span>{stage.label}</span>
              </button>
            );
          })}
        </div>

        <div className="text-center my-4">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary-50 border border-primary-200 text-[11px] font-mono font-bold text-primary-700 mb-2">
            {currentMobileStage.badge}
          </span>
          <h3 className="font-display font-bold text-xl text-gray-900 tracking-tight">
            {currentMobileStage.headline}
          </h3>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentMobileStage.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
          >
            <ExplodedStageView activeIndex={mobileIndex} />
          </motion.div>
        </AnimatePresence>

        {/* Mobile Prev / Next Stepper */}
        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            disabled={mobileIndex === 0}
            onClick={() => setMobileIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-semibold text-gray-700 bg-white border border-gray-200 disabled:opacity-35 shadow-sm"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Prev
          </button>
          <span className="text-[11px] font-mono text-gray-400">
            Layer {currentMobileStage.num} / 05
          </span>
          <button
            type="button"
            disabled={mobileIndex === STAGES.length - 1}
            onClick={() => setMobileIndex((i) => Math.min(STAGES.length - 1, i + 1))}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-semibold text-gray-700 bg-white border border-gray-200 disabled:opacity-35 shadow-sm"
          >
            Next
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        {/* Mobile Conversion Banner */}
        <div className="mt-5">
          <ConversionBanner />
        </div>
      </div>
      )}
    </section>
  );
}
