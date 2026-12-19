import { useState } from "react";
import { LandingPoster } from "./components/LandingPoster";
import { ExplorerPoster } from "./components/ExplorerPoster";

export default function App() {
  const [view, setView] = useState<"landing" | "explore">("landing");

  return (
    <main className="min-h-screen w-full bg-[#ECECE8] text-[#0A0A0A]">
      {view === "landing" ? (
        <LandingPoster onExplore={() => setView("explore")} />
      ) : (
        <ExplorerPoster onBackToLanding={() => setView("landing")} />
      )}
    </main>
  );
}
