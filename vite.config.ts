import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { GAMES } from "./src/lib/hats";

const hatSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const prerenderedHatPages = GAMES.flatMap((game) =>
  game.hats.map((hat) => ({ path: `/hats/${game.id}/${hatSlug(hat.name)}` })),
);

export default defineConfig({
  vite: { base: "/" },
  tanstackStart: {
    server: { entry: "server" },
    prerender: {
      enabled: true,
      autoStaticPathsDiscovery: true,
      autoSubfolderIndex: true,
    },
    pages: prerenderedHatPages,
  },
});
