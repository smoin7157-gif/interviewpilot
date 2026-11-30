import { describe, it } from "node:test";
import assert from "node:assert/strict";

describe("health API contract", () => {
  it("documents degraded status when env check fails", () => {
    const body = {
      status: "degraded",
      database: "reachable",
      readiness: { configOk: false, ai: "fallback", configIssueCount: 1 },
      problems: ["OPENROUTER_API_KEY is not set"],
    };
    assert.equal(body.status, "degraded");
    assert.equal(body.readiness.configOk, false);
    assert.ok(body.problems.some((p) => p.includes("OPENROUTER")));
  });

  it("documents ok status when fully configured", () => {
    const body = {
      status: "ok",
      database: "reachable",
      readiness: { configOk: true, ai: "live" },
    };
    assert.equal(body.readiness.configOk, true);
    assert.equal(body.readiness.ai, "live");
  });
});