# Sentri Template

Boilerplate für neue Projekte im Sentri-Stack.

## Stack

- **Vite 5** + **React 18** + **TypeScript** (strict, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`)
- **Tailwind CSS v3** mit shadcn/ui-CSS-Variablen (light + dark)
- **shadcn/ui-ready** (`components.json` konfiguriert; `npx shadcn@latest add <component>` zum Hinzufügen)
- **Supabase** Client + `supabase/config.toml`
- **React Router v7** + **TanStack Query v5**
- **Vitest** + **Testing Library**
- **ESLint 9** (Flat-Config, `no-explicit-any: error`)
- **Husky** + **commitlint** + **lint-staged**
- **GitHub Actions CI** (lint → typecheck → build → test)

## Setup

```bash
# 1. Repo aus Template klonen (GitHub UI: "Use this template")
git clone <new-repo-url>
cd <new-repo>

# 2. Dependencies
npm install

# 3. Env
cp .env.example .env
# VITE_SUPABASE_URL und VITE_SUPABASE_ANON_KEY eintragen

# 4. Dev-Server
npm run dev
```

## Scripts

| Befehl | Zweck |
|---|---|
| `npm run dev` | Vite Dev-Server auf `http://localhost:5173` |
| `npm run build` | `tsc -b && vite build` |
| `npm run preview` | Build-Vorschau |
| `npm run lint` | ESLint, `--max-warnings 0` |
| `npm run typecheck` | `tsc -b --noEmit` |
| `npm run test` | Vitest single-pass |
| `npm run test:watch` | Vitest Watch-Mode |

## shadcn/ui hinzufügen

```bash
npx shadcn@latest add button card dialog input toast
```

Komponenten landen in `src/components/ui/`. ESLint-Rule `react-refresh/only-export-components` ist dort bereits deaktiviert.

## Git-Konvention

`.husky/pre-push` blockt direkte Pushes auf `main` und erzwingt Branch-Namen `feature|fix|chore|docs|refactor|test/<slug>`.
`commit-msg` validiert Conventional Commits via `commitlint`.

Details: `CLAUDE.md` → "Git Rules — MANDATORY".

## Struktur

```
src/
├── App.tsx              # Router + QueryClient + Toaster
├── main.tsx             # Entry
├── index.css            # Tailwind + Theme-Variablen
├── lib/
│   ├── utils.ts         # cn() Helper
│   └── supabase.ts      # getSupabase() Singleton
├── components/ui/       # shadcn-Komponenten (via npx shadcn add)
├── features/            # Feature-Module (pro Domain)
└── test/setup.ts        # Vitest + Testing-Library
```
