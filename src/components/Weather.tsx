import { useEffect, useState } from "react";
import {
  getWeather,
  type WeatherResponse,
} from "../services/weatherService";
import "./Weather.scss";

function getWeatherDescription(code: number): string {
  if (code === 0) return "Céu limpo";
  if ([1, 2, 3].includes(code)) return "Parcialmente nublado";
  if ([45, 48].includes(code)) return "Nevoeiro";
  if ([51, 53, 55, 56, 57].includes(code)) return "Garoa";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "Chuva";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "Neve";
  if ([95, 96, 99].includes(code)) return "Trovoada";
  return "Condição indisponível";
}

export default function Weather() {
  const [weatherData, setWeatherData] = useState<WeatherResponse | null>(null);
  const [error, setError] = useState("");
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocalização não está disponível neste navegador.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const data = await getWeather(coords.latitude, coords.longitude);
          setWeatherData(data);
        } catch (requestError) {
          console.error("Erro ao buscar o clima:", requestError);
          setError("Não foi possível carregar o clima.");
        }
      },
      (locationError) => {
        if (locationError.code === locationError.PERMISSION_DENIED) {
          setError("Permita o acesso à localização para ver o clima.");
        } else {
          setError("Não foi possível obter sua localização.");
        }
      },
      { enableHighAccuracy: false, timeout: 10000 },
    );
  }, []);

  if (error) {
    return <div className="weather-info">{error}</div>;
  }

  if (!weatherData) {
    return <div className="weather-info">Carregando clima...</div>;
  }

  const { current, daily, latitude, longitude, timezone } = weatherData;
  const localTime = new Intl.DateTimeFormat("pt-BR", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);

  return (
    <div className="weather-info">
      <span className="city">
        📍 {latitude.toFixed(2)}, {longitude.toFixed(2)}
      </span>
      <time className="clock" dateTime={now.toISOString()}>
        🕒 {localTime}
      </time>
      <span className="temp">{Math.round(current.temperature_2m)}°C</span>
      <span className="humidity">💧 {current.relative_humidity_2m}%</span>
      <span className="condition">
        {getWeatherDescription(current.weather_code)}
      </span>
      <span className="temp-range">
        ↑{Math.round(daily.temperature_2m_max[0])}° ↓
        {Math.round(daily.temperature_2m_min[0])}°
      </span>
    </div>
  );
}
