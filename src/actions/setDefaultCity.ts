import { green } from "../utils/colors.ts";
import { pickCity } from "../presentation/input.ts";
import { setDefaultCity } from "../storage/settingsStorage.ts";

export async function setDefaultCityAction(): Promise<void> {
  const result = await pickCity("Selecciona el número de la ciudad default: ");
  if (!result) return;
  setDefaultCity(result.city);
  console.log(green(`Ciudad default establecida: ${result.city.name}`));
}
