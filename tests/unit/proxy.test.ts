/**
 * Middleware tests — auth guard for /dashboard routes.
 */

import { beforeEach, describe, expect, it, vi } from "bun:test";

// ── Hoisted mocks ────────────────────────────────────────────────────────

const { mockAuth } = vi.hoisted(() => {
  return { mockAuth: vi.fn() };
});

vi.mock("@/auth", () => ({ auth: mockAuth }));

import { NextRequest } from "next/server";
import { config, proxy } from "@/proxy";

function createRequest(path: string): NextRequest {
  return new NextRequest(new URL(path, "http://localhost:3000"));
}

describe("proxy", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("passes through root path without auth check", async () => {
    const res = await proxy(createRequest("/"));
    expect(mockAuth).not.toHaveBeenCalled();
    expect(res.status).toBe(200);
  });

  it("passes through non-dashboard paths without auth check", async () => {
    const res = await proxy(createRequest("/about"));
    expect(mockAuth).not.toHaveBeenCalled();
    expect(res.status).toBe(200);
  });

  it("redirects to login when accessing /dashboard without session", async () => {
    mockAuth.mockResolvedValue(null);
    const res = await proxy(createRequest("/dashboard"));
    expect(res.status).toBe(307);
    const location = res.headers.get("location");
    expect(location).toContain("/?callbackUrl=%2Fdashboard");
  });

  it("redirects to login when session has no user", async () => {
    mockAuth.mockResolvedValue({ user: null });
    const res = await proxy(createRequest("/dashboard/settings"));
    expect(res.status).toBe(307);
    const location = res.headers.get("location");
    expect(location).toContain("callbackUrl=%2Fdashboard%2Fsettings");
  });

  it("allows /dashboard access with valid session", async () => {
    mockAuth.mockResolvedValue({ user: { id: "u1", name: "Test" } });
    const res = await proxy(createRequest("/dashboard"));
    expect(res.status).toBe(200);
  });

  it("allows nested dashboard routes with valid session", async () => {
    mockAuth.mockResolvedValue({ user: { id: "u1" } });
    const res = await proxy(createRequest("/dashboard/backup"));
    expect(res.status).toBe(200);
  });
});

describe("proxy config", () => {
  it("exports a matcher array", () => {
    expect(config.matcher).toBeDefined();
    expect(Array.isArray(config.matcher)).toBe(true);
    expect(config.matcher.length).toBeGreaterThan(0);
  });
});
