# 7×7 Board: pipe and cable ladder game

A 3D dice-drafting board game in one page (`public/index.html`), with a shared leaderboard and multiplayer tables served by one Netlify Function (`netlify/functions/api.mjs`) that stores its data in Netlify Blobs.

## Put it on Netlify

The leaderboard and multiplayer need the function, so use one of these. Netlify's drag-and-drop upload doesn't run functions.

**Netlify command line**

1. Install Node.js 18 or newer.
2. In this folder run `npm install`, then `npx netlify-cli login`.
3. Run `npx netlify-cli deploy --prod` and choose "Create & configure a new project" the first time.

**From a Git repository**

In Netlify, choose Add new project → Import an existing project, pick the repository and set the base directory to `board-game`. Netlify reads `netlify.toml` for the rest.

Netlify Blobs needs no setup: the function finds its storage automatically once deployed.

## What's where

| Path | What it is |
| --- | --- |
| `public/index.html` | The whole game, with three.js built in |
| `netlify/functions/api.mjs` | Leaderboard, tables and multiplayer state, under `/api/` |
| `netlify.toml` | Tells Netlify where the page and the function are |
| `package.json` | The function's one dependency, `@netlify/blobs` |

Opened any other way (for example as a file), the game still plays solo and keeps the leaderboard on that device; Host and Join table are turned off.
