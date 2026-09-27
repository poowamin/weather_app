import "./App.css";

import { useState, useEffect } from "react";

function App() {
  const [city, setCity] = useState("New York");
  const [searchCity, setSearchCity] = useState("New York");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  useEffect(() => {
    const fetchWeather = async () => {
      if (!searchCity.trim()) {
        setError("Please enter a city name");
        return;
      }

      setLoading(true);
      setError("");
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${API_KEY}&units=metric`,
        );
        if (!response.ok) {
          throw new Error("City not found");
        }
        const data = await response.json();
        setWeather(data);
      } catch (err) {
        setError(err.message || "Error fetching weather data");
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [searchCity, API_KEY]);

  const handleSearch = () => {
    setSearchCity(city);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <main className="weather-app">
      <h1 className="page-heading">Weather Today</h1>
      <p className="page-subtitle">A simple look at the weather in your city.</p>

      <section className="weather-card" aria-label="City weather search">
        <div className="search-row">
          <input
            className="city-input"
            type="text"
            placeholder="Enter a city"
            aria-label="City name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button className="search-button" onClick={handleSearch}>Search</button>
        </div>
        {loading && <p className="status-message" role="status">Loading weather...</p>}
        {error && <p className="status-message error-message" role="alert">{error}</p>}
        {weather && (
          <section className="weather-result" aria-live="polite">
            <h2 className="city-name">{weather.name}</h2>
            <p className="temperature">{Math.round(weather.main.temp)}°C</p>
            <p className="weather-description">{weather.weather[0].description}</p>
          </section>
        )}
      </section>
    </main>
  );
}

export default App;
