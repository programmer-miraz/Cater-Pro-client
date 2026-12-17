<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Commands

- `npm run dev` / `npm run build` / `npm run lint` (runs bare `eslint` against the flat config). There is **no** test, typecheck, or format script, and no CI.
- Typecheck: `npx tsc --noEmit` for a fast check; `npm run build` also runs the full typecheck and fails the build on type errors.
- Verify work with `npm run lint` + `npx tsc --noEmit`, then `npm run build` before considering it done.

## Known baseline failures (pre-existing — don't chase them)

- `npm run lint` currently exits 1: `react-hooks/set-state-in-effect` in `src/hooks/use-mobile.ts` (shadcn-generated hook).
- Typecheck currently fails: `src/app/(auth)/sign-in/page.tsx` and `sign-up/page.tsx` are 0-byte files with no default export. Every route file must export a default component or the build's typecheck fails.
- `tsconfig.json` includes generated `.next/types` and `.next/dev/types`. Stale validators there (after moving/deleting routes) cause phantom errors until a fresh `next dev`/`next build` regenerates them.

## Architecture

- Single-package Next.js 16.5.2 app (App Router + Turbopack), npm-managed. All code lives under `src/`; import alias `@/*` → `src/*`.
- Routes in `src/app/`: `(main)` = public pages (home is `(main)/page.tsx`), `(auth)` = sign-in/sign-up (route groups add no URL segment), `dashboard/{admin,manager,customer}` = placeholder role pages behind `dashboard/layout.tsx` (sidebar + navbar).
- Auth is better-auth + MongoDB: server config `src/lib/auth.ts`, browser client `src/lib/auth-client.ts`, catch-all handler `src/app/api/auth/[...all]/route.ts`.
- `.env` (gitignored, auto-loaded by Next) must define `MONGO_DB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`. `src/lib/auth.ts` also reads `GITHUB_CLIENT_ID`/`GITHUB_CLIENT_SECRET` for GitHub login — not set currently, so that provider fails until they're added.
- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, `reactCompiler`, and `experimental.agentFeedback` (which keeps the managed blocks above in sync). For anything non-obvious, read `node_modules/next/dist/docs/` instead of assuming stock Next.js behavior.

## UI stack quirks

- Tailwind **v4**, CSS-first: no `tailwind.config.*` or `postcss.config.*` — the CSS pipeline is wired in `next.config.ts` (`turbopack.rules` → `@tailwindcss/turbopack`), theme lives in `src/app/globals.css`.
- shadcn style `base-nova` (`components.json`) builds on `@base-ui/react`, **not Radix**. Add components with `npx shadcn add <component>`. `cn` comes from the `cn` npm package (`@/lib/utils` only re-exports it).
- Existing identifiers contain typos (`dashboard-navber.tsx`, `Deshboard_Sidebar`): match them, or rename files together with every import.

## Docs

- `README.md` is stale create-next-app boilerplate — it references `app/page.tsx`, which was deleted; the home page is `src/app/(main)/page.tsx`.
