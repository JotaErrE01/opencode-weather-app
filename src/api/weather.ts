import type { DailyForecast, ForecastResponse } from "../types/Weather.ts";

export async function getCurrentTemp(
  lat: number,
  lon: number,
): Promise<number | null> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = (await res.json()) as ForecastResponse;
  const temp = data.current?.temperature_2m;
  if (temp === undefined || temp === null) return null;
  return temp;
}

export async function getDailyForecast(
  lat: number,
  lon: number,
): Promise<DailyForecast | null> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = (await res.json()) as ForecastResponse;
  const daily = data.daily;
  if (!daily || daily.time.length === 0) return null;
  return daily;
}
