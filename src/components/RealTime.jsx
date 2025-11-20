import { useState, useEffect } from "react";

export default function RealTime() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString());
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="real-time glass">
      <h3 style={{ margin: 0 }}>Real Time</h3>
      <p style={{ fontSize: 20, marginTop: 6 }}>{time}</p>
    </div>
  );
}
