import { useEffect, useRef, useState } from "react";

interface AsciiWaveFieldProps {
  lexicon: string[];
  onSelectToken: (token: string) => void;
}

interface FloatingWord {
  row: number;
  col: number;
  speed: number;
  word: string;
}

// Ordered ASCII luminance ramp matching the reference video's fluid texture
const RAMP = " .'`^\",:;Il!i><~+_-?][}{1)(|\\/*tfjrxnuvczXYUJCLQ0OZmwqpdbkhao#MW&8%B@$";

export function AsciiWaveField({ lexicon, onSelectToken }: AsciiWaveFieldProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;

  const lexiconRef = useRef(lexicon);
  lexiconRef.current = lexicon;

  const hoverRef = useRef<{ row: number; col: number; token: string; startCol: number; len: number } | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: -1, y: -1, active: false });
  const wordsRef = useRef<FloatingWord[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const cellW = 8.4;
    const cellH = 14;
    let cols = 120;
    let rows = 16;
    let dpr = 1;
    let width = 1000;
    let height = 220;

    const pickWord = () => {
      const list = lexiconRef.current;
      if (!list.length) return "Java";
      const poolSize = list.length > 12000 && Math.random() < 0.55 ? 12000 : list.length;
      return list[Math.floor(Math.random() * poolSize)];
    };

    const seedWords = () => {
      const targetCount = Math.max(8, Math.min(20, Math.round(cols / 9)));
      wordsRef.current = Array.from({ length: targetCount }, (_, idx) => ({
        row: 2 + ((idx * 3) % Math.max(1, rows - 3)),
        col: Math.random() * cols,
        speed: 1.8 + Math.random() * 2.6,
        word: pickWord(),
      }));
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(180, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      cols = Math.max(40, Math.floor(width / cellW));
      rows = Math.max(10, Math.floor(height / cellH));
      seedWords();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.x = e.clientX - rect.left;
      pointerRef.current.y = e.clientY - rect.top;
      pointerRef.current.active = true;
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
      hoverRef.current = null;
      setHoverLabel(null);
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    let raf = 0;
    let time = 0;
    let lastNow = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;

      if (!isPausedRef.current && !prefersReduced) {
        time += dt;
        // Drift embedded lexicon words along the wave currents
        for (const fw of wordsRef.current) {
          if (hoverRef.current && hoverRef.current.row === fw.row && hoverRef.current.token === fw.word) {
            continue;
          }
          fw.col -= fw.speed * dt;
          if (fw.col + fw.word.length < -2) {
            fw.col = cols + Math.random() * 14;
            fw.row = 1 + Math.floor(Math.random() * Math.max(1, rows - 2));
            fw.word = pickWord();
          }
        }
      }

      // Compute hovered word or ASCII cell
      const p = pointerRef.current;
      let nextHover: typeof hoverRef.current = null;
      if (p.active && p.x >= 0 && p.x <= width && p.y >= 0 && p.y <= height) {
        const hCol = Math.floor(p.x / cellW);
        const hRow = Math.floor(p.y / cellH);

        for (const fw of wordsRef.current) {
          const start = Math.round(fw.col);
          if (fw.row === hRow && hCol >= start && hCol < start + fw.word.length) {
            nextHover = {
              row: fw.row,
              col: hCol,
              token: fw.word,
              startCol: start,
              len: fw.word.length,
            };
            break;
          }
        }
        if (!nextHover && hRow >= 0 && hRow < rows && hCol >= 0 && hCol < cols) {
          nextHover = { row: hRow, col: hCol, token: "", startCol: hCol, len: 1 };
        }
      }

      // Draw seamless paper-to-abyss gradient background inside canvas
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, "#ECECE8");
      bgGrad.addColorStop(0.18, "#D4D4CE");
      bgGrad.addColorStop(0.42, "#5E5E59");
      bgGrad.addColorStop(0.68, "#171716");
      bgGrad.addColorStop(1, "#080808");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      ctx.font = `500 12px "IBM Plex Mono", ui-monospace, monospace`;
      ctx.textBaseline = "top";

      // Quick lookup map for floating words by row
      const wordByRow = new Map<number, FloatingWord[]>();
      for (const fw of wordsRef.current) {
        const arr = wordByRow.get(fw.row);
        if (arr) arr.push(fw);
        else wordByRow.set(fw.row, [fw]);
      }

      for (let r = 0; r < rows; r++) {
        const ny = r / Math.max(1, rows - 1); // 0 = top paper edge, 1 = bottom deep ocean
        const rowWords = wordByRow.get(r);
        // Smooth edge feathering so top rows emerge softly from the archival paper
        const topFade = Math.min(1, Math.max(0, (ny - 0.04) / 0.28));
        // Flip ink polarity smoothly across the paper-to-black gradient bridge
        const useDarkInk = ny < 0.34;

        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols - 1);

          // Flowing ridged ocean wave equation (high density at bottom + sweeping crests)
          const ridge1 = Math.sin(nx * 5.2 - time * 0.72 + Math.cos(ny * 3.1 + time * 0.35)) * 0.22;
          const ridge2 = Math.cos(nx * 9.8 + time * 0.55 - ny * 4.2) * 0.14;
          const swell = Math.sin((nx * 3.0 + ny * 2.4) * Math.PI - time * 0.45) * 0.12;
          const pointerRipple =
            p.active
              ? Math.max(
                  0,
                  0.26 -
                    Math.hypot((c * cellW - p.x) / 140, (r * cellH - p.y) / 90) * 0.22
                )
              : 0;

          const baseHeight = ny * 1.18 + (nx - 0.18) * 0.22 - 0.16;
          const val = Math.min(1, Math.max(0, baseHeight + ridge1 + ridge2 + swell + pointerRipple));

          // Check if an embedded word occupies this cell
          let wordChar: string | null = null;
          let matchedWord: FloatingWord | null = null;
          if (rowWords) {
            for (const fw of rowWords) {
              const start = Math.round(fw.col);
              const idx = c - start;
              if (idx >= 0 && idx < fw.word.length) {
                wordChar = fw.word[idx];
                matchedWord = fw;
                break;
              }
            }
          }

          if (val < 0.12 && !wordChar) {
            continue;
          }

          const charIdx = Math.min(RAMP.length - 1, Math.max(0, Math.floor(val * RAMP.length)));
          const glyph = wordChar ?? RAMP[charIdx];

          if (nextHover && !nextHover.token && nextHover.row === r && nextHover.col === c) {
            nextHover.token = glyph.trim() || "J";
          }

          const isHoveredCell =
            nextHover &&
            nextHover.row === r &&
            c >= nextHover.startCol &&
            c < nextHover.startCol + nextHover.len;

          const xPos = c * cellW;
          const yPos = r * cellH;

          if (isHoveredCell) {
            ctx.fillStyle = useDarkInk ? "#0A0A0A" : "#ECECE8";
            ctx.fillRect(xPos - 0.5, yPos - 1, cellW + 1, cellH);
            ctx.fillStyle = useDarkInk ? "#ECECE8" : "#080808";
            ctx.fillText(glyph, xPos, yPos + 1);
          } else if (wordChar && matchedWord) {
            const wordAlpha = Math.min(1, Math.max(0.55, topFade * 0.95 + 0.25));
            ctx.fillStyle = useDarkInk
              ? `rgba(10, 10, 10, ${wordAlpha.toFixed(2)})`
              : `rgba(244, 244, 240, ${wordAlpha.toFixed(2)})`;
            ctx.fillText(glyph, xPos, yPos + 1);
          } else {
            const alpha = Math.min(0.92, Math.max(0.08, val * 0.88 * topFade));
            ctx.fillStyle = useDarkInk
              ? `rgba(18, 18, 16, ${alpha.toFixed(2)})`
              : `rgba(228, 228, 222, ${alpha.toFixed(2)})`;
            ctx.fillText(glyph, xPos, yPos + 1);
          }
        }
      }

      hoverRef.current = nextHover;
      const label = nextHover?.token?.trim() ? nextHover.token : null;
      setHoverLabel((prev) => (prev === label ? prev : label));

      if (!prefersReduced) {
        raf = requestAnimationFrame(frame);
      }
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const handleClick = () => {
    const token = hoverRef.current?.token?.trim();
    if (token) {
      onSelectToken(token);
      return;
    }
    const list = lexiconRef.current;
    if (list.length > 0) {
      onSelectToken(list[Math.floor(Math.random() * list.length)]);
    }
  };

  return (
    <section
      ref={containerRef}
      aria-label="Interactive ASCII Wave Field"
      className="relative h-[32vh] min-h-[220px] max-h-[300px] w-full shrink-0 bg-[#ECECE8] overflow-hidden select-none"
    >
      <canvas
        ref={canvasRef}
        onClick={handleClick}
        role="img"
        aria-label="Animated ASCII ocean wave containing clickable words and characters"
        className="h-full w-full block cursor-pointer"
      />

      {/* Whisper-quiet bottom-right toggle & word count */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-6 sm:px-10 py-2.5 bg-gradient-to-t from-[#080808]/90 to-transparent font-mono text-[11px] text-[#ECECE8]/80">
        <span className="tabular-nums">
          {hoverLabel ? `Inspect "${hoverLabel}"` : `${lexicon.length.toLocaleString()} words`}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsPaused((p) => !p);
          }}
          className="pointer-events-auto hover:text-[#ECECE8] transition-colors cursor-pointer"
        >
          {isPaused ? "Play" : "Pause"}
        </button>
      </div>
    </section>
  );
}
