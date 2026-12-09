import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

let app: typeof import("./app.js").default;

beforeAll(async () => {
  vi.stubEnv("NODE_ENV", "test");
  vi.stubEnv("APP_ID", "local-test");
  vi.stubEnv("APP_SECRET", "local-test-only");
  vi.stubEnv("DATABASE_URL", "mysql://unused:unused@127.0.0.1:1/unused");
  vi.stubEnv("KIMI_AUTH_URL", "https://auth.invalid");
  vi.stubEnv("KIMI_OPEN_URL", "https://open.invalid");
  vi.stubGlobal("fetch", vi.fn(() => {
    throw new Error("Smoke tests must not contact external services");
  }));
  app = (await import("./app.js")).default;
});

afterAll(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("Hono and tRPC route compatibility", () => {
  it("serves the public ping through the Hono adapter", async () => {
    const response = await app.request("/api/trpc/ping");
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({ result: { data: { json: { ok: true, ts: expect.any(Number) } } } });
  });

  it("requires a session for the current user route", async () => {
    const response = await app.request("/api/trpc/auth.me");
    expect(response.status).toBe(401);
    const body = await response.json();
    expect(body).toMatchObject({ error: { json: { data: { code: "UNAUTHORIZED" } } } });
  });

  it("returns a JSON 404 for unknown API routes", async () => {
    const response = await app.request("/api/does-not-exist");
    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).toContain("application/json");
    await expect(response.json()).resolves.toEqual({ error: "Not Found" });
  });
});
