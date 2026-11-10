import axios from "axios";

export interface WeatherResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    weather_code: number;
  };
  daily: {
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
}

const api = axios.create({
  baseURL: "https://api.open-meteo.com/v1",
});

export const getWeather = async (
  latitude: number,
  longitude: number,
): Promise<WeatherResponse> => {
  const response = await api.get<WeatherResponse>("/forecast", {
    params: {
      latitude,
      longitude,
      current: "temperature_2m,relative_humidity_2m,weather_code",
      daily: "temperature_2m_max,temperature_2m_min",
      timezone: "auto",
    },
  });

  return response.data;
};
