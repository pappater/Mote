import { useEffect, useRef } from "react";

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const BG_RGB: [number, number, number] = [164, 205, 195]; // #A4CDC3
const INK_RGB: [number, number, number] = [21, 25, 24]; // #151918

export function DitheredEyeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.65, y: 0.45, targetX: 0.65, targetY: 0.45, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = Math.min(1, Math.max(0, e.clientX / window.innerWidth));
      const ny = Math.min(1, Math.max(0, e.clientY / window.innerHeight));
      pointerRef.current.targetX = nx;
      pointerRef.current.targetY = ny;
      pointerRef.current.active = true;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let width = 260;
    let height = 180;
    let imageData = ctx.createImageData(width, height);

    const updateDimensions = () => {
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      height = 175;
      width = Math.max(140, Math.min(340, Math.round(height * aspect)));
      canvas.width = width;
      canvas.height = height;
      imageData = ctx.createImageData(width, height);
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      const t = (now - startTime) / 1000;
      const p = pointerRef.current;

      if (!p.active && !prefersReducedMotion) {
        p.targetX = 0.62 + Math.sin(t * 0.7) * 0.14;
        p.targetY = 0.44 + Math.cos(t * 0.53) * 0.08;
      }

      p.x += (p.targetX - p.x) * 0.08;
      p.y += (p.targetY - p.y) * 0.08;

      // Blink envelope every ~4.6 seconds
      let blinkOpen = 1;
      if (!prefersReducedMotion) {
        const cycle = t % 4.6;
        if (cycle > 4.35) {
          const phase = (cycle - 4.35) / 0.25;
          blinkOpen = Math.abs(Math.cos(phase * Math.PI));
        }
      }

      const data = imageData.data;

      // Giant Eyeball geometry (anchored bottom-right like the poster)
      const eyeCx = width * 0.7;
      const eyeCy = height * 0.52;
      const eyeR = Math.min(width, height) * 0.27;

      // Iris offset controlled by pointer
      const lookDx = (p.x - 0.68) * eyeR * 0.42;
      const lookDy = (p.y - 0.48) * eyeR * 0.36;
      const irisCx = eyeCx + lookDx;
      const irisCy = eyeCy + lookDy;
      const irisR = eyeR * 0.48;
      const pupilR = irisR * 0.38;

      // Distant left watcher figure geometry
      const figX = width * 0.14;
      const figBaseY = height * 0.84;
      const figScale = height / 175;
      const figBob = prefersReducedMotion ? 0 : Math.sin(t * 1.4) * 0.6;

      // Tiny cyclist geometry
      const bikeX = width * 0.33 + (prefersReducedMotion ? 0 : Math.sin(t * 0.6) * 2.5);
      const bikeY = height * 0.74;

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          let shade = 0; // 0 = pure mint background, 1 = pure dark ink

          // 1. Suit shoulders & torso below eyeball
          const dxSuit = x - (eyeCx + eyeR * 0.1);
          const dySuit = y - (eyeCy + eyeR * 0.88);
          if (y > eyeCy + eyeR * 0.68) {
            const shoulderCurve =
              dySuit * 0.55 - Math.abs(dxSuit) * 0.42 + (x > eyeCx - eyeR * 1.25 ? 24 : -40);
            const inTorso =
              y > eyeCy + eyeR * 0.78 &&
              x > eyeCx - eyeR * 1.38 + Math.max(0, (height - y) * 0.45) &&
              x < width;

            if (inTorso || shoulderCurve > 6) {
              // Suit collar & white shirt V-cutout
              const neckX = eyeCx - eyeR * 0.04;
              const neckTop = eyeCy + eyeR * 0.78;
              const inShirtV =
                y >= neckTop &&
                y < neckTop + eyeR * 0.85 &&
                Math.abs(x - neckX) < (neckTop + eyeR * 0.85 - y) * 0.34;

              if (inShirtV) {
                // Dark tie down center of V
                const tieWidth = 2.2 + (y - neckTop) * 0.07;
                if (Math.abs(x - neckX) < tieWidth) {
                  shade = 0.92;
                } else {
                  shade = 0.14;
                }
              } else {
                // Suit jacket with subtle shoulder dither shading
                const rimDist = Math.abs(x - (eyeCx - eyeR * 1.05));
                shade = rimDist < 8 ? 0.72 : 0.96;
              }
            }
          }

          // 2. Giant Eyeball Sphere
          const ex = x - eyeCx;
          const ey = y - eyeCy;
          const eDist = Math.sqrt(ex * ex + ey * ey);

          if (eDist <= eyeR) {
            // Spherical normal lighting from top-left (-0.5, -0.55, 0.65)
            const nx = ex / eyeR;
            const ny = ey / eyeR;
            const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
            const light = nx * -0.48 + ny * -0.56 + nz * 0.67;
            // Sclera shading: bright top-left, stippled dither shadow bottom-right
            const scleraShade = Math.min(0.95, Math.max(0, 0.52 - light * 0.65));
            shade = Math.max(shade, scleraShade);

            // Eyelid blink mask
            const lidHalfHeight = eyeR * blinkOpen;
            if (Math.abs(ey) > lidHalfHeight) {
              shade = Math.max(shade, 0.88);
            } else {
              // Iris & Pupil
              const ix = x - irisCx;
              const iy = y - irisCy;
              const iDist = Math.sqrt(ix * ix + iy * iy);

              if (iDist <= irisR) {
                // Glint highlight inside iris (upper-left)
                const hx = ix + irisR * 0.28;
                const hy = iy + irisR * 0.28;
                const hDist = Math.sqrt(hx * hx + hy * hy);

                if (hDist < irisR * 0.24) {
                  shade = 0.05;
                } else if (iDist <= pupilR) {
                  shade = 0.98;
                } else {
                  // Subtle radial iris texture
                  const angle = Math.atan2(iy, ix);
                  const spoke = Math.sin(angle * 14 + t * 0.4) * 0.08;
                  shade = 0.88 + spoke;
                }
              }
            }
          }

          // 3. Distant figure on left + long horizontal shadow
          const fx = (x - figX) / figScale;
          const fy = (y - (figBaseY + figBob)) / figScale;

          // Figure head (small eyeball)
          const fHeadDist = Math.sqrt(fx * fx + (fy + 38) * (fy + 38));
          if (fHeadDist < 5.5) {
            shade = Math.max(shade, fHeadDist < 2.3 ? 0.95 : 0.45);
          }
          // Trench coat body
          if (fy >= -32 && fy <= 0) {
            const halfW = 4.2 + (fy + 32) * 0.14;
            if (Math.abs(fx) <= halfW) {
              shade = Math.max(shade, fx > 0 ? 0.94 : 0.72);
            }
          }
          // Long shadow stretching right toward the giant suit
          if (y >= figBaseY - 1 && y <= figBaseY + 2 && x >= figX - 3 && x <= width * 0.42) {
            const fade = 1 - (x - figX) / (width * 0.35);
            shade = Math.max(shade, Math.max(0.25, fade * 0.95));
          }

          // 4. Tiny cyclist silhouette in mid-ground
          const bx = (x - bikeX) / figScale;
          const by = (y - bikeY) / figScale;
          const wheelL = Math.sqrt((bx + 4) * (bx + 4) + (by - 4) * (by - 4));
          const wheelR = Math.sqrt((bx - 4) * (bx - 4) + (by - 4) * (by - 4));
          if (Math.abs(wheelL - 3) < 1.1 || Math.abs(wheelR - 3) < 1.1) {
            shade = Math.max(shade, 0.9);
          }
          if (bx > -3 && bx < 3 && by > -8 && by < 3) {
            if (Math.abs(bx) < 2.4 && by > -5) shade = Math.max(shade, 0.85);
            if (Math.sqrt(bx * bx + (by + 6) * (by + 6)) < 2.1) shade = Math.max(shade, 0.9);
          }

          // 5. Subtle scattered atmospheric halftone specks
          if (shade === 0) {
            const hash = ((x * 73856093) ^ (y * 19349663)) >>> 0;
            if (hash % 1187 === 0) {
              shade = 0.85;
            }
          }

          // 4x4 Ordered Bayer Threshold
          const threshold = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
          const isInk = shade > threshold;

          const idx = (y * width + x) * 4;
          const rgb = isInk ? INK_RGB : BG_RGB;
          data[idx] = rgb[0];
          data[idx + 1] = rgb[1];
          data[idx + 2] = rgb[2];
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", updateDimensions);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
