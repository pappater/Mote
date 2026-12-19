import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Loader2,
  RotateCcw,
  Search,
  Shuffle,
  X,
} from "lucide-react";
import {
  CURATED_OBJECTS,
  findCuratedObject,
  inspectSingleCharacter,
  loadLexicon10k,
  synthesizeLocalBlueprint,
  type JavaObjectBlueprint,
} from "../data/javaObjects";
import { DitheredEyeCanvas } from "./DitheredEyeCanvas";
import { KineticWordField } from "./KineticWordField";

interface ExplorerStageProps {
  onBackToLanding: () => void;
}

const CHAR_STRIP = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789{}()";

export function ExplorerStage({ onBackToLanding }: ExplorerStageProps) {
  const [lexicon, setLexicon] = useState<string[]>(() =>
    CURATED_OBJECTS.map((o) => o.displayName)
  );
  const [selected, setSelected] = useState<JavaObjectBlueprint | null>(null);
  const [liveValues, setLiveValues] = useState<Record<string, string>>({});
  const [lastTriggeredMethod, setLastTriggeredMethod] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchNotice, setSearchNotice] = useState<string | null>(null);
  const [showLexiconDrawer, setShowLexiconDrawer] = useState(false);
  const [lexiconFilter, setLexiconFilter] = useState("");
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    let active = true;
    loadLexicon10k().then((list) => {
      if (active) setLexicon(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const selectBlueprint = (blueprint: JavaObjectBlueprint) => {
    setSelected(blueprint);
    const initialMap: Record<string, string> = {};
    for (const f of blueprint.fields) {
      initialMap[f.name] = f.initialValue;
    }
    setLiveValues(initialMap);
    setLastTriggeredMethod(null);
    setShowLexiconDrawer(false);
    setCopiedCode(false);
  };

  const inspectWordOrChar = async (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    setSearchQuery(trimmed);
    setSearchNotice(null);

    if (trimmed.length === 1) {
      selectBlueprint(inspectSingleCharacter(trimmed));
      return;
    }

    const curated = findCuratedObject(trimmed);
    if (curated) {
      selectBlueprint(curated);
      return;
    }

    if (import.meta.env.VITE_STATIC_MODE === "true") {
      selectBlueprint(synthesizeLocalBlueprint(trimmed));
      return;
    }

    setIsSearching(true);
    try {
      const response = await fetch("/api/inspect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word: trimmed }),
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.blueprint) {
        selectBlueprint(data.blueprint as JavaObjectBlueprint);
        return;
      }
      if (response.status !== 404 && data?.error) {
        setSearchNotice(`${data.error} Showing local OOP model instead.`);
      }
      selectBlueprint(synthesizeLocalBlueprint(trimmed));
    } catch {
      selectBlueprint(synthesizeLocalBlueprint(trimmed));
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    void inspectWordOrChar(searchQuery);
  };

  const handleRandomWord = () => {
    if (lexicon.length === 0) return;
    const pick = lexicon[Math.floor(Math.random() * lexicon.length)];
    void inspectWordOrChar(pick);
  };

  const handleTriggerMethod = (signature: string, mutatesField?: string, nextValue?: string) => {
    setLastTriggeredMethod(signature);
    if (mutatesField && nextValue) {
      setLiveValues((prev) => ({
        ...prev,
        [mutatesField]: nextValue,
      }));
    }
  };

  const handleResetLiveState = () => {
    if (!selected) return;
    const initialMap: Record<string, string> = {};
    for (const f of selected.fields) {
      initialMap[f.name] = f.initialValue;
    }
    setLiveValues(initialMap);
    setLastTriggeredMethod(null);
  };

  // Live autocomplete hits from the 10k+ word dataset
  const autocompleteHits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || (selected && selected.displayName.toLowerCase() === q)) return [];
    const starts = lexicon.filter((w) => w.toLowerCase().startsWith(q));
    if (starts.length >= 6) return starts.slice(0, 6);
    const contains = lexicon.filter(
      (w) => !w.toLowerCase().startsWith(q) && w.toLowerCase().includes(q)
    );
    return [...starts, ...contains].slice(0, 6);
  }, [lexicon, searchQuery, selected]);

  // Filtered 10k lexicon list for the Lexicon Browser (capped to 120 rendered items for instant 60fps)
  const filteredLexicon = useMemo(() => {
    const q = lexiconFilter.trim().toLowerCase();
    if (!q) return lexicon.slice(0, 120);
    return lexicon.filter((w) => w.toLowerCase().includes(q)).slice(0, 120);
  }, [lexicon, lexiconFilter]);

  const generatedJavaCode = useMemo(() => {
    if (!selected) {
      return `public class CoffeeCup {\n  // State (Fields)\n  int temperatureC = 68;\n  boolean isEmpty = false;\n\n  // Behaviour (Methods)\n  void sip() {\n    isEmpty = true;\n  }\n}`;
    }

    const fieldLines = selected.fields
      .map((f) => `  ${f.type} ${f.name} = ${liveValues[f.name] ?? f.initialValue};`)
      .join("\n");

    const methodLines = selected.methods
      .map((m) => {
        const body =
          m.mutatesField && m.nextValue
            ? `    ${m.mutatesField} = ${m.nextValue};`
            : `    // ${m.effect}`;
        return `  ${m.returnType} ${m.signature} {\n${body}\n  }`;
      })
      .join("\n\n");

    return `public class ${selected.className} {\n${fieldLines}\n\n${methodLines}\n}`;
  }, [selected, liveValues]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(generatedJavaCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <div className="relative min-h-screen lg:h-screen lg:overflow-hidden bg-[#A4CDC3] text-[#151918] flex flex-col">
      {/* Synced Dithered Halftone Artwork Backdrop */}
      <div className="fixed inset-0 pointer-events-none opacity-25">
        <DitheredEyeCanvas />
      </div>

      {/* UPPER ~70% OPEN POSTER STAGE */}
      <div className="relative z-10 flex-1 min-h-0 overflow-y-auto">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-10 lg:px-14 pt-5 pb-4 flex flex-col gap-5">
          {/* Minimal 3-Zone Editorial Top Strip */}
          <header className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#151918]/25">
            <div className="flex items-baseline gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSelected(null);
                  setShowLexiconDrawer(false);
                }}
                className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#151918] cursor-pointer"
              >
                Mote
              </button>
              <span className="font-mono text-xs font-semibold text-[#151918]/75 tabular-nums">
                / 02
              </span>
            </div>

            {/* Inline Command-Style Word Search */}
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex-1 max-w-lg flex items-center gap-2 border-b-2 border-[#151918] pb-1"
            >
              <Search className="w-4 h-4 text-[#151918]/70 shrink-0" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${lexicon.length.toLocaleString()}+ words or any letter...`}
                aria-label="Search any word or letter to see its Java state and behaviour"
                className="w-full bg-transparent font-mono text-xs sm:text-sm text-[#151918] placeholder:text-[#151918]/55 focus:outline-none"
              />
              <button
                type="submit"
                disabled={isSearching || !searchQuery.trim()}
                className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#151918] hover:underline underline-offset-4 disabled:opacity-40 cursor-pointer whitespace-nowrap shrink-0"
              >
                {isSearching ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <>
                    <span>INSPECT</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </>
                )}
              </button>

              {autocompleteHits.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-[#151918] text-[#A4CDC3] p-1.5 flex flex-wrap gap-1 shadow-[4px_4px_0px_rgba(21,25,24,0.25)]">
                  {autocompleteHits.map((hit) => (
                    <button
                      key={hit}
                      type="button"
                      onClick={() => void inspectWordOrChar(hit)}
                      className="px-2 py-1 font-mono text-xs hover:bg-[#A4CDC3] hover:text-[#151918] transition-colors cursor-pointer"
                    >
                      {hit}
                    </button>
                  ))}
                </div>
              )}
            </form>

            {/* Right Actions */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowLexiconDrawer((prev) => !prev)}
                className="font-mono text-xs font-bold text-[#151918] underline decoration-1 underline-offset-4 hover:opacity-75 cursor-pointer whitespace-nowrap tabular-nums"
              >
                {showLexiconDrawer ? "Close 10k" : `Lexicon (${lexicon.length.toLocaleString()})`}
              </button>

              <button
                type="button"
                onClick={onBackToLanding}
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#151918] text-[#A4CDC3] font-mono text-xs font-bold hover:-translate-y-0.5 transition-transform cursor-pointer whitespace-nowrap shadow-[3px_3px_0px_rgba(21,25,24,0.28)]"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Eye-Opener</span>
              </button>
            </div>
          </header>

          {searchNotice && (
            <p className="font-mono text-xs text-[#151918] bg-[#A4CDC3]/95 border border-[#151918] px-3 py-1.5">
              {searchNotice}
            </p>
          )}

          {/* OPTIONAL 10,000+ WORD LEXICON BROWSER */}
          {showLexiconDrawer ? (
            <section className="space-y-4 bg-[#A4CDC3]/92 backdrop-blur-[2px] py-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-mono text-lg sm:text-xl font-bold text-[#151918] tabular-nums">
                    {lexicon.length.toLocaleString()} Available Words
                  </h2>
                  <p className="font-mono text-xs text-[#151918]/75">
                    Filter the 10k dataset below or type any custom word in the top search bar.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={lexiconFilter}
                    onChange={(e) => setLexiconFilter(e.target.value)}
                    placeholder="Filter 10k words..."
                    aria-label="Filter 10,000 word lexicon"
                    className="bg-[#CBE3DD] border border-[#151918] px-3 py-1.5 font-mono text-xs text-[#151918] placeholder:text-[#151918]/55 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLexiconDrawer(false)}
                    aria-label="Close lexicon browser"
                    className="p-1.5 bg-[#151918] text-[#A4CDC3] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-x-4 gap-y-1.5 max-h-[260px] overflow-y-auto pr-2 font-mono text-xs">
                {filteredLexicon.map((word) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => void inspectWordOrChar(word)}
                    className="text-left py-1 text-[#151918] hover:bg-[#151918] hover:text-[#A4CDC3] px-1.5 transition-colors cursor-pointer truncate"
                  >
                    {word}
                  </button>
                ))}
              </div>
            </section>
          ) : (
            /* MAIN OPEN POSTER SPLIT (Synced with Landing Page Typography) */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              {/* LEFT 7 COLUMNS: Open Editorial Insight OR Live State & Behaviour */}
              <div className="lg:col-span-7 bg-[#A4CDC3]/80 backdrop-blur-[1px] space-y-5 py-1">
                {!selected ? (
                  <div className="space-y-5">
                    <div className="space-y-2.5">
                      <p className="font-mono text-xs font-semibold tracking-wider text-[#151918]/75">
                        THE CORE REALIZATION
                      </p>
                      <h1 className="font-mono text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-tight text-[#151918] leading-tight text-balance">
                        Once you spot State and Behaviour, every Java program clicks.
                      </h1>
                      <p className="font-mono text-xs sm:text-sm text-[#151918]/90 leading-relaxed max-w-2xl">
                        As a UI developer, you already manage{" "}
                        <span className="underline decoration-2 underline-offset-4 font-semibold">
                          state
                        </span>{" "}
                        and{" "}
                        <span className="underline decoration-2 underline-offset-4 font-semibold">
                          event handlers
                        </span>
                        . In Java, every single thing—a button, an espresso cup, or even a letter—is
                        modeled with those exact two halves:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 border-t border-[#151918]/25">
                      <div className="pt-3 space-y-1">
                        <div className="font-mono text-xs font-bold text-[#151918] tabular-nums">
                          01. State (Fields)
                        </div>
                        <p className="font-mono text-xs text-[#151918]/85 leading-relaxed">
                          The variables an object remembers right now—temperature, open/closed,
                          speed, or character code.
                        </p>
                      </div>
                      <div className="pt-3 space-y-1">
                        <div className="font-mono text-xs font-bold text-[#151918] tabular-nums">
                          02. Behaviour (Methods)
                        </div>
                        <p className="font-mono text-xs text-[#151918]/85 leading-relaxed">
                          The actions that object can perform—sip(), click(), brake(), or
                          toUpperCase().
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="text-[#151918]/75 mr-1">Try inspecting:</span>
                      {["Espresso", "Button", "Bicycle", "Rocket", "Cloud", "J", "{"].map(
                        (starter) => (
                          <button
                            key={starter}
                            type="button"
                            onClick={() => void inspectWordOrChar(starter)}
                            className="px-2.5 py-1 border border-[#151918] text-[#151918] font-bold hover:bg-[#151918] hover:text-[#A4CDC3] transition-colors cursor-pointer"
                          >
                            {starter}
                          </button>
                        )
                      )}
                      <button
                        type="button"
                        onClick={handleRandomWord}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#151918] text-[#A4CDC3] font-bold hover:opacity-90 cursor-pointer"
                      >
                        <Shuffle className="w-3 h-3" aria-hidden="true" />
                        <span>Random from 10k</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Selected Word Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#151918]/25">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-xs text-[#151918]/75">
                          <span>{selected.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>class {selected.className}</span>
                        </div>
                        <h1 className="font-mono text-2xl sm:text-3xl font-bold text-[#151918] mt-0.5">
                          {selected.displayName}
                        </h1>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={handleResetLiveState}
                          className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#151918] font-mono text-[11px] font-bold text-[#151918] hover:bg-[#151918] hover:text-[#A4CDC3] transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" aria-hidden="true" />
                          <span>Reset</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleRandomWord}
                          className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#151918] font-mono text-[11px] font-bold text-[#151918] hover:bg-[#151918] hover:text-[#A4CDC3] transition-colors cursor-pointer"
                        >
                          <Shuffle className="w-3 h-3" aria-hidden="true" />
                          <span>Next</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelected(null)}
                          className="px-2.5 py-1 bg-[#151918] text-[#A4CDC3] font-mono text-[11px] font-bold cursor-pointer"
                        >
                          Overview
                        </button>
                      </div>
                    </div>

                    <p className="font-mono text-xs text-[#151918]/90 leading-relaxed">
                      {selected.summary}{" "}
                      <span className="font-bold text-[#151918]">{selected.uiAnalogy}</span>
                    </p>

                    {/* Open 2-Column Split: 01. State (Fields) | 02. Behaviour (Methods) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
                      {/* 01. State (Fields) */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between font-mono text-xs font-bold text-[#151918] border-b border-[#151918]/25 pb-1">
                          <span>01. State (Fields)</span>
                          <span className="tabular-nums text-[#151918]/70">
                            {selected.fields.length}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {selected.fields.map((field) => {
                            const currentVal = liveValues[field.name] ?? field.initialValue;
                            const wasChanged = currentVal !== field.initialValue;
                            return (
                              <div
                                key={field.name}
                                className={`px-2.5 py-1.5 border transition-colors ${
                                  wasChanged
                                    ? "bg-[#151918] text-[#A4CDC3] border-[#151918]"
                                    : "bg-[#A4CDC3]/60 text-[#151918] border-[#151918]/30"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                                  <span className="font-bold truncate">
                                    <span className="opacity-65 font-normal">{field.type} </span>
                                    {field.name}
                                  </span>
                                  <span className="font-bold tabular-nums shrink-0">
                                    {currentVal}
                                  </span>
                                </div>
                                <p className="font-mono text-[10.5px] opacity-75 truncate mt-0.5">
                                  {field.meaning}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* 02. Behaviour (Methods) */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between font-mono text-xs font-bold text-[#151918] border-b border-[#151918]/25 pb-1">
                          <span>02. Behaviour (Click to run)</span>
                          <span className="tabular-nums text-[#151918]/70">
                            {selected.methods.length}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {selected.methods.map((method) => {
                            const active = lastTriggeredMethod === method.signature;
                            return (
                              <button
                                key={method.signature}
                                type="button"
                                onClick={() =>
                                  handleTriggerMethod(
                                    method.signature,
                                    method.mutatesField,
                                    method.nextValue
                                  )
                                }
                                className={`w-full text-left px-2.5 py-1.5 border transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#151918] text-[#A4CDC3] border-[#151918]"
                                    : "bg-[#A4CDC3]/60 text-[#151918] border-[#151918]/45 hover:bg-[#151918] hover:text-[#A4CDC3]"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 font-mono text-xs font-bold">
                                  <span className="truncate">{method.signature}</span>
                                  <span className="text-[10px] opacity-70 shrink-0">
                                    {method.returnType}
                                  </span>
                                </div>
                                <p className="font-mono text-[10.5px] opacity-80 truncate mt-0.5">
                                  {method.effect}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {selected.suggestedWord && (
                      <div className="font-mono text-xs pt-1 flex items-center gap-2">
                        <span className="text-[#151918]/75">Related object:</span>
                        <button
                          type="button"
                          onClick={() => void inspectWordOrChar(selected.suggestedWord!)}
                          className="font-bold underline underline-offset-4 hover:opacity-75 cursor-pointer"
                        >
                          Inspect {selected.suggestedWord} →
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* RIGHT 5 COLUMNS: Live Ink Java Class + Clickable A-Z / Symbols */}
              <div className="lg:col-span-5 space-y-4">
                {/* Stark Ink Java Code Specimen (matches Landing CTA contrast) */}
                <div className="bg-[#151918] text-[#A4CDC3] p-4 sm:p-5 shadow-[5px_5px_0px_rgba(21,25,24,0.28)] space-y-3">
                  <div className="flex items-center justify-between border-b border-[#A4CDC3]/20 pb-2">
                    <span className="font-mono text-xs font-bold tracking-wide">
                      {selected ? `${selected.className}.java` : "EspressoCup.java"}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#A4CDC3] hover:underline cursor-pointer"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3 h-3" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="font-mono text-[11.5px] leading-relaxed overflow-x-auto max-h-[210px]">
                    <code>{generatedJavaCode}</code>
                  </pre>
                </div>

                {/* Clickable Letters & Symbols Specimen (Unboxed Minimalist Glyphs) */}
                <div className="bg-[#A4CDC3]/80 backdrop-blur-[1px] pt-1 space-y-2">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#151918]/75">
                    <span className="font-bold text-[#151918]">Inspect any letter or symbol</span>
                    <span className="tabular-nums">{CHAR_STRIP.length} chars</span>
                  </div>
                  <div className="flex flex-wrap gap-1 font-mono text-xs sm:text-sm leading-none">
                    {CHAR_STRIP.split("").map((ch, idx) => {
                      const isActive =
                        selected?.displayName === `Letter '${ch}'` ||
                        selected?.displayName === `Digit '${ch}'` ||
                        selected?.displayName === `Symbol '${ch}'`;
                      return (
                        <button
                          key={`${ch}-${idx}`}
                          type="button"
                          onClick={() => void inspectWordOrChar(ch)}
                          aria-label={`Inspect character ${ch}`}
                          className={`w-6 h-6 inline-flex items-center justify-center transition-colors cursor-pointer ${
                            isActive
                              ? "bg-[#151918] text-[#A4CDC3] font-bold"
                              : "text-[#151918] hover:bg-[#151918] hover:text-[#A4CDC3]"
                          }`}
                        >
                          {ch}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM 30% KINETIC RANDOM WORD & LETTER FIELD */}
      <KineticWordField
        lexicon={lexicon}
        selectedWord={selected?.displayName ?? null}
        onSelectWord={(word) => void inspectWordOrChar(word)}
      />
    </div>
  );
}
