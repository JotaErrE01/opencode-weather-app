import type { GeocodingResult, TemperatureUnit } from "../types/Weather.ts";
import { yellow } from "./colors.ts";

export function formatPopulation(pop: number | undefined): string {
  if (!pop) return "";
  if (pop >= 1_000_000) return `${(pop / 1_000_000).toFixed(1)}M`;
  if (pop >= 1_000) return `${(pop / 1_000).toFixed(0)}k`;
  return `${pop}`;
}

export function formatCityLabel(r: GeocodingResult): string {
  const parts: string[] = [r.name];
  if (r.admin1) parts.push(r.admin1);
  if (r.country) parts.push(r.country);
  const label = parts.join(", ");
  const pop = formatPopulation(r.population);
  return pop ? `${label} (${pop} hab)` : label;
}

export function formatTemp(celsius: number, unit: TemperatureUnit): string {
  if (unit === "F") {
    const f = (celsius * 9) / 5 + 32;
    return yellow(`${f.toFixed(1)}°F`);
  }
  return yellow(`${celsius.toFixed(1)}°C`);
}
