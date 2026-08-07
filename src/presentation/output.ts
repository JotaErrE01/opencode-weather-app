import type { City } from "../types/City.ts";
import { cyan, red } from "../utils/colors.ts";

export function printHeader(): void {
  console.log(cyan("════════════════════════════════════════"));
  console.log(cyan("          WEATHER CLI"));
  console.log(cyan("════════════════════════════════════════"));
}

export function listCitiesOutput(cities: City[]): void {
  for (let i = 0; i < cities.length; i++) {
    const city = cities[i];
    if (!city) continue;
    console.log(`  ${i + 1}. ${city.name}`);
  }
}

export function notFound(message: string): void {
  console.log(red(message));
}
