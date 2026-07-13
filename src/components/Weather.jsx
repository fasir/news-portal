"use client";

import React, { useState } from "react";

export default function Weather() {
  const [unit, setUnit] = useState("C"); // "C" or "F"

  const weatherDetails = {
    location: "Doha, Qatar",
    condition: "Clear & Sunny",
    tempC: 38,
    tempF: 100,
    humidity: "42%",
    wind: "18 km/h NW",
    uvIndex: "11 (Extreme)",
    lastUpdated: "Just now",
  };

  const forecast = [
    { day: "Sat", tempC: 39, tempF: 102, cond: "Sunny", icon: "sunny" },
    { day: "Sun", tempC: 40, tempF: 104, cond: "Sunny", icon: "sunny" },
    { day: "Mon", tempC: 41, tempF: 106, cond: "Sunny", icon: "sunny" },
    { day: "Tue", tempC: 39, tempF: 102, cond: "Clear", icon: "clear" },
    { day: "Wed", tempC: 38, tempF: 100, cond: "Clear", icon: "clear" },
  ];

  const toggleUnit = (targetUnit) => {
    setUnit(targetUnit);
  };

  const getTempDisplay = (c, f) => {
    return unit === "C" ? `${c}°C` : `${f}°F`;
  };

  return (
    <section id="weather" className="section-wrapper">
      <div className="fabula-section-header">
        <h3 className="fabula-section-title">Doha Weather Dashboard</h3>
        <p className="fabula-section-subtitle">Real-time local forecasts and atmospheric updates for the city of Doha</p>
      </div>

      <div className="weather-dashboard-container">
        {/* Left Side: Current Weather Hero */}
        <div className="weather-panel-card weather-hero-card">
          <div>
            <span className="weather-location-label">{weatherDetails.location}</span>
            <h4 className="weather-condition-text">{weatherDetails.condition}</h4>
            <div className="weather-temp-wrapper">
              <span className="weather-big-temp">
                {unit === "C" ? weatherDetails.tempC : weatherDetails.tempF}
              </span>
              <span className="weather-temp-unit">°{unit}</span>
            </div>
          </div>

          {/* Large Sun Icon with pulse and spin animations */}
          <div className="weather-sun-icon-wrapper">
            <svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="weather-sun-icon">
              <circle cx="12" cy="12" r="5" fill="rgba(245, 158, 11, 0.05)"></circle>
              <path strokeLinecap="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path>
            </svg>
          </div>
        </div>

        {/* Middle Area: Weather Details Panel */}
        <div className="weather-panel-card">
          <div className="weather-detail-item">
            <span className="weather-detail-label">UV Index</span>
            <span className="weather-detail-value">{weatherDetails.uvIndex}</span>
          </div>
          <div className="weather-detail-item">
            <span className="weather-detail-label">Humidity</span>
            <span className="weather-detail-value">{weatherDetails.humidity}</span>
          </div>
          <div className="weather-detail-item">
            <span className="weather-detail-label">Wind Speed</span>
            <span className="weather-detail-value">{weatherDetails.wind}</span>
          </div>
          
          {/* Celsius / Fahrenheit Toggles */}
          <div className="weather-unit-wrapper">
            <span className="weather-toggle-label">Scale:</span>
            <div className="weather-toggle-group">
              <button 
                onClick={() => toggleUnit("C")} 
                className={`weather-toggle-btn ${unit === "C" ? "weather-toggle-btn-active" : ""}`}
                id="weather-unit-c"
              >
                °C
              </button>
              <button 
                onClick={() => toggleUnit("F")} 
                className={`weather-toggle-btn ${unit === "F" ? "weather-toggle-btn-active" : ""}`}
                id="weather-unit-f"
              >
                °F
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: 5-Day Forecast Panel */}
        <div className="weather-panel-card weather-forecast-card">
          <h5 className="weather-forecast-heading">5-DAY FORECAST</h5>
          <div className="weather-forecast-list">
            {forecast.map((fDay, index) => (
              <div 
                key={index} 
                className="weather-forecast-row"
                style={index === forecast.length - 1 ? { borderBottom: "none" } : {}}
              >
                <span className="weather-forecast-day">{fDay.day}</span>
                <span className="weather-forecast-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="5"></circle>
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                  </svg>
                </span>
                <span className="weather-forecast-temp">
                  {getTempDisplay(fDay.tempC, fDay.tempF)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
