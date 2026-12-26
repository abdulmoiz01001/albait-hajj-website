'use client';

import { useState } from 'react';
import { Volume2, Maximize2, X, CheckCircle2, Ban } from 'lucide-react';
import GuidePageShell from '../../components/GuidePageShell';
import {
  arabicPhrases,
  hotelArabicDirectory,
  ihramRules,
  nusukSteps,
} from '../../data/hajjGuideData';

export default function NusukArabicPage() {
  const [expandedPhrase, setExpandedPhrase] = useState(null);

  const speakArabic = (arabicText, translit) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const voices = synth.getVoices();
    const arVoice = voices.find((v) => v.lang?.toLowerCase().startsWith('ar'));
    const utter = new SpeechSynthesisUtterance(arVoice ? arabicText : translit);
    utter.lang = arVoice ? arVoice.lang : 'en-US';
    if (arVoice) utter.voice = arVoice;
    utter.rate = 0.88;
    synth.speak(utter);
  };

  return (
    <GuidePageShell
      eyebrow="Ground Communication & Permits"
      title="Nusuk Rawdah Guide & Arabic Taxi Helper"
      subtitle="Step-by-step Nusuk permit reminders, Ihram rules, Arabic hotel cards, and tap-to-show Arabic phrases for drivers and Haram gates."
      activeHref="/hajj-guide/nusuk-arabic"
    >
      <div className="guide-panel">
        <h2 className="guide-panel-title">Nusuk App &amp; Riyad ul-Jannah (Rawdah) Steps</h2>
        <div className="nusuk-grid">
          {nusukSteps.map((s) => (
            <div key={s.step} className="nusuk-card">
              <span className="tag">STEP {s.step}</span>
              <h3>{s.title}</h3>
              <p>{s.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="guide-panel">
        <h2 className="guide-panel-title">Tap-to-Show Arabic Taxi &amp; Haram Phrases</h2>
        <div className="phrase-grid">
          {arabicPhrases.map((p) => (
            <article key={p.english} className="phrase-card">
              <span className="tag">{p.category}</span>
              <p className="phrase-en">{p.english}</p>
              <p className="phrase-ar" lang="ar" dir="rtl">
                {p.arabic}
              </p>
              <small className="phrase-tr">{p.transliteration}</small>
              <small className="phrase-ur" lang="ur" dir="rtl">
                {p.urdu}
              </small>
              <div className="phrase-actions">
                <button
                  type="button"
                  className="map-back-btn"
                  onClick={() => speakArabic(p.arabic, p.transliteration)}
                >
                  <Volume2 size={14} aria-hidden="true" />
                  <span>Speak</span>
                </button>
                <button
                  type="button"
                  className="map-back-btn"
                  onClick={() => setExpandedPhrase(p)}
                >
                  <Maximize2 size={14} aria-hidden="true" />
                  <span>Show Big</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="guide-panel">
        <h2 className="guide-panel-title">Arabic Hotel Addresses (Show to Taxi Drivers)</h2>
        <div className="hotel-ar-grid">
          {hotelArabicDirectory.map((h) => (
            <div key={h.name} className="hotel-ar-card">
              <span className="tag">{h.city}</span>
              <h3>{h.name}</h3>
              <p className="phrase-ar" lang="ar" dir="rtl">
                {h.arabicName}
              </p>
              <p className="hotel-ar-addr" lang="ar" dir="rtl">
                {h.arabicAddress}
              </p>
              <small>{h.landmark}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="ihram-grid">
        <div className="guide-panel ihram-panel--ok">
          <h2 className="guide-panel-title">
            <CheckCircle2 size={18} aria-hidden="true" /> Allowed in Ihram
          </h2>
          <ul className="ihram-list">
            {ihramRules.allowed.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="guide-panel ihram-panel--avoid">
          <h2 className="guide-panel-title">
            <Ban size={18} aria-hidden="true" /> Avoid While in Ihram
          </h2>
          <ul className="ihram-list">
            {ihramRules.avoid.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {expandedPhrase && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setExpandedPhrase(null)}
        >
          <div className="modal-card phrase-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="tag">{expandedPhrase.category}</span>
              <button
                type="button"
                className="icon-btn-circle"
                onClick={() => setExpandedPhrase(null)}
                aria-label="Close phrase card"
              >
                <X size={18} />
              </button>
            </div>
            <p className="phrase-ar-big" lang="ar" dir="rtl">
              {expandedPhrase.arabic}
            </p>
            <p className="phrase-en">{expandedPhrase.english}</p>
            <p className="phrase-tr">{expandedPhrase.transliteration}</p>
          </div>
        </div>
      )}
    </GuidePageShell>
  );
}
