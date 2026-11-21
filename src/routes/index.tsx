import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Search } from "lucide-react";
import { GAMES, STAT_LABEL, type Stat } from "@/lib/hats";
import { STAT_ORDER } from "@/lib/stats";
import { StatIcon } from "@/components/StatIcon";
import { ElementalUsageControl } from "@/components/ElementalUsageControl";
import { HatMethodology } from "@/components/HatMethodology";
import { DIFFICULTY_OPTIONS, elementalUsageMinimum, formatElementalUsage, parseElementalUsage, scoreHat, type ElementalUsage, type HatDifficulty } from "@/lib/hatScoring";
import title from "@/assets/stats-and-hats-title.png";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({
    game: typeof search["game"] === "string" ? search["game"] : "methodology",
  }),
  head: () => ({
    meta: [
      { title: "Skylanders Stats & Hats Guide" },
      { name: "description", content: "Learn what every Skylanders stat does and browse every hat and its bonuses per game." },
      { property: "og:title", content: "Skylanders Stats & Hats Guide" },
      { property: "og:description", content: "Every Skylanders stat explained, plus every hat and its stat bonus per game." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function normalizeHatName(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function hatSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function Index() {
  const { game: initialTab } = Route.useSearch();
  const [tab, setTab] = useState(initialTab);
  const [hatQuery, setHatQuery] = useState("");
  const [sortStat, setSortStat] = useState<Stat | "default" | "hatScore">("default");
  const [sortDirection, setSortDirection] = useState<"desc" | "asc">("asc");
  const initialGameId = initialTab === "methodology" ? "ssa" : initialTab;
  const [scoreSettings, setScoreSettings] = useState({ gameId: initialGameId, difficulty: "medium" as HatDifficulty, elementalUsage: elementalUsageMinimum(initialGameId) as ElementalUsage });
  const commitElementalUsage = useCallback((elementalUsage: number) => {
    setScoreSettings((current) => ({ ...current, elementalUsage }));
  }, []);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("skylanders-hat-score-settings-v1");
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<typeof scoreSettings>;
        const activeGame = GAMES.find((entry) => entry.id === tab);
        const gameId = activeGame?.id ?? "ssa";
        const difficultyOptions = DIFFICULTY_OPTIONS[gameId] ?? DIFFICULTY_OPTIONS["ssa"]!;
        const elementalUsage = parseElementalUsage(parsed.elementalUsage, gameId) ?? elementalUsageMinimum(gameId);
        setScoreSettings({
          gameId,
          difficulty: difficultyOptions.some((option) => option.value === parsed.difficulty)
            ? parsed.difficulty!
            : gameId === "ssa" ? "default" : "medium",
          elementalUsage,
        });
      }
    } catch { /* use defaults */ }
  }, []);
  useEffect(() => {
    try { localStorage.setItem("skylanders-hat-score-settings-v1", JSON.stringify(scoreSettings)); } catch { /* scoring still works without storage */ }
  }, [scoreSettings]);
  const scoreGame = GAMES.find((entry) => entry.id === scoreSettings.gameId) ?? GAMES[0]!;
  const scoreDifficultyOptions = DIFFICULTY_OPTIONS[scoreGame.id] ?? DIFFICULTY_OPTIONS["ssa"]!;
  const scoreDifficulty = scoreDifficultyOptions.some((item) => item.value === scoreSettings.difficulty) ? scoreSettings.difficulty : scoreDifficultyOptions[0]!.value;
  const game = GAMES.find((g) => g.id === tab);
  const gameIndex = game ? GAMES.indexOf(game) : -1;
  const tabs = [{ id: "methodology", title: "Hat Methodology" }, ...GAMES.map((g) => ({ id: g.id, title: g.title }))];
  const gameStats = game ? STAT_ORDER.filter((stat) => game.hats.some((hat) => hat.stats[stat] !== undefined)) : [];
  const previousHatNames = new Set(
    gameIndex > 0
      ? GAMES.slice(0, gameIndex).flatMap((previousGame) => previousGame.hats.map((hat) => normalizeHatName(hat.name)))
      : [],
  );
  const returningHatNames = new Set(
    game?.hats
      .filter((hat) => hat.origin === "returning" || (hat.origin !== "new" && previousHatNames.has(normalizeHatName(hat.name))))
      .map((hat) => hat.name) ?? [],
  );
  const activeSortStat = sortStat === "hatScore" || (sortStat !== "default" && gameStats.includes(sortStat)) ? sortStat : "default";
  const showDownArrow = activeSortStat === "default" ? sortDirection === "asc" : sortDirection === "desc";
  const hatScoreResults = useMemo(() => {
    const results = new Map<string, ReturnType<typeof scoreHat>>();
    if (game) {
      for (const hat of game.hats) {
        results.set(hat.name, scoreHat(hat, game, scoreDifficulty, scoreSettings.elementalUsage));
      }
    }
    return results;
  }, [game, scoreDifficulty, scoreSettings.elementalUsage]);
  const hatScores = useMemo(() => {
    const scores = new Map<string, number>();
    for (const [name, result] of hatScoreResults) scores.set(name, result.score);
    return scores;
  }, [hatScoreResults]);
  const sortedHats = game
    ? game.hats
        .map((hat, index) => ({ hat, index }))
        .sort((a, b) => {
          if (activeSortStat === "default") {
            const alphabeticalOrder = a.hat.name.localeCompare(b.hat.name, undefined, { sensitivity: "base" });
            return (sortDirection === "desc" ? -alphabeticalOrder : alphabeticalOrder) || a.index - b.index;
          }

          if (activeSortStat === "hatScore") {
            const aValue = hatScores.get(a.hat.name) ?? 0;
            const bValue = hatScores.get(b.hat.name) ?? 0;
            const difference = sortDirection === "desc" ? bValue - aValue : aValue - bValue;
            return difference || a.index - b.index;
          }

          const aValue = a.hat.stats[activeSortStat];
          const bValue = b.hat.stats[activeSortStat];
          if (aValue === undefined) return bValue === undefined ? a.index - b.index : 1;
          if (bValue === undefined) return -1;

          const difference = sortDirection === "desc" ? bValue - aValue : aValue - bValue;
          return difference || a.index - b.index;
        })
        .map(({ hat }) => hat)
    : [];
  const normalizedQueries = hatQuery.split(",").map((query) => query.trim().toLowerCase()).filter(Boolean);
  const filteredHats = sortedHats.filter((hat) =>
    normalizedQueries.length === 0 || normalizedQueries.some((query) => hat.name.toLowerCase().includes(query)),
  );

  return (
    <div className="sky-bg min-h-screen pb-16">
      <div className="mx-auto max-w-5xl px-4 pt-4">
        <header className="flex justify-center">
          <img src={title} alt="Skylanders Stats and Hats" className="w-full max-w-md drop-shadow-xl" />
        </header>

        <nav className="mt-3 flex flex-wrap justify-center gap-3">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTab(t.id);
                if (!GAMES.some((entry) => entry.id === t.id)) return;
                const previousMinimum = elementalUsageMinimum(scoreSettings.gameId);
                const nextMinimum = elementalUsageMinimum(t.id);
                const elementalUsage = scoreSettings.elementalUsage <= previousMinimum
                  ? nextMinimum
                  : Math.max(scoreSettings.elementalUsage, nextMinimum);
                setScoreSettings({
                  ...scoreSettings,
                  gameId: t.id,
                  difficulty: t.id === "ssa" ? "default" : scoreSettings.difficulty === "default" ? "medium" : scoreSettings.difficulty,
                  elementalUsage,
                });
              }}
              className={`silver-bar tab-bar ${tab === t.id ? "is-selected" : ""}`}
            >
              <span className="ui-text px-5 text-lg">{t.title}</span>
            </button>
          ))}
        </nav>

        {game && <div className="hat-global-controls mt-4 rounded-lg border border-white/30 bg-black/40 p-3" aria-label="Global hat ranking settings">
          {scoreGame.id !== "ssa" && <label className="ui-text flex flex-col gap-1 text-sm"><span>Difficulty</span><select className="hat-score-select" value={scoreDifficulty} onChange={(event) => setScoreSettings((current) => ({ ...current, difficulty: event.target.value as HatDifficulty }))}>
            {scoreDifficultyOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select></label>}
          <div className="hat-usage-control ui-text text-sm">
            <ElementalUsageControl
              id="global-elemental-usage"
              gameId={scoreGame.id}
              value={scoreSettings.elementalUsage}
              minimum={elementalUsageMinimum(scoreGame.id)}
              onCommit={commitElementalUsage}
              caption={`Solo estimate: ${formatElementalUsage(elementalUsageMinimum(scoreGame.id))}%. The slider stops at this game's minimum; Always is 100%.`}
            />
          </div>
        </div>}

        <section className="mt-5 space-y-5">
          {tab === "methodology" && <HatMethodology />}

          {game && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="ui-text flex min-w-64 flex-1 items-center gap-2">
                  <span className="sr-only">Search hats</span>
                  <span className="relative w-full max-w-sm">
                    <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-white/75" />
                    <input
                      type="search"
                      aria-label="Search hats by name"
                      placeholder="Search hats"
                      value={hatQuery}
                      onChange={(event) => setHatQuery(event.target.value)}
                      className="w-full rounded-md border border-amber-200/70 bg-stone-800 py-2 pl-10 pr-3 text-base text-white shadow-md placeholder:text-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-200"
                    />
                  </span>
                </label>
                {gameIndex > 0 && (
                  <span className="ui-text inline-flex items-center gap-1.5 text-xs" aria-label="Returning hat legend">
                    <span className="returning-hat-marker" aria-hidden="true"><span className="returning-hat-glyph">✦</span></span>
                    <span>Returning from a previous game</span>
                  </span>
                )}
                <label className="ui-text flex items-center gap-2">
                  <span className="sr-only">Sort hats by</span>
                  <select
                    id="hat-sort-stat"
                    aria-label="Sort hats by stat"
                    value={activeSortStat}
                    onChange={(event) => {
                      const nextSort = event.target.value as Stat | "default" | "hatScore";
                      const arrowPointsDown = activeSortStat === "default" ? sortDirection === "asc" : sortDirection === "desc";
                      const nextDirection = nextSort === "default"
                        ? (arrowPointsDown ? "asc" : "desc")
                        : (arrowPointsDown ? "desc" : "asc");
                      setSortDirection(nextDirection);
                      setSortStat(nextSort);
                    }}
                    className="rounded-md border border-amber-200/70 bg-stone-800 px-3 py-2 text-base text-white shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-200"
                  >
                    <option value="default">Alphabetical order</option>
                    <option value="hatScore">Hat Score</option>
                    {gameStats.map((stat) => (
                      <option key={stat} value={stat}>{STAT_LABEL[stat]}</option>
                    ))}
                  </select>
                </label>
                <>
                  <button
                    type="button"
                    aria-label={sortDirection === "desc" ? "Descending, click to sort ascending" : "Ascending, click to sort descending"}
                    title={activeSortStat === "default"
                      ? (sortDirection === "desc" ? "Z to A" : "A to Z")
                      : (sortDirection === "desc" ? "Highest first" : "Lowest first")}
                    onClick={() => setSortDirection(sortDirection === "desc" ? "asc" : "desc")}
                    className="ui-text inline-flex items-center justify-center rounded-md border border-amber-200/70 bg-stone-800 p-2 text-white shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-200"
                  >
                    {showDownArrow ? <ArrowDown aria-hidden="true" className="h-5 w-5" /> : <ArrowUp aria-hidden="true" className="h-5 w-5" />}
                  </button>
                </>
              </div>
              {filteredHats.length === 0 ? (
                <p className="ui-text text-center" role="status">No hats found for “{hatQuery.trim()}”.</p>
              ) : (
                <div className="grid gap-5 md:grid-cols-2">
                  {filteredHats.map((hat) => {
                    const result = hatScoreResults.get(hat.name)!;
                    return (
                      <Link
                        key={hat.name}
                        to="/hats/$gameId/$hatSlug"
                        params={{ gameId: game.id, hatSlug: hatSlug(hat.name) }}
                        className="skystone-card hat-card"
                        aria-label={`Details for ${hat.name} in ${game.title}`}
                      >
                      <span className="slot-icon">
                        {hat.image ? (
                          <img src={hat.image} alt={hat.name} loading="lazy" referrerPolicy="no-referrer" className="h-16 w-16 object-contain" />
                        ) : (
                          <span aria-label={`${hat.name} image unavailable`} className="ui-text skystone-art-missing flex h-16 w-16 items-center justify-center text-3xl">?</span>
                        )}
                      </span>
                      <div className="flex-1 px-4 py-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="ui-text min-w-0 flex-1 text-xl">{hat.name}</div>
                          <span className="hat-card-badges">
                            {returningHatNames.has(hat.name) && <span className="returning-hat-marker" role="img" aria-label="Returning from a previous game" title="Returning from a previous game"><span className="returning-hat-glyph" aria-hidden="true">✦</span></span>}
                            <span className={`hat-tier-badge tier-${result.tier.toLowerCase()}`} aria-label={`${result.tier} tier`}>{result.tier}</span>
                          </span>
                        </div>
                        <div className="mt-1 flex flex-col gap-1">
                          {Object.keys(hat.stats).length === 0 ? (
                            <span className="ui-text text-sm">No stat bonus in this game</span>
                          ) : (
                            (Object.keys(hat.stats) as Stat[]).map((s) => (
                              <span key={s} className="ui-text flex items-center gap-2 text-base">
                                <span className="stat-chip"><StatIcon stat={s} className="h-5 w-5" /></span>
                                <span className="text-gold">+{hat.stats[s]}</span> {STAT_LABEL[s]}
                              </span>
                            ))
                          )}
                        </div>
                      </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </>
          )}
          {game?.id === "trap" && (
            <p className="ui-text text-center text-sm">
              Legacy hats can be imported by equipping one in an earlier game and placing that Skylander on the Traptanium Portal; Hatterson also sells a selection. Bonuses shown are for Trap Team. Hat names and bonuses are from <a className="underline underline-offset-4" href="https://www.darkspyro.net/trapteam/hats/" target="_blank" rel="noreferrer">darkSpyro&apos;s hat guide</a>.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
