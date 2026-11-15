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

function Index() {
  const [tab, setTab] = useState("home");
  const game = GAMES.find((g) => g.id === tab);
  const tabs = [{ id: "home", title: "Stats Guide" }, ...GAMES.map((g) => ({ id: g.id, title: g.title }))];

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

        <div className="ui-banner mt-6">{game ? `${game.title} Hats` : "What Stats Do"}</div>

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
            <div className="grid gap-5 md:grid-cols-2">
              {game.hats.map((hat) => (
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
                      {(Object.keys(hat.stats) as Stat[]).map((s) => (
                        <span key={s} className="ui-text flex items-center gap-2 text-base">
                          <span className="stat-chip"><StatIcon stat={s} className="h-5 w-5" /></span>
                          <span className="text-gold">+{hat.stats[s]}</span> {STAT_LABEL[s]}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {game?.id === "trap" && (
            <p className="ui-text text-center text-sm">
              Trap Team hat names and bonuses are sourced from <a className="underline underline-offset-4" href="https://www.darkspyro.net/trapteam/hats/" target="_blank" rel="noreferrer">darkSpyro&apos;s hat guide</a>. Legacy hats are listed under their original games.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
