import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Fingerprint,
  Headphones,
  Languages,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Split,
  TrendingUp,
  User,
  Users,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import { NAIVE_FLAT_TRANSCRIPT, SAMPLE_CONVERSATION } from "./diarizationData";

/* ============================================================================
   STAGE 01 — RAW CALL & REAL-TIME NOISE SHIELD (Fine Studio Waveform)
   ============================================================================ */
function RawCallStage() {
  // 72 high-resolution studio waveform samples; exact split at index 40 (55.5%)
  const bars = [
    18, 34, 52, 26, 68, 44, 78, 32, 58, 22, 74, 48, 86, 36, 62, 28, 72, 42,
    54, 24, 66, 38, 80, 46, 60, 30, 76, 50, 64, 26, 70, 40, 56, 28, 72, 44,
    62, 34, 52, 24,
    // Noisy side (index >= 40)
    84, 42, 96, 56, 88, 34, 92, 62, 78, 40, 95, 52, 86, 38, 90, 66, 74, 44,
    94, 58, 82, 36, 91, 60, 76, 48, 95, 54, 84, 40, 88, 52,
  ];
  const splitIndex = 40;
  const splitPct = `${(splitIndex / bars.length) * 100}%`;

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="relative rounded-2xl sm:rounded-3xl border border-gray-200/90 bg-white shadow-[0_20px_50px_-20px_rgba(15,23,42,0.10)] overflow-hidden">
        {/* Window Top Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 sm:px-6 py-3 border-b border-gray-100 bg-gray-50/70">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-primary-600 text-white flex items-center justify-center shadow-sm shrink-0">
              <PhoneCall className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs sm:text-sm font-bold text-gray-900">
                  Incoming Support Call
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-[9.5px] font-mono font-bold text-rose-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                  LIVE AUDIO
                </span>
              </div>
              <p className="text-[11px] text-gray-500 font-mono truncate">
                +91 98204 ••••1 · 3 Voices · Busy Floor
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] sm:text-xs font-semibold text-emerald-700">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            Acoustic Shield Active
          </span>
        </div>

        {/* Main Visual Waveform Purification Canvas */}
        <div className="relative px-4 sm:px-7 py-5 sm:py-7 bg-gradient-to-b from-white via-slate-50/40 to-white">
          {/* Status Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-[11px] sm:text-xs font-semibold text-primary-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-primary-600 shrink-0" />
              Pure Human Voice Isolated
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { full: "Floor Chatter -28 dB", short: "Floor -28 dB" },
                { full: "Traffic Horn -31 dB", short: "Traffic -31 dB" },
                { full: "Line Echo -22 dB", short: "Echo -22 dB" },
              ].map((tag) => (
                <span
                  key={tag.full}
                  className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-rose-50 border border-rose-200/80 text-[10px] sm:text-[11px] font-medium text-rose-600"
                >
                  <VolumeX className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                  <span className="hidden sm:inline">{tag.full}</span>
                  <span className="sm:hidden">{tag.short}</span>
                </span>
              ))}
            </div>
          </div>

          {/* High-Resolution Thin Studio Waveform Box */}
          <div className="relative h-28 sm:h-36 rounded-2xl border border-gray-200/80 bg-white px-3 sm:px-5 flex items-center overflow-hidden shadow-inner">
            {/* Subtle horizontal center axis */}
            <div className="absolute inset-x-0 top-1/2 h-px bg-gray-100" />

            {/* Clean Zone Subtle Indigo Wash (Left) */}
            <div
              style={{ width: splitPct }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary-50/55 via-sky-50/35 to-primary-50/65 pointer-events-none"
            />
            {/* Noisy Zone Subtle Rose Wash (Right) */}
            <div
              style={{ left: splitPct }}
              className="absolute inset-y-0 right-0 bg-gradient-to-l from-rose-50/45 to-amber-50/20 pointer-events-none"
            />

            {/* Fine Studio Waveform Bars (Thin 2px–3px precision needles) */}
            <div className="relative z-10 w-full h-20 sm:h-24 flex items-center justify-between gap-[2px] sm:gap-[3px]">
              {bars.map((h, i) => {
                const isClean = i < splitIndex;
                // Hide every alternate bar on tiny mobile screens so needles stay razor-crisp and never crowd
                const hideOnXs = i % 2 === 1 ? "hidden sm:block" : "block";
                return (
                  <motion.div
                    key={i}
                    className={`${hideOnXs} w-[2.5px] sm:w-[3px] shrink-0 rounded-full ${
                      isClean
                        ? i % 3 === 0
                          ? "bg-sky-500"
                          : "bg-primary-600"
                        : "bg-gradient-to-t from-rose-400 via-amber-400 to-rose-400 opacity-85"
                    }`}
                    animate={{
                      height: isClean
                        ? [
                            `${Math.max(12, h * 0.45)}%`,
                            `${Math.min(82, h * 0.88)}%`,
                            `${Math.max(12, h * 0.45)}%`,
                          ]
                        : [
                            `${Math.max(18, h * 0.48)}%`,
                            `${h}%`,
                            `${Math.max(16, h * 0.42)}%`,
                          ],
                    }}
                    transition={{
                      duration: isClean ? 1.35 : 0.65,
                      repeat: Infinity,
                      delay: (i % 16) * 0.04,
                      ease: "easeInOut",
                    }}
                  />
                );
              })}
            </div>

            {/* Vertical Optical Purification Gate aligned exactly at splitPct */}
            <div
              style={{ left: splitPct }}
              className="absolute inset-y-0 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
            >
              <div className="px-2 py-0.5 rounded-b-md bg-primary-600 text-white text-[8.5px] sm:text-[9px] font-mono font-bold uppercase tracking-wider shadow-md whitespace-nowrap">
                Noise Shield
              </div>
              <div className="flex-1 w-[2px] bg-gradient-to-b from-primary-600 via-indigo-400 to-primary-600 shadow-[0_0_14px_rgba(79,70,229,0.6)]" />
            </div>
          </div>

          {/* Minimal Bottom Visual Metrics Strip */}
          <div className="mt-4 sm:mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { value: "+24 dB", label: "Voice Clarity", tone: "text-primary-600" },
              { value: "0 ms", label: "Tone Loss", tone: "text-sky-600" },
              { value: "3 Voices", label: "Ready to Split", tone: "text-emerald-600" },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-xl sm:rounded-2xl border border-gray-100 bg-gray-50/80 px-2 sm:px-4 py-2.5 sm:py-3 text-center"
              >
                <div className={`font-display font-bold text-base sm:text-2xl ${m.tone}`}>
                  {m.value}
                </div>
                <div className="text-[10px] sm:text-xs font-medium text-gray-500 mt-0.5">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   STAGE 02 — EXPLODED SPEAKER VOICEPRINT SPLIT (1 Stream → 3 Parallel Tracks)
   ============================================================================ */
function VoiceSplitStage() {
  const tracks = [
    {
      name: "Customer",
      tag: "Voice A · 99.4% Lock",
      icon: User,
      chipBg: "bg-sky-50 border-sky-200 text-sky-700",
      barColor: "bg-sky-500",
      segments: [
        {
          left: "3%",
          width: "44%",
          bars: [32, 64, 88, 52, 76, 40, 92, 58, 72, 36, 84, 48, 68, 34, 78, 50, 62, 38],
        },
        {
          left: "62%",
          width: "24%",
          bars: [40, 74, 56, 88, 44, 66, 80, 48, 62],
        },
      ],
    },
    {
      name: "Support Agent",
      tag: "Voice B · 99.1% Lock",
      icon: Headphones,
      chipBg: "bg-primary-50 border-primary-200 text-primary-700",
      barColor: "bg-primary-600",
      segments: [
        {
          left: "39%",
          width: "32%",
          bars: [46, 82, 60, 94, 48, 76, 54, 88, 62, 70, 42, 80, 52],
        },
        {
          left: "77%",
          width: "20%",
          bars: [38, 72, 86, 50, 68, 44, 78, 56],
        },
      ],
    },
    {
      name: "Supervisor",
      tag: "Voice C · 98.8% Lock",
      icon: Users,
      chipBg: "bg-emerald-50 border-emerald-200 text-emerald-700",
      barColor: "bg-emerald-500",
      segments: [
        {
          left: "54%",
          width: "18%",
          bars: [36, 68, 84, 52, 74, 46, 62],
        },
      ],
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-0 items-center">
        {/* Left Source + Optical Prism Node */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col items-center justify-between lg:justify-center gap-2.5 z-10">
          <div className="rounded-2xl border border-gray-200 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3.5 shadow-soft flex lg:flex-col items-center gap-3 lg:gap-0 lg:text-center flex-1 lg:w-full lg:max-w-[210px]">
            <div className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-primary-600 to-violet-600 text-white shadow-glow-primary lg:mb-2 shrink-0">
              <Split className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="text-left lg:text-center">
              <div className="text-xs font-bold text-gray-900">1 Mixed Audio Signal</div>
              <div className="text-[10.5px] text-gray-500">Zero voice training needed</div>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-violet-50 border border-violet-200 text-[9.5px] sm:text-[10px] font-mono font-bold text-violet-700 shrink-0">
            <Fingerprint className="w-3 h-3" />
            <span className="hidden sm:inline">INSTANT BIOMETRIC SPLIT</span>
            <span className="sm:hidden">⚡ OVERLAP KEPT</span>
          </div>
        </div>

        {/* Center Animated SVG Energy Pipes (Desktop) */}
        <div className="hidden lg:block lg:col-span-1 h-[280px] relative -mx-2">
          <svg viewBox="0 0 80 280" fill="none" className="w-full h-full overflow-visible">
            <path d="M 0 140 C 38 140, 38 44, 80 44" stroke="#e0f2fe" strokeWidth="3.5" />
            <motion.path
              d="M 0 140 C 38 140, 38 44, 80 44"
              stroke="#0ea5e9"
              strokeWidth="2"
              strokeDasharray="9 13"
              animate={{ strokeDashoffset: [44, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
            />
            <path d="M 0 140 L 80 140" stroke="#e0e7ff" strokeWidth="3.5" />
            <motion.path
              d="M 0 140 L 80 140"
              stroke="#4f46e5"
              strokeWidth="2"
              strokeDasharray="9 13"
              animate={{ strokeDashoffset: [44, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            />
            <path d="M 0 140 C 38 140, 38 236, 80 236" stroke="#d1fae5" strokeWidth="3.5" />
            <motion.path
              d="M 0 140 C 38 140, 38 236, 80 236"
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="9 13"
              animate={{ strokeDashoffset: [44, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>

        {/* Right: 3 Exploded Levitating White Glass Speaker Tracks */}
        <div className="lg:col-span-8 relative space-y-3">
          {/* Glowing Vertical Violet Overlap Window Spanning Customer & Agent */}
          <div className="hidden sm:flex flex-col items-center pointer-events-none absolute top-0 bottom-[32%] left-[52%] w-[11%] z-20 rounded-2xl border-2 border-dashed border-violet-400/80 bg-violet-500/[0.07]">
            <span className="-mt-3 px-2 py-0.5 rounded-full bg-violet-600 text-white text-[9px] font-mono font-bold whitespace-nowrap shadow-md">
              ⚡ Overlap Kept
            </span>
          </div>

          {tracks.map((track, idx) => {
            const Icon = track.icon;
            return (
              <motion.div
                key={track.name}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                className="relative rounded-2xl border border-gray-200/90 bg-white p-3.5 sm:p-4 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3.5"
              >
                {/* Speaker Identity Pill */}
                <div className="flex items-center gap-2.5 sm:w-44 shrink-0">
                  <div
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center shrink-0 ${track.chipBg}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">
                      {track.name}
                    </div>
                    <div className="text-[10px] sm:text-[10.5px] font-mono text-gray-500">
                      {track.tag}
                    </div>
                  </div>
                </div>

                {/* Isolated Swimlane Thin Studio Waveform Timeline */}
                <div className="flex-1 h-11 sm:h-12 rounded-xl bg-gray-50/90 border border-gray-100 relative overflow-hidden">
                  {track.segments.map((seg, sIdx) => (
                    <div
                      key={sIdx}
                      style={{ left: seg.left, width: seg.width }}
                      className="absolute inset-y-1.5 rounded-lg bg-white border border-gray-200/70 px-1.5 flex items-center justify-between gap-[1.5px] sm:gap-[2px] shadow-sm overflow-hidden"
                    >
                      {seg.bars.map((h, bIdx) => (
                        <motion.div
                          key={bIdx}
                          className={`w-[2px] shrink-0 rounded-full ${track.barColor}`}
                          animate={{ height: [`${h * 0.42}%`, `${h}%`, `${h * 0.46}%`] }}
                          transition={{
                            duration: 1.1 + idx * 0.15,
                            repeat: Infinity,
                            delay: (bIdx % 8) * 0.06,
                            ease: "easeInOut",
                          }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   STAGE 03 — WHY DIARIZATION-FIRST IS BEST PRACTICE (Instant Visual Compare)
   ============================================================================ */
function BestPracticeCompareStage() {
  const [focus, setFocus] = useState<"both" | "naive" | "vhois">("both");

  return (
    <div className="w-full max-w-5xl mx-auto space-y-3.5">
      {/* Quick Spotlight Filter */}
      <div className="flex items-center justify-center">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-gray-100 border border-gray-200">
          {[
            { id: "both", label: "Side-by-Side" },
            { id: "naive", label: "Text-First" },
            { id: "vhois", label: "Diarization-First" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFocus(tab.id as "both" | "naive" | "vhois")}
              className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-all ${
                focus === tab.id
                  ? tab.id === "naive"
                    ? "bg-rose-600 text-white shadow-sm"
                    : "bg-primary-600 text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
        {/* LEFT CARD: Standard Broken Flow */}
        <motion.div
          animate={{
            opacity: focus === "vhois" ? 0.45 : 1,
            scale: focus === "naive" ? 1.015 : 1,
          }}
          transition={{ duration: 0.25 }}
          onClick={() => setFocus("naive")}
          className="cursor-pointer rounded-2xl sm:rounded-3xl border border-rose-200 bg-gradient-to-b from-rose-50/60 to-white p-4 sm:p-6 shadow-soft flex flex-col justify-between gap-3.5"
        >
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
                <X className="w-3.5 h-3.5" />
                Standard Text-First
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono text-rose-500 font-semibold">
                BROKEN FLOW
              </span>
            </div>

            {/* Visual Mini Pipeline */}
            <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] sm:text-[11px] font-semibold">
              <span className="px-2 py-1 rounded-lg bg-white border border-rose-200 text-gray-700">
                Mixed Audio
              </span>
              <ArrowRight className="w-3 h-3 text-rose-400 shrink-0" />
              <span className="px-2 py-1 rounded-lg bg-rose-100/80 border border-rose-200 text-rose-700">
                1 Flat Blob
              </span>
              <ArrowRight className="w-3 h-3 text-rose-400 shrink-0" />
              <span className="px-2 py-1 rounded-lg bg-white border border-rose-200 text-rose-600">
                Guess Speaker?
              </span>
            </div>

            {/* Broken Text Soup Preview */}
            <div className="rounded-xl sm:rounded-2xl bg-white border border-rose-200/80 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 mb-1.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                Voices merged: impossible to audit
              </div>
              <p className="text-[11.5px] font-mono text-gray-500 leading-relaxed line-clamp-3 sm:line-clamp-4">
                "{NAIVE_FLAT_TRANSCRIPT}"
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-rose-100">
            {["Who promised 48 hrs?", "Overlaps erased", "Broken QA"].map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-rose-50 border border-rose-200 text-[10.5px] font-semibold text-rose-700"
              >
                <X className="w-3 h-3" />
                {pill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* RIGHT CARD: Vhois Diarization-First Best Practice */}
        <motion.div
          animate={{
            opacity: focus === "naive" ? 0.45 : 1,
            scale: focus === "vhois" ? 1.015 : 1,
          }}
          transition={{ duration: 0.25 }}
          onClick={() => setFocus("vhois")}
          className="cursor-pointer rounded-2xl sm:rounded-3xl border-2 border-primary-500 bg-white p-4 sm:p-6 shadow-[0_20px_50px_-15px_rgba(79,70,229,0.20)] flex flex-col justify-between gap-3.5 relative overflow-hidden"
        >
          <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-primary-500/10 blur-2xl pointer-events-none" />

          <div className="relative z-10 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-bold shadow-sm">
                <Check className="w-3.5 h-3.5" />
                Vhois Diarization-First
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono text-emerald-600 font-bold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                BEST PRACTICE
              </span>
            </div>

            {/* Visual Mini Pipeline */}
            <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] sm:text-[11px] font-semibold">
              <span className="px-2 py-1 rounded-lg bg-gray-50 border border-gray-200 text-gray-700">
                Mixed Audio
              </span>
              <ArrowRight className="w-3 h-3 text-primary-500 shrink-0" />
              <span className="px-2 py-1 rounded-lg bg-primary-50 border border-primary-300 text-primary-700 font-bold">
                Split FIRST
              </span>
              <ArrowRight className="w-3 h-3 text-primary-500 shrink-0" />
              <span className="px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold">
                Clean Truth
              </span>
            </div>

            {/* Clean Parallel Lanes Visual */}
            <div className="rounded-xl sm:rounded-2xl bg-slate-50/80 border border-primary-100 p-3.5 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10.5px] font-bold text-sky-700 w-14 sm:w-16 shrink-0">
                  Customer
                </span>
                <div className="flex-1 h-6 rounded-lg bg-white border border-sky-200 px-2 flex items-center text-[11px] text-gray-700 truncate">
                  "Refund abhi tak credit nahi hua..."
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10.5px] font-bold text-primary-700 w-14 sm:w-16 shrink-0">
                  Agent
                </span>
                <div className="flex-1 h-6 rounded-lg bg-white border border-primary-200 px-2 flex items-center justify-between text-[11px] text-gray-700 truncate">
                  <span className="truncate">"Order #4821 priority credit triggered."</span>
                  <span className="ml-1.5 px-1.5 py-0.5 rounded bg-violet-100 text-violet-700 text-[9px] font-mono font-bold shrink-0">
                    Overlap OK
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap gap-1.5 pt-2 border-t border-gray-100">
            {["0% speaker bleed", "Overlaps kept", "100% audit-ready"].map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10.5px] font-semibold text-emerald-700"
              >
                <CheckCircle2 className="w-3 h-3" />
                {pill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================================
   STAGE 04 — LIVE CODE-SWITCHED SPEAKER TRANSCRIPT UI
   ============================================================================ */
function AttributedTranscriptStage() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="rounded-2xl sm:rounded-3xl border border-gray-200/90 bg-white shadow-[0_20px_50px_-20px_rgba(15,23,42,0.10)] overflow-hidden">
        {/* Player Timeline Header */}
        <div className="px-4 sm:px-6 py-3 border-b border-gray-100 bg-gray-50/70 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[11px] sm:text-xs font-bold text-sky-700">
              <Languages className="w-3.5 h-3.5" />
              Hinglish ↔ English Auto
            </span>
            <span className="text-[11px] font-mono text-gray-500">00:00 to 00:18</span>
          </div>

          <div className="flex-1 max-w-xs h-1.5 rounded-full bg-gray-200/80 overflow-hidden relative hidden sm:block">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-sky-500 via-primary-600 to-emerald-500"
              animate={{ width: ["18%", "100%", "18%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <span className="text-[11px] sm:text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 sm:py-1 rounded-full">
            100% Attributed
          </span>
        </div>

        {/* 2x2 Crisp Conversation Dialogue Grid */}
        <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3 bg-gradient-to-b from-white to-slate-50/50">
          {SAMPLE_CONVERSATION.map((turn, idx) => {
            const isCustomer = turn.speaker === "Customer";
            return (
              <motion.div
                key={turn.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`rounded-2xl bg-white border border-gray-200/80 border-l-4 p-3.5 shadow-sm ${
                  isCustomer ? "border-l-sky-500" : "border-l-primary-600"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isCustomer ? "bg-sky-500" : "bg-primary-600"
                      }`}
                    />
                    <span
                      className={`text-xs font-bold ${
                        isCustomer ? "text-sky-700" : "text-primary-700"
                      }`}
                    >
                      {turn.speaker}
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">{turn.time}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    {turn.overlap && (
                      <span className="px-1.5 py-0.5 rounded bg-violet-50 border border-violet-200 text-[9px] font-mono font-bold text-violet-700">
                        ⚡ Overlap
                      </span>
                    )}
                    <span className="px-1.5 py-0.5 rounded bg-gray-100 text-[9px] font-mono font-semibold text-gray-600">
                      {turn.languageTag}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
                  "{turn.text}"
                </p>

                {turn.sentiment && (
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-50 border border-gray-200 text-gray-600">
                      Tone: {turn.sentiment}
                    </span>
                    <div className="flex items-end gap-[2px] h-3">
                      {[35, 80, 50, 95, 42, 70].map((h, i) => (
                        <span
                          key={i}
                          style={{ height: `${h}%` }}
                          className={`w-[2px] rounded-full ${
                            isCustomer ? "bg-sky-400" : "bg-primary-500"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   STAGE 05 — EXPLODED EXECUTIVE INTELLIGENCE BENTO DECK
   ============================================================================ */
function IntelligenceBentoStage() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-4">
        {/* Card 1: Animated Radial QA Score Ring (4 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="md:col-span-4 rounded-2xl sm:rounded-3xl border border-gray-200/90 bg-white p-4 sm:p-5 shadow-soft flex flex-row md:flex-col items-center justify-between md:justify-center gap-4 text-left md:text-center"
        >
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
              <circle cx="60" cy="60" r="50" stroke="#f1f5f9" strokeWidth="10" fill="none" />
              <motion.circle
                cx="60"
                cy="60"
                r="50"
                stroke="#10b981"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
                strokeDasharray="314"
                initial={{ strokeDashoffset: 314 }}
                animate={{ strokeDashoffset: 13 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display font-bold text-2xl sm:text-3xl text-gray-900">96</span>
              <span className="text-[9.5px] font-mono text-gray-400">/ 100</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600">
              Automated QA Score
            </span>
            <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
              100% of Calls Audited
            </span>
          </div>
        </motion.div>

        {/* Middle & Right Bento Cluster (8 cols) */}
        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {/* Card 2: Talk-to-Listen Split Bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="rounded-2xl sm:rounded-3xl border border-gray-200/90 bg-white p-4 sm:p-5 shadow-soft flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-primary-600">
                Talk-to-Listen Ratio
              </span>
              <span className="text-xs font-bold text-emerald-600">Balanced</span>
            </div>

            <div className="my-3 space-y-2">
              <div className="h-3.5 w-full rounded-full bg-gray-100 overflow-hidden flex gap-1 p-0.5">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "42%" }}
                  transition={{ duration: 0.8 }}
                  className="h-full rounded-full bg-primary-600"
                />
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "58%" }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="h-full rounded-full bg-sky-500"
                />
              </div>
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-primary-700">Agent · 42%</span>
                <span className="text-sky-700">Customer · 58%</span>
              </div>
            </div>

            <span className="text-[11px] text-gray-500">Zero monologue · Active listening</span>
          </motion.div>

          {/* Card 3: Customer Sentiment Curve */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="rounded-2xl sm:rounded-3xl border border-gray-200/90 bg-white p-4 sm:p-5 shadow-soft flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-sky-600">
                Sentiment Arc
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                <TrendingUp className="w-3.5 h-3.5" />
                Recovered
              </span>
            </div>

            <div className="my-2.5 h-12 w-full">
              <svg viewBox="0 0 220 56" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="sentCurve" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="50%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M 8 44 C 56 46, 86 24, 134 21 C 170 18, 192 10, 212 8"
                  fill="none"
                  stroke="url(#sentCurve)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                />
                <circle cx="8" cy="44" r="4" fill="#f59e0b" />
                <circle cx="212" cy="8" r="4.5" fill="#10b981" />
              </svg>
            </div>

            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span className="text-amber-600">Frustrated (00:02)</span>
              <span className="text-emerald-600">Relieved (00:14)</span>
            </div>
          </motion.div>

          {/* Card 4: Compliance Checklist */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
            className="rounded-2xl sm:rounded-3xl border border-gray-200/90 bg-white p-4 sm:p-5 shadow-soft space-y-2"
          >
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-violet-600">
              Compliance Auto-Check
            </span>
            <div className="space-y-1.5">
              {["Greeting & Empathy", "Order #4821 Verified", "2-Min SMS SLA Disclosed"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs font-semibold text-gray-800"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    {item}
                  </div>
                )
              )}
            </div>
          </motion.div>

          {/* Card 5: Instant CRM Sync */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="rounded-2xl sm:rounded-3xl border border-primary-200 bg-gradient-to-br from-primary-50/80 via-white to-sky-50/70 p-4 sm:p-5 shadow-soft flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-widest text-primary-700">
                <Zap className="w-3.5 h-3.5" />
                Instant CRM Action
              </span>
              <Sparkles className="w-4 h-4 text-primary-600" />
            </div>
            <div className="my-1.5">
              <div className="text-sm font-bold text-gray-900">Ticket #4821 Updated</div>
              <div className="text-xs text-gray-600 mt-0.5">
                Priority refund confirmed · SMS queued
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
              <Check className="w-3.5 h-3.5" />
              Zero manual agent notes
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function ExplodedStageView({ activeIndex }: { activeIndex: number }) {
  switch (activeIndex) {
    case 0:
      return <RawCallStage />;
    case 1:
      return <VoiceSplitStage />;
    case 2:
      return <BestPracticeCompareStage />;
    case 3:
      return <AttributedTranscriptStage />;
    default:
      return <IntelligenceBentoStage />;
  }
}
