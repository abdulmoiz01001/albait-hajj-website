'use client';

import { useEffect, useState } from 'react';
import { Clock, Sun, ThermometerSun, RefreshCw, Droplets } from 'lucide-react';
import GuidePageShell from '../../components/GuidePageShell';

const CITIES = [
  { id: 'makkah', label: 'Makkah (Al-Masjid al-Haram)', apiCity: 'Makkah', lat: 21.4225, lng: 39.8262 },
  { id: 'madinah', label: 'Madinah (Al-Masjid an-Nabawi)', apiCity: 'Madinah', lat: 24.4672, lng: 39.6112 },
];

const PRAYER_KEYS = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

function formatSaudiClock() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Riyadh',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(new Date());
}

function getHeatAdvisory(tempC) {
  if (tempC == null) return { level: 'General Tip', note: 'Carry water and a UV umbrella during daytime walks.' };
  if (tempC >= 40) return { level: 'Extreme Heat Warning', note: 'Avoid walking uncovered between 11:00 AM and 3:30 PM. Drink ORS and use a UV umbrella.' };
  if (tempC >= 33) return { level: 'High Heat Advisory', note: 'Stay hydrated, wear breathable cotton, and schedule walks near Fajr/Maghrib.' };
  return { level: 'Moderate Conditions', note: 'Comfortable walking weather; keep water handy for Tawaf and courtyards.' };
}

export default function PrayerTimesPage() {
  const [cityId, setCityId] = useState('makkah');
  const [saudiTime, setSaudiTime] = useState('');
  const [data, setData] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const city = CITIES.find((c) => c.id === cityId) || CITIES[0];

  useEffect(() => {
    setSaudiTime(formatSaudiClock());
    const id = setInterval(() => setSaudiTime(formatSaudiClock()), 1000);
    return () => clearInterval(id);
  }, []);

  const loadLiveInfo = async (targetCity) => {
    setLoading(true);
    setError('');
    try {
      const [prayerRes, weatherRes] = await Promise.all([
        fetch(
          `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(
            targetCity.apiCity
          )}&country=Saudi%20Arabia&method=4`
        ),
        fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${targetCity.lat}&longitude=${targetCity.lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature&timezone=Asia%2FRiyadh`
        ),
      ]);

      if (!prayerRes.ok) throw new Error('Unable to fetch prayer times');
      const prayerJson = await prayerRes.json();
      setData(prayerJson?.data || null);

      if (weatherRes.ok) {
        const weatherJson = await weatherRes.json();
        setWeather(weatherJson?.current || null);
      }
    } catch {
      setError('Could not reach live servers right now. Check your connection and tap Refresh.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLiveInfo(city);
  }, [city]);

  const advisory = getHeatAdvisory(weather?.temperature_2m);

  return (
    <GuidePageShell
      eyebrow="Haramain Live Schedule"
      title="Makkah & Madinah Prayer Times & Heat Alert"
      subtitle="Live Umm Al-Qura Salah timings, Hijri calendar date, and real-time weather advisory for safe walking to the Haramain."
      activeHref="/hajj-guide/prayer-times"
    >
      <div className="prayer-toolbar">
        <div className="city-switch" role="tablist" aria-label="Select holy city">
          {CITIES.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={cityId === c.id}
              className={`map-chip ${cityId === c.id ? 'active' : ''}`}
              onClick={() => setCityId(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="saudi-clock-box">
          <Clock size={16} aria-hidden="true" />
          <span>Saudi Time: <b>{saudiTime || 'Loading...'}</b></span>
          <button
            type="button"
            className="refresh-icon-btn"
            onClick={() => loadLiveInfo(city)}
            aria-label="Refresh prayer times and weather"
          >
            <RefreshCw size={15} className={loading ? 'is-spinning' : ''} />
          </button>
        </div>
      </div>

      {error && <div className="guide-alert">{error}</div>}

      <div className="prayer-layout">
        <div className="guide-panel">
          <div className="prayer-panel-head">
            <div>
              <h2 className="guide-panel-title">{city.label}</h2>
              {data?.date && (
                <p className="prayer-date-line">
                  {data.date.hijri.day} {data.date.hijri.month.en} {data.date.hijri.year} AH ·{' '}
                  {data.date.readable}
                </p>
              )}
            </div>
            <span className="tag">Umm Al-Qura Method</span>
          </div>

          <div className="prayer-grid">
            {PRAYER_KEYS.map((key) => (
              <div key={key} className="prayer-card">
                <small>{key}</small>
                <strong>{loading ? '...' : data?.timings?.[key] || '--:--'}</strong>
              </div>
            ))}
          </div>
        </div>

        <aside className="guide-panel weather-panel">
          <h2 className="guide-panel-title">Live Weather &amp; Heat Advisory</h2>
          <div className="weather-stats">
            <div className="weather-stat">
              <ThermometerSun size={22} aria-hidden="true" />
              <div>
                <small>Temperature</small>
                <strong>
                  {weather?.temperature_2m != null ? `${Math.round(weather.temperature_2m)}°C` : '--'}
                </strong>
              </div>
            </div>
            <div className="weather-stat">
              <Sun size={22} aria-hidden="true" />
              <div>
                <small>Feels Like</small>
                <strong>
                  {weather?.apparent_temperature != null
                    ? `${Math.round(weather.apparent_temperature)}°C`
                    : '--'}
                </strong>
              </div>
            </div>
            <div className="weather-stat">
              <Droplets size={22} aria-hidden="true" />
              <div>
                <small>Humidity</small>
                <strong>
                  {weather?.relative_humidity_2m != null
                    ? `${weather.relative_humidity_2m}%`
                    : '--'}
                </strong>
              </div>
            </div>
          </div>

          <div className="heat-advisory-box">
            <strong>{advisory.level}</strong>
            <p>{advisory.note}</p>
          </div>
        </aside>
      </div>
    </GuidePageShell>
  );
}
