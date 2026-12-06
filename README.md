# Skylanders Stats & Hats

A fan-made guide for browsing Skylanders hats, their bonuses and locations, and comparing their stats across games. The site includes game-specific hat lists, global search, hat details, a hat comparison view, and a methodology guide explaining the scoring model.

This is an independent fan project and is not affiliated with, endorsed by, or sponsored by Activision or the Skylanders creators. Skylanders names and related intellectual property belong to their respective owners. Hat scores are this site's comparison estimates, not official in-game ratings.

## Run locally

### Requirements

- Node.js 22 or later
- pnpm 9

Clone the repository, enable Corepack if available with your Node.js installation, and install the locked dependencies:

```sh
git clone https://github.com/MrBrainFat/skylanders-hat-guide.git
cd skylanders-hat-guide
corepack enable
pnpm install --frozen-lockfile
```

Start the development server:

```sh
pnpm dev
```

Vite prints the local URL in the terminal.

## Available commands

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server. |
| `pnpm build` | Create the production build. |
| `pnpm preview` | Preview the production build locally. |
| `pnpm lint` | Run ESLint. |
| `pnpm test` | Run the Vitest test suite. |

## Deployment

The `Deploy to GitHub Pages` workflow builds the static site and deploys it when changes are pushed to `main`. Enable GitHub Pages for the repository with **Build and deployment → Source: GitHub Actions**. The build includes generated hat detail pages and publishes the custom-domain `CNAME` file from `public/CNAME`.

The production build uses the site root for asset and route URLs. The configured hostname is `skylandersstatsandhats.mrbrainfat.org`; its DNS CNAME should point to `mrbrainfat.github.io`. Keep `public/CNAME` in sync if the hostname changes.

## Project stack

The site uses React, TypeScript, TanStack Start, Vite, and Tailwind CSS. Hat and game data are maintained in the project source.
