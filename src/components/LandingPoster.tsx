import { ArrowRight } from "lucide-react";
import { HalftoneMosaicCanvas } from "./HalftoneMosaicCanvas";

interface LandingPosterProps {
  onExplore: () => void;
}

export function LandingPoster({ onExplore }: LandingPosterProps) {
  return (
    <section
      aria-label="Mote — Java State and Behaviour Eye-Opener"
      className="relative min-h-screen w-full overflow-hidden bg-[#ECECE8] text-[#0A0A0A] flex flex-col justify-between px-6 sm:px-12 lg:px-20 py-8 sm:py-12"
    >
      {/* Monochrome stepped halftone poster artwork */}
      <HalftoneMosaicCanvas />

      {/* Minimal Top Bar: Brand Only */}
      <header className="relative z-10 flex items-center justify-between">
        <span className="font-serif italic text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
          Mote
        </span>
      </header>

      {/* Center-Left Editorial Eye-Opener Copy — big poster typography, zero clutter */}
      <div className="relative z-10 max-w-3xl space-y-9 my-auto py-10">
        <div className="space-y-5 animate-poster-reveal" style={{ animationDelay: "60ms" }}>
          <h1 className="text-5xl sm:text-7xl lg:text-[84px] font-semibold tracking-[-0.03em] leading-[0.98] text-[#0A0A0A] text-balance">
            Java is just{" "}
            <span className="font-serif italic font-medium">State</span> and{" "}
            <span className="font-serif italic font-medium">Behaviour</span>.
          </h1>
          <p className="text-base sm:text-lg text-[#4A4A46] leading-relaxed max-w-xl">
            What an object remembers as fields. What it can do as methods. Once you see that, the
            entire language clicks.
          </p>
        </div>

        <div className="animate-poster-reveal" style={{ animationDelay: "180ms" }}>
          <button
            type="button"
            onClick={onExplore}
            className="group inline-flex items-center gap-3 bg-[#0A0A0A] text-[#ECECE8] font-mono text-xs sm:text-sm font-medium tracking-wider px-7 py-3.5 cursor-pointer transition-transform duration-150 hover:translate-x-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
          >
            <span>EXPLORE</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Minimal Bottom Hairline Note */}
      <footer
        className="relative z-10 flex items-center justify-between font-mono text-xs text-[#52524E] animate-poster-reveal"
        style={{ animationDelay: "260ms" }}
      >
        <span>For UI developers learning Java</span>
      </footer>

      {/* Quiet Vertical Editorial Index Rail (Art-Book Poster Signature) */}
      <div
        aria-hidden="true"
        className="hidden md:block fixed right-5 top-1/2 -translate-y-1/2 z-10 font-mono text-[11px] tracking-[0.22em] text-[#0A0A0A]/70 pointer-events-none select-none"
        style={{ writingMode: "vertical-rl" }}
      >
        01 — STATE / BEHAVIOUR
      </div>
    </section>
  );
}
