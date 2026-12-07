import { useEffect, useMemo, useRef, useState } from "react";
import { Headphones, Pause, Play, RotateCcw, Sparkles, Volume2 } from "lucide-react";

interface ArticleAudioPlayerProps {
  title: string;
  directAnswer: string;
  body: string;
}

function stripMarkdownForSpeech(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/^\s*>\s+/gm, "")
    .replace(/\|/g, " ")
    .replace(/[-]{3,}/g, " ")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

const WAVE_BARS = [35, 65, 90, 50, 80, 100, 60, 85, 45, 95, 70, 55, 88, 62, 40, 75, 92, 52, 68, 42];

export default function ArticleAudioPlayer({
  title,
  directAnswer,
  body,
}: ArticleAudioPlayerProps) {
  const [supported, setSupported] = useState(false);
  const [mode, setMode] = useState<"brief" | "full">("brief");
  const [rate, setRate] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const activeModeRef = useRef<"brief" | "full">("brief");

  const briefText = useMemo(() => {
    const clean = directAnswer ? `${title}. ${directAnswer}` : title;
    return clean.trim();
  }, [title, directAnswer]);

  const fullText = useMemo(() => {
    const cleanBody = stripMarkdownForSpeech(body);
    return `${title}. ${directAnswer ? `${directAnswer}. ` : ""}${cleanBody}`.slice(0, 14000);
  }, [title, directAnswer, body]);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setSupported(true);
    }
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [title]);

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setProgress(0);
  };

  const startSpeech = (targetMode: "brief" | "full", targetRate: number) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    const text = targetMode === "brief" ? briefText : fullText;
    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = targetRate;
    utterance.lang = "en-IN";

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => /en-IN/i.test(v.lang)) ||
      voices.find((v) => /en-GB|en-US/i.test(v.lang));
    if (preferred) utterance.voice = preferred;

    utterance.onboundary = (event) => {
      if (typeof event.charIndex === "number" && text.length > 0) {
        setProgress(Math.min(100, Math.round((event.charIndex / text.length) * 100)));
      }
    };
    utterance.onend = () => {
      setIsPlaying(false);
      setProgress(100);
    };
    utterance.onerror = () => {
      setIsPlaying(false);
    };

    activeModeRef.current = targetMode;
    setIsPlaying(true);
    setProgress(2);
    window.speechSynthesis.speak(utterance);
  };

  const handleTogglePlay = () => {
    if (!supported) return;
    if (isPlaying) {
      stopSpeech();
    } else {
      startSpeech(mode, rate);
    }
  };

  const handleModeChange = (nextMode: "brief" | "full") => {
    setMode(nextMode);
    if (isPlaying) {
      startSpeech(nextMode, rate);
    } else {
      setProgress(0);
    }
  };

  const handleRateCycle = () => {
    const speeds = [1, 1.25, 1.5];
    const nextRate = speeds[(speeds.indexOf(rate) + 1) % speeds.length];
    setRate(nextRate);
    if (isPlaying) {
      startSpeech(activeModeRef.current, nextRate);
    }
  };

  if (!supported) return null;

  return (
    <div className="mb-8 rounded-2xl border border-gray-200/90 bg-gradient-to-r from-slate-50 via-white to-primary-50/40 p-4 sm:p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause audio reader" : "Listen to this article"}
            className="w-11 h-11 rounded-full bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center shadow-md shadow-primary-600/20 transition-all hover:scale-105 active:scale-95 shrink-0"
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase tracking-wider text-primary-700">
                <Headphones className="w-3.5 h-3.5" />
                Vhois Audio Reader
              </span>
              {isPlaying && (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  <Volume2 className="w-3 h-3 animate-pulse" />
                  Playing
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-gray-600 mt-0.5 truncate">
              {mode === "brief"
                ? "Listen to the 20-second executive summary"
                : "Listen to the complete article hands-free"}
            </p>
          </div>
        </div>

        {/* Animated Waveform + Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="hidden md:flex items-end gap-[3px] h-7 px-2" aria-hidden="true">
            {WAVE_BARS.map((height, idx) => {
              const filled = progress > (idx / WAVE_BARS.length) * 100;
              return (
                <span
                  key={idx}
                  className={`w-[3px] rounded-full transition-all duration-300 ${
                    filled
                      ? "bg-primary-600"
                      : isPlaying
                        ? "bg-primary-300 animate-pulse"
                        : "bg-gray-200"
                  }`}
                  style={{
                    height: `${Math.max(22, isPlaying ? height : Math.round(height * 0.55))}%`,
                    animationDelay: `${idx * 60}ms`,
                  }}
                />
              );
            })}
          </div>

          <div className="inline-flex rounded-full bg-gray-100 p-0.5 border border-gray-200/80">
            <button
              type="button"
              onClick={() => handleModeChange("brief")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                mode === "brief"
                  ? "bg-white text-gray-900 shadow-xs"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <Sparkles className="w-3 h-3 text-primary-600" />
              Brief
            </button>
            <button
              type="button"
              onClick={() => handleModeChange("full")}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                mode === "full"
                  ? "bg-white text-gray-900 shadow-xs"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Full Post
            </button>
          </div>

          <button
            type="button"
            onClick={handleRateCycle}
            title="Change playback speed"
            className="px-2.5 py-1 rounded-full bg-white border border-gray-200 text-[11px] font-mono font-bold text-gray-700 hover:border-primary-300 hover:text-primary-700 transition-colors"
          >
            {rate}x
          </button>

          {progress > 0 && (
            <button
              type="button"
              onClick={stopSpeech}
              title="Reset audio"
              className="p-1.5 rounded-full bg-white border border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Slim progress track */}
      <div className="mt-3 h-1 w-full rounded-full bg-gray-100 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary-600 via-sky-500 to-teal-400 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
