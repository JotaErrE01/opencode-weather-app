import { describe, test, expect } from "bun:test";
import {
  formatPopulation,
  formatCityLabel,
  formatTemp,
} from "../../src/utils/format.ts";

describe("formatPopulation", () => {
  test("returns empty string for undefined", () => {
    expect(formatPopulation(undefined)).toBe("");
  });

  test("returns plain number below 1000", () => {
    expect(formatPopulation(500)).toBe("500");
  });

  test("formats thousands with k", () => {
    expect(formatPopulation(15000)).toBe("15k");
  });

  test("formats millions with M", () => {
    expect(formatPopulation(2500000)).toBe("2.5M");
  });

  test("rounds thousands down", () => {
    expect(formatPopulation(1400)).toBe("1k");
  });

  test("rounds millions to one decimal", () => {
    expect(formatPopulation(1000000)).toBe("1.0M");
  });
});

describe("formatCityLabel", () => {
  test("returns name only when no admin1/country", () => {
    expect(formatCityLabel({ name: "Madrid", latitude: 40, longitude: -3 })).toBe("Madrid");
  });

  test("includes admin1 and country", () => {
    expect(
      formatCityLabel({ name: "Paris", latitude: 48, longitude: 2, admin1: "Île-de-France", country: "France" })
    ).toBe("Paris, Île-de-France, France");
  });

  test("includes population", () => {
    expect(
      formatCityLabel({ name: "Tokyo", latitude: 35, longitude: 139, country: "Japan", population: 14000000 })
    ).toBe("Tokyo, Japan (14.0M hab)");
  });

  test("omits admin1 when not present", () => {
    expect(
      formatCityLabel({ name: "Lima", latitude: -12, longitude: -77, country: "Peru" })
    ).toBe("Lima, Peru");
  });
});

describe("formatTemp", () => {
  test("formats Celsius with yellow ANSI", () => {
    const result = formatTemp(22.5, "C");
    expect(result).toBe("\x1b[33m22.5°C\x1b[0m");
  });

  test("formats Fahrenheit with correct conversion", () => {
    const result = formatTemp(0, "F");
    expect(result).toBe("\x1b[33m32.0°F\x1b[0m");
  });

  test("Fahrenheit: 100°C = 212°F", () => {
    const result = formatTemp(100, "F");
    expect(result).toBe("\x1b[33m212.0°F\x1b[0m");
  });

  test("Celsius uses toFixed(1)", () => {
    const result = formatTemp(22.456, "C");
    expect(result).toContain("22.5°C");
  });

  test("Fahrenheit uses toFixed(1)", () => {
    const result = formatTemp(22.456, "F");
    expect(result).toContain("72.4°F");
  });
});
