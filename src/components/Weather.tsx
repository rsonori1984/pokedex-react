import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherService";
import "./Weather.scss";
export default function Weather() {
  const [weatherData, setWeatherData] = useState<any>(null);
  const fetchWeather = async () => {
    try {
      const position = await new Promise<GeolocationPosition>(
        (resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        },
      );
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      const data = await getWeather(latitude, longitude);
      setWeatherData(data);
      console.log(data);
    } catch (error) {
      console.error("Erro ao buscar o clima:", error);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <div>
      {weatherData && (
        <div className="weather-info">
          <span className="city">
            📍{weatherData.location.name} - {weatherData.location.region}
          </span>
          <span className="temp">
            | Média:
            {weatherData.forecast.forecastday[0].day.avgtemp_c}°C
          </span>
          <span className="humidity">
            | 💧: {weatherData.forecast.forecastday[0].day.avghumidity}%
          </span>
          <span className="condition">
            |
            <img
              className="icon"
              src={weatherData.forecast.forecastday[0].day.condition.icon}
              alt="Ícone do clima"
            />
          </span>
          <span className="temp-range">
            ↑{weatherData.forecast.forecastday[0].day.maxtemp_c}°
            ↓{weatherData.forecast.forecastday[0].day.mintemp_c}°
          </span>
        </div>
      )}
      {/* <button onClick={fetchWeather}>Buscar Clima</button> */}
    </div>
  );
}
