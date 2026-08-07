import { describe, test, expect, afterEach, mock } from "bun:test";
import { geocode } from "../../src/api/geocoding.ts";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

function mockFetch(body: unknown, ok = true) {
  globalThis.fetch = mock(() => Promise.resolve(new Response(JSON.stringify(body), { status: ok ? 200 : 500 }))
  ) as unknown as typeof fetch;
}

describe("geocode", () => {
  test("returns parsed results on success", async () => {
    mockFetch({
      results: [
        { name: "Madrid", latitude: 40.4, longitude: -3.7, country: "Spain" },
      ],
    });

    const results = await geocode("Madrid");

    expect(results).toEqual([
      { name: "Madrid", latitude: 40.4, longitude: -3.7, country: "Spain" },
    ]);
  });

  test("returns empty array when results key is missing", async () => {
    mockFetch({});

    const results = await geocode("Unknown");

    expect(results).toEqual([]);
  });

  test("returns empty array on non-ok response", async () => {
    mockFetch(null, false);

    const results = await geocode("Error");

    expect(results).toEqual([]);
  });

  test("URL encodes the city name", async () => {
    mockFetch({ results: [] });
    const mockFn = globalThis.fetch as unknown as ReturnType<typeof mock>;

    await geocode("São Paulo");

    expect(mockFn).toHaveBeenCalledTimes(1);
    const calledUrl = mockFn.mock.calls[0]![0] as string;
    expect(calledUrl).toContain("S%C3%A3o%20Paulo");
  });

  test("passes count and language params", async () => {
    mockFetch({ results: [] });
    const mockFn = globalThis.fetch as unknown as ReturnType<typeof mock>;

    await geocode("Tokyo");

    const calledUrl = mockFn.mock.calls[0]![0] as string;
    expect(calledUrl).toContain("count=5");
    expect(calledUrl).toContain("language=es");
  });
});
