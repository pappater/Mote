import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Check, Copy, Loader2, Search, X } from "lucide-react";
import {
  CURATED_OBJECTS,
  findCuratedObject,
  inspectSingleCharacter,
  loadLexicon10k,
  synthesizeLocalBlueprint,
  type JavaObjectBlueprint,
} from "../data/javaObjects";
import { AsciiWaveField } from "./AsciiWaveField";

interface ExplorerPosterProps {
  onBackToLanding: () => void;
}

export function ExplorerPoster({ onBackToLanding }: ExplorerPosterProps) {
  const [lexicon, setLexicon] = useState<string[]>(() =>
    CURATED_OBJECTS.map((o) => o.displayName)
  );
  const [selected, setSelected] = useState<JavaObjectBlueprint | null>(null);
  const [liveValues, setLiveValues] = useState<Record<string, string>>({});
  const [lastTriggered, setLastTriggered] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  // Hidden drawers & optional code kept tucked away for radical minimalism
  const [showIndexDrawer, setShowIndexDrawer] = useState(false);
  const [indexFilter, setIndexFilter] = useState("");
  const [showJavaCode, setShowJavaCode] = useState(false);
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

  const applyBlueprint = (blueprint: JavaObjectBlueprint) => {
    setSelected(blueprint);
    const initial: Record<string, string> = {};
    for (const f of blueprint.fields) {
      initial[f.name] = f.initialValue;
    }
    setLiveValues(initial);
    setLastTriggered(null);
    setShowIndexDrawer(false);
    setCopiedCode(false);
  };

  const inspectToken = async (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;

    setSearchQuery(clean);

    if (clean.length === 1) {
      applyBlueprint(inspectSingleCharacter(clean));
      return;
    }

    const curated = findCuratedObject(clean);
    if (curated) {
      applyBlueprint(curated);
      return;
    }

    if (import.meta.env.VITE_STATIC_MODE === "true") {
      applyBlueprint(synthesizeLocalBlueprint(clean));
      return;
    }

    setIsSearching(true);
    try {
      const response = await fetch("/api/inspect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word: clean }),
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.blueprint) {
        applyBlueprint(data.blueprint as JavaObjectBlueprint);
        return;
      }
      applyBlueprint(synthesizeLocalBlueprint(clean));
    } catch {
      applyBlueprint(synthesizeLocalBlueprint(clean));
    } finally {
      setIsSearching(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void inspectToken(searchQuery);
  };

  const handleRunMethod = (sig: string, mutatesField?: string, nextValue?: string) => {
    setLastTriggered(sig);
    if (mutatesField && nextValue) {
      setLiveValues((prev) => ({
        ...prev,
        [mutatesField]: nextValue,
      }));
    }
  };

  const handleReset = () => {
    if (!selected) return;
    const initial: Record<string, string> = {};
    for (const f of selected.fields) {
      initial[f.name] = f.initialValue;
    }
    setLiveValues(initial);
    setLastTriggered(null);
  };

  const autocompleteHits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || (selected && selected.displayName.toLowerCase() === q)) return [];
    const starts = lexicon.filter((w) => w.toLowerCase().startsWith(q));
    if (starts.length >= 5) return starts.slice(0, 5);
    const contains = lexicon.filter(
      (w) => !w.toLowerCase().startsWith(q) && w.toLowerCase().includes(q)
    );
    return [...starts, ...contains].slice(0, 5);
  }, [lexicon, searchQuery, selected]);

  const filteredLexicon = useMemo(() => {
    const q = indexFilter.trim().toLowerCase();
    if (!q) return lexicon.slice(0, 160);
    return lexicon.filter((w) => w.toLowerCase().includes(q)).slice(0, 160);
  }, [lexicon, indexFilter]);

  const javaCode = useMemo(() => {
    if (!selected) return "";
    const fields = selected.fields
      .map((f) => `  ${f.type} ${f.name} = ${liveValues[f.name] ?? f.initialValue};`)
      .join("\n");
    const methods = selected.methods
      .map((m) => {
        const body =
          m.mutatesField && m.nextValue ? `    ${m.mutatesField} = ${m.nextValue};` : `    // ${m.effect}`;
        return `  ${m.returnType} ${m.signature} {\n${body}\n  }`;
      })
      .join("\n\n");
    return `public class ${selected.className} {\n${fields}\n\n${methods}\n}`;
  }, [selected, liveValues]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(javaCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1600);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <div className="relative min-h-screen lg:h-screen lg:overflow-hidden bg-[#ECECE8] text-[#0A0A0A] flex flex-col">
      {/* Subtle monochrome pixel bar strictly along the top edge — zero overlap with content */}
      <div
        aria-hidden="true"
        className="w-full h-1.5 shrink-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #0A0A0A 0px, #0A0A0A 12px, #ECECE8 12px, #ECECE8 18px, #0A0A0A 18px, #0A0A0A 22px, #ECECE8 22px, #ECECE8 32px)",
        }}
      />

      {/* UPPER ~68% CLEAR, UNOBSTRUCTED, BIG-TYPE EDITORIAL CANVAS */}
      <div className="relative z-10 flex-1 min-h-0 overflow-y-auto bg-[#ECECE8]">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-16 pt-6 sm:pt-7 pb-6 min-h-full flex flex-col">
          {/* Minimal 3-Zone Top Bar */}
          <header className="flex items-center justify-between gap-6 sm:gap-10 pb-4 border-b border-[#0A0A0A]/15">
            <button
              type="button"
              onClick={onBackToLanding}
              className="font-serif italic text-3xl font-semibold tracking-tight text-[#0A0A0A] hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              Mote
            </button>

            <form
              onSubmit={handleSubmit}
              className="relative flex-1 max-w-md flex items-center gap-2 border-b border-[#0A0A0A]/40 focus-within:border-[#0A0A0A] pb-1 transition-colors"
            >
              <Search className="w-4 h-4 text-[#52524E] shrink-0" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any word or letter..."
                aria-label="Search any word or letter"
                className="w-full bg-transparent text-sm text-[#0A0A0A] placeholder:text-[#787872] focus:outline-none"
              />
              {isSearching && (
                <Loader2 className="w-4 h-4 animate-spin text-[#0A0A0A] shrink-0" aria-hidden="true" />
              )}

              {autocompleteHits.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 z-30 bg-[#0A0A0A] text-[#ECECE8] py-1">
                  {autocompleteHits.map((hit) => (
                    <button
                      key={hit}
                      type="button"
                      onClick={() => void inspectToken(hit)}
                      className="w-full text-left px-3 py-2 font-mono text-xs hover:bg-[#ECECE8] hover:text-[#0A0A0A] transition-colors cursor-pointer"
                    >
                      {hit}
                    </button>
                  ))}
                </div>
              )}
            </form>

            <div className="flex items-center gap-5 shrink-0 font-mono text-xs text-[#0A0A0A]">
              <span className="hidden sm:inline text-[#787872] tabular-nums">02</span>
              <button
                type="button"
                onClick={() => setShowIndexDrawer(true)}
                className="hover:underline underline-offset-4 cursor-pointer whitespace-nowrap tabular-nums"
              >
                Index ({lexicon.length.toLocaleString()})
              </button>
            </div>
          </header>

          {/* Main Open Stage — full width, crisp contrast, nothing floating on the right */}
          <div className="flex-1 flex flex-col justify-center py-8 sm:py-10">
            {!selected ? (
              /* Bold Big-Type Minimalist Resting View */
              <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-8 animate-poster-reveal">
                <div className="max-w-3xl space-y-5">
                  <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.03em] leading-[1.0] text-[#0A0A0A] text-balance">
                    Pick a word from the{" "}
                    <span className="font-serif italic font-medium">wave</span> below.
                  </h1>
                  <p className="text-base sm:text-lg text-[#4A4A46] leading-relaxed max-w-xl">
                    Every object splits into two ideas:{" "}
                    <span className="text-[#0A0A0A] font-serif italic text-xl">State</span>{" "}
                    (fields it holds) and{" "}
                    <span className="text-[#0A0A0A] font-serif italic text-xl">Behaviour</span>{" "}
                    (methods it runs).
                  </p>
                </div>

                <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-x-5 gap-y-2 font-mono text-sm text-[#0A0A0A] shrink-0">
                  {["Espresso", "Button", "Bicycle", "Cloud", "J"].map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      onClick={() => void inspectToken(starter)}
                      className="underline decoration-[#0A0A0A]/30 underline-offset-4 hover:decoration-[#0A0A0A] transition-colors cursor-pointer"
                    >
                      {starter} →
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Bold Full-Width Unboxed Object Inspector */
              <div className="w-full space-y-6 animate-poster-reveal">
                {/* Huge Object Heading */}
                <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[#0A0A0A]/15">
                  <div className="space-y-1">
                    <div className="font-mono text-xs text-[#52524E]">
                      {selected.category} · class {selected.className}
                    </div>
                    <h1 className="font-serif italic text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-none text-[#0A0A0A]">
                      {selected.displayName}
                    </h1>
                  </div>

                  <div className="flex items-center gap-5 font-mono text-xs sm:text-sm text-[#52524E] shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowJavaCode((prev) => !prev)}
                      className="hover:text-[#0A0A0A] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      {showJavaCode ? "Hide Code" : "View Code"}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="hover:text-[#0A0A0A] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(null);
                        setShowJavaCode(false);
                      }}
                      aria-label="Clear selected object"
                      className="hover:text-[#0A0A0A] cursor-pointer"
                    >
                      <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#4A4A46] leading-relaxed max-w-3xl">
                  {selected.summary}
                </p>

                {/* Open 2-Column State & Behaviour Split */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14">
                  {/* State (Fields) */}
                  <div className="space-y-2.5">
                    <h2 className="font-mono text-xs font-semibold tracking-wide text-[#52524E] pb-2 border-b border-[#0A0A0A]/20">
                      State · Fields
                    </h2>
                    <div className="divide-y divide-[#0A0A0A]/12">
                      {selected.fields.map((field) => {
                        const val = liveValues[field.name] ?? field.initialValue;
                        const changed = val !== field.initialValue;
                        return (
                          <div
                            key={field.name}
                            className={`py-3 flex items-baseline justify-between gap-4 transition-colors ${
                              changed ? "bg-[#0A0A0A] text-[#ECECE8] px-3 -mx-3" : ""
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="font-mono text-sm sm:text-base font-medium truncate">
                                {field.name}
                              </div>
                              <div
                                className={`text-xs truncate mt-0.5 ${
                                  changed ? "text-[#ECECE8]/75" : "text-[#6E6E68]"
                                }`}
                              >
                                {field.meaning}
                              </div>
                            </div>
                            <span className="font-mono text-sm sm:text-base font-semibold tabular-nums shrink-0">
                              {val}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Behaviour (Methods — click to mutate live state) */}
                  <div className="space-y-2.5">
                    <h2 className="font-mono text-xs font-semibold tracking-wide text-[#52524E] pb-2 border-b border-[#0A0A0A]/20">
                      Behaviour · Click to run
                    </h2>
                    <div className="divide-y divide-[#0A0A0A]/12">
                      {selected.methods.map((method) => {
                        const active = lastTriggered === method.signature;
                        return (
                          <button
                            key={method.signature}
                            type="button"
                            onClick={() =>
                              handleRunMethod(
                                method.signature,
                                method.mutatesField,
                                method.nextValue
                              )
                            }
                            className={`w-full text-left py-3 flex items-baseline justify-between gap-4 transition-colors cursor-pointer ${
                              active
                                ? "bg-[#0A0A0A] text-[#ECECE8] px-3 -mx-3"
                                : "hover:bg-[#0A0A0A]/6 px-3 -mx-3"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="font-mono text-sm sm:text-base font-medium truncate">
                                {method.signature}
                              </div>
                              <div
                                className={`text-xs truncate mt-0.5 ${
                                  active ? "text-[#ECECE8]/75" : "text-[#6E6E68]"
                                }`}
                              >
                                {method.effect}
                              </div>
                            </div>
                            <span
                              className={`font-mono text-xs shrink-0 ${
                                active ? "text-[#ECECE8]/80" : "text-[#6E6E68]"
                              }`}
                            >
                              {method.returnType}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Collapsible Minimal Java Code Block (Hidden by default) */}
                {showJavaCode && (
                  <div className="bg-[#0A0A0A] text-[#ECECE8] p-5 space-y-2.5">
                    <div className="flex items-center justify-between font-mono text-xs text-[#ECECE8]/70">
                      <span>{selected.className}.java</span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 hover:text-[#ECECE8] cursor-pointer"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto max-h-[180px]">
                      <code>{javaCode}</code>
                    </pre>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* BOTTOM 32% SEAMLESS GRADIENT ASCII WAVE FIELD */}
      <AsciiWaveField lexicon={lexicon} onSelectToken={(token) => void inspectToken(token)} />

      {/* HIDDEN SLIDE-OVER 10,000+ WORD INDEX DRAWER */}
      {showIndexDrawer && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0A0A0A]/30 backdrop-blur-[1px]"
          onClick={() => setShowIndexDrawer(false)}
        >
          <aside
            aria-label="10,000 word Java object index"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#ECECE8] text-[#0A0A0A] border-l border-[#0A0A0A]/20 flex flex-col p-6 sm:p-8 gap-5"
          >
            <div className="flex items-center justify-between border-b border-[#0A0A0A]/15 pb-4">
              <div>
                <h2 className="font-serif italic text-3xl font-semibold">Word Index</h2>
                <p className="font-mono text-xs text-[#52524E] tabular-nums mt-0.5">
                  {lexicon.length.toLocaleString()} available words
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowIndexDrawer(false)}
                aria-label="Close word index"
                className="p-2 hover:bg-[#0A0A0A] hover:text-[#ECECE8] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <input
              type="text"
              value={indexFilter}
              onChange={(e) => setIndexFilter(e.target.value)}
              placeholder="Filter words..."
              aria-label="Filter available words"
              className="w-full bg-transparent border-b border-[#0A0A0A]/40 focus:border-[#0A0A0A] py-2 font-mono text-sm placeholder:text-[#787872] focus:outline-none"
            />

            <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-xs pr-1">
              {filteredLexicon.map((word) => (
                <button
                  key={word}
                  type="button"
                  onClick={() => void inspectToken(word)}
                  className="text-left py-1.5 px-1.5 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#ECECE8] transition-colors cursor-pointer truncate"
                >
                  {word}
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
