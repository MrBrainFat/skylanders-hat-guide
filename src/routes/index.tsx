import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GAMES, STAT_LABEL, type Stat } from "@/lib/hats";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Skylanders Stats & Hats Guide" },
      { name: "description", content: "Learn what every Skylanders stat does and browse hats and their bonuses for every game." },
      { property: "og:title", content: "Skylanders Stats & Hats Guide" },
      { property: "og:description", content: "Every Skylanders stat explained, plus hats and stat bonuses per game." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STATS: { key: Stat; icon: string; text: string }[] = [
  { key: "health", icon: "❤️", text: "How much damage you can take before being knocked out." },
  { key: "speed", icon: "💨", text: "How fast your Skylander runs around Skylands." },
  { key: "armor", icon: "🛡️", text: "Chance to deflect hits. About 6 points = 1% deflect." },
  { key: "crit", icon: "💥", text: "Chance for +50% damage. About 5 points = 1% chance." },
  { key: "elemental", icon: "✨", text: "Bonus damage in zones of your element, ~1% per point." },
];

const GAME_ICONS: Record<string, string> = {
  home: "📜", ssa: "🐉", giants: "🗿", swap: "🔀", trap: "🪤", super: "🏎️", imag: "🎨",
};

function Index() {
  const [tab, setTab] = useState("home");
  const game = GAMES.find((g) => g.id === tab);
  const tabs = [{ id: "home", title: "Stats Guide" }, ...GAMES];

  return (
    <div className="sky-bg min-h-screen pb-10">
      <div className="mx-auto max-w-6xl px-4 pt-8">
        <h1 className="font-display title-glow text-center text-6xl md:text-8xl">Skylanders</h1>

        <div className="mt-6 grid gap-8 lg:grid-cols-[300px_1fr]">
          <nav className="space-y-3">
            <div className="ui-banner">Choose Game</div>
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`silver-bar w-full ${tab === t.id ? "is-selected" : ""}`}
              >
                <span className="slot-icon">{GAME_ICONS[t.id]}</span>
                <span className="ui-text px-4 text-xl">{t.title}</span>
              </button>
            ))}
          </nav>

          <main className="space-y-3">
            <div className="ui-banner">{game ? `${game.title} Hats` : "What Stats Do"}</div>
            {game && <p className="ui-text text-center text-lg">{game.note}</p>}

            {!game &&
              STATS.map((s) => (
                <div key={s.key} className="silver-bar">
                  <span className="slot-icon">{s.icon}</span>
                  <div className="flex-1 px-4 py-2">
                    <div className="ui-text text-2xl">{STAT_LABEL[s.key]}</div>
                    <div className="ui-text text-base opacity-90">{s.text}</div>
                  </div>
                </div>
              ))}

            {game && (
              <div className="grid gap-3 md:grid-cols-2">
                {game.hats.map((hat) => (
                  <div key={hat.name} className="silver-bar" tabIndex={0}>
                    <span className="slot-icon">🎩</span>
                    <div className="flex-1 px-4 py-2">
                      <div className="ui-text text-xl">{hat.name}</div>
                      <div className="flex flex-wrap gap-x-3">
                        {(Object.keys(hat.stats) as Stat[]).map((s) => (
                          <span key={s} className="ui-text text-sm">
                            <span className="text-gold">+{hat.stats[s]}</span> {STAT_LABEL[s]}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="hint-bar">
              <span className="btn-glyph">A</span> Select
              <span className="btn-glyph ml-6">B</span> Back
              {game && <span className="ml-6 opacity-80">Bonus values are approximate</span>}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
