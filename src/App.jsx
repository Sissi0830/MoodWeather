// ------------------------- src/App.jsx -------------------------
// ------------------------- src/App.jsx -------------------------
import React, { useState, useEffect, useRef } from "react";
import { WEEK_DATA } from "./data";
import WeatherCard from "./components/WeatherCard";
import WeekStrip from "./components/WeekStrip";
import MoodLog from "./components/MoodLog";
import RealTime from "./components/RealTime";
import { gsap } from "gsap";

export default function App() {
  // default: today
  const todayIndex = new Date().getDay(); // 0 Sun .. 6 Sat
  const defaultId = ((todayIndex + 6) % 7) + 1; // 1..7 where 1=Mon

  const [selectedId, setSelectedId] = useState(defaultId);
  const selected = WEEK_DATA.find((d) => d.id === selectedId);

  const uiWrap = useRef(null);

  // Animate UI when day changes
  useEffect(() => {
    if (uiWrap.current) {
      const tl = gsap.timeline();
      tl.to(uiWrap.current, { y: 10, opacity: 0, duration: 0.25, ease: "power1.in" })
        .to(uiWrap.current, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
    }
  }, [selectedId]);

  return (
    <div className="app-root">
      {/* Background video — now single source, no dark mode */}
      <div className="bg-video-wrap">
        <video
          key={selected.day.toLowerCase()}
          className="bg-video"
          autoPlay
          loop
          muted
          playsInline
          src={`/videos/${selected.day.toLowerCase()}.webm`}
        />
        <div className="bg-overlay" />
      </div>

      <div className="ui-wrap" ref={uiWrap} style={{ color: selected.primary }}>
        <header className="top-bar">
          <div className="location">Sissi's Mood Weather · {selected.day}</div>
        </header>

        <main className="main-grid">
          {/* Left */}
          <aside className="left-panel">
            <div className="brand">WeatherWise</div>

            <div className="status-box">
              <WeatherCard data={selected} />
            </div>

            <div className="location-button">
              {selected.day} - Mood: {selected.mood}
            </div>
          </aside>

          {/* Center */}
          <section className="center-panel">
            <div className="big-temp">{selected.temp}°</div>
            <div className="big-weather">{selected.weather}</div>

            <WeekStrip days={WEEK_DATA} selectedId={selectedId} onSelect={setSelectedId} />
          </section>

          {/* Right */}
          <aside className="right-panel">
            <div className="description">With real-time data and advanced technology...</div>

            <div className="real-time-box">
              <RealTime />
            </div>

            <div className="mood-log-wrap">
              <h3>Today's Mood Log</h3>
              <MoodLog dayId={selectedId} />
            </div>
          </aside>
        </main>

        <footer className="footer-bar">
          <div>Made by Sissi Lin • MoodWeather</div>
        </footer>
      </div>
    </div>
  );
}
