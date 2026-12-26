'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

const SURAH_HAJJ_SOURCES = [
  'https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/22.mp3',
  'https://server8.mp3quran.net/afs/022.mp3',
];

/**
 * Floating continuous recitation player for Surah Al-Hajj (Surah 22).
 * Attempts playback once the loader finishes and unlocks smoothly on first
 * user interaction if browser autoplay policy blocks initial playback.
 */
export default function TilawatPlayer({ ready }) {
  const pillRef = useRef(null);
  const audioRef = useRef(null);
  const userPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userPausedRef.current) return false;
    try {
      await audio.play();
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    if (!ready) return;

    let unlocked = false;
    const events = ['pointerdown', 'touchstart', 'keydown', 'click'];

    const removeUnlockListeners = () => {
      events.forEach((evt) => window.removeEventListener(evt, handleFirstInteraction));
    };

    const handleFirstInteraction = async (event) => {
      if (pillRef.current?.contains(event.target)) return;
      if (unlocked || userPausedRef.current) {
        removeUnlockListeners();
        return;
      }
      const ok = await tryPlay();
      if (ok) {
        unlocked = true;
        removeUnlockListeners();
      }
    };

    tryPlay().then((ok) => {
      if (ok) {
        unlocked = true;
      } else if (!userPausedRef.current) {
        events.forEach((evt) =>
          window.addEventListener(evt, handleFirstInteraction, { passive: true })
        );
      }
    });

    return removeUnlockListeners;
  }, [ready, tryPlay]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
      return;
    }

    userPausedRef.current = false;
    try {
      await audio.play();
    } catch {
      // Playback will be retried on user gesture.
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !audio.muted;
    audio.muted = next;
    setMuted(next);
  };

  return (
    <div
      ref={pillRef}
      className={`tilawat-pill ${playing ? 'is-playing' : ''}`}
      role="region"
      aria-label="Surah Al-Hajj ongoing recitation player"
    >
      <audio
        ref={audioRef}
        loop
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {SURAH_HAJJ_SOURCES.map((src) => (
          <source key={src} src={src} type="audio/mpeg" />
        ))}
      </audio>

      <button
        type="button"
        className="tilawat-btn"
        onClick={togglePlay}
        aria-label={playing ? 'Pause Surah Al-Hajj recitation' : 'Play Surah Al-Hajj recitation'}
      >
        {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
      </button>

      <button
        type="button"
        className="tilawat-info"
        onClick={togglePlay}
        aria-label={playing ? 'Pause Surah Al-Hajj' : 'Play Surah Al-Hajj'}
      >
        <b>Surah Al-Hajj</b>
        <small>{playing ? 'Tilawat playing' : 'Tap for tilawat'}</small>
      </button>

      <div className="tilawat-bars" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <button
        type="button"
        className="tilawat-mute"
        onClick={toggleMute}
        aria-label={muted ? 'Unmute recitation' : 'Mute recitation'}
      >
        {muted ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
      </button>
    </div>
  );
}
