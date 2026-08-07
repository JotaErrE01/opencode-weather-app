import os from "node:os";
import path from "node:path";

export const CONFIG_DIR =
  process.env.WEATHER_CLI_CONFIG_DIR ?? path.join(os.homedir(), ".config", "weather-cli");
export const CONFIG_FILE = path.join(CONFIG_DIR, "config.json");
