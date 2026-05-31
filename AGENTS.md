# Agent Instructions

> **CRITICAL — NON-NEGOTIABLE:** Before generating ANY code, you MUST read the relevant `.md` file(s) in the `docs/` directory. Do not write a single line of code until you have read and understood the applicable doc. Skipping this step will produce incorrect, inconsistent, or broken output.

For detailed guidelines on specific topics, refer to the modular documentation in the `docs` directory. ALWAYS refer to the relevant .md file BEFORE generating new code:

You are working on a **link shortener** web application. This file is your starting point. Read it fully, then follow the links to the relevant domain doc before making changes in that area.

---

## Project Overview

A full-stack link shortener where authenticated users create and manage short URLs. Visiting a short URL redirects the visitor to the original destination. Click counts are tracked per link.

---



---

## Development Tools

| Tool | Purpose | Config File |
|---|---|---|
| `next dev` | Local dev server | `next.config.ts` |
| `npx drizzle-kit generate` | Generate DB migrations from schema | `drizzle.config.ts` |
| `npx drizzle-kit migrate` | Apply pending migrations | `drizzle.config.ts` |
| `npx shadcn@latest add <name>` | Scaffold a new shadcn/ui component | `components.json` |
| `eslint` | Lint the codebase | `eslint.config.mjs` |
| TypeScript compiler | Type checking | `tsconfig.json` |

Environment variables go in `.env` (never committed). Required keys:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
DATABASE_URL=
```

---

## UI Libraries

- **shadcn/ui** — pre-built, accessible component primitives scaffolded into `components/ui/`. Add components with `npx shadcn@latest add`. Do not hand-edit generated files.
- **Radix UI** — unstyled headless primitives imported from the unified `radix-ui` barrel package. Manages ARIA, keyboard nav, and focus trapping automatically.
- **Lucide React** — icon library. Import icons by name: `import { Link2, Copy } from 'lucide-react'`.
- **`cn()` utility** — merge Tailwind classes conditionally via `clsx` + `tailwind-merge`. Always import from `@/lib/utils`.

Full UI component conventions → [`docs/ui.md`](docs/ui.md)

---

## Coding Standards

### Language
- **TypeScript only.** No `.js` files anywhere in `app/`, `components/`, or `lib/`.
- Use the `@/` path alias for all non-relative imports. It maps to the project root.
- Prefer explicit types over `any`. Let inference handle the rest.

### React & Next.js
- **Server Components by default.** Add `"use client"` only when a component needs browser APIs, React hooks, or event listeners.
- `"use client"` must be the first line of the file, before all imports.
- Push client boundaries as far down the component tree as possible.
- Use Server Actions (`"use server"`) for all form submissions and mutations — not client-side fetch calls.

### Database
- All database access goes through the `db` singleton in `app/db/index.ts`. Never instantiate a second Drizzle client.
- All table definitions and inferred types live in `app/db/schema.ts`.
- Always scope queries to the authenticated user's `userId`.
- After modifying `schema.ts`, run `npx drizzle-kit generate` before committing.

### Authentication
- Authentication is handled exclusively by Clerk. Do not build a custom auth system.
- Protect server-side data with `await auth()` from `@clerk/nextjs/server`. Always check `userId` is non-null.
- Never expose `CLERK_SECRET_KEY` or `DATABASE_URL` to the client bundle.

Full auth conventions → [`docs/auth.md`](docs/auth.md)

### Validation & Security
- Validate all user input at the Server Action or API route boundary before it touches the database or is rendered.
- Reject URL inputs that do not use `http` or `https` schemes.
- Never trust client-provided resource IDs without verifying ownership against the authenticated `userId`.

### Styling
- Tailwind utility classes only. No CSS Modules, no CSS-in-JS, no inline `style={{}}` props.
- Use semantic token names (`bg-primary`, `text-muted-foreground`) rather than raw color values.
- All theme tokens are defined in `app/globals.css` via `@theme`.

---

## General Principles

1. **Read the docs first — always, without exception.** Before writing ANY code, read every `docs/` file relevant to the area you are changing. This version of Next.js has breaking changes. The domain docs in `docs/` are the authoritative source of truth for this project's conventions. There are no exceptions to this rule.
2. **Minimal footprint.** Only create files, abstractions, and helpers that are directly required. Do not scaffold unused structure.
3. **Server over client.** Prefer fetching data in Server Components. Avoid `useEffect` for data loading.
4. **Composition over customization.** Build UI by composing shadcn/ui and Radix primitives. Wrap components rather than editing generated files.
5. **Security by default.** Every database query must be user-scoped. Every input must be validated. No secrets on the client.
6. **Accessible by default.** Use semantic HTML. Leverage Radix UI's built-in accessibility — do not reimplement it.
7. **One source of truth.** Schema lives in `schema.ts`. Styles live in `globals.css`. Auth lives in Clerk. Don't duplicate or split these.
---

