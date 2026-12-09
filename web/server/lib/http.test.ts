import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HttpClient } from "./http.js";

describe("HTTP client request lifecycle", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("encodes GET parameters and preserves configured headers", async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ ok: true }));
    vi.stubGlobal("fetch", fetchMock);
    const client = new HttpClient("https://service.invalid", {
      headers: { "X-App": "site" },
    });

    await expect(client.get("/items", { name: "a b", page: 2 })).resolves.toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledWith(
      "https://service.invalid/items?name=a+b&page=2",
      expect.objectContaining({
        method: "GET",
        headers: { "Content-Type": "application/json", "X-App": "site" },
        body: undefined,
      }),
    );
    expect(vi.getTimerCount()).toBe(0);
  });

  it("serializes a normal POST payload", async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ id: 1 }));
    vi.stubGlobal("fetch", fetchMock);
    const client = new HttpClient("https://service.invalid");

    await expect(client.post("/items", { title: "Hello" })).resolves.toEqual({ id: 1 });
    expect(fetchMock).toHaveBeenCalledWith(
      "https://service.invalid/items",
      expect.objectContaining({ method: "POST", body: '{"title":"Hello"}' }),
    );
    expect(vi.getTimerCount()).toBe(0);
  });

  it("clears the timer when the network request fails", async () => {
    const error = new TypeError("Network unavailable");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(error));
    const client = new HttpClient("https://service.invalid");

    await expect(client.get("/items")).rejects.toBe(error);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("reports HTTP errors and clears the timer", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
      Response.json({ message: "Temporarily unavailable" }, { status: 503 }),
    ));
    const client = new HttpClient("https://service.invalid");

    await expect(client.get("/items")).rejects.toThrow("Temporarily unavailable");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("aborts a pending request at the configured timeout", async () => {
    vi.stubGlobal("fetch", vi.fn((_url: string, init: RequestInit) =>
      new Promise<Response>((_resolve, reject) => {
        init.signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
      }),
    ));
    const client = new HttpClient("https://service.invalid");
    const result = expect(client.get("/items", undefined, { timeout: 25 })).rejects.toThrow("Request timeout");
    await vi.advanceTimersByTimeAsync(25);
    await result;
    expect(vi.getTimerCount()).toBe(0);
  });
});
