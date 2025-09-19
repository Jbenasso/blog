import React, { useState, useEffect } from "react";

export default function WeatherWidget() {
  const [weather, setWeather] = useState({
    location: "Columbia, SC",
    temp: 31,
    condition: "Sunny",
    humidity: 45,
    wind: 10,
  });

  useEffect(() => {
    // Later: fetch real API weather data here
  }, []);

  return (
    <div className="relative z-10 w-full">
      <h2 className="text-3xl font-bold">{weather.temp}°C</h2>
      <p className="text-lg">{weather.location}</p>
      <p className="italic">{weather.condition}</p>
      <div className="flex justify-between text-xs mt-2">
        <span>💧 {weather.humidity}%</span>
        <span>💨 {weather.wind} km/h</span>
      </div>
    </div>
  );
}
