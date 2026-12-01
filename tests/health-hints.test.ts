import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { summarizeHealthProblems } from "../src/lib/health-hints";

describe("summarizeHealthProblems", () => {
  it("returns null for an empty list", () => {
    assert.equal(summarizeHealthProblems([]), null);
    assert.equal(summarizeHealthProblems(undefined), null);
  });

  it("returns the single problem verbatim", () => {
    assert.equal(summarizeHealthProblems(["OPENROUTER_API_KEY is not set"]), "OPENROUTER_API_KEY is not set");
  });

  it("summarizes multiple problems", () => {
    const summary = summarizeHealthProblems(["AUTH_SECRET is not set", "OPENROUTER_API_KEY is not set"]);
    assert.match(summary!, /2 configuration issues/);
    assert.match(summary!, /AUTH_SECRET/);
  });
});