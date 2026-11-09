import type { Stat } from "@/lib/hats";

// Black silhouette symbols matching the in-game Skylanders stat screen.
export function StatIcon({ stat, className = "h-10 w-10" }: { stat: Stat; className?: string }) {
  const common = { className, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true } as const;
  switch (stat) {
    case "health":
      return (
        <svg {...common}>
          <path d="M12 21.5s-9-5.6-9-12A5 5 0 0 1 12 6.6 5 5 0 0 1 21 9.5c0 6.4-9 12-9 12z" />
        </svg>
      );
    case "speed":
      return (
        <svg {...common}>
          <path d="M15.5 2 5 13.5h5.5L7.5 22 19 9.5h-5.8z" />
        </svg>
      );
    case "armor":
      return (
        <svg {...common}>
          <path d="M3 3.5c3 1 6 1 9 0 3 1 6 1 9 0v6.5c0 6-4 9.8-9 12-5-2.2-9-6-9-12z" />
        </svg>
      );
    case "crit":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round">
          <circle cx="12" cy="12" r="7" />
          <path d="M12 1.5v6M12 16.5v6M1.5 12h6M16.5 12h6" />
        </svg>
      );
    case "elemental":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round">
          <path d="M12 12.2c.6-.8 1.8-.2 1.6.9-.3 1.6-2.6 2-3.7.8-1.6-1.6-.7-4.3 1.4-4.8 2.8-.7 5.2 1.7 4.8 4.5-.5 3.6-4.6 5.3-7.6 3.6-3.8-2.1-3.9-7.6-.6-10.1 4.1-3.2 10.4-.8 11.3 4.3" />
        </svg>
      );
  }
}
