import { cyan, red } from "../utils/colors.ts";
import { formatTemp } from "../utils/format.ts";
import { getDailyForecast } from "../api/weather.ts";
import { pickCity } from "../presentation/input.ts";
import { getUnit } from "../storage/config.ts";

export async function showForecast(): Promise<void> {
  const result = await pickCity(
    "Selecciona el número de la ciudad para el pronóstico: ",
  );
  if (!result) return;
  const daily = await getDailyForecast(result.city.latitude, result.city.longitude);
  if (!daily) {
    console.log(red(`No se pudo obtener el pronóstico de ${result.city.name}.`));
    return;
  }
  const unit = getUnit();
  console.log(cyan(`\nPronóstico 7 días — ${result.city.name}`));
  console.log(cyan("─────────────────────────────────────"));
  for (let i = 0; i < daily.time.length; i++) {
    const date = new Date(`${daily.time[i]}T12:00:00`);
    const label = date.toLocaleDateString("es-ES", {
      weekday: "long",
      day: "numeric",
      month: "short",
    });
    const min = daily.temperature_2m_min[i];
    const max = daily.temperature_2m_max[i];
    if (min === undefined || max === undefined) continue;
    console.log(`${label}: ${formatTemp(min, unit)} / ${formatTemp(max, unit)}`);
  }
}
