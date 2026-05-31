# DB Layer — Agent Instructions

This directory owns the Drizzle ORM client and schema. Read [`/docs/database.md`](../../docs/database.md) for full conventions before making any changes here.

## Files

| File | Purpose |
|---|---|
| `index.ts` | Drizzle client singleton — exports `db` |
| `schema.ts` | All table definitions and inferred types |

## Rules Specific to This Directory

1. **`index.ts` is the only place** a Drizzle client is instantiated. Do not create additional clients.
2. **All tables go in `schema.ts`.** Do not split tables across multiple files unless explicitly instructed.
3. After editing `schema.ts`, generate a migration with `npx drizzle-kit generate` before committing.
4. Export every table's `$inferSelect` and `$inferInsert` types from `schema.ts`.
5. The `DATABASE_URL` environment variable must not be hard-coded — it is read from `process.env`.
