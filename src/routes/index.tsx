import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GAMES, HAT_BOX, STAT_LABEL, type Stat } from "@/lib/hats";
import logo from "@/assets/skylanders-logo.png.asset.json";
import health from "@/assets/stat-health.png";
import speed from "@/assets/stat-speed.png";
import armor from "@/assets/stat-armor.png";
import crit from "@/assets/stat-crit.png";
import elemental from "@/assets/stat-elemental.png";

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

const STAT_ICON: Record<Stat, string> = { health, speed, armor, crit, elemental };

const STATS: { key: Stat; text: string }[] = [
  { key: "health", text: "How much damage you can take before being knocked out." },
  { key: "speed", text: "How fast your Skylander runs around Skylands." },
  { key: "armor", text: "Chance to deflect hits. About 6 points = 1% deflect." },
  { key: "crit", text: "Chance for +50% damage. About 5 points = 1% chance." },
  { key: "elemental", text: "Bonus damage in zones of your element, ~1% per point." },
];

function Index() {
  const [tab, setTab] = useState("home");
  const game = GAMES.find((g) => g.id === tab);

  return (
    <div className="sky-bg min-h-screen pb-16">
      <div className="mx-auto max-w-5xl px-4 pt-6">
        <header className="flex flex-col items-center">
          <img src={logo.url} alt="Skylanders" className="w-full max-w-xl drop-shadow-xl" />
          <p className="font-display title-glow -mt-2 text-4xl md:text-6xl">Stats and Hats</p>
        </header>

        <div className="ui-banner mt-8">Choose Game</div>
        <nav className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          <button onClick={() => setTab("home")} className={`game-tile ${tab === "home" ? "is-selected" : ""}`}>
            <div className="game-tile-art grid grid-cols-3 place-items-center gap-1 p-3">
              {(Object.keys(STAT_ICON) as Stat[]).map((s) => (
                <img key={s} src={STAT_ICON[s]} alt="" className="h-12 w-12 object-contain" />
              ))}
            </div>
            <span className="ui-text game-tile-label">Stats Guide</span>
          </button>
          {GAMES.map((g) => (
            <button key={g.id} onClick={() => setTab(g.id)} className={`game-tile ${tab === g.id ? "is-selected" : ""}`}>
              <img src={g.cover} alt={g.title} referrerPolicy="no-referrer" className="game-tile-art object-cover" />
              <span className="ui-text game-tile-label">{g.title}</span>
            </button>
          ))}
        </nav>

        <div className="ui-banner mt-10">{game ? `${game.title} Hats` : "What Stats Do"}</div>

        <section className="mt-4 space-y-3">
          {!game &&
            STATS.map((s) => (
              <div key={s.key} className="silver-bar" tabIndex={0}>
                <span className="slot-icon"><img src={STAT_ICON[s.key]} alt="" className="h-12 w-12 object-contain" /></span>
                <div className="flex-1 px-4 py-2">
                  <div className="ui-text text-2xl">{STAT_LABEL[s.key]}</div>
                  <div className="ui-text text-base">{s.text}</div>
                </div>
              </div>
            ))}

          {game && (
            <div className="grid gap-3 md:grid-cols-2">
              {game.hats.map((hat) => (
                <div key={hat.name} className="silver-bar" tabIndex={0}>
                  <span className="slot-icon">
                    <img
                      src={hat.image ?? HAT_BOX}
                      alt={hat.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-14 w-14 object-contain"
                    />
                  </span>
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
        </section>
      </div>
    </div>
  );
}
