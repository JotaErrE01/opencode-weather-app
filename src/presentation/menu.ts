import { cyan, red, green } from "../utils/colors.ts";
import { prompt } from "./input.ts";
import { showDefaultCity, showAllCities } from "../actions/getWeather.ts";
import { searchAndAdd } from "../actions/addCity.ts";
import { removeCity } from "../actions/removeCity.ts";
import { setDefaultCityAction } from "../actions/setDefaultCity.ts";
import { showForecast } from "../actions/forecast.ts";
import { toggleUnit } from "../storage/settingsStorage.ts";
import { getTemperatureUnit } from "../storage/settingsStorage.ts";

export async function mainMenu(): Promise<void> {
  let running = true;
  while (running) {
    const unit = getTemperatureUnit();
    console.log(cyan("════════════════════════════════════════"));
    console.log(cyan("          WEATHER CLI"));
    console.log(cyan("════════════════════════════════════════"));
    console.log(cyan("  1. Clima de ciudad default"));
    console.log(cyan("  2. Clima de todas las ciudades"));
    console.log(cyan("  3. Buscar y agregar ciudad"));
    console.log(cyan("  4. Eliminar ciudad"));
    console.log(cyan("  5. Establecer ciudad default"));
    console.log(cyan("  6. Pronóstico 7 días"));
    console.log(cyan(`  8. Ajustes (${unit === "C" ? "°C" : "°F"})`));
    console.log(cyan("  9. Salir"));
    console.log(cyan("════════════════════════════════════════"));
    const choice = await prompt("  Selecciona una opción: ");
    switch (choice) {
      case "1":
        await showDefaultCity();
        break;
      case "2":
        await showAllCities();
        break;
      case "3":
        await searchAndAdd();
        break;
      case "4":
        await removeCity();
        break;
      case "5":
        await setDefaultCityAction();
        break;
      case "6":
        await showForecast();
        break;
      case "8":
        toggleUnit();
        console.log(
          green(
            `Unidad de temperatura: ${getTemperatureUnit() === "C" ? "°C" : "°F"}`,
          ),
        );
        break;
      case "9":
        running = false;
        console.log(green("Adiós!"));
        break;
      default:
        console.log(red("Opción no válida."));
        break;
    }
    console.log("");
  }
}
