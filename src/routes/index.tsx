import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Skylanders Stats and Hats" },
      { name: "description", content: "A fan-made guide to Skylanders stats, hats, bonuses, and locations." },
      { property: "og:title", content: "Skylanders Stats and Hats" },
      { property: "og:description", content: "A fan-made guide to Skylanders stats, hats, bonuses, and locations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="sky-bg min-h-screen pb-16">
      <main className="mx-auto max-w-5xl space-y-5 px-4 pt-5">
        <section className="skystone-card methodology-card items-start">
          <div className="px-6 py-7 sm:px-8">
            <p className="ui-text text-sm uppercase tracking-[0.18em] text-amber-100">A fan-made field guide</p>
            <h1 className="ui-text mt-2 text-3xl sm:text-4xl">Skylanders Stats and Hats</h1>
            <p className="ui-text mt-4 max-w-3xl text-lg">
              Look up hat bonuses and locations, compare hats across games, and learn what each Skylander stat does.
              The guide covers Spyro’s Adventure, Giants, Swap Force, and Trap Team.
            </p>
            <Link to="/guide" search={{ game: "methodology" }} className="site-button ui-text mt-6 inline-flex items-center rounded-lg px-5 py-2 text-lg">
              Explore the guide
            </Link>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-2" aria-label="What you can find here">
          <article className="skystone-card methodology-card items-start">
            <div className="px-5 py-5">
              <h2 className="ui-text text-xl">Browse hats</h2>
              <p className="ui-text mt-2">
                Choose a game to search and sort its hats. Open any hat to see its bonuses across games and where it can be found.
              </p>
            </div>
          </article>
          <article className="skystone-card methodology-card items-start">
            <div className="px-5 py-5">
              <h2 className="ui-text text-xl">Understand the stats</h2>
              <p className="ui-text mt-2">
                Read concise stat explanations, then use the methodology to see how game rules and your play settings affect hat scores.
              </p>
            </div>
          </article>
        </section>

        <p className="ui-text px-2 text-center text-sm">
          This website was 100% vibe-coded by MrBrainFat as a fan project. Hat scores are an original comparison method, not an official in-game rating.
        </p>
      </main>
    </div>
  );
}
