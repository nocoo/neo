import { isE2EMode } from "@/lib/auth-context";
import { executeD1Query, isD1Configured } from "@/lib/db/d1-client";
import { VERSION } from "@/lib/version";

export const LIVE_TIMEOUT_MS = 2_000;

const LIVE_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
  "x-robots-tag": "noindex",
} as const;

// Limits handler wait time against a shared deadline alongside AbortSignal.timeout.
export async function withDeadline<T>(promise: Promise<T>, deadline: number): Promise<T> {
  const remaining = deadline - Date.now();
  if (remaining <= 0) throw new Error("live_timeout");
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("live_timeout")), remaining);
      }),
    ]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

export async function handleLiveRequest(timeoutMs = LIVE_TIMEOUT_MS): Promise<Response> {
  const deadline = Date.now() + timeoutMs;
  const checks: { db: "ok" | "error" } = { db: "error" };
  let healthy = true;

  if (isE2EMode()) {
    checks.db = "ok";
  } else if (!isD1Configured()) {
    healthy = false;
    console.error("live_check_missing_binding", "D1");
  } else {
    try {
      const remaining = Math.max(1, deadline - Date.now());
      const rows = await withDeadline(
        executeD1Query<{ ok: number }>("SELECT 1 AS ok", [], { timeoutMs: remaining }),
        deadline,
      );
      if (rows[0]?.ok !== 1) throw new Error("unexpected_result");
      checks.db = "ok";
    } catch (err) {
      healthy = false;
      console.error("live_check_db_failed", err instanceof Error ? err.message : String(err));
    }
  }

  return Response.json(
    {
      status: healthy ? "ok" : "down",
      version: VERSION,
      checks,
      timestamp: new Date().toISOString(),
    },
    {
      status: healthy ? 200 : 503,
      headers: LIVE_HEADERS,
    },
  );
}
