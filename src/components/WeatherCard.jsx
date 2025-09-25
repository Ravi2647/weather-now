export default function WeatherCard({ weather, city }) {
    if (!weather) return null;
    return (
      <div>
        <h2>Weather in {city}</h2>
        <p>Temperature: {weather.temperature}°C</p>
        <p>Wind Speed: {weather.windspeed} km/h</p>
        <p>Weather Code: {weather.weathercode}</p>
      </div>
    );
  }
  