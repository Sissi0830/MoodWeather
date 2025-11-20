// ------------------------- src/components/WeekStrip.jsx -------------------------
import React from "react";

export default function WeekStrip({ days = [], selectedId, onSelect }) {
  return (
    <div className="week-strip">
      {days.map((d) => (
        <div
          key={d.id}
          className={`week-item ${selectedId === d.id ? "active" : ""}`}
          onClick={() => onSelect(d.id)}
        >
          <div className="day-name">{d.day.slice(0, 3)}</div>
          <div className="day-temp">{d.temp}°</div>
        </div>
      ))}
    </div>
  );
}
