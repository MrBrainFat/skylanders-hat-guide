import { createFileRoute, Link } from "@tanstack/react-router";
import { StatIcon } from "@/components/StatIcon";
import { STAT_LABEL, type Stat } from "@/lib/hats";
import { STAT_GUIDE } from "@/lib/stats";
import title from "@/assets/stats-and-hats-title.png";

export const Route = createFileRoute("/stats/$statId")({
  head: ({ params }) => {
    const stat = STAT_GUIDE[params.statId as Stat];
    const name = stat ? STAT_LABEL[params.statId as Stat] : "Stat details";
    return {
      meta: [
        { title: `${name} | Skylanders Stats & Hats Guide` },
        { name: "description", content: stat?.summary ?? "Detailed Skylanders stat explanations." },
      ],
    };
  },
  component: StatDetail,
});

function StatDetail() {
  const { statId } = Route.useParams();
  const stat = STAT_GUIDE[statId as Stat];

  if (!stat) {
    return (
      <div className="sky-bg flex min-h-screen items-center justify-center px-4">
        <div className="skystone-card flex flex-col items-center gap-4 p-8 text-center">
          <p className="ui-text text-2xl">That stat page could not be found.</p>
          <Link to="/" className="ui-text underline underline-offset-4">Back to Stats Guide</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="sky-bg min-h-screen pb-16">
      <div className="mx-auto max-w-5xl px-4 pt-4">
        <header className="flex justify-center">
          <img src={title} alt="Skylanders Stats and Hats" className="w-full max-w-md drop-shadow-xl" />
        </header>

        <nav className="mt-3 flex justify-center">
          <Link to="/" className="silver-bar tab-bar is-selected">
            <span className="ui-text px-5 text-lg">Stats Guide</span>
          </Link>
        </nav>

        <div className="ui-banner mt-6">STAT DETAILS</div>

        <main className="mt-5 space-y-5">
          <article className="skystone-card items-start">
            <span className="slot-icon stat-icon">
              <StatIcon stat={statId as Stat} className="h-12 w-12" />
            </span>
            <div className="flex-1 px-5 py-4">
              <h1 className="ui-text text-2xl">{STAT_LABEL[statId as Stat]}</h1>
              <p className="ui-text mt-2 text-lg">{stat.explanation}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {stat.facts.map((fact) => (
                  <li key={fact} className="ui-text text-base">{fact}</li>
                ))}
              </ul>
            </div>
          </article>

          <div className="flex justify-center">
            <Link to="/" className="silver-bar tab-bar">
              <span className="ui-text px-5 text-lg">← Back to Stats Guide</span>
            </Link>
          </div>
        </main>

        <footer className="ui-text mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-white/30 px-1 pt-3 text-xs opacity-80">
          <span>Sources:</span>
          {stat.sources.map((source, index) => (
            <span key={source.href} className="inline-flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">·</span>}
              <a className="underline underline-offset-2" href={source.href} target="_blank" rel="noreferrer">
                {source.label}
              </a>
            </span>
          ))}
        </footer>
      </div>
    </div>
  );
}
