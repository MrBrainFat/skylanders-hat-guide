import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { ArrowLeftRight, Search } from "lucide-react";
import { GAMES, STAT_LABEL } from "@/lib/hats";
import { STAT_ORDER } from "@/lib/stats";
import { StatIcon } from "@/components/StatIcon";
import { normalizeHatName } from "@/lib/hatScoring";
import { assetUrl } from "@/lib/assets";

const SECTIONS = [
  { id: "methodology", title: "Methodology", rune: "M" },
  ...GAMES.map((game) => ({
    id: game.id,
    title: game.title,
    rune: ({ ssa: "S", giants: "G", swap: "W", trap: "T" } as Record<string, string>)[game.id] ?? "",
  })),
];

const hatSearchItemsByName = new Map<string, {
  type: "hat";
  label: string;
  searchText: string;
  gameId: string;
  image: string | null;
  hatSlug: string;
}>();
for (const game of GAMES) {
  for (const hat of game.hats) {
    const key = normalizeHatName(hat.name);
    if (hatSearchItemsByName.has(key)) continue;
    hatSearchItemsByName.set(key, {
      type: "hat",
      label: hat.name,
      searchText: hat.name,
      gameId: game.id,
      image: hat.image,
      hatSlug: hat.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    });
  }
}
const HAT_SEARCH_ITEMS = [...hatSearchItemsByName.values()];

const SITE_SEARCH_ITEMS = [
  ...STAT_ORDER.map((stat) => ({ type: "stat" as const, label: STAT_LABEL[stat], searchText: STAT_LABEL[stat], statId: stat })),
  ...HAT_SEARCH_ITEMS,
];

function SiteSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [showAllSuggestions, setShowAllSuggestions] = useState(false);
  const [position, setPosition] = useState({ left: 0, top: 0, width: 0 });
  const inputRef = useRef<HTMLInputElement>(null);
  const matchingSuggestions = query.trim()
    ? SITE_SEARCH_ITEMS.filter((item) => item.searchText.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()) || item.label.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
    : [];
  const suggestions = showAllSuggestions ? matchingSuggestions : matchingSuggestions.slice(0, 3);

  function updateDropdownPosition() {
    const rect = inputRef.current?.getBoundingClientRect();
    if (rect) setPosition({ left: rect.left, top: rect.bottom + 6, width: rect.width });
  }

  useEffect(() => {
    if (!focused) return;
    updateDropdownPosition();
    window.addEventListener("resize", updateDropdownPosition);
    window.addEventListener("scroll", updateDropdownPosition, true);
    return () => {
      window.removeEventListener("resize", updateDropdownPosition);
      window.removeEventListener("scroll", updateDropdownPosition, true);
    };
  }, [focused]);

  function openResult(result: (typeof SITE_SEARCH_ITEMS)[number]) {
    setFocused(false);
    setQuery("");
    setShowAllSuggestions(false);
    if (result.type === "stat") void navigate({ to: "/stats/$statId", params: { statId: result.statId } });
    else void navigate({ to: "/hats/$gameId/$hatSlug", params: { gameId: result.gameId, hatSlug: result.hatSlug } });
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) return;
    const result = SITE_SEARCH_ITEMS.find((item) => item.label.toLocaleLowerCase() === normalizedQuery || item.searchText.toLocaleLowerCase() === normalizedQuery)
      ?? SITE_SEARCH_ITEMS.find((item) => item.searchText.toLocaleLowerCase().includes(normalizedQuery));
    if (!result) return;

    openResult(result);
  }

  return (
    <form role="search" className="global-site-search shrink-0" onSubmit={submitSearch}>
      <button type="submit" className="global-site-search-submit" aria-label="Search">
        <Search aria-hidden="true" className="h-4 w-4" />
      </button>
      <input
        ref={inputRef}
        type="search"
        aria-label="Search hats, games, and stats"
        placeholder="Search the site"
        value={query}
        onChange={(event) => { setQuery(event.target.value); setShowAllSuggestions(false); setFocused(true); }}
        onFocus={() => { setFocused(true); updateDropdownPosition(); }}
        onBlur={() => setFocused(false)}
        className="global-site-search-input ui-text"
      />
      {focused && suggestions.length > 0 && <div className="global-site-search-results" style={position} role="listbox" aria-label="Search suggestions">
        {suggestions.map((item) => <button key={`${item.type}:${item.label}`} type="button" role="option" className="global-site-search-result" onMouseDown={(event) => event.preventDefault()} onClick={() => openResult(item)}>
          {item.type === "stat" ? <span className="global-site-search-stat"><StatIcon stat={item.statId} className="h-6 w-6" /></span> : <img className="global-site-search-result-image" src={item.image ? assetUrl(item.image) : undefined} alt="" />}
          <span className="global-site-search-result-text">{item.label}</span>
        </button>)}
        {matchingSuggestions.length > 3 && <button type="button" className="global-site-search-view-more ui-text" onMouseDown={(event) => event.preventDefault()} onClick={() => setShowAllSuggestions((current) => !current)}>{showAllSuggestions ? "View Less" : "View More"}</button>}
      </div>}
    </form>
  );
}

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeSection = useRouterState({
    select: (state) => {
      const pathname = state.location.pathname;
      if (pathname.startsWith("/hats/")) return "";
      if (pathname.startsWith("/stats/")) return "methodology";
      if (pathname === "/guide") {
        const search = state.location.search as Record<string, unknown>;
        return typeof search.game === "string" ? search.game : "methodology";
      }
      return "";
    },
  });

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileMenuOpen]);

  return (
    <header className="site-header flex w-full items-center justify-center gap-3 px-4 pt-4 pb-3">
      <div className="mobile-header-controls">
        <Link to="/" aria-label="Skylanders Stats & Hats home" className="site-brand ui-text inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5">
          <img src={assetUrl("/favicon.png?v=2")} alt="" className="h-10 w-10 object-contain" />
          <span className="site-brand-title">Skylanders Stats &amp; Hats</span>
        </Link>
        <SiteSearch />
        <button
          type="button"
          className={`mobile-menu-toggle site-button ui-text rounded-lg ${mobileMenuOpen ? "is-open" : ""}`}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="site-main-navigation"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <span className="mobile-menu-icon" aria-hidden="true"><span /><span /><span /></span>
        </button>
      </div>
      <nav id="site-main-navigation" aria-label="Main sections" className={`mobile-nav flex shrink-0 flex-nowrap items-center justify-start gap-2 ${mobileMenuOpen ? "is-open" : ""}`}>
        {SECTIONS.map((section) => (
          <Link
            key={section.id}
            to="/guide"
            search={{ game: section.id }}
            onClick={() => setMobileMenuOpen(false)}
            className={`site-button ui-text relative inline-flex w-auto shrink-0 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1 ${section.id === "methodology" ? "methodology-tab" : "game-tab"} ${activeSection === section.id ? "is-selected" : ""}`}
          >
            <img src={assetUrl(`/images/runes/${section.rune.toLowerCase()}.png?v=2`)} alt="" className={`site-rune site-rune-${section.rune.toLowerCase()} h-6 w-6 shrink-0 object-contain`} />
            <span className="whitespace-nowrap text-center text-base leading-7">{section.title}</span>
          </Link>
        ))}
        <Link
          to="/guide"
          search={{ game: "compare" }}
          onClick={() => setMobileMenuOpen(false)}
          className={`site-button ui-text inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1 ${activeSection === "compare" ? "is-selected" : ""}`}
        >
          <ArrowLeftRight aria-hidden="true" className="h-5 w-5" />
          <span className="whitespace-nowrap text-center text-base leading-7">Compare hats</span>
        </Link>
      </nav>
    </header>
  );
}
