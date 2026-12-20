import { LOCATION } from "../data/WeatherLocation";
import useFetch from "./useFetch";

const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

const PARAMS = {
  latitude: LOCATION.latitude,
  longitude: LOCATION.longitude,
  current: "temperature_2m,apparent_temperature,weather_code,is_day",
  timezone: "auto",
};

export function useWeather() {
  const { data, laoding, error } = useFetch(WEATHER_URL, {
    params: PARAMS,
    refreshMs: 15 * 60 * 1000,
  });
  const c = data?.current;

  return {
    laoding,
    error,
    weather: c && {
      temp: Math.round(c.temperature_2m),
      feelsLike: Math.round(c.apparent_temperature),
      code: c.weather_code,
      isDay: c.is_day === 1,
    },
  };
}
