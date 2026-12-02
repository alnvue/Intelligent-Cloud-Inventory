import { useEffect, useState } from "react";

// Ticks every second
export function useClock() {
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(id);
    }, []);
    return now;
}

export type Weather = { city: string; tempF: number; windMph: number; code: number };
// ASks the browser for location, then gets weather (Open-Meteo) and city name (BigDataCloud). Both free, no key. :)
export function useWeather() {
    const [weather, setWeather] = useState<Weather | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!("geolocation" in navigator)) {
            setError("Location not supported");
            return;
        }
        navigator.geolocation.getCurrentPosition(
            async ({ coords }) => {
                try {
                    const lat = coords.latitude;
                    const lon = coords.longitude;
                    const [wRes, cRes] = await Promise.all([
                        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph`),
                        fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`),
                    ]);
                const w = await wRes.json();
          const c = await cRes.json();
          setWeather({
            city: c.city || c.locality || c.principalSubdivision || "Your area",
            tempF: Math.round(w.current.temperature_2m),
            windMph: Math.round(w.current.wind_speed_10m),
            code: w.current.weather_code,
          });
        } catch {
          setError("Weather unavailable");
        }
      },
      () => setError("Allow location to see weather"),
      { timeout: 10000 },
    );
  }, []);

  return { weather, error };
}

export type WeatherKind = "sun" | "partly" | "cloud" | "fog" | "rain" | "snow" | "storm";

// Open-Meteo weather codes -> words
export function describeWeather(code: number): { label: string; kind: WeatherKind } {
  if (code === 0) return { label: "Clear", kind: "sun" };
  if (code <= 2) return { label: "Partly cloudy", kind: "partly" };
  if (code === 3) return { label: "Overcast", kind: "cloud" };
  if (code <= 48) return { label: "Fog", kind: "fog" };
  if (code <= 67 || (code >= 80 && code <= 82)) return { label: "Rain", kind: "rain" };
  if (code <= 77 || code === 85 || code === 86) return { label: "Snow", kind: "snow" };
  return { label: "Thunderstorm", kind: "storm" };
}

// Animates a number from 0 up to the target
export function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));   // ease-out
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return value;
}