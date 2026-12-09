import { Server } from "node:net";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

let handler: typeof import("../api/index.js").default;
const listen = vi.spyOn(Server.prototype, "listen");

beforeAll(async () => {
  vi.stubEnv("NODE_ENV", "production");
  for (const name of ["APP_ID", "APP_SECRET", "DATABASE_URL", "KIMI_AUTH_URL", "KIMI_OPEN_URL", "BLOB_READ_WRITE_TOKEN"]) {
    vi.stubEnv(name, "");
  }
  vi.stubGlobal("fetch", vi.fn(() => {
    throw new Error("These requests must not contact external services");
  }));
  handler = (await import("../api/index.js")).default;
});

afterAll(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Vercel function without integration configuration", () => {
  it("imports without starting a standalone listener", () => {
    expect(listen).not.toHaveBeenCalled();
  });

  it("serves the batched public ping as JSON in production", async () => {
    const response = await handler.fetch(new Request("https://site.invalid/api/trpc/ping?batch=1"));
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");
    await expect(response.json()).resolves.toMatchObject([
      { result: { data: { json: { ok: true, ts: expect.any(Number) } } } },
    ]);
  });

  it("keeps authentication required", async () => {
    const response = await handler.fetch(new Request("https://site.invalid/api/trpc/auth.me"));
    expect(response.status).toBe(401);
  });

  it.each(["/api", "/api/unknown"])("returns JSON 404 for %s", async (path) => {
    const response = await handler.fetch(new Request(`https://site.invalid${path}`));
    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({ error: "Not Found" });
  });

  it("reports unconfigured storage without claiming a contact was saved", async () => {
    const response = await handler.fetch(new Request("https://site.invalid/api/trpc/contacts.submit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ json: { name: "Local test", email: "test@example.invalid", message: "Local configuration test" } }),
    }));
    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({ error: { json: { data: { code: "SERVICE_UNAVAILABLE" } } } });
    expect(fetch).not.toHaveBeenCalled();
  });
});
