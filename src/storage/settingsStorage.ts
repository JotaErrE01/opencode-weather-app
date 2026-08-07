import type { City } from "../types/City.ts";
import type { TemperatureUnit } from "../types/Weather.ts";
import {
  getDefaultCity as getConfigDefaultCity,
  setDefaultCity as setConfigDefaultCity,
  getUnit,
  toggleUnit as configToggleUnit,
  saveConfig,
} from "./config.ts";

export function getDefaultCity(): City | null {
  return getConfigDefaultCity();
}

export function setDefaultCity(city: City | null): void {
  setConfigDefaultCity(city);
  saveConfig();
}

export function getTemperatureUnit(): TemperatureUnit {
  return getUnit();
}

export function toggleUnit(): TemperatureUnit {
  const newUnit = configToggleUnit();
  saveConfig();
  return newUnit;
}
