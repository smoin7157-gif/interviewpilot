import { readFileSync } from "node:fs";
const file = process.argv[2];
const keys = process.argv.slice(3);
const parsed = {};
for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
  const t = line.trim();
  if (!t || t.startsWith("#")) continue;
  const eq = t.indexOf("=");
  if (eq <= 0) continue;
  let v = t.slice(eq + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  parsed[t.slice(0, eq).trim()] = v;
}
for (const k of keys) {
  const v = parsed[k] || "";
  if (!v) console.log(k, "absent");
  else if (v === "[SENSITIVE]") console.log(k, "placeholder");
  else if (k === "DATABASE_URL")
    console.log(k, v.includes("neon") || v.includes("pooler") ? "hosted" : v.includes("localhost") ? "local" : "other");
  else console.log(k, "set", v.length);
}