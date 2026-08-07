import { red } from "../utils/colors.ts";
import { formatTemp } from "../utils/format.ts";
import { getCurrentTemp } from "../api/weather.ts";
import { getDefaultCity } from "../storage/settingsStorage.ts";
import { getCities } from "../storage/citiesStorage.ts";
import { getUnit } from "../storage/config.ts";

export async function showDefaultCity(): Promise<void> {
  const city = getDefaultCity();
  if (!city) {
    console.log(red("No hay ciudad default configurada."));
    return;
  }
  const temp = await getCurrentTemp(city.latitude, city.longitude);
  if (temp === null) {
    console.log(red(`No se pudo obtener el clima de ${city.name}.`));
    return;
  }
  console.log(`${city.name}: ${formatTemp(temp, getUnit())}`);
}

export async function showAllCities(): Promise<void> {
  const cities = getCities();
  if (cities.length === 0) {
    console.log(red("No hay ciudades guardadas."));
    return;
  }
  const unit = getUnit();
  for (let i = 0; i < cities.length; i++) {
    const city = cities[i];
    if (!city) continue;
    const temp = await getCurrentTemp(city.latitude, city.longitude);
    if (temp === null) {
      console.log(red(`${city.name}: No disponible`));
      continue;
    }
    console.log(`${city.name}: ${formatTemp(temp, unit)}`);
  }
}
