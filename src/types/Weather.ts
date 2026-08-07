export type GeocodingResult = {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
  population?: number;
};

export type GeocodingResponse = {
  results?: GeocodingResult[];
};

export type DailyForecast = {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
};

export type ForecastResponse = {
  current?: {
    temperature_2m: number;
  };
  daily?: DailyForecast;
};

export type TemperatureUnit = "C" | "F";
