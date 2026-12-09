import { put } from "@vercel/blob";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import app from "./app.js";

vi.mock("@vercel/blob", () => ({ put: vi.fn(async () => ({})) }));

const message = { name: "Test visitor", email: "test@example.invalid", message: "A normal contact message" };

async function submit(input = message) {
  return app.request("/api/trpc/contacts.submit", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ json: input }),
  });
}

beforeEach(() => {
  vi.stubEnv("BLOB_READ_WRITE_TOKEN", "local-test-only");
  vi.stubEnv("VERCEL_ENV", "production");
  vi.clearAllMocks();
});

afterEach(() => { vi.unstubAllEnvs(); });

describe("contact submission persistence", () => {
  it("acknowledges a private write and returns only its receipt", async () => {
    const response = await submit();
    expect(response.status).toBe(200);
    const body = await response.json() as { result: { data: { json: { id: string } } } };
    const receipt = body.result.data.json;
    expect(Object.keys(receipt)).toEqual(["id"]);
    expect(receipt.id).toEqual(expect.any(String));
    expect(put).toHaveBeenCalledOnce();
    const [pathname, content, options] = vi.mocked(put).mock.calls[0];
    expect(pathname).toMatch(/^contacts\/production\/\d{4}-\d{2}-\d{2}\//);
    expect(pathname).toContain(receipt.id);
    expect(JSON.parse(content as string)).toMatchObject({ id: receipt.id, ...message, createdAt: expect.any(String) });
    expect(options).toMatchObject({ access: "private", contentType: "application/json", allowOverwrite: false });
  });

  it("separates preview submissions from production records", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    expect((await submit()).status).toBe(200);
    expect(vi.mocked(put).mock.calls[0][0]).toMatch(/^contacts\/preview\//);
  });

  it("returns a service error when storage fails", async () => {
    vi.mocked(put).mockRejectedValueOnce(new Error("Local simulated storage failure"));
    const response = await submit();
    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({
      error: { json: { data: { code: "SERVICE_UNAVAILABLE" } } },
    });
  });

  it("validates a normal incomplete form before writing", async () => {
    const response = await submit({ ...message, name: " " });
    expect(response.status).toBe(400);
    expect(put).not.toHaveBeenCalled();
  });
});
