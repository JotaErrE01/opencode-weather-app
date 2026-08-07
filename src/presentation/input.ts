import type { City } from "../types/City.ts";
import { red } from "../utils/colors.ts";
import { getCities } from "../storage/citiesStorage.ts";

export function prompt(question: string): Promise<string> {
  return new Promise((resolve) => {
    process.stdout.write(question);
    process.stdin.resume();
    process.stdin.setEncoding("utf8");
    process.stdin.once("data", (chunk: Buffer) => {
      process.stdin.pause();
      resolve(chunk.toString().trim());
    });
  });
}

export async function readNumber(
  question: string,
  max: number,
): Promise<number | null> {
  const input = await prompt(question);
  const idx = parseInt(input, 10) - 1;
  if (isNaN(idx) || idx < 0 || idx >= max) {
    console.log(red("Opción inválida."));
    return null;
  }
  return idx;
}

export async function pickCity(
  message: string,
): Promise<{ city: City; index: number } | null> {
  const cities = getCities();
  if (cities.length === 0) {
    console.log(red("No hay ciudades guardadas."));
    return null;
  }
  console.log("Ciudades guardadas:");
  for (let i = 0; i < cities.length; i++) {
    const city = cities[i];
    if (!city) continue;
    console.log(`  ${i + 1}. ${city.name}`);
  }
  const idx = await readNumber(message, cities.length);
  if (idx === null) return null;
  const city = cities[idx];
  if (!city) {
    console.log(red("Opción inválida."));
    return null;
  }
  return { city, index: idx };
}
