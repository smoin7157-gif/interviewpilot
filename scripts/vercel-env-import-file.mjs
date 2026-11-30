import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const file = process.argv[2];
if (!file || !existsSync(file)) {
  console.error("Usage: node scripts/vercel-env-import-file.mjs <dotenv-file>");
  process.exit(1);
}

const KEYS = ["DATABASE_URL", "OPENROUTER_API_KEY", "OPENROUTER_MODEL", "AUTH_SECRET"];
const parsed = {};
for (const line of readFileSync(resolve(ROOT, file), "utf8").split(/\r?\n/)) {
  const t = line.trim();
  if (!t || t.startsWith("#")) continue;
  const eq = t.indexOf("=");
  if (eq <= 0) continue;
  let v = t.slice(eq + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  parsed[t.slice(0, eq).trim()] = v;
}

function push(key, target, value) {
  if (!value || value === "[SENSITIVE]") return false;
  if (key === "DATABASE_URL" && /localhost|127\.0\.0\.1|51214/.test(value)) return false;
  const add = spawnSync(
    "npx",
    ["vercel", "env", "add", key, target, "--force"],
    { cwd: ROOT, input: value, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"], shell: true }
  );
  if (add.status !== 0) return false;
  console.log(`OK ${key} (${target})`);
  return true;
}

let any = false;
for (const key of KEYS) {
  const value = parsed[key]?.trim();
  if (!value || value === "[SENSITIVE]") continue;
  for (const target of ["production", "preview"]) {
    if (push(key, target, value)) any = true;
  }
}

const appUrl = "https://interviewos-v2.vercel.app";
for (const target of ["production", "preview"]) {
  if (push("APP_URL", target, appUrl)) any = true;
}

if (!any) {
  console.error("No usable variables found in file.");
  process.exit(1);
}