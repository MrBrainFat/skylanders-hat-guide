import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { GAMES, STAT_LABEL, type Stat } from "@/lib/hats";
import { STAT_GUIDE, STAT_ORDER } from "@/lib/stats";
import { StatIcon } from "@/components/StatIcon";
import title from "@/assets/stats-and-hats-title.png";

export const Route = createFileRoute("/")({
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

function Index() {
  const [tab, setTab] = useState("home");
  const [hatQuery, setHatQuery] = useState("");
  const [sortStat, setSortStat] = useState<Stat | "default">("default");
  const [sortDirection, setSortDirection] = useState<"desc" | "asc">("desc");
  const game = GAMES.find((g) => g.id === tab);
  const gameIndex = game ? GAMES.indexOf(game) : -1;
  const tabs = [{ id: "home", title: "Stats Guide" }, ...GAMES.map((g) => ({ id: g.id, title: g.title }))];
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
  const activeSortStat = sortStat !== "default" && gameStats.includes(sortStat) ? sortStat : "default";
  const sortedHats = game
    ? game.hats
        .map((hat, index) => ({ hat, index }))
        .sort((a, b) => {
          if (activeSortStat === "default") {
            return a.hat.name.localeCompare(b.hat.name, undefined, { sensitivity: "base" }) || a.index - b.index;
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
  const normalizedQuery = hatQuery.trim().toLowerCase();
  const filteredHats = sortedHats.filter((hat) => hat.name.toLowerCase().includes(normalizedQuery));
  const hatSections = game
    ? [
        { id: "new", title: `New to ${game.title}`, hats: filteredHats.filter((hat) => !returningHatNames.has(hat.name)) },
        { id: "returning", title: "Returning from earlier games", hats: filteredHats.filter((hat) => returningHatNames.has(hat.name)) },
      ].filter((section) => section.hats.length > 0)
    : [];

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
              onClick={() => setTab(t.id)}
              className={`silver-bar tab-bar ${tab === t.id ? "is-selected" : ""}`}
            >
              <span className="ui-text px-5 text-lg">{t.title}</span>
            </button>
          ))}
        </nav>

        <section className="mt-5 space-y-5">
          {!game && (
            <>
              <p className="ui-text text-center text-lg">
                Choose a stat to see how it works. Details cover Spyro&apos;s Adventure, Giants, Swap Force, and Trap Team; some mechanics vary by game.
              </p>
              <div className="grid gap-5 md:grid-cols-2">
                {STAT_ORDER.map((stat) => (
                  <Link
                    key={stat}
                    to="/stats/$statId"
                    params={{ statId: stat }}
                    className="skystone-card group block transition"
                  >
                    <span className="slot-icon stat-icon">
                      <StatIcon stat={stat} className="h-12 w-12" />
                    </span>
                    <span className="flex-1 px-5 py-4">
                      <span className="ui-text block text-2xl">{STAT_LABEL[stat]}</span>
                      <span className="ui-text mt-1 block text-lg">{STAT_GUIDE[stat].summary}</span>
                      <span className="ui-text mt-3 block text-sm text-yellow-100 underline decoration-transparent underline-offset-4 group-hover:decoration-current">
                        Read how it works →
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </>
          )}

          {game && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="ui-text flex min-w-64 flex-1 items-center gap-2">
                  <span className="shrink-0">Search hats</span>
                  <input
                    type="search"
                    aria-label="Search hats by name"
                    placeholder="Type a hat name"
                    value={hatQuery}
                    onChange={(event) => setHatQuery(event.target.value)}
                    className="w-full max-w-sm rounded-md border border-amber-200/70 bg-stone-800 px-3 py-2 text-base text-white shadow-md placeholder:text-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-200"
                  />
                </label>
                <label className="ui-text flex items-center gap-2">
                  <span>Sort hats by</span>
                  <select
                    id="hat-sort-stat"
                    aria-label="Sort hats by stat"
                    value={activeSortStat}
                    onChange={(event) => setSortStat(event.target.value as Stat | "default")}
                    className="rounded-md border border-amber-200/70 bg-stone-800 px-3 py-2 text-base text-white shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-200"
                  >
                    <option value="default">Alphabetical order</option>
                    {gameStats.map((stat) => (
                      <option key={stat} value={stat}>{STAT_LABEL[stat]}</option>
                    ))}
                  </select>
                </label>
                {activeSortStat !== "default" && (
                  <label className="ui-text flex items-center gap-2">
                    <span>Order</span>
                    <select
                      aria-label="Sort order"
                      value={sortDirection}
                      onChange={(event) => setSortDirection(event.target.value as "desc" | "asc")}
                      className="rounded-md border border-amber-200/70 bg-stone-800 px-3 py-2 text-base text-white shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-200"
                    >
                      <option value="desc">Highest first</option>
                      <option value="asc">Lowest first</option>
                    </select>
                  </label>
                )}
              </div>
              {filteredHats.length === 0 ? (
                <p className="ui-text text-center" role="status">No hats found for “{hatQuery.trim()}”.</p>
              ) : (
                <div className="space-y-6">
                  {hatSections.map((section) => (
                    <section key={section.id} aria-labelledby={`hat-section-${section.id}`} className="space-y-4">
                      <h2 id={`hat-section-${section.id}`} className="ui-text border-b border-white/40 pb-2 text-2xl">
                        {section.title}
                      </h2>
                      <div className="grid gap-5 md:grid-cols-2">
                        {section.hats.map((hat) => (
                          <div key={hat.name} className="skystone-card" tabIndex={0}>
                            <span className="slot-icon">
                              {hat.image ? (
                                <img src={hat.image} alt={hat.name} loading="lazy" referrerPolicy="no-referrer" className="h-16 w-16 object-contain" />
                              ) : (
                                <span aria-label={`${hat.name} image unavailable`} className="ui-text skystone-art-missing flex h-16 w-16 items-center justify-center text-3xl">?</span>
                              )}
                            </span>
                            <div className="flex-1 px-4 py-3">
                              <div className="ui-text text-xl">{hat.name}</div>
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
                          </div>
                        ))}
                      </div>
                    </section>
                  ))}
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
