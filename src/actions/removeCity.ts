import { red, green } from "../utils/colors.ts";
import { removeCity as removeSavedCity, getCities } from "../storage/citiesStorage.ts";
import { getDefaultCity, setDefaultCity } from "../storage/settingsStorage.ts";
import { readNumber } from "../presentation/input.ts";

export async function removeCity(): Promise<void> {
  const cities = getCities();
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
  const idx = await readNumber(
    "Selecciona el número de la ciudad a eliminar: ",
    cities.length,
  );
  if (idx === null) return;
  const removed = removeSavedCity(idx);
  if (!removed) {
    console.log(red("Opción inválida."));
    return;
  }
  const defaultCity = getDefaultCity();
  if (defaultCity && defaultCity.name === removed.name) {
    setDefaultCity(null);
    console.log(
      green(`Se eliminó "${removed.name}" y se limpió la ciudad default.`),
    );
  } else {
    console.log(green(`Se eliminó "${removed.name}".`));
  }
}
