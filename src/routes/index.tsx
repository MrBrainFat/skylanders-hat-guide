import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GAMES, STAT_LABEL, type Stat } from "@/lib/hats";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Portal Stats — Skylanders Stats & Hats Guide" },
      { name: "description", content: "Learn what every Skylanders stat does and browse hats and their bonuses for every game." },
      { property: "og:title", content: "Portal Stats — Skylanders Stats & Hats Guide" },
      { property: "og:description", content: "Every Skylanders stat explained, plus hats and stat bonuses per game." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STATS: { key: Stat; icon: string; text: string }[] = [
  { key: "health", icon: "❤️", text: "How much damage your Skylander can take before being knocked out. It grows as you level up." },
  { key: "speed", icon: "💨", text: "How fast your Skylander runs around Skylands. Great for dodging attacks and racing through levels." },
  { key: "armor", icon: "🛡️", text: "Gives a chance to fully deflect incoming hits. Roughly every 6 points adds 1% deflect chance." },
  { key: "crit", icon: "💥", text: "Chance to land a critical hit that deals 50% extra damage. About every 5 points adds 1% chance." },
  { key: "elemental", icon: "✨", text: "Boosts your damage in areas matching your element. Each point adds about 1% bonus damage there." },
];

function StatPills({ stats }: { stats: Partial<Record<Stat, number>> }) {
  return (
    <div className="flex flex-wrap gap-2">
      {(Object.keys(stats) as Stat[]).map((s) => (
        <span key={s} className="stat-pill">
          +{stats[s]} {STAT_LABEL[s]}
        </span>
      ))}
    </div>
  );
}

function Index() {
  const [tab, setTab] = useState("home");
  const game = GAMES.find((g) => g.id === tab);

  return (
    <div className="min-h-screen sky-bg pb-16">
      <header className="px-4 pt-10 pb-6 text-center">
        <h1 className="font-display title-glow text-5xl md:text-7xl">Portal Stats</h1>
        <p className="mt-2 font-display text-2xl title-glow">Portal Master's guide to stats & hats</p>
      </header>

      <nav className="mx-auto flex max-w-5xl flex-wrap justify-center gap-2 px-4">
        {[{ id: "home", title: "Stats Guide" }, ...GAMES].map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`tab-btn ${tab === t.id ? "tab-active" : ""}`}>
            {t.title}
          </button>
        ))}
      </nav>

      <main className="mx-auto mt-8 max-w-5xl px-4">
        {!game ? (
          <section className="panel">
            <h2 className="font-display text-3xl text-primary">What do the stats do?</h2>
            <p className="mt-2 text-muted-foreground">
              Every Skylander has five core stats. Hats add bonuses on top, so pick one that fits your playstyle!
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {STATS.map((s) => (
                <div key={s.key} className="stat-card">
                  <div className="text-4xl">{s.icon}</div>
                  <div>
                    <h3 className="font-display text-2xl text-primary">{STAT_LABEL[s.key]}</h3>
                    <p className="text-card-foreground/90">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="panel">
            <h2 className="font-display text-3xl text-primary">
              Skylanders {game.title} <span className="text-muted-foreground text-xl">({game.year})</span>
            </h2>
            <p className="mt-1 text-muted-foreground">{game.note}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {game.hats.map((hat) => (
                <div key={hat.name} className="hat-card">
                  <h3 className="font-display text-xl">🎩 {hat.name}</h3>
                  <div className="mt-2"><StatPills stats={hat.stats} /></div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              A selection of hats from this game; bonus values are approximate.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
