import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { StatIcon } from "@/components/StatIcon";
import { STAT_LABEL, type Stat } from "@/lib/hats";
import { STAT_GUIDE, STAT_ORDER } from "@/lib/stats";

const sources = [
  {
    label: "Spyro Wiki: console stat reference",
    href: "https://spyro.fandom.com/wiki/Statistics_(Skylanders)",
  },
  {
    label: "Spyro's Adventure walkthrough: Speed and timed challenges",
    href: "https://gamefaqs.gamespot.com/pc/625203-skylanders-spyros-adventure/faqs/64432",
  },
  {
    label: "Giants walkthrough",
    href: "https://www.neoseeker.com/skylanders-giants/faqs/262649-walkthrough.html",
  },
  {
    label: "Swap Force stat descriptions",
    href: "https://www.cheatcodes.com/guide/faq-and-walkthrough-skylanders-swap-force-xboxone-100641/",
  },
  {
    label: "Giants armor and stat notes",
    href: "https://forum.darkspyro.net/spyro/viewposts.php?topic=69257",
  },
  {
    label: "Swap Force walkthrough",
    href: "https://www.neoseeker.com/skylanders-swap-force/faqs/765933-walkthrough.html",
  },
  {
    label: "Trap Team strategy guide",
    href: "https://primagames.com/eguides/skylanders-trap-team-signature-series-strategy-guide/improving-your-skylanders/improve-customize",
  },
  {
    label: "Trap Team difficulty guide",
    href: "https://primagames.com/eguides/skylanders-trap-team-signature-series-strategy-guide/arena/arena-challenges",
  },
  {
    label: "Trap Team boss tactics",
    href: "https://primagames.com/eguides/skylanders-trap-team-signature-series-strategy-guide/story-mode/chapter-18-the-ultimate-weapon",
  },
  {
    label: "Activision: Trap Team manual",
    href: "https://s.activision.com/228754/skylanders/trapteam/ps4/en-gb/STT_PS4_Manual_Online.pdf",
  },
];

function StatHeading({ stat }: { stat: Stat }) {
  return (
    <h3 className="ui-text flex items-center gap-2 text-xl">
      <StatIcon stat={stat} className="h-7 w-7" />
      {STAT_LABEL[stat]}
    </h3>
  );
}

function MethodCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <article className={`skystone-card methodology-card flex-col items-start gap-3 p-5 ${className}`}>{children}</article>;
}

