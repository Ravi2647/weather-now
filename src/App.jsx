import { useState } from "react";
import WeatherForm from "./components/WeatherForm";
import WeatherCard from "./components/WeatherCard";
import { getCoordinates, getWeather } from "./api/weatherApi";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  const handleSearch = async (cityName) => {
    setError("");
    setWeather(null);
    setCity(cityName);

    try {
      const { lat, lon } = await getCoordinates(cityName);
      const weatherData = await getWeather(lat, lon);
      setWeather(weatherData);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Weather Now</h1>
      <WeatherForm onSearch={handleSearch} />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <WeatherCard weather={weather} city={city} />
    </div>
  );
}
