import type { City } from "./City.ts";
import type { TemperatureUnit } from "./Weather.ts";

export type AppConfig = {
  defaultCity: City | null;
  savedCities: City[];
  unit: TemperatureUnit;
};
