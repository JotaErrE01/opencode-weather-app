# AGENTS.md

Weather CLI app built with Bun + TypeScript. Source organized under `src/` with actions, presentation, storage, types, api, and utils layers. The app is a working menu-driven CLI with ANSI colors (cyan menu, yellow temps, green/red for ok/error), city management, and °C/°F toggle. State (saved cities, default city, unit) is **persisted to disk** at `~/.config/weather-cli/config.json`.

## Commands

- Run: `bun run src/index.ts`
- Typecheck: `bunx tsc` (tsconfig has `noEmit: true`). This is the only verification — there is no test or lint setup.
- Build binary: `bun run build` (produces `./weather` via `bun build --compile`).
- Install deps: `bun install`. Use Bun, never npm/node.

## Structure

```
src/
├── actions/        # User-facing actions (getWeather, addCity, removeCity, etc.)
├── presentation/   # CLI interaction (menu, input, output)
├── storage/        # Config persistence (config.ts, citiesStorage.ts, settingsStorage.ts)
├── types/          # TypeScript types (City, Weather, Config)
├── api/            # OpenMeteo API integration (geocoding.ts, weather.ts)
├── utils/          # Shared helpers (colors, constants, format)
└── index.ts        # Entry point
```

## Conventions

- User-facing text is Spanish (README and the CLI menu are Spanish). Keep UI strings in Spanish.
- `tsconfig.json` quirks that affect code:
  - `verbatimModuleSyntax: true` — use `import type` for type-only imports.
  - `allowImportingTsExtensions: true` — import local files with their `.ts` extension.
  - `noUncheckedIndexedAccess: true` — indexing returns `T | undefined`.

## Implemented features

- Menu options: show default city weather, show all saved cities, search & add city, remove city, set default city, 7-day forecast (option 6), toggle °C/°F.
- Weather flow: OpenMeteo geocoding API (`/v1/search` → 1 result), then forecast API (`/v1/forecast`) using returned lat/lon.
- 7-day forecast: Fetches daily min/max temps (`temperature_2m_max`, `temperature_2m_min`) with `timezone=auto` for local day labels. Outputs formatted as `día, DD mes: min / max` in Spanish.

## Known limitations

- Geocoding returns only 1 result — ambiguous names may fail.
- No tests.
