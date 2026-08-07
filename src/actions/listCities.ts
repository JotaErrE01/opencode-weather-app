import type { City } from "../types/City.ts";
import { red } from "../utils/colors.ts";

export function listCities(cities: City[]): void {
  if (cities.length === 0) {
    console.log(red("No hay ciudades guardadas."));
    return;
  }
  console.log("Ciudades guardadas:");
  for (let i = 0; i < cities.length; i++) {
    const city = cities[i];
    if (!city) continue;
    console.log(`  ${i + 1}. ${city.name}`);
  }
}
