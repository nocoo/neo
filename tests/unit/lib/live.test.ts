import { afterEach, beforeEach, describe, expect, it, vi } from "bun:test";
import { GET } from "@/app/api/live/route";
import { handleLiveRequest, withDeadline } from "@/lib/live";

describe("/api/live", () => {
  const originalEnv = process.env;
  const mockFetch = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", mockFetch);
    mockFetch.mockReset();
    process.env = {
      ...originalEnv,
      NODE_ENV: "production",
      E2E_SKIP_AUTH: "false",
      CLOUDFLARE_ACCOUNT_ID: "acc-123",
      CLOUDFLARE_D1_DATABASE_ID: "db-456",
      CLOUDFLARE_API_TOKEN: "token-789",
    };
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it("returns 200 with required headers and checks.db=ok without success logging", async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          result: [{ results: [{ ok: 1 }], success: true, meta: {} }],
          errors: [],
        }),
    });
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});

    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/json; charset=utf-8");
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(res.headers.get("x-robots-tag")).toBe("noindex");

    const data = await res.json();
    expect(data.status).toBe("ok");
    expect(data.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(data.checks).toEqual({ db: "ok" });
    expect(Number.isNaN(new Date(data.timestamp).getTime())).toBe(false);
    expect(mockFetch).toHaveBeenCalledWith(
      "https://api.cloudflare.com/client/v4/accounts/acc-123/d1/database/db-456/query",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ sql: "SELECT 1 AS ok", params: [] }),
      }),
    );
    expect(logSpy).not.toHaveBeenCalled();
    expect(infoSpy).not.toHaveBeenCalled();
  });

  it("returns 200 in non-production E2E memory-store mode without D1 credentials", async () => {
    process.env = {
      ...originalEnv,
      NODE_ENV: "development",
      E2E_SKIP_AUTH: "true",
      CLOUDFLARE_ACCOUNT_ID: "",
      CLOUDFLARE_D1_DATABASE_ID: "",
      CLOUDFLARE_API_TOKEN: "",
    };

    const res = await handleLiveRequest();
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ status: "ok", checks: { db: "ok" } });
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("returns 503 down when D1 credentials are missing in production", async () => {
    delete process.env.CLOUDFLARE_D1_DATABASE_ID;
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const res = await handleLiveRequest();
    expect(res.status).toBe(503);
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(res.headers.get("x-robots-tag")).toBe("noindex");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(await res.json()).toMatchObject({ status: "down", checks: { db: "error" } });
    expect(errSpy).toHaveBeenCalledWith("live_check_missing_binding", "D1");
  });

  it("returns 503 down without leaking raw error details when D1 fails", async () => {
    mockFetch.mockRejectedValue(new Error("secret upstream token expired"));
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const res = await handleLiveRequest();
    expect(res.status).toBe(503);
    const body = await res.text();
    expect(body).not.toContain("secret upstream token");
    expect(JSON.parse(body)).toMatchObject({ status: "down", checks: { db: "error" } });
    expect(errSpy).toHaveBeenCalledWith("live_check_db_failed", "secret upstream token expired");
  });

  it("returns 503 down when SELECT 1 AS ok returns unexpected row", async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          result: [{ results: [{ ok: 0 }], success: true, meta: {} }],
          errors: [],
        }),
    });
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const res = await handleLiveRequest();
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({ status: "down", checks: { db: "error" } });
    expect(errSpy).toHaveBeenCalledWith("live_check_db_failed", "unexpected_result");
  });

  it("returns 503 down when D1 probe exceeds shared deadline", async () => {
    mockFetch.mockImplementation(() => new Promise(() => {}));
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const res = await handleLiveRequest(20);
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({ status: "down", checks: { db: "error" } });
    expect(errSpy).toHaveBeenCalledWith("live_check_db_failed", "live_timeout");
  });

  it("handles non-Error rejection and elapsed deadline", async () => {
    mockFetch.mockRejectedValue("plain-failure");
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const res = await handleLiveRequest();
    expect(res.status).toBe(503);
    expect(errSpy).toHaveBeenCalledWith("live_check_db_failed", "plain-failure");

    await expect(withDeadline(Promise.resolve("late"), Date.now() - 1)).rejects.toThrow(
      "live_timeout",
    );
  });
});
