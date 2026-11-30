/**
 * While `vercel env run` injects the *linked* project's Production env, copy
 * selected keys into another Vercel project via CLI (values never logged).
 *
 * Usage (from repo root):
 *   npx vercel link --project interviewpilot --yes
 *   npx vercel env run production -- node scripts/sync-env-from-linked-project.mjs
 */

import { spawnSync } from "node:child_process";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const TARGET_PROJECT = "interviewos-v2";
const KEYS = [
  "DATABASE_URL",
  "OPENROUTER_API_KEY",
  "OPENROUTER_MODEL",
  "OPENROUTER_CHEAP_MODEL",
  "AUTH_SECRET",
  "GITHUB_TOKEN",
];
const TARGETS = ["production", "preview"];

function push(key, target, value) {
  const add = spawnSync(
    "npx",
    ["vercel", "env", "add", key, target, "--force", "--project", TARGET_PROJECT],
    {
      cwd: ROOT,
      input: value,
      encoding: "utf8",
      stdio: ["pipe", "pipe", "pipe"],
      shell: true,
    }
  );
  if (add.status !== 0) {
    console.error(`Failed ${key} (${target})`);
    return false;
  }
  console.log(`OK ${key} (${target})`);
  return true;
}

let ok = true;
for (const key of KEYS) {
  const value = process.env[key]?.trim();
  if (!value) {
    console.warn(`Skip ${key} — not set on source project`);
    continue;
  }
  if (key === "DATABASE_URL" && /localhost|127\.0\.0\.1|51214/.test(value)) {
    console.error("Source DATABASE_URL is local — aborting.");
    process.exit(1);
  }
  for (const target of TARGETS) {
    if (!push(key, target, value)) ok = false;
  }
}

if (process.env.DATABASE_URL) {
  const appUrl = "https://interviewos-v2.vercel.app";
  for (const target of TARGETS) {
    push("APP_URL", target, appUrl);
  }
}

process.exit(ok ? 0 : 1);