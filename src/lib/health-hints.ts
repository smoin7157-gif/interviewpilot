/**
 * User-facing copy for operators reading {@link GET /api/health} JSON in a dashboard.
 * Keeps deploy docs and monitors aligned without exposing secret values.
 */

export const HEALTH_CONFIG_FALLBACK_HINT =
  "Required environment variables are missing or invalid — check server boot logs.";

export function summarizeHealthProblems(problems: string[] | undefined): string | null {
  if (!problems?.length) return null;
  if (problems.length === 1) return problems[0];
  return `${problems.length} configuration issues — first: ${problems[0]}`;
}