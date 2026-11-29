import { describe, it } from "node:test";
import assert from "node:assert/strict";

describe("health API contract", () => {
  it("documents degraded status when env check fails", () => {
    const body = {
      status: "degraded",
      checks: { database: "ok", config: "incomplete" },
      problems: ["OPENROUTER_API_KEY is not set"],
    };
    assert.equal(body.status, "degraded");
    assert.equal(body.checks.config, "incomplete");
    assert.ok(body.problems.some((p) => p.includes("OPENROUTER")));
  });

  it("documents ok status when fully configured", () => {
    const body = { status: "ok", checks: { database: "ok", config: "ok" }, problems: [] };
    assert.deepEqual(body.problems, []);
    assert.equal(body.checks.config, "ok");
  });
});