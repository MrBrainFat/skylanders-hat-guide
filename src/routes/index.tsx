import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GAMES, HAT_BOX, STAT_LABEL, type Stat } from "@/lib/hats";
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

const STATS: { key: Stat; text: string; details: string[] }[] = [
  {
    key: "health",
    text: "How much damage your Skylander can take before being knocked out and having to swap in someone else.",
    details: [
      "Goes up every time your Skylander levels up (to level 10 in Spyro's Adventure, 15 in Giants and Swap Force).",
      "Giants start with much more health than regular Skylanders.",
      "Most useful for Skylanders who fight up close.",
    ],
  },
  {
    key: "speed",
    text: "How fast your Skylander runs around Skylands.",
    details: [
      "Helps you dodge attacks and get through levels faster.",
      "Speed does not change attack speed, only how fast you move.",
      "Great for Skylanders that hit and run.",
    ],
  },
  {
    key: "armor",
    text: "Your chance to fully deflect an incoming hit so it does no damage at all.",
    details: [
      "Roughly every 6 armor points gives about 1% chance to deflect.",
      "When a hit is deflected you'll see a 'Deflect' pop up.",
      "Stacks nicely with high health for tanky Skylanders.",
    ],
  },
  {
    key: "crit",
    text: "Your chance for an attack to land a critical hit, dealing 50% extra damage.",
    details: [
      "Roughly every 5 critical hit points gives about 1% chance.",
      "Works with every attack, so fast attackers get the most out of it.",
      "Critical hits show a bright star burst when they land.",
    ],
  },
  {
    key: "elemental",
    text: "Extra damage dealt in areas that match your Skylander's element.",
    details: [
      "Each level has element zones; look for the element symbol on the loading screen.",
      "About 1 point = 1% bonus damage inside a matching zone.",
      "Pick Skylanders that match the level's element to get the most from it.",
    ],
  },
];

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
          {!game &&
            STATS.map((s) => (
              <div key={s.key} className="silver-bar" tabIndex={0}>
                <span className="slot-icon stat-icon"><StatIcon stat={s.key} className="h-12 w-12" /></span>
                <div className="flex-1 px-5 py-4">
                  <div className="ui-text text-2xl">{STAT_LABEL[s.key]}</div>
                  <div className="ui-text mt-1 text-lg">{s.text}</div>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {s.details.map((d) => (
                      <li key={d} className="ui-text text-base">{d}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

          {game && (
            <div className="grid gap-5 md:grid-cols-2">
              {game.hats.map((hat) => (
                <div key={hat.name} className="silver-bar" tabIndex={0}>
                  <span className="slot-icon">
                    <img src={hat.image ?? HAT_BOX} alt={hat.name} loading="lazy" referrerPolicy="no-referrer" className="h-16 w-16 object-contain" />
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
        </section>
      </div>
    </div>
  );
}
