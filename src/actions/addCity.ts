import { red, green } from "../utils/colors.ts";
import { formatCityLabel } from "../utils/format.ts";
import { geocode } from "../api/geocoding.ts";
import { addCity, containsCity } from "../storage/citiesStorage.ts";
import { prompt } from "../presentation/input.ts";
import type { GeocodingResult } from "../types/Weather.ts";

async function selectFromResults(
  results: GeocodingResult[],
): Promise<GeocodingResult | null> {
  if (results.length === 0) return null;
  if (results.length === 1) return results[0] ?? null;
  console.log("Se encontraron múltiples resultados:");
  for (let i = 0; i < results.length; i++) {
    const r = results[i];
    if (!r) continue;
    console.log(`  ${i + 1}. ${formatCityLabel(r)}`);
  }
  const input = await prompt("Selecciona el número: ");
  const idx = parseInt(input, 10) - 1;
  if (isNaN(idx) || idx < 0 || idx >= results.length) {
    console.log(red("Opción inválida."));
    return null;
  }
  return results[idx] ?? null;
}

export async function searchAndAdd(): Promise<void> {
  const name = await prompt("Ingrese el nombre de la ciudad: ");
  if (!name) {
    console.log(red("Nombre vacío."));
    return;
  }
  const results = await geocode(name);
  if (results.length === 0) {
    console.log(red(`No se encontró la ciudad "${name}".`));
    return;
  }
  const selected = await selectFromResults(results);
  if (!selected) return;
  if (containsCity(selected.name)) {
    console.log(red(`La ciudad "${selected.name}" ya está en la lista.`));
    return;
  }
  addCity(selected);
  console.log(green(`Ciudad "${selected.name}" agregada.`));
}
