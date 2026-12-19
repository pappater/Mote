import { ArrowRight } from "lucide-react";
import { DitheredEyeCanvas } from "./DitheredEyeCanvas";

interface LandingEyeOpenerProps {
  onExplore: () => void;
}

export function LandingEyeOpener({ onExplore }: LandingEyeOpenerProps) {
  return (
    <section
      aria-label="Mote Java Eye-Opener Landing"
      className="relative min-h-screen w-full overflow-hidden bg-[#A4CDC3] text-[#151918] flex flex-col justify-between p-6 sm:p-10 lg:p-14 select-none"
    >
      <DitheredEyeCanvas />

      {/* Top-Left Editorial Block (matching Image 2 poster hierarchy) */}
      <div className="relative z-10 max-w-md space-y-6">
        <div className="animate-reveal-up" style={{ animationDelay: "40ms" }}>
          <div className="flex items-baseline gap-3">
            <h1 className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-[#151918]">
              Mote
            </h1>
            <span className="font-mono text-xs font-semibold tracking-wider text-[#151918]/75 tabular-nums">
              / 01
            </span>
          </div>
          <p className="mt-1 font-mono text-xs tracking-wide text-[#151918]/80">
            An Eye-Opener for UI Developers Learning Java
          </p>
        </div>

        <div
          className="space-y-3 font-mono text-sm sm:text-[15px] leading-relaxed text-[#151918] animate-reveal-up bg-[#A4CDC3]/80 backdrop-blur-[1px] py-2 pr-3 rounded-lg"
          style={{ animationDelay: "160ms" }}
        >
          <p className="font-semibold">
            Before Java syntax makes sense, one realization unlocks everything:
          </p>
          <p className="text-[#151918]/90">
            Every object you touch—a button, a coffee cup, a single letter—is just{" "}
            <span className="underline decoration-2 underline-offset-4 font-semibold">
              State (fields)
            </span>{" "}
            and{" "}
            <span className="underline decoration-2 underline-offset-4 font-semibold">
              Behaviour (methods)
            </span>
            .
          </p>
          <div className="pt-1 text-xs font-medium text-[#151918]/85 space-y-1 tabular-nums">
            <div className="flex items-center gap-3">
              <span className="font-bold">01.</span>
              <span>State = what an object remembers</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-bold">02.</span>
              <span>Behaviour = what an object can do</span>
            </div>
          </div>
        </div>

        <div className="animate-reveal-up pt-1" style={{ animationDelay: "280ms" }}>
          <button
            type="button"
            onClick={onExplore}
            className="group inline-flex items-center gap-3 bg-[#151918] text-[#A4CDC3] font-mono text-sm font-bold tracking-wider px-6 py-3.5 cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151918] shadow-[4px_4px_0px_rgba(21,25,24,0.28)]"
          >
            <span>EXPLORE</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Quiet bottom-left caption */}
      <div
        className="relative z-10 font-mono text-xs text-[#151918]/75 animate-reveal-up"
        style={{ animationDelay: "380ms" }}
      >
        Move your cursor — the specimen watches back.
      </div>
    </section>
  );
}
