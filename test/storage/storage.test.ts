import { describe, test, expect, beforeEach, afterAll } from "bun:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), "weather-cli-storage-"));
const configDir = path.join(tmpHome, ".config", "weather-cli");
const configPath = path.join(configDir, "config.json");
process.env.WEATHER_CLI_CONFIG_DIR = configDir;

const {
  loadConfig,
  saveConfig,
  getDefaultCity: getConfigDefaultCity,
  setDefaultCity: setConfigDefaultCity,
  getSavedCities,
  addSavedCity,
  removeSavedCity,
  getUnit,
  setUnit,
  toggleUnit: configToggleUnit,
} = await import("../../src/storage/config.ts");

const { addCity, getCities, removeCity, containsCity } = await import("../../src/storage/citiesStorage.ts");

const {
  getDefaultCity,
  setDefaultCity,
  getTemperatureUnit,
  toggleUnit,
} = await import("../../src/storage/settingsStorage.ts");

function resetState() {
  fs.mkdirSync(configDir, { recursive: true });
  fs.writeFileSync(configPath, JSON.stringify({ defaultCity: null, savedCities: [], unit: "C" }));
  loadConfig();
}

afterAll(() => {
  fs.rmSync(tmpHome, { recursive: true, force: true });
});

describe("config defaults", () => {
  beforeEach(resetState);

  test("default state has no city, empty list, C unit", () => {
    expect(getConfigDefaultCity()).toBeNull();
    expect(getSavedCities()).toEqual([]);
    expect(getUnit()).toBe("C");
  });
});

describe("setDefaultCity / getDefaultCity (config)", () => {
  beforeEach(resetState);

  test("sets and gets default city", () => {
    const city = { name: "Madrid", latitude: 40.4, longitude: -3.7 };
    setConfigDefaultCity(city);
    expect(getConfigDefaultCity()).toEqual(city);
  });

  test("set to null clears default", () => {
    setConfigDefaultCity(null);
    expect(getConfigDefaultCity()).toBeNull();
  });
});

describe("addSavedCity / getSavedCities", () => {
  beforeEach(resetState);

  test("adds a city", () => {
    addSavedCity({ name: "Paris", latitude: 48.85, longitude: 2.35 });
    expect(getSavedCities()).toHaveLength(1);
    expect(getSavedCities()[0]).toEqual({ name: "Paris", latitude: 48.85, longitude: 2.35 });
  });

  test("adds multiple cities", () => {
    addSavedCity({ name: "Paris", latitude: 48.85, longitude: 2.35 });
    addSavedCity({ name: "Lima", latitude: -12, longitude: -77 });
    expect(getSavedCities()).toHaveLength(2);
  });
});

describe("removeSavedCity", () => {
  beforeEach(resetState);

  test("removes a city by index", () => {
    addSavedCity({ name: "Paris", latitude: 48.85, longitude: 2.35 });
    addSavedCity({ name: "Lima", latitude: -12, longitude: -77 });
    const removed = removeSavedCity(0);
    expect(removed?.name).toBe("Paris");
    expect(getSavedCities()).toHaveLength(1);
  });

  test("returns undefined for invalid index", () => {
    const removed = removeSavedCity(99);
    expect(removed).toBeUndefined();
  });
});

describe("unit toggle (config)", () => {
  beforeEach(resetState);

  test("setUnit changes unit", () => {
    setUnit("F");
    expect(getUnit()).toBe("F");
  });

  test("toggleUnit switches between C and F", () => {
    setUnit("C");
    expect(configToggleUnit()).toBe("F");
    expect(configToggleUnit()).toBe("C");
  });
});

describe("saveConfig / loadConfig round-trip", () => {
  beforeEach(resetState);

  test("saves state to disk and reloads it", () => {
    setConfigDefaultCity({ name: "Berlin", latitude: 52.5, longitude: 13.4 });
    addSavedCity({ name: "Rome", latitude: 41.9, longitude: 12.5 });
    setUnit("F");
    saveConfig();

    const raw = fs.readFileSync(configPath, "utf8");
    const config = JSON.parse(raw);

    expect(config.defaultCity.name).toBe("Berlin");
    expect(config.savedCities).toHaveLength(1);
    expect(config.unit).toBe("F");
  });

  test("loadConfig restores state from disk", () => {
    fs.writeFileSync(
      configPath,
      JSON.stringify({
        defaultCity: { name: "Lyon", latitude: 45.7, longitude: 4.8 },
        savedCities: [{ name: "Lyon", latitude: 45.7, longitude: 4.8 }],
        unit: "C",
      })
    );

    loadConfig();

    expect(getConfigDefaultCity()?.name).toBe("Lyon");
    expect(getSavedCities()).toHaveLength(1);
    expect(getUnit()).toBe("C");
  });
});

describe("citiesStorage", () => {
  beforeEach(resetState);

  test("addCity adds and persists", () => {
    addCity({ name: "Madrid", latitude: 40.4, longitude: -3.7 });
    expect(getCities()).toHaveLength(1);
    expect(getCities()[0]?.name).toBe("Madrid");
  });

  test("containsCity is case-insensitive", () => {
    addCity({ name: "Madrid", latitude: 40.4, longitude: -3.7 });
    expect(containsCity("madrid")).toBe(true);
    expect(containsCity("MADRID")).toBe(true);
    expect(containsCity("London")).toBe(false);
  });

  test("removeCity removes by index", () => {
    addCity({ name: "Madrid", latitude: 40.4, longitude: -3.7 });
    addCity({ name: "Paris", latitude: 48.85, longitude: 2.35 });
    const removed = removeCity(0);
    expect(removed?.name).toBe("Madrid");
    expect(getCities()).toHaveLength(1);
  });

  test("removeCity returns undefined for invalid index", () => {
    expect(removeCity(99)).toBeUndefined();
  });
});

describe("settingsStorage", () => {
  beforeEach(resetState);

  test("setDefaultCity / getDefaultCity", () => {
    const city = { name: "Tokyo", latitude: 35.68, longitude: 139.69 };
    setDefaultCity(city);
    expect(getDefaultCity()).toEqual(city);
  });

  test("clears default city", () => {
    setDefaultCity(null);
    expect(getDefaultCity()).toBeNull();
  });

  test("getTemperatureUnit defaults to C", () => {
    expect(getTemperatureUnit()).toBe("C");
  });

  test("toggleUnit switches C ↔ F", () => {
    expect(toggleUnit()).toBe("F");
    expect(getTemperatureUnit()).toBe("F");
    expect(toggleUnit()).toBe("C");
    expect(getTemperatureUnit()).toBe("C");
  });
});
