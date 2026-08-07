import { describe, test, expect, afterEach, mock } from "bun:test";
import { getCurrentTemp, getDailyForecast } from "../../src/api/weather.ts";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

function mockFetch(body: unknown, ok = true) {
  globalThis.fetch = mock(() => Promise.resolve(new Response(JSON.stringify(body), { status: ok ? 200 : 500 }))
  ) as unknown as typeof fetch;
}

describe("getCurrentTemp", () => {
  test("returns temperature on success", async () => {
    mockFetch({ current: { temperature_2m: 22.5 } });

    const temp = await getCurrentTemp(40.4, -3.7);

    expect(temp).toBe(22.5);
  });

  test("returns null on non-ok response", async () => {
    mockFetch(null, false);

    const temp = await getCurrentTemp(40.4, -3.7);

    expect(temp).toBeNull();
  });

  test("returns null when current is missing", async () => {
    mockFetch({});

    const temp = await getCurrentTemp(40.4, -3.7);

    expect(temp).toBeNull();
  });

  test("returns null when temperature_2m is undefined", async () => {
    mockFetch({ current: {} });

    const temp = await getCurrentTemp(40.4, -3.7);

    expect(temp).toBeNull();
  });

  test("passes lat/lon in query string", async () => {
    mockFetch({ current: { temperature_2m: 10 } });
    const mockFn = globalThis.fetch as unknown as ReturnType<typeof mock>;

    await getCurrentTemp(48.85, 2.35);

    const calledUrl = mockFn.mock.calls[0]![0] as string;
    expect(calledUrl).toContain("latitude=48.85");
    expect(calledUrl).toContain("longitude=2.35");
  });
});

describe("getDailyForecast", () => {
  test("returns daily forecast on success", async () => {
    const daily = {
      time: ["2025-01-01", "2025-01-02"],
      temperature_2m_max: [15.0, 16.0],
      temperature_2m_min: [5.0, 6.0],
    };
    mockFetch({ daily });

    const result = await getDailyForecast(40.4, -3.7);

    expect(result).toEqual(daily);
  });

  test("returns null on non-ok response", async () => {
    mockFetch(null, false);

    const result = await getDailyForecast(40.4, -3.7);

    expect(result).toBeNull();
  });

  test("returns null when daily is missing", async () => {
    mockFetch({});

    const result = await getDailyForecast(40.4, -3.7);

    expect(result).toBeNull();
  });

  test("returns null when time array is empty", async () => {
    mockFetch({
      daily: { time: [], temperature_2m_max: [], temperature_2m_min: [] },
    });

    const result = await getDailyForecast(40.4, -3.7);

    expect(result).toBeNull();
  });

  test("passes forecast params in query string", async () => {
    mockFetch({
      daily: { time: ["2025-01-01"], temperature_2m_max: [15], temperature_2m_min: [5] },
    });
    const mockFn = globalThis.fetch as unknown as ReturnType<typeof mock>;

    await getDailyForecast(40.4, -3.7);

    const calledUrl = mockFn.mock.calls[0]![0] as string;
    expect(calledUrl).toContain("daily=temperature_2m_max,temperature_2m_min");
    expect(calledUrl).toContain("forecast_days=7");
    expect(calledUrl).toContain("timezone=auto");
  });
});
