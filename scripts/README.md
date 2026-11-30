# Operator scripts

CLI helpers for Vercel deploys and env management. None of these print secret values.

| Script | Purpose |
| --- | --- |
| `push-vercel-env.mjs` | Push non-empty keys from local `.env` into the linked Vercel project (skips local Prisma `DATABASE_URL`). |
| `import-vercel-env-interactive.mjs` | Paste production secrets after copying them from the Vercel dashboard. |
| `vercel-env-import-file.mjs` | Import keys from a pulled `.env` file (skips `[SENSITIVE]` placeholders). |
| `sync-env-from-linked-project.mjs` | While `vercel env run` injects a linked project, copy keys into `interviewos-v2`. |
| `push-openrouter-only.mjs` | Push only `OPENROUTER_API_KEY` from local `.env`. |
| `classify-dotenv.mjs` | Sanity-check a dotenv file without printing values (`node scripts/classify-dotenv.mjs .env NAME`). |

See `docs/DEPLOY_NEW_VERCEL_PROJECT.md` for the full deploy checklist.