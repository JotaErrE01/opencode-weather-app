import type { City } from "../types/City.ts";
import {
  getSavedCities,
  addSavedCity,
  removeSavedCity,
} from "./config.ts";
import { saveConfig } from "./config.ts";

export function getCities(): City[] {
  return getSavedCities();
}

export function addCity(city: City): void {
  addSavedCity(city);
  saveConfig();
}

export function removeCity(index: number): City | undefined {
  const removed = removeSavedCity(index);
  if (removed) saveConfig();
  return removed;
}

export function containsCity(name: string): boolean {
  return getSavedCities().some(
    (c) => c.name.toLowerCase() === name.toLowerCase(),
  );
}
