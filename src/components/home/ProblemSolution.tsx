import { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Cpu,
  FileAudio,
  LayoutDashboard,
  LineChart,
  Mic,
  MoveHorizontal,
  Network,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

const DELTA_PILLS = [
  { before: "2%", after: "100%", label: "Calls Audited" },
  { before: "Raw MP3", after: "Speaker ID", label: "Searchable Truth" },
  { before: "Manual", after: "Auto-Sync", label: "CRM Notes" },
  { before: "Blind", after: "Verified", label: "Compliance" },
  { before: "Hidden", after: "Live Arc", label: "Churn Risk" },
];

/**
 * Shared pixel-identical Bento Grid skeleton rendered for BOTH "Without Vhois" (left)
 * and "With Vhois AI" (right) so dragging the X-Ray lens smoothly transforms every widget in place.
 */
function OperationsConsoleLayer({ variant }: { variant: "without" | "with" }) {
  const isWith = variant === "with";

  return (
    <div
      className={`w-full h-full flex flex-col ${
        isWith
          ? "bg-white"
          : "bg-gradient-to-br from-[#fff9fa] via-[#fafafa] to-[#fef2f2]/70"
      }`}
    >
      {/* Top Console Chrome Bar */}
      <div
        className={`flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b ${
          isWith ? "border-primary-100 bg-primary-50/40" : "border-rose-100 bg-rose-50/50"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`w-2.5 h-2.5 rounded-full shrink-0 ${
              isWith ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" : "bg-rose-400"
            }`}
          />
          <span
            className={`text-xs sm:text-sm font-bold tracking-tight truncate ${
              isWith ? "text-gray-900" : "text-gray-600"
            }`}
          >
            {isWith ? "Vhois Conversation Intelligence" : "Legacy Call Operations"}
          </span>
        </div>

        <span
          className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${
            isWith
              ? "bg-primary-600 text-white border-primary-600 shadow-sm"
              : "bg-rose-100/90 text-rose-700 border-rose-200"
          }`}
        >
          {isWith ? (
            <>
              <Sparkles className="w-3 h-3" />
              With Vhois AI
            </>
          ) : (
            <>
              <AlertTriangle className="w-3 h-3" />
              Without Vhois AI
            </>
          )}
        </span>
      </div>

      {/* Pixel-Aligned 12-Col Operations Bento Grid (Compact 2-col on mobile) */}
      <div className="p-3 sm:p-6 grid grid-cols-2 md:grid-cols-12 gap-2.5 sm:gap-4 flex-1">
        {/* WIDGET 1: Call Audit Coverage (1 col mobile / 4 cols desktop) */}
        <div
          className={`col-span-1 md:col-span-4 rounded-xl sm:rounded-2xl border p-3 sm:p-4 flex flex-col justify-between min-h-[124px] sm:min-h-[154px] ${
            isWith
              ? "border-emerald-200/80 bg-gradient-to-b from-emerald-50/50 to-white shadow-sm"
              : "border-rose-200/70 bg-white/80"
          }`}
        >
          <div className="flex items-center justify-between gap-1.5">
            <span
              className={`text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider sm:tracking-widest ${
                isWith ? "text-emerald-700" : "text-rose-500"
              }`}
            >
              QA Audits
            </span>
            {isWith ? (
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 shrink-0" />
            ) : (
              <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-400 shrink-0" />
            )}
          </div>

          <div className="my-1.5 sm:my-2">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span
                className={`font-display font-bold text-2xl sm:text-4xl tracking-tight ${
                  isWith ? "text-gray-900" : "text-rose-600"
                }`}
              >
                {isWith ? "100%" : "2%"}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-gray-500">
                {isWith ? "scored" : "sampled"}
              </span>
            </div>

            <div className="mt-2 h-2 sm:h-2.5 w-full rounded-full bg-gray-100 overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  isWith
                    ? "w-full bg-gradient-to-r from-primary-600 to-emerald-500"
                    : "w-[5%] bg-rose-400"
                }`}
              />
            </div>
          </div>

          <div className="text-[10px] sm:text-[11px] font-semibold leading-tight">
            {isWith ? (
              <span className="text-emerald-700">Zero blindspots</span>
            ) : (
              <span className="text-rose-600">98% unreviewed</span>
            )}
          </div>
        </div>

        {/* WIDGET 2: Call #4821 Live Record (full width on mobile / 8 cols desktop) */}
        <div
          className={`col-span-2 order-first md:order-none md:col-span-8 rounded-xl sm:rounded-2xl border p-3 sm:p-4 flex flex-col justify-between min-h-[132px] sm:min-h-[154px] ${
            isWith
              ? "border-primary-200/80 bg-white shadow-sm"
              : "border-gray-200/90 bg-white/75"
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <FileAudio
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${isWith ? "text-primary-600" : "text-gray-400"}`}
              />
              <span className="text-[11px] sm:text-xs font-bold text-gray-900 truncate">
                Call #4821 · Refund Escalation
              </span>
            </div>
            <span
              className={`text-[9.5px] sm:text-[10px] font-mono px-2 py-0.5 rounded-full font-semibold shrink-0 ${
                isWith
                  ? "bg-sky-50 text-sky-700 border border-sky-200"
                  : "bg-gray-100 text-gray-500 border border-gray-200"
              }`}
            >
              {isWith ? "HI ↔ EN · Diarized" : "14m 22s · Raw MP3"}
            </span>
          </div>

          {isWith ? (
            <div className="space-y-1.5 sm:space-y-2">
              <div className="rounded-lg sm:rounded-xl bg-sky-50/70 border border-sky-100 border-l-[3px] border-l-sky-500 px-2.5 sm:px-3 py-1.5 flex items-center justify-between gap-2">
                <p className="text-[11px] sm:text-xs text-gray-800 truncate">
                  <strong className="text-sky-700 mr-1">Customer:</strong>
                  "Mera refund abhi tak credit nahi hua, 48 hours promised."
                </p>
                <span className="text-[9px] font-mono text-gray-400 shrink-0">00:02</span>
              </div>
              <div className="rounded-lg sm:rounded-xl bg-primary-50/70 border border-primary-100 border-l-[3px] border-l-primary-600 px-2.5 sm:px-3 py-1.5 flex items-center justify-between gap-2">
                <p className="text-[11px] sm:text-xs text-gray-800 truncate">
                  <strong className="text-primary-700 mr-1">Agent:</strong>
                  "Order #4821 hold cleared, priority credit triggered."
                </p>
                <span className="text-[9px] font-mono text-emerald-700 font-bold shrink-0">
                  Resolved ✓
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="rounded-lg sm:rounded-xl bg-gray-100/80 border border-dashed border-gray-300 px-3 py-2 flex items-center justify-between gap-3">
                <div className="flex items-center justify-between gap-[2px] flex-1 h-5">
                  {[
                    28, 62, 40, 80, 34, 70, 52, 86, 38, 60, 44, 74, 30, 58, 42, 66,
                    50, 78, 36, 68, 46, 82, 32, 64, 48, 72, 38, 60,
                  ].map((h, idx) => (
                    <span
                      key={idx}
                      style={{ height: `${Math.round(h * 0.22)}px` }}
                      className="w-[2px] shrink-0 rounded-full bg-gray-300/95"
                    />
                  ))}
                </div>
                <span className="text-[9.5px] sm:text-[10px] font-mono text-rose-500 font-bold shrink-0">
                  Unsearchable
                </span>
              </div>
              <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-gray-400 px-0.5">
                <span className="truncate">No speaker ID · No transcript</span>
                <span className="text-rose-500 font-semibold shrink-0 ml-2">Lost on hang-up</span>
              </div>
            </div>
          )}
        </div>

        {/* WIDGET 3: Compliance & Risk Guard (1 col mobile / 4 cols desktop) */}
        <div
          className={`col-span-1 md:col-span-4 rounded-xl sm:rounded-2xl border p-3 sm:p-4 flex flex-col justify-between min-h-[116px] sm:min-h-[126px] ${
            isWith
              ? "border-primary-100 bg-white shadow-sm"
              : "border-rose-200/60 bg-white/75"
          }`}
        >
          <div className="flex items-center justify-between gap-1">
            <span className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider sm:tracking-widest text-gray-500">
              Compliance
            </span>
            {isWith ? (
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 shrink-0" />
            ) : (
              <ShieldAlert className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-400 shrink-0" />
            )}
          </div>

          {isWith ? (
            <div className="space-y-1.5 my-1">
              <div className="text-xs sm:text-sm font-bold text-gray-900">3 / 3 Verified</div>
              <div className="flex flex-wrap gap-1">
                <span className="px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[9.5px] sm:text-[10px] font-semibold text-emerald-700">
                  KYC ✓
                </span>
                <span className="px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[9.5px] sm:text-[10px] font-semibold text-emerald-700">
                  SLA ✓
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-1 my-1">
              <div className="text-xs sm:text-sm font-bold text-rose-600">Unverified</div>
              <div className="text-[10px] sm:text-[11px] text-gray-500 leading-tight">
                Violations caught weeks late
              </div>
            </div>
          )}
        </div>

        {/* WIDGET 4: Sentiment & Churn Radar (1 col mobile / 4 cols desktop) */}
        <div
          className={`col-span-1 md:col-span-4 rounded-xl sm:rounded-2xl border p-3 sm:p-4 flex flex-col justify-between min-h-[116px] sm:min-h-[126px] ${
            isWith
              ? "border-sky-100 bg-white shadow-sm"
              : "border-gray-200/80 bg-white/75"
          }`}
        >
          <div className="flex items-center justify-between gap-1">
            <span className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider sm:tracking-widest text-gray-500">
              Sentiment
            </span>
            {isWith ? (
              <span className="inline-flex items-center gap-0.5 text-[9.5px] sm:text-[10.5px] font-bold text-emerald-600">
                <TrendingUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                Up
              </span>
            ) : (
              <span className="text-[9.5px] sm:text-[10.5px] font-mono font-bold text-gray-400">
                Unknown
              </span>
            )}
          </div>

          <div className="h-9 sm:h-10 my-0.5 flex items-center">
            {isWith ? (
              <svg viewBox="0 0 180 38" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="psSentGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="50%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
                <path
                  d="M 4 32 C 48 33, 74 16, 114 14 C 144 12, 160 6, 176 5"
                  fill="none"
                  stroke="url(#psSentGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="4" cy="32" r="3.5" fill="#f59e0b" />
                <circle cx="176" cy="5" r="4" fill="#10b981" />
              </svg>
            ) : (
              <svg viewBox="0 0 180 38" className="w-full h-full">
                <line
                  x1="4"
                  y1="20"
                  x2="176"
                  y2="20"
                  stroke="#d4d4d8"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
              </svg>
            )}
          </div>

          <div className="flex items-center justify-between text-[9.5px] sm:text-[10.5px] font-semibold">
            {isWith ? (
              <>
                <span className="text-amber-600">Frustrated</span>
                <span className="text-emerald-600">Relieved</span>
              </>
            ) : (
              <span className="text-gray-400 truncate">Churn risk invisible</span>
            )}
          </div>
        </div>

        {/* WIDGET 5: Action Items & CRM Sync (1 col mobile / 4 cols desktop) */}
        <div
          className={`col-span-1 md:col-span-4 rounded-xl sm:rounded-2xl border p-3 sm:p-4 flex flex-col justify-between min-h-[116px] sm:min-h-[126px] ${
            isWith
              ? "border-primary-200 bg-gradient-to-br from-primary-50/70 via-white to-sky-50/50 shadow-sm"
              : "border-dashed border-rose-200 bg-rose-50/25"
          }`}
        >
          <div className="flex items-center justify-between gap-1">
            <span className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider sm:tracking-widest text-gray-500">
              CRM Sync
            </span>
            {isWith ? (
              <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary-600 shrink-0" />
            ) : (
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-400 shrink-0" />
            )}
          </div>

          {isWith ? (
            <div className="space-y-1 my-1">
              <div className="text-xs sm:text-sm font-bold text-gray-900">Auto-Synced</div>
              <div className="text-[10px] sm:text-[11px] text-primary-700 font-semibold leading-tight">
                ✓ Ticket #4821 logged
              </div>
            </div>
          ) : (
            <div className="space-y-1 my-1">
              <div className="text-xs sm:text-sm font-bold text-gray-500">Manual Notes…</div>
              <div className="text-[10px] sm:text-[11px] text-rose-600 font-medium leading-tight">
                3 promises missed
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProblemSolution() {
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { once: true, amount: 0.4 });
  const hasInteractedRef = useRef(false);

  // Slider position in % (0 = 100% With Vhois, 50 = 50/50 Split, 100 = 100% Without Vhois)
  const rawPos = useMotionValue(50);
  const smoothPos = useSpring(rawPos, { stiffness: 260, damping: 32, mass: 0.35 });
  const [dragging, setDragging] = useState(false);
  const [activePreset, setActivePreset] = useState<"without" | "split" | "with">("split");

  const clipPath = useTransform(smoothPos, (v) => `inset(0 0 0 ${v}%)`);
  const handleLeft = useTransform(smoothPos, (v) => `${v}%`);
  const tooltipOpacity = useTransform(smoothPos, [0, 14, 22, 78, 86, 100], [0, 0, 1, 1, 0, 0]);

  // Subtle one-time cinematic nudge when scrolled into view so visitors immediately discover the X-Ray slider
  useEffect(() => {
    if (!isInView || hasInteractedRef.current) return;
    const controls = animate(rawPos, [50, 22, 62, 44], {
      duration: 2.1,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [isInView, rawPos]);

  const setPreset = useCallback(
    (preset: "without" | "split" | "with") => {
      hasInteractedRef.current = true;
      setActivePreset(preset);
      const target = preset === "without" ? 100 : preset === "with" ? 0 : 50;
      rawPos.set(target);
    },
    [rawPos]
  );

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      const clamped = Math.max(0, Math.min(100, pct));
      hasInteractedRef.current = true;
      rawPos.set(clamped);
      if (clamped < 15) setActivePreset("with");
      else if (clamped > 85) setActivePreset("without");
      else setActivePreset("split");
    },
    [rawPos]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
      updateFromClientX(e.clientX);
    },
    [updateFromClientX]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    },
    [dragging, updateFromClientX]
  );

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      const current = rawPos.get();
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        hasInteractedRef.current = true;
        rawPos.set(Math.max(0, current - 8));
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        hasInteractedRef.current = true;
        rawPos.set(Math.min(100, current + 8));
      }
    },
    [rawPos]
  );

  return (
    <section className="relative pt-10 sm:pt-14 pb-16 sm:pb-24 bg-white overflow-hidden">
      {/* Subtle Light Ambient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.045),transparent_75%)] pointer-events-none" />

      <div className="page-bleed relative z-10">
        {/* Crisp Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-8 sm:mb-10 px-2"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-gray-200 bg-white shadow-sm mb-5">
            <span className="w-2 h-2 rounded-full bg-primary-600 animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-700">
              The Intelligence Gap
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-gray-900 tracking-tight leading-[1.12]">
            Your business runs on conversations.
            <br className="hidden sm:block" />
            <span className="text-gray-400 block sm:inline mt-1 sm:mt-0">
              {" "}
              Most of that intelligence disappears.
            </span>
          </h2>
        </motion.div>

        {/* Quick Preset Pill Controls Above Console */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-gray-100/90 border border-gray-200/90 shadow-inner">
            {[
              { id: "without", label: "Without Vhois" },
              { id: "split", label: "Drag X-Ray Split" },
              { id: "with", label: "With Vhois AI" },
            ].map((item) => {
              const active = activePreset === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPreset(item.id as "without" | "split" | "with")}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    active
                      ? item.id === "without"
                        ? "bg-rose-600 text-white shadow-sm"
                        : "bg-primary-600 text-white shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* =========================================================
            WORLD-CLASS INTERACTIVE X-RAY COMPARISON LENS CONSOLE
           ========================================================= */}
        <div className="max-w-5xl mx-auto">
          <div
            ref={stageRef}
            role="slider"
            tabIndex={0}
            aria-label="Drag left or right to compare Without Vhois AI versus With Vhois AI"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(rawPos.get())}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative rounded-2xl sm:rounded-[28px] border border-gray-200/90 bg-white shadow-[0_28px_70px_-24px_rgba(15,23,42,0.14)] select-none touch-pan-y md:touch-none cursor-ew-resize focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
          >
            {/* Clipped Inner Console Surface */}
            <div className="relative rounded-2xl sm:rounded-[28px] overflow-hidden">
              {/* Base Layer: WITHOUT Vhois AI (Exposed on Left Side) */}
              <OperationsConsoleLayer variant="without" />

              {/* Overlay Layer: WITH Vhois AI (Revealed on Right Side via GPU clip-path) */}
              <motion.div
                style={{ clipPath }}
                className="absolute inset-0 pointer-events-none"
              >
                <OperationsConsoleLayer variant="with" />
              </motion.div>
            </div>

            {/* Draggable Royal Indigo Optical Lens Divider & Grip Handle */}
            <motion.div
              style={{ left: handleLeft }}
              className="absolute inset-y-0 -translate-x-1/2 z-30 w-12 touch-none flex flex-col items-center justify-center cursor-ew-resize"
            >
              {/* Luminous Vertical Laser Seam */}
              <div className="w-[2.5px] h-full rounded-full bg-gradient-to-b from-primary-400 via-primary-600 to-indigo-500 shadow-[0_0_24px_rgba(79,70,229,0.65)]" />

              {/* Tactile Circular Glass Drag Handle */}
              <div
                className={`absolute top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border-2 border-primary-600 shadow-[0_8px_28px_rgba(79,70,229,0.35)] flex items-center justify-center transition-transform ${
                  dragging ? "scale-110" : "scale-100"
                }`}
              >
                <MoveHorizontal className="w-4 h-4 text-primary-600" />
              </div>

              {/* Floating Micro-Instruction Tag (fades cleanly near edges so it never clips) */}
              <motion.div
                style={{ opacity: tooltipOpacity }}
                className="hidden sm:block absolute bottom-4 px-2.5 py-1 rounded-full bg-gray-900/85 text-white text-[10px] font-mono font-semibold whitespace-nowrap backdrop-blur-md shadow-md pointer-events-none"
              >
                ← Drag to reveal Vhois AI →
              </motion.div>
            </motion.div>
          </div>

          {/* 5 Compact Visual Transformation Delta Pills Underneath */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {DELTA_PILLS.map((pill) => (
              <button
                key={pill.label}
                type="button"
                onClick={() => setPreset(activePreset === "with" ? "split" : "with")}
                className="group rounded-2xl border border-gray-200/80 bg-white px-3.5 py-3 text-left shadow-sm hover:border-primary-300 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold">
                  <span className="text-rose-500 line-through decoration-rose-300">
                    {pill.before}
                  </span>
                  <span className="text-gray-300">→</span>
                  <span className="text-primary-600">{pill.after}</span>
                </div>
                <div className="text-[11px] font-semibold text-gray-600 mt-1 group-hover:text-gray-900 transition-colors">
                  {pill.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const PIPELINE = [
  {
    step: "01",
    icon: Mic,
    title: "Capture",
    desc: "Seamless ingestion from cloud platforms and physical on-ground environments.",
    color: {
      ring1: "border-blue-300",
      ring2: "border-blue-200",
      core: "bg-blue-50",
      icon: "text-blue-500",
      badge: "bg-blue-500",
    },
  },
  {
    step: "02",
    icon: Cpu,
    title: "Process",
    desc: "Precision speaker diarization & noise-filtering AI.",
    color: {
      ring1: "border-indigo-300",
      ring2: "border-indigo-200",
      core: "bg-indigo-50",
      icon: "text-indigo-500",
      badge: "bg-indigo-500",
    },
  },
  {
    step: "03",
    icon: LineChart,
    title: "Analyze",
    desc: "Extract commitments & customer intent.",
    color: {
      ring1: "border-violet-300",
      ring2: "border-violet-200",
      core: "bg-violet-50",
      icon: "text-violet-500",
      badge: "bg-violet-500",
    },
  },
  {
    step: "04",
    icon: LayoutDashboard,
    title: "Discover",
    desc: "Visual dashboards & searchable transcripts.",
    color: {
      ring1: "border-fuchsia-300",
      ring2: "border-fuchsia-200",
      core: "bg-fuchsia-50",
      icon: "text-fuchsia-500",
      badge: "bg-fuchsia-500",
    },
  },
  {
    step: "05",
    icon: Network,
    title: "Act",
    desc: "Automated CRM updates & follow-ups.",
    color: {
      ring1: "border-rose-300",
      ring2: "border-rose-200",
      core: "bg-rose-50",
      icon: "text-rose-500",
      badge: "bg-rose-500",
    },
  },
];

export function HowItWorksStrip() {
  return (
    <section id="how-it-works" className="relative pt-0 pb-8 bg-white overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.04),transparent_70%)] rounded-full -translate-y-1/2" />
        <div className="absolute top-1/2 right-1/4 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.04),transparent_70%)] rounded-full -translate-y-1/2" />
      </div>

      <div className="page-bleed relative z-10">
        <div className="text-center mb-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-500">
              The Intelligence Pipeline
            </p>
          </motion.div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          {/* Vertical Mobile Track - Compact Timeline */}
          <div className="lg:hidden absolute top-[2rem] bottom-[2rem] left-[3.5rem] sm:left-[4.5rem] w-[2px] bg-gray-100 z-0">
            <motion.div
              className="absolute top-0 left-0 w-full h-[40%] bg-gradient-to-b from-transparent via-primary-500 to-transparent"
              animate={{ top: ["-40%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* Horizontal Desktop Track */}
          <div className="hidden lg:block absolute top-[4rem] left-[10%] right-[10%] h-[2px] bg-gray-100 z-0">
            <motion.div
              className="absolute top-0 left-0 h-full w-[40%] bg-gradient-to-r from-transparent via-primary-500 to-transparent"
              animate={{ left: ["-40%", "100%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute top-1/2 left-1/4 w-1.5 h-1.5 rounded-full bg-primary-400 -translate-y-1/2 shadow-[0_0_10px_rgba(79,70,229,0.8)] animate-pulse" />
            <div
              className="absolute top-1/2 left-2/4 w-1.5 h-1.5 rounded-full bg-primary-400 -translate-y-1/2 shadow-[0_0_10px_rgba(79,70,229,0.8)] animate-pulse"
              style={{ animationDelay: "1s" }}
            />
            <div
              className="absolute top-1/2 left-3/4 w-1.5 h-1.5 rounded-full bg-primary-400 -translate-y-1/2 shadow-[0_0_10px_rgba(79,70,229,0.8)] animate-pulse"
              style={{ animationDelay: "2s" }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-4 relative z-10 px-4 sm:px-8 lg:px-0">
            {PIPELINE.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.1, duration: 0.6, type: "spring" }}
                  className="relative flex flex-row lg:flex-col items-center lg:items-center text-left lg:text-center group gap-5 lg:gap-0"
                >
                  <div className="relative lg:mb-4 w-20 h-20 lg:w-28 lg:h-28 flex items-center justify-center shrink-0">
                    <div className="absolute inset-0 bg-primary-400/20 rounded-full blur-[15px] lg:blur-[25px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                    <motion.div
                      className={`absolute inset-0 rounded-full border-[1.5px] border-dashed ${item.color.ring1} group-hover:border-primary-400 transition-colors duration-500`}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    />

                    <motion.div
                      className={`absolute inset-1.5 lg:inset-2 rounded-full border border-solid ${item.color.ring2} group-hover:border-primary-200 transition-colors duration-500`}
                      animate={{ rotate: -360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    />

                    <div
                      className={`relative w-14 h-14 lg:w-20 lg:h-20 rounded-full ${item.color.core} shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white flex items-center justify-center group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(79,70,229,0.2)] transition-all duration-500 z-10 overflow-hidden`}
                    >
                      <Icon
                        className={`w-5 h-5 lg:w-7 lg:h-7 ${item.color.icon} group-hover:scale-110 transition-transform duration-500 relative z-10`}
                      />
                    </div>

                    <div
                      className={`absolute -top-1 -right-1 lg:-top-2 lg:-right-2 w-6 h-6 lg:w-8 lg:h-8 rounded-full ${item.color.badge} border-2 lg:border-[3px] border-white flex items-center justify-center shadow-md group-hover:scale-110 transition-all duration-500 z-20`}
                    >
                      <span className="font-display font-bold text-[9px] lg:text-xs text-white">
                        {item.step}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-lg lg:text-xl text-gray-900 mb-1 lg:mb-2 group-hover:text-primary-600 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-xs lg:text-sm leading-relaxed font-medium max-w-[200px] lg:mx-auto">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
