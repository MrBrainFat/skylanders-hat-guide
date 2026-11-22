import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDownWideNarrow, BarChart3, BookOpen, MapPin, Search, SlidersHorizontal, type LucideIcon } from "lucide-react";
import title from "@/assets/stats-and-hats-title.png";
import { getMostViewedHats } from "@/lib/hatViews";

const hatSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const FEATURES: Array<{ icon: LucideIcon; title: string; description: string }> = [
  { icon: BarChart3, title: "Compare hat scores", description: "See how much each hat contributes using the selected game's average stat values." },
  { icon: SlidersHorizontal, title: "Adjust your conditions", description: "Set difficulty and matching elemental zone usage to reflect how you play." },
  { icon: ArrowDownWideNarrow, title: "Sort by stats or score", description: "Rank hats by alphabetical order, individual stat bonuses, or calculated hat score." },
  { icon: Search, title: "Find hats quickly", description: "Search for one or several hats at once, then open any result for more details." },
  { icon: MapPin, title: "Check hat locations", description: "See where hats can be found and compare their bonuses across games." },
  { icon: BookOpen, title: "Learn the stat rules", description: "Read stat explanations and see how game mechanics affect the scoring method." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Skylanders Stats & Hats" },
      { name: "description", content: "A fan-made guide to Skylanders stats, hats, bonuses, and locations." },
      { property: "og:title", content: "Skylanders Stats & Hats" },
      { property: "og:description", content: "A fan-made guide to Skylanders stats, hats, bonuses, and locations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [mostViewed, setMostViewed] = useState<ReturnType<typeof getMostViewedHats>>([]);
  useEffect(() => setMostViewed(getMostViewedHats()), []);

  return (
    <div className="sky-bg min-h-screen pb-16">
      <main className="mx-auto max-w-5xl space-y-5 px-4 pt-5">
        <header className="flex justify-center">
          <img src={title} alt="Skylanders Stats & Hats" className="w-full max-w-md drop-shadow-xl" />
        </header>
        <p className="ui-text mx-auto max-w-3xl text-center text-lg">
          Look up hat bonuses and locations, compare hats across games, and learn what each Skylander stat does.
          The guide covers Spyro’s Adventure, Giants, Swap Force, and Trap Team.
        </p>
        <div className="flex justify-center">
          <Link to="/guide" search={{ game: "ssa" }} className="site-button ui-text inline-flex w-full max-w-3xl items-center justify-center rounded-lg px-5 py-2 text-lg">
            Browse hats
          </Link>
        </div>

        <section className="grid gap-5 md:grid-cols-2" aria-label="Feedback and website updates">
          <article className="skystone-card methodology-card home-info-card">
            <div className="w-full px-5 py-5">
              <h2 className="ui-text text-xl">Send feedback</h2>
              <p className="ui-text mt-2">Found an error or have an idea? Share it with the project.</p>
              <a href="https://github.com/MrBrainFat/skylanders-hat-guide/issues/new?labels=feedback&title=Website%20feedback" target="_blank" rel="noreferrer" className="site-button ui-text mt-4 flex w-full items-center justify-center rounded-lg px-4 text-center">Submit feedback</a>
            </div>
          </article>
          <article className="skystone-card methodology-card home-info-card">
            <div className="w-full px-5 py-5 text-center">
              <h2 className="ui-text text-xl">Version 1.0.0</h2>
              <p className="ui-text mx-auto mt-2 max-w-md">Initial launch of a fan-made Skylanders guide, bringing hat bonuses, locations, stats, and scoring together.</p>
            </div>
          </article>
        </section>

        <section className="space-y-5" aria-labelledby="features-heading">
          <header className="text-center">
            <h2 id="features-heading" className="ui-text text-2xl">Features</h2>
            <p className="ui-text mx-auto mt-2 max-w-3xl text-sm">Explore hats and stats with tools for comparing bonuses, scores, and game conditions.</p>
          </header>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title: featureTitle, description }) => (
              <article key={featureTitle} className="skystone-card methodology-card items-start">
                <div className="w-full px-5 py-5">
                  <Icon aria-hidden="true" className="h-7 w-7" />
                  <h3 className="ui-text mt-2 text-lg">{featureTitle}</h3>
                  <p className="ui-text mt-1 text-sm">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-4" aria-labelledby="most-viewed-heading">
          <div className="text-center">
            <h2 id="most-viewed-heading" className="ui-text text-2xl">Most viewed hats</h2>
          </div>
          {mostViewed.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {mostViewed.map(({ game, hat }) => (
                <Link key={hat.name.toLowerCase().replace(/[^a-z0-9]/g, "")} to="/hats/$gameId/$hatSlug" params={{ gameId: game.id, hatSlug: hatSlug(hat.name) }} className="skystone-card hat-card" aria-label={`Details for ${hat.name}`}>
                  <span className="slot-icon">{hat.image && <img src={hat.image} alt="" className="h-14 w-14 object-contain" />}</span>
                  <span className="ui-text flex-1 px-4 py-3"><span className="block text-lg">{hat.name}</span></span>
                </Link>
              ))}
            </div>
          ) : null}
        </section>

        <p className="ui-text mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-white/30 px-1 pt-3 text-xs opacity-80">
          This website was 100% vibe-coded by MrBrainFat as a fan project. Hat scores are an original comparison method, not an official in-game rating.
        </p>
      </main>
    </div>
  );
}
