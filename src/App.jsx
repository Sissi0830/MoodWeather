// ------------------------- src/App.jsx -------------------------
import React, { useState, useEffect, useRef } from "react";
import { WEEK_DATA } from "./data";
import WeatherCard from "./components/WeatherCard";
import WeekStrip from "./components/WeekStrip";
import MoodLog from "./components/MoodLog";
import RealTime from "./components/RealTime";
import { gsap } from "gsap";

export default function App() {
  // Default day index (Mon = 1 … Sun = 7)
  const todayIndex = new Date().getDay();
  const defaultId = ((todayIndex + 6) % 7) + 1;

  const [selectedId, setSelectedId] = useState(defaultId);
  const selected = WEEK_DATA.find((d) => d.id === selectedId);

  // Video refs for crossfade
  const videoA = useRef(null);
  const videoB = useRef(null);
  const showA = useRef(true);

  const uiWrap = useRef(null);

  // -------------------- Video Transition --------------------
  useEffect(() => {
    const activeVideo = showA.current ? videoA.current : videoB.current;
    const nextVideo = showA.current ? videoB.current : videoA.current;

    if (nextVideo) {
      nextVideo.src = selected.video;

      try {
        nextVideo.currentTime = 0;
      } catch {}

      nextVideo.play().catch(() => {});
      gsap.set(nextVideo, { opacity: 0 });
      gsap.to(nextVideo, { opacity: 1, duration: 1.1, ease: "power2.out" });
    }

    if (activeVideo) {
      gsap.to(activeVideo, { opacity: 0, duration: 1.0, ease: "power2.out" });
    }

    // -------------------- UI floating transition --------------------
    if (uiWrap.current) {
      const tl = gsap.timeline();
      tl.to(uiWrap.current, { y: 10, opacity: 0.0, duration: 0.25 })
        .to(uiWrap.current, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
        });
    }

    showA.current = !showA.current;
  }, [selectedId, selected.video]);

  // Initial video setup
  useEffect(() => {
    if (videoA.current) {
      videoA.current.src = selected.video;
      videoA.current.style.opacity = 1;
      videoA.current.play().catch(() => {});
    }
    if (videoB.current) videoB.current.style.opacity = 0;
  }, []);

  return (
    <div className="app-root">
      {/* Background videos */}
      <div className="bg-video-wrap">
        <video
          ref={videoA}
          className="bg-video"
          autoPlay
          loop
          muted
          playsInline
        />
        <video
          ref={videoB}
          className="bg-video"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="bg-overlay" />
      </div>

      {/* UI */}
      <div className="ui-wrap" ref={uiWrap} style={{ color: selected.primary }}>
        <header className="top-bar">
          <div className="location">Sissi's Mood Weather · {selected.day}</div>
        </header>

        <main className="main-grid">
          {/* -------- Left Panel -------- */}
          <aside className="left-panel">
            <div className="brand">WeatherWise</div>

            {/* Weather card */}
            <div className="status-box">
              <WeatherCard data={selected} />
            </div>

            {/* Simple location/mood label */}
            <div className="location-button">
              {selected.day} – Mood: {selected.mood}
            </div>
          </aside>

          {/* -------- Center Panel -------- */}
          <section className="center-panel">
            <div className="big-temp">{selected.temp}°</div>
            <div className="big-weather">{selected.weather}</div>

            <WeekStrip
              days={WEEK_DATA}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          </section>

          {/* -------- Right Panel -------- */}
          <aside className="right-panel">
            <div className="description">
              With real time data and advanced technology...
            </div>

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
          <div>Made with ❤️ • MoodWeather</div>
        </footer>
      </div>
    </div>
  );
}
