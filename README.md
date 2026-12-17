# Cate-Pro Client

Next.js 16 (App Router, Turbopack) + BetterAuth + MongoDB frontend.

## Commands

```bash
npm install
npm run dev      # dev server
npm run lint     # eslint (flat config)
npx tsc --noEmit # typecheck
npm run build    # production build + typecheck
```

`.env`-e `MONGO_DB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` thakte hobe.
GitHub login chai hole `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` add koro (na thakle provider-ta skip thakbe).

## Structure

```
src/app/
├── (main)/      # public pages (home = (main)/page.tsx)
├── (auth)/      # sign-in, sign-up
├── api/auth/[...all]/route.ts  # BetterAuth catch-all handler
└── dashboard/   # admin / manager / customer (dashboard/layout.tsx = shell)
src/components/  # dashboard/ + shadcn ui/
src/hooks/       # use-mobile (shadcn-generated)
src/lib/         # auth.ts (server), auth-client.ts (browser), utils.ts
```

Import alias: `@/*` → `src/*`.

Tailwind v4 CSS-first: `tailwind.config.*` / `postcss.config.*` nei — pipeline `next.config.ts`-e, theme `src/app/globals.css`-e.
shadcn style `base-nova` (Radix na, `@base-ui/react`). Component add: `npx shadcn add <component>`.

API backend alada `../api/` folder-e — modular Express + MongoDB scaffold.
