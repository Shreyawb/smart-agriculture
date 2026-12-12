import React, { useEffect, useState } from "react";
import "./weathermonitoring.css";

function WeatherMonitoring() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedDay, setSelectedDay] = useState(0);

  const [city, setcity] = useState("Sylhet");
  const [searchCity, setSearchCity] = useState("Sylhet");
  const [locationName, setLocationName] = useState("Sylhet, Bangladesh");

  useEffect(() => {
  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError("");

      // Find location coordinates
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

      const geoResponse = await fetch(geoUrl);
      const geoData = await geoResponse.json();

      if (!geoResponse.ok || !geoData.results?.length) {
        throw new Error("Location not found. Please enter a valid city.");
      }

      const place = geoData.results[0];

      setLocationName(`${place.name}, ${place.country}`);

      const latitude = place.latitude;
      const longitude = place.longitude;

      // Fetch weather information
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
        `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max` +
        `&timezone=auto&forecast_days=7`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Weather data could not be loaded.");
      }

      const data = await response.json();

      if (!data.current || !data.daily) {
        throw new Error("Invalid weather data received.");
      }

      setWeather(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchWeather();
}, [city]);

  // Weather condition
  const getWeatherInfo = (code) => {
    if (code === 0) return { icon: "☀️", text: "Clear Sky" };
    if ([1, 2].includes(code))
      return { icon: "🌤️", text: "Partly Cloudy" };
    if (code === 3)
      return { icon: "☁️", text: "Overcast" };
    if ([45, 48].includes(code))
      return { icon: "🌫️", text: "Foggy" };
    if ([51, 53, 55, 56, 57].includes(code))
      return { icon: "🌦️", text: "Drizzle" };
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code))
      return { icon: "🌧️", text: "Rainy" };
    if ([71, 73, 75, 77, 85, 86].includes(code))
      return { icon: "❄️", text: "Snowfall" };
    if ([95, 96, 99].includes(code))
      return { icon: "⛈️", text: "Thunderstorm" };

    return { icon: "🌤️", text: "Variable Weather" };
  };

  // Loading
  if (loading) {
    return (
      <div className="weather-page">
        <h2>Weather Monitoring</h2>
        <p>Loading live weather information...</p>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="weather-page">
        <h2>Weather Monitoring</h2>
        <div className="advice-box">
          <h3>Unable to Load Weather Data</h3>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const current = weather.current;
  const daily = weather.daily;

  const todayInfo = getWeatherInfo(current.weather_code);

  const forecast = daily.time.map((date, index) => ({
    date,
    day:
      index === 0
        ? "Today"
        : new Date(date + "T12:00:00").toLocaleDateString(
            "en-US",
            { weekday: "long" }
          ),
    icon: getWeatherInfo(daily.weather_code[index]).icon,
    condition: getWeatherInfo(daily.weather_code[index]).text,
    high: daily.temperature_2m_max[index],
    low: daily.temperature_2m_min[index],
    rain: daily.precipitation_probability_max[index],
    rainfall: daily.precipitation_sum[index],
  }));

  const weatherDetails = [
    {
      icon: "🌡️",
      title: "Temperature",
      value: `${current.temperature_2m}°C`,
      status: "Current temperature",
    },
    {
      icon: "💧",
      title: "Humidity",
      value: `${current.relative_humidity_2m}%`,
      status: "Air humidity",
    },
    {
      icon: "🌧️",
      title: "Rainfall",
      value: `${current.precipitation} mm`,
      status: "Current precipitation",
    },
    {
      icon: "💨",
      title: "Wind Speed",
      value: `${current.wind_speed_10m} km/h`,
      status: "Current wind speed",
    },
  ];

  const selectedForecast = forecast[selectedDay];

  return (
    <div className="weather-page">

      {/* Heading */}
      <div className="weather-heading">
        <div>
          <h2>Weather Monitoring</h2>
          <p>Live weather information for smart farming</p>
        </div>

        <div className="weather-location">
          📍 {locationName}
        </div>
      </div>
      {/* Location Search */}
<form
  className="weather-search"
  onSubmit= {(e) => {
    e.preventDefault();

    if (searchCity.trim()) {
      setCity(searchCity.trim());
      setSelectedDay(0);
    }
  }}
>
  <input
    type="text"
    placeholder="Enter city or area name..."
    value={searchCity}
    onChange={(e) => setSearchCity(e.target.value)}
  />

  <button type="submit">
    Search
  </button>
</form>
      {/* Current Weather */}
      <div className="current-weather">
        <div className="current-left">
          <span className="weather-label">
            LIVE CURRENT WEATHER
          </span>

          <h1>{current.temperature_2m}°C</h1>

          <h3>
            {todayInfo.text} {todayInfo.icon}
          </h3>

          <p>locationName</p>

          <p>
            Feels like {current.apparent_temperature}°C
          </p>
        </div>

        <div className="current-right">
          <span>{todayInfo.icon}</span>
          <p>Live Weather Update</p>
        </div>
      </div>

      {/* Weather Information */}
      <h3 className="section-title">
        Live Weather Information
      </h3>

      <div className="weather-cards">
        {weatherDetails.map((item, index) => (
          <div className="weather-card" key={index}>
            <div className="weather-icon">
              {item.icon}
            </div>

            <p>{item.title}</p>
            <h2>{item.value}</h2>
            <span>{item.status}</span>
          </div>
        ))}
      </div>

      {/* Forecast */}
      <div className="forecast-section">
        <h3 className="section-title">
          7 Days Weather Forecast
        </h3>

        <div className="forecast-cards">
          {forecast.map((item, index) => (
            <div
              className={`forecast-card ${
                selectedDay === index
                  ? "active-forecast"
                  : ""
              }`}
              key={item.date}
              onClick={() => setSelectedDay(index)}
            >
              <h4>{item.day}</h4>

              <span className="forecast-icon">
                {item.icon}
              </span>

              <h3>{Math.round(item.high)}°</h3>
              <p>{Math.round(item.low)}°</p>

              <small>
                🌧️ {item.rain ?? 0}%
              </small>
            </div>
          ))}
        </div>

        <div className="selected-forecast">
          <strong>{selectedForecast.day}:</strong>
          {" "}{selectedForecast.condition}
          {" | "}
          Temperature: {selectedForecast.high}°C /
          {selectedForecast.low}°C
          {" | "}
          Rain: {selectedForecast.rain ?? 0}%
          {" | "}
          Rainfall: {selectedForecast.rainfall} mm
        </div>
      </div>

      {/* Farming Advice */}
      <div className="weather-bottom">

        <div className="advice-box">
          <h3>🌱 Agricultural Recommendations</h3>

          <div className="advice-item">
            <span>💧</span>
            <div>
              <h4>Irrigation Advice</h4>
              <p>
                {selectedForecast.rain >= 60
                  ? "High rain probability. Check soil moisture before irrigation."
                  : "Check soil moisture regularly and irrigate when necessary."}
              </p>
            </div>
          </div>

          <div className="advice-item">
            <span>🌾</span>
            <div>
              <h4>Crop Protection</h4>
              <p>
                {selectedForecast.rain >= 70
                  ? "Rain is likely. Monitor crops and ensure proper drainage."
                  : "Monitor crop conditions and follow weather updates."}
              </p>
            </div>
          </div>

          <div className="advice-item">
            <span>☀️</span>
            <div>
              <h4>Farming Activity</h4>
              <p>
                Plan farming activities according to the selected day's forecast.
              </p>
            </div>
          </div>
        </div>

        {/* Weather Alerts */}
        <div className="alert-box">
          <h3>🔔 Weather Alerts</h3>

          {forecast.some(
            (item) => item.rain >= 80
          ) ? (
            <div className="alert-item">
              <span className="alert-dot yellow-dot"></span>
              <div>
                <h4>Heavy Rain Possibility</h4>
                <p>
                  High rainfall probability is forecast
                  on at least one of the next 7 days.
                </p>
              </div>
            </div>
          ) : (
            <div className="alert-item">
              <span className="alert-dot green-dot"></span>
              <div>
                <h4>Weather Monitoring Active</h4>
                <p>
                  No high rainfall probability alert
                  in the 7-day forecast.
                </p>
              </div>
            </div>
          )}

          <div className="alert-item">
            <span className="alert-dot green-dot"></span>
            <div>
              <h4>Live Data Connected</h4>
              <p>
                Weather information received from Open-Meteo.
              </p>
            </div>
          </div>
        </div>

      </div>

      <p className="demo-note">
        Live weather data powered by Open-Meteo.
        Forecast information may change.
      </p>

    </div>
  );
}

export default WeatherMonitoring;