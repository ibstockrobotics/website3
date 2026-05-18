# Ibstock Robotics

A First Tech Challenge team website for Ibstock Robotics, built with Next.js 14 (App Router) and Tailwind CSS, ready to deploy on Vercel.

## What's in here

Public pages:
- **Home** — command-centre hero, live build telemetry, what-we-do, build status, operating principles, season highlights
- **Portfolio** — engineering log with expandable design / manufacturing / testing / notes sections per project
- **Team** — grouped by Mechanical, Programming, Outreach, Operations
- **Sponsors** — tiered bill-of-materials layout, sponsorship enquiry CTA
- **News** — chronological changelog of competitions and build milestones

Password-protected `/members`:
- **Task Board** — kanban-style board with categories (Mechanical / Programming / Outreach), priorities, assignees, due dates and inline status switching. Persisted to `localStorage`. Inspired by the standalone mission-control HTML supplied for inspiration.
- **Notes & Checklist** — auto-saving internal notes and a 10-item build checklist
- **Quick Links** — every external resource (CAD, SharePoint, Canva, FTC docs, NASA guide, etc.) grouped into Design & Engineering / Team & Admin / Helpful Resources
- **Contacts** — Alex (team leader) and Miss Cartwright (staff lead)

## Tech

- Next.js 14 (App Router, JS)
- React 18
- Tailwind CSS 3
- No backend — task / notes / checklist state stored in the browser via `localStorage`

## Local development

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Members area

The default passcode is `ibstock2026`. Change it in `lib/membersConfig.js`:

```js
export const MEMBERS_PASSWORD = 'ibstock2026';
```

The passcode check is **client-side** only — anyone determined enough can read it in the browser. Treat the members area as "not on the public sitemap" rather than "secret". For true gating, add a server route or use Vercel Password Protection on the deployment.

## Deploy to Vercel

The fastest path:

1. Push this repo to GitHub / GitLab / Bitbucket.
2. Go to <https://vercel.com/new>, import the repo.
3. Framework preset: **Next.js** (auto-detected). No env vars required.
4. Click **Deploy**.

Or, from the command line:

```bash
npm i -g vercel
vercel        # follow prompts
vercel --prod # promote to production
```

Vercel handles the `next build` and serves the static + server routes automatically.

## Editing content

Most copy lives in the page files under `app/` and the components under `components/`. The most-edited spots:

- Team roster → `app/team/page.jsx`
- News items → `app/news/page.jsx`
- Sponsors → `app/sponsors/page.jsx`
- Build status percentages → `components/home/BuildStatusSection.jsx`
- Members links / checklist / contacts / password → `lib/membersConfig.js`

## Notes on the design

Two aesthetics live in here:

- The **main site** runs a dark "technical brutalism" theme — JetBrains Mono + Inter, deep electric-blue (#1d4ed8) accent on obsidian black, with grid overlays, scan lines and architectural corner ticks.
- The **task board** inside `/members` was adapted from a standalone "mission control" HTML supplied as a reference. The column structure, priority pills, status switching and assignee chips come from there; rendered in the dark theme to stay cohesive with the rest of the site.

## License

Built for Ibstock Robotics. Use as you see fit.
