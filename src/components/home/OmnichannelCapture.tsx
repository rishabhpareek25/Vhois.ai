import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  MapPin,
  PhoneCall,
  Radio,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import VhoisBrandLogo from "../VhoisBrandLogo";

interface ChannelSpec {
  id: string;
  title: string;
  subtitle: string;
  modeTag: "Online" | "Offline";
  icon: typeof Video;
  stroke: string;
  activeBorder: string;
  iconBg: string;
  badgeBg: string;
  sessionTitle: string;
  speakers: {
    name: string;
    role: string;
    colorBar: string;
    dot: string;
    lock: string;
    bars: number[];
  }[];
  highlightLabel: string;
  highlightText: string;
  chips: string[];
}

const CHANNELS: ChannelSpec[] = [
  {
    id: "meetings",
    title: "Cloud Meetings",
    subtitle: "Zoom · Teams · Google Meet",
    modeTag: "Online",
    icon: Video,
    stroke: "#4f46e5",
    activeBorder: "border-primary-500 bg-primary-50/50 shadow-glow-primary",
    iconBg: "bg-primary-100 text-primary-700",
    badgeBg: "bg-primary-50 text-primary-700 border-primary-200",
    sessionTitle: "Q3 Enterprise Renewal · 38m",
    speakers: [
      {
        name: "Account Executive",
        role: "Voice A",
        colorBar: "bg-primary-600",
        dot: "bg-primary-600",
        lock: "99.3%",
        bars: [34, 72, 54, 88, 42, 76, 62, 92, 48, 70, 56, 84, 38, 66],
      },
      {
        name: "VP Procurement",
        role: "Voice B",
        colorBar: "bg-sky-500",
        dot: "bg-sky-500",
        lock: "99.1%",
        bars: [48, 82, 60, 44, 90, 52, 74, 38, 86, 64, 50, 78, 46, 68],
      },
    ],
    highlightLabel: "Action Synced",
    highlightText: "Security questionnaire & annual rollout pricing assigned to Ops · Due Friday.",
    chips: ["Auto Minutes", "Owner Assigned", "CRM Synced"],
  },
  {
    id: "telephony",
    title: "Calls & Dialers",
    subtitle: "Contact Centers · SIP · Cloud Voice",
    modeTag: "Online",
    icon: PhoneCall,
    stroke: "#0284c7",
    activeBorder: "border-sky-500 bg-sky-50/50 shadow-[0_0_24px_rgba(2,132,199,0.16)]",
    iconBg: "bg-sky-100 text-sky-700",
    badgeBg: "bg-sky-50 text-sky-700 border-sky-200",
    sessionTitle: "Support Escalation #4821 · HI↔EN",
    speakers: [
      {
        name: "Customer",
        role: "Voice A",
        colorBar: "bg-sky-500",
        dot: "bg-sky-500",
        lock: "99.4%",
        bars: [52, 86, 40, 78, 64, 94, 48, 70, 58, 88, 42, 74, 60, 82],
      },
      {
        name: "Support Agent",
        role: "Voice B",
        colorBar: "bg-primary-600",
        dot: "bg-primary-600",
        lock: "99.2%",
        bars: [38, 68, 84, 50, 72, 44, 88, 60, 76, 46, 82, 54, 66, 40],
      },
    ],
    highlightLabel: "QA & Compliance",
    highlightText: "QA Score 96/100 · Mandatory SLA disclosed · Refund ticket auto-resolved.",
    chips: ["100% Audited", "Overlap Clean", "HI ↔ EN Auto"],
  },
  {
    id: "rooms",
    title: "Physical Rooms",
    subtitle: "Boardrooms · Single Tabletop Mic",
    modeTag: "Offline",
    icon: Building2,
    stroke: "#7c3aed",
    activeBorder: "border-violet-500 bg-violet-50/50 shadow-[0_0_24px_rgba(124,58,237,0.16)]",
    iconBg: "bg-violet-100 text-violet-700",
    badgeBg: "bg-violet-50 text-violet-700 border-violet-200",
    sessionTitle: "Boardroom B · 4 Voices · 1 Mic",
    speakers: [
      {
        name: "Operations Head",
        role: "Voice A",
        colorBar: "bg-violet-600",
        dot: "bg-violet-600",
        lock: "99.0%",
        bars: [44, 78, 62, 90, 48, 84, 54, 70, 86, 42, 76, 58, 80, 46],
      },
      {
        name: "Regional Leads (3)",
        role: "Voices B–D",
        colorBar: "bg-emerald-500",
        dot: "bg-emerald-500",
        lock: "98.8%",
        bars: [60, 42, 84, 66, 50, 92, 46, 74, 58, 88, 52, 70, 44, 78],
      },
    ],
    highlightLabel: "Room Separation",
    highlightText: "4 cross-talking voices cleanly split from a single shared room mic.",
    chips: ["Room Echo Cut", "4 Voices Split", "Decision Log"],
  },
  {
    id: "field",
    title: "Branch & Field",
    subtitle: "Counter Desks · In-Person Visits",
    modeTag: "Offline",
    icon: MapPin,
    stroke: "#059669",
    activeBorder: "border-emerald-500 bg-emerald-50/50 shadow-[0_0_24px_rgba(5,150,105,0.16)]",
    iconBg: "bg-emerald-100 text-emerald-700",
    badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    sessionTitle: "Branch Desk #04 · Walk-in Advisory",
    speakers: [
      {
        name: "Relationship Mgr",
        role: "Voice A",
        colorBar: "bg-emerald-500",
        dot: "bg-emerald-500",
        lock: "99.1%",
        bars: [40, 74, 56, 86, 46, 70, 88, 52, 66, 80, 44, 72, 58, 76],
      },
      {
        name: "Walk-in Client",
        role: "Voice B",
        colorBar: "bg-sky-500",
        dot: "bg-sky-500",
        lock: "98.9%",
        bars: [54, 84, 48, 72, 62, 90, 40, 76, 52, 82, 46, 68, 56, 74],
      },
    ],
    highlightLabel: "On-Ground Proof",
    highlightText: "Walk-in KYC explanation verified · Ambient counter chatter removed (-29 dB).",
    chips: ["Lobby Noise Cut", "KYC Verified", "Zero Paperwork"],
  },
];

