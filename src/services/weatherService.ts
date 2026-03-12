import axios from "axios";

const api = axios.create({
  baseURL: "https://api.weatherapi.com/v1/forecast.json?",
});

export const getWeather = async (
  latitude: number,
  longitude: number,
  apiKey: string = "5d8d2bc975c14939b4b132053252209",
): Promise<any> => {
  const response = await api.get(
    `?key=${apiKey}&q=${latitude},${longitude}&days=1&aqi=no&alerts=no`,
  );
  return response.data;
}