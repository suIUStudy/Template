# Sentri — Claude Code Context

## Commands
- dev: npm run dev
- build: npm run build
- lint: npm run lint
- typecheck: npm run typecheck
- test: npm run test

## Stack
- Vite + React 18, TypeScript strict
- Tailwind CSS v3, shadcn/ui, Radix UI
- Supabase (Auth + DB)
- React Router v7, TanStack Query v5
- Vitest + Testing Library

## Git Rules — MANDATORY, NO EXCEPTIONS

### Before starting ANY task:
1. Run: git checkout main && git pull
2. Create a branch: git checkout -b <type>/<short-description>
   - type must be one of: feature, fix, chore, docs, refactor, test
   - example: feature/login-page, fix/auth-redirect, chore/update-deps
3. Never work directly on main

### After completing ANY task:
1. Run: npm run lint
2. Run: npm run typecheck
3. If both pass: git add . && git commit -m "<type>: <description>"
   - description must be in English, minimum 10 characters
4. Run: git push -u origin <branch-name>
5. Open a Pull Request on GitHub from your branch to main

### Commit message format (Conventional Commits):
- feat: new feature
- fix: bug fix
- chore: maintenance
- docs: documentation
- refactor: code restructure
- test: tests
- ci: CI/CD changes

### Never:
- Never push directly to main
- Never use git push --force
- Never commit without running lint + typecheck first
- Never use `any` in TypeScript
- Never skip creating a branch

## Code Rules
- No `any` in TypeScript — ever
- German UI labels, English code and identifiers
- Services never accept Request/Response objects as parameters
