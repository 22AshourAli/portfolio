import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Square, Volume2, X, Settings } from "lucide-react";
import { useAppPrefs } from "@/hooks/use-app-prefs";

type ReaderState = "idle" | "reading" | "paused";

export function SiteReader() {
  const { lang } = useAppPrefs();
  const [isOpen, setIsOpen] = useState(false);
  const [state, setState] = useState<ReaderState>("idle");
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const cancelRef = useRef(false);

  const getCleanText = useCallback(() => {
    const main = document.querySelector("main");
    if (!main) return "";

    const clone = main.cloneNode(true) as HTMLElement;

    clone.querySelectorAll("script, style, noscript, [aria-hidden='true']").forEach((el) => el.remove());
    clone.querySelectorAll("button, nav, .cursor-glow, .sr-only").forEach((el) => el.remove());

    const texts: string[] = [];
    const walker = document.createTreeWalker(clone, NodeFilter.SHOW_TEXT, null);
    let node: Text | null;
    while ((node = walker.nextNode() as Text | null)) {
      const t = node.textContent?.trim();
      if (t && t.length > 1) texts.push(t);
    }

    return texts.join(". ");
  }, []);

  const speak = useCallback((text: string) => {
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel();
    cancelRef.current = false;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === "ar" ? "ar-SA" : "en-US";
    utterance.rate = speed;
    utterance.pitch = 1;
    utterance.volume = 1;

    const voices = window.speechSynthesis.getVoices();
    const preferred = lang === "ar"
      ? voices.find((v) => v.lang.startsWith("ar"))
      : voices.find((v) => v.lang.startsWith("en") && v.name.includes("Google"))
        || voices.find((v) => v.lang.startsWith("en"));
    if (preferred) utterance.voice = preferred;

    const totalLen = text.length;
    utterance.onboundary = (e) => {
      if (cancelRef.current) return;
      setProgress(Math.round((e.charIndex / totalLen) * 100));
    };

    utterance.onend = () => {
      if (!cancelRef.current) {
        setState("idle");
        setProgress(100);
        setTimeout(() => setProgress(0), 1500);
      }
    };

    utterance.onerror = () => {
      if (!cancelRef.current) {
        setState("idle");
        setProgress(0);
      }
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setState("reading");
  }, [lang, speed]);

  const handlePlay = useCallback(() => {
    if (state === "reading") {
      window.speechSynthesis.pause();
      setState("paused");
      return;
    }
    if (state === "paused") {
      window.speechSynthesis.resume();
      setState("reading");
      return;
    }
    const text = getCleanText();
    if (text) speak(text);
  }, [state, getCleanText, speak]);

  const handleStop = useCallback(() => {
    cancelRef.current = true;
    window.speechSynthesis.cancel();
    setState("idle");
    setProgress(0);
  }, []);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const stateLabel = state === "reading"
    ? (lang === "ar" ? "جاري القراءة" : "Reading")
    : state === "paused"
      ? (lang === "ar" ? "متوقف مؤقتاً" : "Paused")
      : (lang === "ar" ? "اقرأ الموقع" : "Read Site");

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        aria-label={lang === "ar" ? "قارئ الموقع" : "Site Reader"}
        className="cursor-pointer fixed bottom-44 end-6 z-40 h-11 w-11 grid place-items-center rounded-full glass hover:border-primary hover:text-primary transition-colors"
      >
        <Volume2 className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={lang === "ar" ? "قارئ الموقع" : "Site Reader"}
            className="fixed bottom-60 end-6 z-50 w-72 glass rounded-2xl p-5 shadow-elevated border border-border"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-sm font-bold flex items-center gap-2">
                <Volume2 className="h-4 w-4 accent-text" />
                {lang === "ar" ? "قارئ الموقع" : "Site Reader"}
              </h3>
              <button
                onClick={() => {
                  handleStop();
                  setIsOpen(false);
                }}
                aria-label={lang === "ar" ? "إغلاق" : "Close"}
                className="cursor-pointer h-7 w-7 grid place-items-center rounded-full hover:bg-secondary transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="text-xs text-muted-foreground mb-4">
              {lang === "ar"
                ? "سيتم قراءة محتوى الموقع بالكامل بصوت عالٍ"
                : "Reads the entire site content aloud"}
            </p>

            {progress > 0 && (
              <div className="mb-4">
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <p className="text-[10px] text-muted-foreground mt-1 text-right font-mono">
                  {progress}%
                </p>
              </div>
            )}

            <div className="flex items-center justify-center gap-3 mb-4">
              <button
                onClick={handlePlay}
                aria-label={
                  state === "reading"
                    ? (lang === "ar" ? "إيقاف مؤقت" : "Pause")
                    : state === "paused"
                      ? (lang === "ar" ? "استئناف" : "Resume")
                      : (lang === "ar" ? "تشغيل" : "Play")
                }
                className={`cursor-pointer h-12 w-12 grid place-items-center rounded-full transition-all ${
                  state === "reading"
                    ? "bg-amber-500/20 text-amber-400 hover:bg-amber-500/30"
                    : "bg-primary text-primary-foreground hover:scale-105 shadow-glow"
                }`}
              >
                {state === "reading" ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5 ms-0.5" />
                )}
              </button>

              {(state === "reading" || state === "paused") && (
                <button
                  onClick={handleStop}
                  aria-label={lang === "ar" ? "إيقاف" : "Stop"}
                  className="cursor-pointer h-12 w-12 grid place-items-center rounded-full bg-destructive/20 text-destructive hover:bg-destructive/30 transition-colors"
                >
                  <Square className="h-5 w-5" />
                </button>
              )}
            </div>

            <p className="text-center text-xs font-mono text-muted-foreground mb-3">
              {stateLabel}
            </p>

            <div className="border-t border-border pt-3">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <Settings className="h-3 w-3" />
                  {lang === "ar" ? "السرعة" : "Speed"}
                </label>
                <span className="text-xs font-mono accent-text">{speed}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.25"
                value={speed}
                onChange={(e) => {
                  const newSpeed = parseFloat(e.target.value);
                  setSpeed(newSpeed);
                  if (state === "reading") {
                    const text = getCleanText();
                    if (text) {
                      cancelRef.current = true;
                      window.speechSynthesis.cancel();
                      cancelRef.current = false;
                      const utterance = new SpeechSynthesisUtterance(text);
                      utterance.lang = lang === "ar" ? "ar-SA" : "en-US";
                      utterance.rate = newSpeed;
                      const voices = window.speechSynthesis.getVoices();
                      const preferred = lang === "ar"
                        ? voices.find((v) => v.lang.startsWith("ar"))
                        : voices.find((v) => v.lang.startsWith("en"));
                      if (preferred) utterance.voice = preferred;
                      utterance.onboundary = (ev) => {
                        setProgress(Math.round((ev.charIndex / text.length) * 100));
                      };
                      utterance.onend = () => {
                        setState("idle");
                        setProgress(100);
                        setTimeout(() => setProgress(0), 1500);
                      };
                      window.speechSynthesis.speak(utterance);
                    }
                  }
                }}
                className="w-full h-1.5 rounded-full bg-secondary appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer"
                aria-label={lang === "ar" ? "سرعة القراءة" : "Reading speed"}
              />
              <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                <span>0.5x</span>
                <span>2x</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
