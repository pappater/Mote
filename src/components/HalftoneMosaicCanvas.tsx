import { useEffect, useRef } from "react";

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const PAPER: [number, number, number] = [236, 236, 232]; // #ECECE8
const INK: [number, number, number] = [10, 10, 10]; // #0A0A0A

interface HalftoneMosaicCanvasProps {
  subtle?: boolean;
}

/**
 * Monochrome stepped-pixel halftone sculpture inspired by archival art-book posters.
 * Pure black ink ordered Bayer dithering on #ECECE8 paper.
 */
export function HalftoneMosaicCanvas({ subtle = false }: HalftoneMosaicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.72, y: 0.48, tx: 0.72, ty: 0.48 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onMove = (e: PointerEvent) => {
      pointerRef.current.tx = Math.min(1, Math.max(0, e.clientX / Math.max(1, window.innerWidth)));
      pointerRef.current.ty = Math.min(1, Math.max(0, e.clientY / Math.max(1, window.innerHeight)));
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let w = 240;
    let h = 150;
    let img = ctx.createImageData(w, h);

    const resize = () => {
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      h = 140;
      w = Math.max(120, Math.min(300, Math.round(h * aspect)));
      canvas.width = w;
      canvas.height = h;
      img = ctx.createImageData(w, h);
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const t0 = performance.now();

    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      const p = pointerRef.current;
      p.x += (p.tx - p.x) * 0.06;
      p.y += (p.ty - p.y) * 0.06;

      const data = img.data;

      // Stepped brutalist blocks occupying the right half of the poster
      const blocks = [
        { x: 0.56, y: 0.14, bw: 0.15, bh: 0.11, mode: "dither-v" },
        { x: 0.67, y: 0.21, bw: 0.12, bh: 0.16, mode: "solid" },
        { x: 0.74, y: 0.12, bw: 0.14, bh: 0.12, mode: "solid" },
        { x: 0.60, y: 0.34, bw: 0.11, bh: 0.24, mode: "dither-h" },
        { x: 0.72, y: 0.37, bw: 0.17, bh: 0.15, mode: "dither-v" },
        { x: 0.65, y: 0.54, bw: 0.14, bh: 0.32, mode: "solid" },
        { x: 0.77, y: 0.61, bw: 0.13, bh: 0.22, mode: "dither-v" },
        { x: 0.52, y: 0.66, bw: 0.14, bh: 0.20, mode: "dither-v" },
      ];

      const shiftX = (p.x - 0.5) * (subtle ? 0.012 : 0.028);
      const shiftY = (p.y - 0.5) * (subtle ? 0.012 : 0.022);
      const breath = prefersReduced ? 0 : Math.sin(t * 0.85) * 0.012;

      for (let y = 0; y < h; y++) {
        const ny = y / h;
        for (let x = 0; x < w; x++) {
          const nx = x / w;
          let shade = 0;

          for (let i = 0; i < blocks.length; i++) {
            const b = blocks[i];
            const depth = 0.5 + (i % 3) * 0.45;
            const bx = b.x + shiftX * depth + Math.sin(t * 0.55 + i) * (prefersReduced ? 0 : 0.004);
            const by = b.y + shiftY * depth + (i % 2 === 0 ? breath : -breath);

            if (nx >= bx && nx <= bx + b.bw && ny >= by && ny <= by + b.bh) {
              const lx = (nx - bx) / b.bw;
              const ly = (ny - by) / b.bh;

              if (b.mode === "solid") {
                // Keep a crisp geometric negative-space cutout on one corner of two blocks
                if (i === 5 && lx > 0.35 && lx < 0.75 && ly > 0.22 && ly < 0.48) {
                  shade = Math.max(shade, 0.12 + Math.sin((lx + ly) * 14 + t) * 0.12);
                } else {
                  shade = Math.max(shade, 0.99);
                }
              } else if (b.mode === "dither-v") {
                const wave = Math.sin(lx * 6.5 + t * 0.9 + i) * 0.14;
                shade = Math.max(shade, Math.min(1, Math.max(0, 1.0 - ly * 1.15 + wave)));
              } else {
                const wave = Math.cos(ly * 7.5 - t * 0.8 + i) * 0.14;
                shade = Math.max(shade, Math.min(1, Math.max(0, lx * 1.1 + wave)));
              }
            }
          }

          // Subtle floating pixel staircase dot-echo on top-left
          if (!subtle && nx > 0.46 && nx < 0.54 && ny > 0.42 && ny < 0.54) {
            const gx = Math.floor((nx - 0.46) * 80);
            const gy = Math.floor((ny - 0.42) * 80);
            if ((gx + gy + Math.floor(t * 1.5)) % 4 === 0 && gx % 2 === 0) {
              shade = Math.max(shade, 0.95);
            }
          }

          const threshold = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
          const inkStrength = subtle ? shade * 0.32 : shade;
          const isInk = inkStrength > threshold;

          const idx = (y * w + x) * 4;
          const c = isInk ? INK : PAPER;
          data[idx] = c[0];
          data[idx + 1] = c[1];
          data[idx + 2] = c[2];
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(img, 0, 0);
      if (!prefersReduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, [subtle]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
