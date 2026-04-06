import React, { useState, useEffect } from "react";
const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    if (!API_KEY) {
      setError("API key missing. Check your .env file.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("City not found");
        } else {
          throw new Error("Something went wrong");
        }
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message || "Error fetching weather");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchWeather();
    }
  };

  const getBackground = () => {
    if (!weather) return "linear-gradient(135deg, #3b82f6, #38bdf8)";
    const t = weather.main.temp;
    if (t <= 15) return "";
    if (t <= 30) return " #22c55e";
    return "linear-gradient(135deg, #f97316, #ef4444)";
  };

  return (
    <div
      style={{
        background: getBackground(),
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "16px",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        transition: "background 0.4s ease",
         minHeight: "100vh",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "rgba(29, 31, 32, 0.95)",
          borderRadius: "20px",
          padding: "20px",
          boxShadow: "0 20px 40px rgba(15,23,42,0.8)",
          border: "1px solid rgba(148,163,184,0.6)",
          color: "#e5e7eb",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "22px",
            marginBottom: "10px",
          }}
        >
          🌤️ ThermoX  
        </h1>
        <p
          style={{
            textAlign: "center",
            fontSize: "12px",
            color: "#9ca3af",
            marginBottom: "16px",
          }}
        >
          <h3>Search any city to see live temperature, humidity and wind speed.</h3>
        </p>

        <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              flex: 1,
              padding: "8px 12px",
              borderRadius: "10px",
              border: "1px solid #4b5563",
              outline: "none",
              fontSize: "14px",
              background: "#020617",
              color: "#e5e7eb",
            }}
          />
          <button
            onClick={fetchWeather}
            style={{
              padding: "10px 16px",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "14px",
              background:
                "linear-gradient(135deg, #38bdf8, #0ea5e9)",
              color: "#fdfdfdff",
            }}
          >
            Search
          </button>
        </div>

        {loading && (
          <p style={{ textAlign: "center", fontSize: "13px" }}>Loading...</p>
        )}

        {error && (
          <p
            style={{
              textAlign: "center",
              fontSize: "13px",
              color: "#f97316",
              marginBottom: "8px",
            }}
          >
            {error}
          </p>
        )}

        {weather && (
          <div style={{ textAlign: "center", marginTop: "12px" }}>
            <h2 style={{ fontSize: "18px", marginBottom: "4px" }}>
              {weather.name}, {weather.sys.country}
            </h2>
            <p style={{ fontSize: "40px", margin: "4px 0" }}>
              {Math.round(weather.main.temp)}°C
            </p>
            <p
              style={{
                fontSize: "14px",
                margin: "4px 0",
                color: "#cbd5f5",
              }}
            >
              {weather.weather[0].main} — {weather.weather[0].description}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                marginTop: "12px",
                fontSize: "13px",
              }}
            >
              <div>
                <strong>Feels like</strong>
                <br />
                {Math.round(weather.main.feels_like)}°C
              </div>
              <div>
                <strong>Humidity</strong>
                <br />
                {weather.main.humidity}%
              </div>
              <div>
                <strong>Wind</strong>
                <br />
                {weather.wind.speed} m/s
              </div>
            </div>
          </div>
        )}

        {!weather && !loading && !error && (
          <p
            style={{
              textAlign: "center",
              fontSize: "12px",
              color: "#9ca3af",
              marginTop: "8px",
            }}
          >
            Start by searching a city above 
          </p>
        )}
      </div>
    </div>
  );
}

export default App;