# Serhii Stets — Portfolio

Live: https://portfolio-serhii-stets.vercel.app

## Stack

Next.js 16 (App Router), React, TypeScript, Tailwind CSS, Vercel,
Supabase

## Technical decisions

- **All pages are static.** I removed an artificial delay, so Next.js prerenders every page at build time. Pages load instantly and the server does no work per request.
- **Open Graph preview.** Links shared in Telegram or LinkedIn show a card with a cover image, title and description.
- **robots.txt blocks AI crawlers** (GPTBot, ClaudeBot, CCBot), while search engines can still index the site.
- **Auto-deploy on Vercel.** Every push to `main` builds and deploys the site. A broken release can be rolled back with Instant Rollback.

## API

Projects are stored in memory for now, so changes reset when the server restarts.

| Method | Path                 | What it does                                   | Responses     |
| ------ | -------------------- | ---------------------------------------------- | ------------- |
| GET    | `/api/projects`      | List all projects                              | 200           |
| POST   | `/api/projects`      | Validate a new project and echo it back        | 201, 400      |
| GET    | `/api/projects/[id]` | Get one project                                | 200, 404      |
| PATCH  | `/api/projects/[id]` | Change `status` ("In progress" or "Completed") | 200, 400, 404 |
| DELETE | `/api/projects/[id]` | Delete a project                               | 204, 404      |

## Run locally

npm install
npm run dev
