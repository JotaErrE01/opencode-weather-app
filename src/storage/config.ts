import fs from "node:fs";
import { CONFIG_DIR, CONFIG_FILE } from "../utils/constants.ts";
import type { AppConfig } from "../types/Config.ts";
import type { City } from "../types/City.ts";
import type { TemperatureUnit } from "../types/Weather.ts";

let state: AppConfig = {
  defaultCity: null,
  savedCities: [],
  unit: "C",
};

export function loadConfig(): void {
  try {
    state.defaultCity = null;
    state.savedCities = [];
    state.unit = "C";
    if (!fs.existsSync(CONFIG_FILE)) return;
    const data = fs.readFileSync(CONFIG_FILE, "utf8");
    const config = JSON.parse(data) as AppConfig;
    if (config.defaultCity) state.defaultCity = config.defaultCity;
    if (config.savedCities) state.savedCities = config.savedCities;
    if (config.unit) state.unit = config.unit;
  } catch {
    // Ignore errors, use defaults
  }
}

export function saveConfig(): void {
  try {
    fs.mkdirSync(CONFIG_DIR, { recursive: true });
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(state, null, 2));
  } catch {
    // Ignore errors
  }
}

export function getDefaultCity(): City | null {
  return state.defaultCity;
}

export function setDefaultCity(city: City | null): void {
  state.defaultCity = city;
}

export function getSavedCities(): City[] {
  return state.savedCities;
}

export function addSavedCity(city: City): void {
  state.savedCities.push(city);
}

export function removeSavedCity(index: number): City | undefined {
  return state.savedCities.splice(index, 1)[0];
}

export function getUnit(): TemperatureUnit {
  return state.unit;
}

export function setUnit(unit: TemperatureUnit): void {
  state.unit = unit;
}

export function toggleUnit(): TemperatureUnit {
  state.unit = state.unit === "C" ? "F" : "C";
  return state.unit;
}
