import { Link, useRouterState } from "@tanstack/react-router";
import { GAMES } from "@/lib/hats";

const GAME_ICONS: Record<string, string> = {
  ssa: "/images/spyro-tab-icon.png?v=2",
  giants: "/images/tree-rex-tab-icon.png?v=2",
  swap: "/images/blast-zone-tab-icon.png?v=2",
  trap: "/images/snap-shot-tab-icon.png?v=2",
};

const SECTIONS = [
  { id: "methodology", title: "Hat Methodology" },
  ...GAMES.map((game) => ({ id: game.id, title: game.title, icon: GAME_ICONS[game.id] })),
];

export function SiteHeader() {
  const activeSection = useRouterState({
    select: (state) => {
      const pathname = state.location.pathname;
      if (pathname.startsWith("/hats/")) return pathname.split("/")[2] ?? "";
      if (pathname.startsWith("/stats/")) return "methodology";
      if (pathname === "/guide") {
        const search = state.location.search as Record<string, unknown>;
        return typeof search.game === "string" ? search.game : "methodology";
      }
      return "";
    },
  });

  return (
    <header className="site-header flex w-full items-center gap-3 px-4 pt-4 pb-3">
      <Link to="/" className="site-brand ui-text inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5">
        <img src="/favicon.png?v=2" alt="" className="h-10 w-10 object-contain" />
        <span>Skylanders stats and hats</span>
      </Link>
      <nav aria-label="Main sections" className="flex shrink-0 flex-nowrap items-center justify-start gap-2">
        {SECTIONS.map((section) => (
          <Link
            key={section.id}
            to="/guide"
            search={{ game: section.id }}
            className={`site-button ui-text inline-flex w-48 shrink-0 items-center gap-2 rounded-lg px-2 py-1.5 ${activeSection === section.id ? "is-selected" : ""}`}
          >
            {section.icon ? (
              <>
                <img src={section.icon} alt="" className="h-9 w-9 shrink-0 object-contain" />
                <span className="flex-1 whitespace-nowrap text-center text-base leading-9">{section.title}</span>
              </>
            ) : (
              <>
                <img src="/images/skylanders-rune.svg" alt="" className="h-9 w-9 shrink-0 object-contain" />
                <span className="flex-1 whitespace-nowrap text-left text-base">{section.title}</span>
              </>
            )}
          </Link>
        ))}
      </nav>
    </header>
  );
}
