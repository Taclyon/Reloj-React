import { useState, useEffect } from "react";
import "./Reloj.css";

const timeZones = [
  { label: "🌎 México", value: "America/Mexico_City" },
  { label: "🇧🇷 Brasil", value: "America/Sao_Paulo" },
  { label: "🇪🇸 España", value: "Europe/Madrid" },
  { label: "🇺🇸 Nueva York", value: "America/New_York" },
  { label: "🇯🇵 Japón", value: "Asia/Tokyo" },
];

function Reloj() {
  const [time, setTime] = useState(new Date());
  const [zone, setZone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const formatTime = (date) => {
    return new Intl.DateTimeFormat("es-ES", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(date);
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat("es-ES", {
      timeZone: zone,
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  };

  return (
    <div className="app">
      <div className="clock-card">
        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Claro" : "🌙 Oscuro"}
        </button>

        <select
          className="timezone-select"
          value={zone}
          onChange={(e) => setZone(e.target.value)}
        >
          {timeZones.map((tz) => (
            <option key={tz.value} value={tz.value}>
              {tz.label}
            </option>
          ))}
        </select>

        <h2 className="date">{formatDate(time)}</h2>
        <h1 className="time">{formatTime(time)}</h1>
      </div>
    </div>
  );
}

export default Reloj;