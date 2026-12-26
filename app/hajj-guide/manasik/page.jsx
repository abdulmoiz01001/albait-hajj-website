'use client';

import { useEffect, useState } from 'react';
import { Volume2, Square, CheckCircle2, Circle, MapPin } from 'lucide-react';
import GuidePageShell from '../../components/GuidePageShell';
import { manasikDays } from '../../data/hajjGuideData';

const STORAGE_KEY = 'albait-manasik-progress-v1';

export default function ManasikPage() {
  const [completed, setCompleted] = useState({});
  const [speakingId, setSpeakingId] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setCompleted(JSON.parse(saved));
    } catch {
      // Ignore storage errors
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleStep = (dayId, idx) => {
    const key = `${dayId}-${idx}`;
    const next = { ...completed, [key]: !completed[key] };
    setCompleted(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const speakDua = (dayId, arabicText, englishText) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;

    if (speakingId === dayId) {
      synth.cancel();
      setSpeakingId(null);
      return;
    }

    synth.cancel();
    const voices = synth.getVoices();
    const arVoice = voices.find((v) => v.lang?.toLowerCase().startsWith('ar'));
    const utter = new SpeechSynthesisUtterance(arVoice ? arabicText : englishText);
    utter.lang = arVoice ? arVoice.lang : 'en-US';
    if (arVoice) utter.voice = arVoice;
    utter.rate = 0.88;
    utter.onend = () => setSpeakingId(null);
    utter.onerror = () => setSpeakingId(null);
    setSpeakingId(dayId);
    synth.speak(utter);
  };

  const totalSteps = manasikDays.reduce((acc, d) => acc + d.checklist.length, 0);
  const doneSteps = Object.values(completed).filter(Boolean).length;

  return (
    <GuidePageShell
      eyebrow="8–13 Dhul Hijjah"
      title="Step-by-Step Hajj Manasik & Duas"
      subtitle="Follow each day of Hajj clearly with practical checklists, Arabic Duas, English & Urdu meanings, and voice playback."
      activeHref="/hajj-guide/manasik"
    >
      <div className="guide-progress-bar-card">
        <div>
          <strong>Your Hajj Ritual Checklist Progress</strong>
          <small>
            {doneSteps} of {totalSteps} steps checked (saved on this device)
          </small>
        </div>
        <div className="guide-meter">
          <div
            className="guide-meter-fill"
            style={{ width: `${Math.round((doneSteps / totalSteps) * 100)}%` }}
          />
        </div>
      </div>

      <div className="manasik-list">
        {manasikDays.map((day) => (
          <article key={day.id} className="manasik-card">
            <div className="manasik-head">
              <div>
                <span className="tag">{day.dayLabel}</span>
                <h2>{day.title}</h2>
              </div>
              <span className="manasik-location">
                <MapPin size={15} aria-hidden="true" />
                <span>{day.location}</span>
              </span>
            </div>

            <p className="manasik-summary">{day.summary}</p>

            <div className="manasik-grid">
              <div className="manasik-checks">
                <h3>Key Actions</h3>
                {day.checklist.map((step, idx) => {
                  const isDone = Boolean(completed[`${day.id}-${idx}`]);
                  return (
                    <button
                      key={step}
                      type="button"
                      className={`check-row ${isDone ? 'is-done' : ''}`}
                      onClick={() => toggleStep(day.id, idx)}
                    >
                      {isDone ? (
                        <CheckCircle2 size={18} aria-hidden="true" />
                      ) : (
                        <Circle size={18} aria-hidden="true" />
                      )}
                      <span>{step}</span>
                    </button>
                  );
                })}
              </div>

              <div className="dua-box">
                <div className="dua-box-head">
                  <strong>{day.dua.title}</strong>
                  <button
                    type="button"
                    className={`audio-btn ${speakingId === day.id ? 'playing' : ''}`}
                    onClick={() =>
                      speakDua(day.id, day.dua.arabic, day.dua.transliteration)
                    }
                  >
                    {speakingId === day.id ? (
                      <>
                        <Square size={14} aria-hidden="true" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Volume2 size={15} aria-hidden="true" />
                        <span>Listen</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="dua-arabic" lang="ar" dir="rtl">
                  {day.dua.arabic}
                </p>
                <p className="dua-translit">{day.dua.transliteration}</p>
                <p className="dua-en">{day.dua.english}</p>
                <p className="dua-urdu" lang="ur" dir="rtl">
                  {day.dua.urdu}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </GuidePageShell>
  );
}
