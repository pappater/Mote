import { useState } from "react";
import { LandingEyeOpener } from "./components/LandingEyeOpener";
import { ExplorerStage } from "./components/ExplorerStage";

export default function App() {
  const [view, setView] = useState<"landing" | "explore">("landing");

  return (
    <main className="min-h-screen w-full bg-[#A4CDC3]">
      {view === "landing" ? (
        <LandingEyeOpener onExplore={() => setView("explore")} />
      ) : (
        <ExplorerStage onBackToLanding={() => setView("landing")} />
      )}
    </main>
  );
}
