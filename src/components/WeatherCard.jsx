// ------------------------- src/components/WeatherCard.jsx -------------------------
import React from "react";

export default function WeatherCard({ data, onClick }) {
  if (!data) return null;
  return (
    <div className="weather-card" onClick={() => onClick && onClick(data)}>
      <div className="weather-left">
        <div className="temp">{data.temp}°</div>
        <div className="label">{data.weather}</div>
        <div className="mood">Mood: {data.mood}</div>
      </div>
    </div>
  );
}
