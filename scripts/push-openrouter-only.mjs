import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const path = resolve(ROOT, ".env");
if (!existsSync(path)) process.exit(1);

const parsed = {};
for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
  const t = line.trim();
  if (!t || t.startsWith("#")) continue;
  const eq = t.indexOf("=");
  if (eq <= 0) continue;
  let v = t.slice(eq + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  parsed[t.slice(0, eq).trim()] = v;
}

const key = "OPENROUTER_API_KEY";
const value = parsed[key]?.trim();
if (!value) {
  console.error(`${key} missing in .env`);
  process.exit(1);
}

for (const target of ["production", "preview"]) {
  const add = spawnSync(
    "npx",
    ["vercel", "env", "add", key, target, "--force"],
    { cwd: ROOT, input: value, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"], shell: true }
  );
  if (add.status !== 0) process.exit(1);
  console.log(`OK ${key} (${target})`);
}