export default function OmnichannelCapture() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [userLocked, setUserLocked] = useState(false);

  // Subtle auto-cycle across channels until visitor clicks one
  useEffect(() => {
    if (userLocked) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CHANNELS.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [userLocked]);

  const handleSelect = (idx: number) => {
    setUserLocked(true);
    setActiveIdx(idx);
  };

  const active = CHANNELS[activeIdx];
  // Vertical Y anchors for the 4 left cards inside SVG viewBox 0..340
  const anchorYs = [42, 128, 212, 298];

  return (
    <section className="relative py-12 sm:py-16 bg-gradient-to-b from-white via-[#f8faff] to-white border-y border-gray-100 overflow-hidden">
      {/* Subtle Ambient Light */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[420px] bg-[radial-gradient(ellipse,rgba(79,70,229,0.06),rgba(14,165,233,0.03),transparent_70%)]" />
      </div>

      <div className="page-bleed relative z-10 max-w-6xl mx-auto">
        {/* Compact Crisp Header | Designed to Fit Entire Section in 1 Window */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-primary-200/80 shadow-sm text-[11px] font-bold uppercase tracking-[0.18em] text-primary-700 mb-3">
            <Users className="w-3.5 h-3.5 text-primary-600" />
            <span>Omnichannel Diarization</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-gray-900 tracking-tight leading-[1.1]">
            Capture intelligence{" "}
            <span className="text-gradient">anywhere you speak.</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-500">
            Online calls, virtual meetings, physical boardrooms, and branch desks in one unified engine.{" "}
            <span className="text-xs text-gray-400">(Illustrative channel preview below.)</span>
          </p>
        </div>

        {/* =========================================================
            ONE-WINDOW INTERACTIVE 3-COLUMN ARCHITECTURE
           ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-0 items-center">
          {/* LEFT 4 COLS: Interactive Channel Selector Cards */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3">
            {CHANNELS.map((ch, idx) => {
              const Icon = ch.icon;
              const isActive = activeIdx === idx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`group text-left rounded-2xl border p-3 sm:p-3.5 transition-all duration-200 flex items-center gap-3 ${
                    isActive
                      ? ch.activeBorder
                      : "border-gray-200/90 bg-white hover:border-gray-300 shadow-sm"
                  }`}
                >
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                      isActive ? ch.iconBg : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-bold text-xs sm:text-sm text-gray-900 truncate">
                        {ch.title}
                      </span>
                      <span
                        className={`hidden sm:inline-block text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border ${
                          ch.modeTag === "Online"
                            ? "bg-indigo-50 text-indigo-700 border-indigo-200/70"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200/70"
                        }`}
                      >
                        {ch.modeTag}
                      </span>
                    </div>
                    <p className="text-[10.5px] sm:text-xs text-gray-500 truncate mt-0.5">
                      {ch.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* CENTER 3 COLS: Animated SVG Optical Conduits + Vhois Brand Hub (Desktop) */}
          <div className="hidden lg:flex lg:col-span-3 items-center justify-center relative h-[340px]">
            {/* Left-to-Center 4 Curved Signal Pipes + Center-to-Right Output Pipe */}
            <svg
              viewBox="0 0 260 340"
              fill="none"
              className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
            >
              {CHANNELS.map((ch, idx) => {
                const y = anchorYs[idx];
                const isActive = activeIdx === idx;
                const d = `M 0 ${y} C 64 ${y}, 74 170, 130 170`;
                return (
                  <g key={ch.id}>
                    <path
                      d={d}
                      stroke={isActive ? ch.stroke : "#e5e7eb"}
                      strokeOpacity={isActive ? 0.25 : 0.9}
                      strokeWidth={isActive ? 3.5 : 2}
                    />
                    {isActive && (
                      <motion.path
                        d={d}
                        stroke={ch.stroke}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray="10 14"
                        animate={{ strokeDashoffset: [48, 0] }}
                        transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
                      />
                    )}
                  </g>
                );
              })}

              {/* Center-to-Right Clean Output Optical Beam */}
              <path d="M 130 170 L 260 170" stroke="#e0e7ff" strokeWidth="4" />
              <motion.path
                d="M 130 170 L 260 170"
                stroke={active.stroke}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="10 14"
                animate={{ strokeDashoffset: [48, 0] }}
                transition={{ duration: 0.95, repeat: Infinity, ease: "linear" }}
              />
            </svg>

            {/* Luminous Vhois Core Hub */}
            <div className="relative z-10 flex items-center justify-center">
              <motion.div
                className="absolute -inset-4 rounded-full border border-dashed border-primary-300/70"
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute -inset-2 rounded-full bg-primary-500/10 blur-md"
                animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="relative w-24 h-24 rounded-full bg-white border border-primary-200 shadow-[0_14px_40px_-10px_rgba(79,70,229,0.28)] flex flex-col items-center justify-center">
                <VhoisBrandLogo variant="compact" tone="light" height={38} />
                <span className="text-[8.5px] font-mono font-bold uppercase tracking-widest text-primary-700 mt-1">
                  ONE CORE
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Compact Hub Connector Pill */}
          <div className="flex lg:hidden items-center justify-center -my-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-primary-200 shadow-sm">
              <VhoisBrandLogo variant="compact" tone="light" height={20} />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary-700">
                Vhois Unified Diarization Core
              </span>
            </div>
          </div>

          {/* RIGHT 5 COLS: Live Real-Time Separated Intelligence Console */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-gray-200/90 bg-white shadow-[0_22px_55px_-20px_rgba(15,23,42,0.12)] overflow-hidden">
              {/* Top Console Chrome */}
              <div className="px-4 sm:px-5 py-3 border-b border-gray-100 bg-gray-50/75 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Radio className="w-3.5 h-3.5 text-primary-600 animate-pulse shrink-0" />
                  <span className="text-xs font-bold text-gray-900 truncate">
                    {active.sessionTitle}
                  </span>
                </div>
                <span
                  className={`shrink-0 text-[9.5px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${active.badgeBg}`}
                >
                  {active.modeTag} · Live
                </span>
              </div>

              {/* Dynamic Channel Output Body */}
              <div className="p-4 sm:p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    className="space-y-3"
                  >
                    {/* Separated Speaker Tracks with Thin 2px Studio Needles */}
                    <div className="space-y-2.5">
                      {active.speakers.map((sp, sIdx) => (
                        <div
                          key={sp.name}
                          className="rounded-2xl border border-gray-100 bg-gray-50/80 px-3.5 py-2.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0 w-24 sm:w-36 shrink-0">
                            <div className="flex items-center gap-1.5">
                              <span className={`w-2 h-2 rounded-full ${sp.dot} shrink-0`} />
                              <span className="text-xs font-bold text-gray-900 truncate">
                                {sp.name}
                              </span>
                            </div>
                            <span className="text-[10px] font-mono text-gray-500">
                              {sp.role} · {sp.lock}
                            </span>
                          </div>

                          <div className="flex-1 h-7 flex items-center justify-between gap-[2px]">
                            {sp.bars.map((h, bIdx) => (
                              <motion.div
                                key={bIdx}
                                className={`w-[2px] shrink-0 rounded-full ${sp.colorBar}`}
                                animate={{ height: [`${h * 0.4}%`, `${h}%`, `${h * 0.45}%`] }}
                                transition={{
                                  duration: 1.15 + sIdx * 0.15,
                                  repeat: Infinity,
                                  delay: (bIdx % 7) * 0.06,
                                  ease: "easeInOut",
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Extracted Business Highlight */}
                    <div className="rounded-2xl border border-primary-100 bg-gradient-to-r from-primary-50/60 via-white to-sky-50/50 p-3.5">
                      <div className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-primary-700 mb-1">
                        <Sparkles className="w-3 h-3" />
                        {active.highlightLabel}
                      </div>
                      <p className="text-xs text-gray-700 leading-relaxed font-medium">
                        {active.highlightText}
                      </p>
                    </div>

                    {/* Crisp Verification Chips */}
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {active.chips.map((chip) => (
                        <span
                          key={chip}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[10.5px] font-semibold text-emerald-700"
                        >
                          <CheckCircle2 className="w-3 h-3 shrink-0" />
                          {chip}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
