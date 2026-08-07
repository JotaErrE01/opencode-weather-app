import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), "weather-cli-test-"));
process.env.WEATHER_CLI_CONFIG_DIR = path.join(tmpHome, ".config", "weather-cli");
