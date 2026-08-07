import type { GeocodingResult, GeocodingResponse } from "../types/Weather.ts";

export async function geocode(name: string): Promise<GeocodingResult[]> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=5&language=es&format=json`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = (await res.json()) as GeocodingResponse;
  return data.results ?? [];
}
