import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, Shuffle } from "lucide-react";

interface KineticWordFieldProps {
  lexicon: string[];
  selectedWord: string | null;
  onSelectWord: (word: string) => void;
}

interface SlotItem {
  id: number;
  word: string;
  display: string;
  isScrambling: boolean;
  sizeClass: string;
  weightClass: string;
  opacityClass: string;
}

const CHAR_TOKENS = [
  "A", "B", "C", "E", "G", "J", "K", "M", "Q", "R", "S", "V", "X", "Z", "7", "{", "}", "(", "+",
];
const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@%&*";

const SLOT_COUNT = 28;

const SIZE_CLASSES = [
  "text-xs sm:text-sm",
  "text-sm sm:text-base",
  "text-base sm:text-lg",
  "text-sm sm:text-xl",
  "text-xs sm:text-base",
];

const WEIGHT_CLASSES = ["font-normal", "font-medium", "font-semibold", "font-bold"];

const OPACITY_CLASSES = ["opacity-65", "opacity-80", "opacity-90", "opacity-100"];

function pickRandomEntry(lexicon: string[]): string {
  // ~18% chance to surface a clickable single character/letter token, 82% a random word from 10k lexicon
  if (Math.random() < 0.16 || lexicon.length === 0) {
    return CHAR_TOKENS[Math.floor(Math.random() * CHAR_TOKENS.length)];
  }
  return lexicon[Math.floor(Math.random() * lexicon.length)];
}

function scrambleString(target: string, progress: number): string {
  const chars = target.split("");
  return chars
    .map((ch, idx) => {
      if (idx / chars.length < progress) return ch;
      return SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
    })
    .join("");
}

export function KineticWordField({
  lexicon,
  selectedWord,
  onSelectWord,
}: KineticWordFieldProps) {
  const [isPaused, setIsPaused] = useState(false);
  const hoveredSlotRef = useRef<number | null>(null);
  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const buildInitialSlots = useCallback((): SlotItem[] => {
    return Array.from({ length: SLOT_COUNT }, (_, id) => {
      const w = pickRandomEntry(lexicon);
      return {
        id,
        word: w,
        display: w,
        isScrambling: false,
        sizeClass: SIZE_CLASSES[id % SIZE_CLASSES.length],
        weightClass: WEIGHT_CLASSES[(id * 3) % WEIGHT_CLASSES.length],
        opacityClass: OPACITY_CLASSES[(id * 2) % OPACITY_CLASSES.length],
      };
    });
  }, [lexicon]);

  const [slots, setSlots] = useState<SlotItem[]>(() => buildInitialSlots());

  // Re-seed once the 10k lexicon finishes loading from /data/words-10k.json
  useEffect(() => {
    if (lexicon.length > 200) {
      setSlots(buildInitialSlots());
    }
  }, [lexicon.length, buildInitialSlots]);

  const triggerSlotMorph = useCallback(
    (slotId: number) => {
      const nextWord = pickRandomEntry(lexicon);
      if (prefersReducedMotion) {
        setSlots((prev) =>
          prev.map((s) =>
            s.id === slotId ? { ...s, word: nextWord, display: nextWord, isScrambling: false } : s
          )
        );
        return;
      }

      const steps = [0.15, 0.45, 0.75, 1];
      steps.forEach((prog, stepIdx) => {
        window.setTimeout(() => {
          if (hoveredSlotRef.current === slotId) return;
          setSlots((prev) =>
            prev.map((s) => {
              if (s.id !== slotId) return s;
              if (prog >= 1) {
                return { ...s, word: nextWord, display: nextWord, isScrambling: false };
              }
              return {
                ...s,
                word: nextWord,
                display: scrambleString(nextWord, prog),
                isScrambling: true,
              };
            })
          );
        }, stepIdx * 65);
      });
    },
    [lexicon, prefersReducedMotion]
  );

  // Continuous staggered kinetic random-word cycling
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      const candidate = Math.floor(Math.random() * SLOT_COUNT);
      if (hoveredSlotRef.current === candidate) return;
      triggerSlotMorph(candidate);
    }, 360);

    return () => window.clearInterval(intervalId);
  }, [isPaused, prefersReducedMotion, triggerSlotMorph]);

  const handleShuffleAll = () => {
    for (let i = 0; i < SLOT_COUNT; i++) {
      if (hoveredSlotRef.current === i) continue;
      window.setTimeout(() => triggerSlotMorph(i), (i % 7) * 45);
    }
  };

  return (
    <section
      aria-label="Kinetic Random Word and Letter Field"
      className="relative z-10 h-[30vh] min-h-[210px] max-h-[270px] shrink-0 border-t border-[#151918]/35 bg-[#97C3B8]/85 backdrop-blur-[2px] flex flex-col justify-between px-5 sm:px-10 lg:px-14 py-3 overflow-hidden"
    >
      {/* Top Hairline Info + Minimalist Kinetic Controls */}
      <div className="max-w-[1260px] w-full mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 font-mono text-[11px] sm:text-xs text-[#151918]/80 tabular-nums">
          <span className="font-bold text-[#151918]">
            {lexicon.length.toLocaleString()}+ words &amp; letters
          </span>
          <span aria-hidden="true">/</span>
          <span className="hidden sm:inline">
            hover to freeze, click any word or letter to inspect
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleShuffleAll}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-bold text-[#151918] border border-[#151918]/50 hover:bg-[#151918] hover:text-[#A4CDC3] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Shuffle className="w-3 h-3" aria-hidden="true" />
            <span>Shuffle</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Resume random word kinetic animation" : "Pause random word animation"}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-bold text-[#151918] border border-[#151918]/50 hover:bg-[#151918] hover:text-[#A4CDC3] transition-colors cursor-pointer whitespace-nowrap"
          >
            {isPaused ? (
              <>
                <Play className="w-3 h-3" aria-hidden="true" />
                <span>Flow</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3" aria-hidden="true" />
                <span>Freeze</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Unboxed Kinetic Typographic Random Word & Letter Cloud */}
      <div className="max-w-[1260px] w-full mx-auto flex-1 flex flex-wrap items-center justify-between gap-x-4 sm:gap-x-6 gap-y-1.5 py-1 overflow-hidden content-center">
        {slots.map((slot) => {
          const isSelected =
            selectedWord &&
            (selectedWord.toLowerCase() === slot.word.toLowerCase() ||
              selectedWord === `Letter '${slot.word}'` ||
              selectedWord === `Digit '${slot.word}'` ||
              selectedWord === `Symbol '${slot.word}'`);

          return (
            <button
              key={slot.id}
              type="button"
              onMouseEnter={() => {
                hoveredSlotRef.current = slot.id;
              }}
              onMouseLeave={() => {
                if (hoveredSlotRef.current === slot.id) {
                  hoveredSlotRef.current = null;
                }
              }}
              onClick={() => onSelectWord(slot.word)}
              className={`font-mono tracking-tight transition-all duration-150 cursor-pointer px-1.5 py-0.5 leading-none select-none ${
                slot.sizeClass
              } ${slot.weightClass} ${
                isSelected
                  ? "bg-[#151918] text-[#A4CDC3] opacity-100 scale-105"
                  : `${slot.opacityClass} text-[#151918] hover:opacity-100 hover:bg-[#151918] hover:text-[#A4CDC3] hover:scale-105`
              } ${slot.isScrambling ? "opacity-50" : ""}`}
            >
              {slot.display}
            </button>
          );
        })}
      </div>
    </section>
  );
}
