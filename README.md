# Lost in the Woods Digital — Story Mode Beta

Premium, story-first Next.js site for a game-like learning experience. Built with Next.js App Router, TypeScript, and Tailwind CSS.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — build for production
- `npm run start` — run the production server
- `npm run lint` — lint
- `npm run format` — format with Prettier

## Content Editing

- Blog posts live in `content/blog/*.mdx`.
- Each post requires frontmatter: `title`, `description`, `date`, `tags`, `category`, `coverImage`.
- Update suggested posts in `src/lib/paths.ts`.

## Progress System (Local Storage)

Local progress is stored under `litwd.progress.v1` using helper functions in `src/lib/progress.ts`.

## Where to Add Real AI Later

Live AI should be added behind feature flags or dedicated routes. A good place to wire server-side calls later is:

- `src/app/tools` for workshop tools
- `src/app/ai-overlord` for narrative trials

Keep beta-safe behavior by default and avoid calling external AI APIs in Story Mode.

## AdSense-Safe Ad Placement Guidelines

- Never place ads near primary CTAs or form submissions.
- Keep ads outside Story Mode chapters and choice moments.
- Use clearly labeled ad slots only.

Placeholder comments are already included in key pages; no ad code is wired yet.
