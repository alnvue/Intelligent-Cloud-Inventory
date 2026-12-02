import { useEffect, useState } from "react";
import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSnow, CloudSun, MapPin, Sun, Wind } from "lucide-react";
import { describeWeather, useClock, useWeather } from "./hooks";
import { CountUp } from "./fx";

const backgrounds = ["/backgrounds/1.jpg", "/backgrounds/2.jpg", "/backgrounds/3.jpg"];
const weatherIcons = { sun: Sun, partly: CloudSun, cloud: Cloud, fog: CloudFog, rain: CloudRain, snow: CloudSnow, storm: CloudLightning };

type Props = { healthyPct: number; units: number; sold: number };

export default function Hero({ healthyPct, units, sold }: Props) {
  const now = useClock();
  const { weather, error } = useWeather();
  const [slide, setSlide] = useState(0);

  // next photo every 9 seconds
  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % backgrounds.length), 9000);
    return () => clearInterval(id);
  }, []);

  const info = weather ? describeWeather(weather.code) : null;
  const WeatherIcon = info ? weatherIcons[info.kind] : Cloud;
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <section className="hero span-4">
      {backgrounds.map((src, i) => (
        <div key={src} className={i === slide ? "hero-bg show" : "hero-bg"} style={{ backgroundImage: `url(${src})` }} />
      ))}
      <div className="hero-clouds"><span /><span /><span /></div>
      <div className="hero-tint" />

      <div className="hero-content">
        <div className="hero-left">
          <p className="eyebrow">{greeting}</p>
          <h2 className="hero-time">
            {now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
            <small>{String(now.getSeconds()).padStart(2, "0")}</small>
          </h2>
          <p className="hero-date">{now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}</p>

          <div className="weather">
            <WeatherIcon size={28} />
            {weather && info ? (
              <div>
                <b>{weather.tempF}°F · {info.label}</b>
                <p><MapPin size={12} /> {weather.city} · <Wind size={12} /> {weather.windMph} mph</p>
              </div>
            ) : (
              <div><b>{error || "Getting weather…"}</b></div>
            )}
          </div>
        </div>

        <div className="hero-stats">
          <div><span>Units on hand</span><b><CountUp value={units} /></b></div>
          <div><span>Sold · last 4 weeks</span><b><CountUp value={sold} /></b></div>
        </div>

        <HudRing pct={healthyPct} />
      </div>

      <div className="hero-dots">
        {backgrounds.map((src, i) => (
          <button key={src} className={i === slide ? "active" : ""} onClick={() => setSlide(i)} aria-label={`Background ${i + 1}`} />
        ))}
      </div>
    </section>
  );
}

function HudRing({ pct }: { pct: number }) {
  const r = 70;
  const circumference = 2 * Math.PI * r;
  return (
    <div className="hud-ring">
      <svg viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="92" className="ring-outer" />
        <circle cx="100" cy="100" r="82" className="ring-dash spin-slow" />
        <circle cx="100" cy="100" r={r} className="ring-track" />
        <circle cx="100" cy="100" r={r} className="ring-value"
          strokeDasharray={circumference} style={{ strokeDashoffset: circumference * (1 - pct / 100) }} />
        <circle cx="100" cy="100" r="56" className="ring-dash spin-reverse" />
      </svg>
      <div className="hud-center"><b><CountUp value={pct} />%</b><span>stock healthy</span></div>
    </div>
  );
}