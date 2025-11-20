// ------------------------- src/components/MoodLog.jsx -------------------------
import React, { useState, useEffect } from "react";

export default function MoodLog({ dayId }) {
  const storageKey = `moodlog_day_${dayId}`;
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored) setText(stored);
    setSaved(false);
  }, [dayId]);

  function save() {
    localStorage.setItem(storageKey, text);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  }

  return (
    <div className="mood-log">
      <h3 style={{ marginTop: 0 }}>Write what happened today that caused this mood...</h3>
      <textarea placeholder="Write what happened today..." value={text} onChange={(e) => setText(e.target.value)} />
      <div className="mood-actions" style={{ marginTop: 10 }}>
        <button onClick={save}>Save</button>
        {saved && <span className="saved-badge">Saved</span>}
      </div>
    </div>
  );
}