export function HatMethodology() {
  return (
    <div className="space-y-5">
      <section aria-label="Stat guide summaries" className="space-y-3">
        <h2 className="ui-text text-center text-2xl">Stat Explanations</h2>
        <p className="ui-text text-center text-lg">
          Choose a stat to read its detailed explanation. The comparisons below show how those stats affect hat value in each game.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          {STAT_ORDER.map((stat) => (
            <Link
              key={stat}
              to="/stats/$statId"
              params={{ statId: stat }}
              className={`skystone-card stats-card group block transition ${stat === "elemental" ? "md:col-span-2 md:mx-auto md:w-3/5" : ""}`}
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
      </section>

      <div className="pt-2">
        <div aria-hidden="true" className="h-px w-full bg-white/80" />
        <h2 className="ui-text mt-2 text-center text-2xl">Methodology</h2>
      </div>
      <p className="ui-text text-center text-lg">
        A strong hat is one that helps this Skylander do its job in the game and difficulty you are playing. There is no single stat winner for every character or level.
      </p>

      <section aria-labelledby="survival-heading" className="space-y-3">
        <h2 id="survival-heading" className="ui-text text-center text-2xl">Survival</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <MethodCard>
            <StatHeading stat="health" />
            <p className="ui-text text-base">Health is a guaranteed buffer: each extra point lets the Skylander take one more point of damage before being knocked out. It is the safer default when you need to survive a specific hit or have few Skylanders to rotate in.</p>
          </MethodCard>
          <MethodCard>
            <StatHeading stat="armor" />
            <p className="ui-text text-base">In Spyro&apos;s Adventure, Giants, and Trap Team, Armor can deflect an eligible attack completely, but the result is a chance. It can prevent more damage than a Health bonus over many incoming attacks, while being less dependable on any one hit.</p>
            <p className="ui-text text-sm">Swap Force changes Armor into damage reduction on each hit. That can be valuable in a long fight with repeated attacks; Health can still be better against a large burst or a hit that would otherwise knock you out.</p>
          </MethodCard>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <MethodCard>
            <h3 className="ui-text text-lg">When Health wins</h3>
            <ul className="ui-text list-disc space-y-1 pl-5 text-base">
              <li>The extra Health changes whether a hit knocks you out.</li>
              <li>You are playing with a limited roster or want reliable protection.</li>
              <li>Incoming damage comes in a small number of large hits.</li>
            </ul>
          </MethodCard>
          <MethodCard>
            <h3 className="ui-text text-lg">When Armor can win</h3>
            <ul className="ui-text list-disc space-y-1 pl-5 text-base">
              <li>Many eligible attacks are expected over the level or fight.</li>
              <li>The Armor increase is large enough to prevent more damage on average than the Health bonus adds.</li>
              <li>In Swap Force, repeated hits make per-hit damage reduction especially useful.</li>
            </ul>
          </MethodCard>
        </div>
      </section>

      <section aria-labelledby="damage-heading" className="space-y-3">
        <h2 id="damage-heading" className="ui-text text-center text-2xl">Damage</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <MethodCard>
            <StatHeading stat="elemental" />
            <p className="ui-text text-base">Elemental Power adds damage in matching Elemental Zones. Its value depends on how many of your attacks land while your Skylander is in a matching zone.</p>
          </MethodCard>
          <MethodCard>
            <StatHeading stat="crit" />
            <p className="ui-text text-base">Critical Hit makes eligible attacks deal extra damage at random. It works outside matching zones too, so it is the more consistent offensive choice across a mixed route.</p>
          </MethodCard>
        </div>
        <MethodCard>
          <h3 className="ui-text text-lg">The break-even rule for Spyro&apos;s Adventure, Giants, and Trap Team</h3>
          <p className="ui-text text-base">In these games, about 5 Critical Hit points add 1 percentage point of crit chance, and a crit deals 50% extra damage. That makes each Critical Hit point worth roughly 0.1% expected damage per attack. Each Elemental Power point adds 1% damage, but only in a matching zone.</p>
          <div className="ui-text rounded-md border border-amber-100/50 bg-black/25 p-3 text-base">
            <strong>For equal stat-point increases:</strong> Critical Hit wins when fewer than 10% of your attacks are in matching zones; Elemental Power wins above 10%; they are roughly even at 10%.
          </div>
          <p className="ui-text text-sm">For hats with different bonus sizes, compare the bonus amounts too: matching-zone attack share × Elemental Power increase versus Critical Hit increase × about 0.1% per point. This is an expected-damage estimate, not a guarantee on an individual attack.</p>
        </MethodCard>
      </section>

      <section aria-labelledby="speed-heading" className="space-y-3">
        <h2 id="speed-heading" className="ui-text text-center text-2xl">Speed</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <MethodCard>
            <StatHeading stat="speed" />
            <p className="ui-text text-base">Speed raises movement speed, so it can help with traversal and repositioning. Giants and Swap Force guides also say it affects movement abilities such as flying or charging.</p>
            <p className="ui-text text-sm">One Spyro&apos;s Adventure walkthrough says Speed raises both movement and attack rate, but gives no measured rate. Other references say Speed is difficult to measure, so treat a general attack-speed benefit as unconfirmed outside that claim.</p>
          </MethodCard>
          <MethodCard>
            <h3 className="ui-text text-lg">My verdict</h3>
            <p className="ui-text text-base">For ordinary story combat, Speed is usually a lower-priority hat stat than the direct Health, Armor, Critical Hit, or Elemental Power bonuses. If you already dodge common enemy wind-ups comfortably, extra movement may prevent few additional hits.</p>
            <p className="ui-text text-base">Speed becomes worthwhile for timed challenges and time attacks, for Skylanders whose flying or charging moves benefit from it, or when faster repositioning helps you avoid a specific boss attack. The Trap Team guide, for example, recommends flying to avoid some of Kaos&apos;s arena attacks.</p>
          </MethodCard>
        </div>
        <MethodCard>
          <h3 className="ui-text text-lg">What the evidence does and does not establish</h3>
          <ul className="ui-text list-disc space-y-2 pl-5 text-base">
            <li><strong>Movement:</strong> Speed is consistently described as making a Skylander move faster.</li>
            <li><strong>Abilities:</strong> Giants and Swap Force descriptions mention flying and charging; this can matter for a character whose movement attack is part of its damage plan.</li>
            <li><strong>Attack rate:</strong> One Spyro&apos;s Adventure walkthrough claims a faster attack rate, but the available references do not provide a verified point-to-attack-speed formula or establish the effect across all four games.</li>
            <li><strong>Dodge value:</strong> Faster movement can help evade attacks, but there is no measured threshold showing how much Speed is needed to beat an enemy wind-up. If base movement already lets you dodge reliably, the extra defensive value is small for your play.</li>
          </ul>
          <p className="ui-text text-sm">Practical rating: low priority for a general-purpose story hat; potentially high for a timed objective or a movement-ability build. Test the exact Skylander and move before assigning Speed a universal score.</p>
        </MethodCard>
      </section>

      <section aria-label="Game comparison rules" className="space-y-3">
        <div className="methodology-table-wrap" role="region" aria-label="Stat comparison verdicts">
          <table className="methodology-table ui-text">
            <caption className="sr-only">Stat winners in Spyro&apos;s Adventure, Giants, and Trap Team</caption>
            <thead>
              <tr>
                <th scope="col">Game group</th>
                <th scope="col">Survival verdict</th>
                <th scope="col">Damage verdict</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Spyro&apos;s Adventure, Giants, and Trap Team</th>
                <td><strong>Health wins for reliable survival.</strong> Armor can win on expected value across many attacks. It randomly blocks whole hits: about +1 percentage point per 3 Armor in Spyro&apos;s Adventure and Giants, and per 6 Armor in Trap Team.</td>
                <td><strong>EP wins above 10% matching-zone attacks; Critical Hit wins below 10%.</strong> They are roughly even at 10% for equal point increases. Trap Team&apos;s guide says +5 Critical Hit adds 1 percentage point of crit chance. Same-element collection also raises EP.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="methodology-table-wrap" role="region" aria-label="Swap Force stat comparison verdicts">
          <table className="methodology-table ui-text">
            <caption className="sr-only">Stat winners in Swap Force</caption>
            <thead>
              <tr>
                <th scope="col">Game</th>
                <th scope="col">Survival verdict</th>
                <th scope="col">Damage verdict</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Swap Force</th>
                <td><strong>Health wins when its guaranteed buffer prevents a knockout.</strong> Armor wins only when its per-hit reduction adds up to more than the hat&apos;s extra Health over the fight.</td>
                <td><strong>EP wins when its zone bonus beats the expected crit gain; Crit wins when most attacks are outside matching zones.</strong> There is no fixed cutoff because Swap Force has a separate Crit Multiplier. Compare the character&apos;s crit chance and multiplier with the EP bonus.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-label="Gameplay context" className="space-y-3">
        <div className="grid gap-4 md:grid-cols-2">
          <MethodCard>
            <h3 className="ui-text text-lg">Difficulty</h3>
            <p className="ui-text text-base">Harder settings make enemies tougher or their attacks more dangerous in games such as Swap Force and Trap Team. That raises the value of staying alive and of ending fights sooner, but the available guides do not show the stat conversion rates changing with difficulty. On hard settings, judge Health by whether it crosses a knockout threshold; judge Armor by expected damage prevented over the incoming hits.</p>
            <p className="ui-text text-sm">In the three block-based games, the 10% offense break-even stays the same if your matching-zone attack share stays the same. Harder fights may give you more attacks over which Critical Hit can average out.</p>
          </MethodCard>
          <MethodCard>
            <h3 className="ui-text text-lg">One Skylander, a roster, or co-op</h3>
            <p className="ui-text text-base">A larger collection of same-element Skylanders can raise Elemental Power in Spyro&apos;s Adventure, Giants, and Trap Team. That is a collection bonus, not a stat pool shared by two active players.</p>
            <p className="ui-text text-base">In co-op, assess each Skylander separately: its own Health and Armor protect that figure, and its own Elemental Power applies when it is in a matching zone. A larger bench can make it easier to rotate characters and choose an element that fits the level.</p>
          </MethodCard>
        </div>
      </section>

      <footer className="ui-text flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-white/30 px-1 pt-3 text-xs opacity-80">
        <span>Sources:</span>
        {sources.map((source, index) => (
          <span key={source.href} className="inline-flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">·</span>}
            <a className="underline underline-offset-2" href={source.href} target="_blank" rel="noreferrer">
              {source.label}
            </a>
          </span>
        ))}
      </footer>
    </div>
  );
}
