'use client';

import { useEffect, useState } from 'react';
import { Download, Wifi, WifiOff, CheckCircle2, Smartphone } from 'lucide-react';
import GuidePageShell from '../../components/GuidePageShell';

const PAGES_TO_CACHE = [
  '/',
  '/hajj-guide',
  '/hajj-guide/emergency-card',
  '/hajj-guide/manasik',
  '/hajj-guide/prayer-times',
  '/hajj-guide/packing-checklist',
  '/hajj-guide/currency-calculator',
  '/hajj-guide/nusuk-arabic',
  '/hajj-guide/offline-app',
];

export default function OfflineAppPage() {
  const [online, setOnline] = useState(true);
  const [swReady, setSwReady] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [cacheStatus, setCacheStatus] = useState('');

  useEffect(() => {
    setOnline(navigator.onLine);
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then(() => setSwReady(true))
        .catch(() => {});
    }

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
    };
  }, []);

  const triggerInstall = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  const cacheGuideNow = async () => {
    if (!('caches' in window)) {
      setCacheStatus('Offline cache API is not available in this browser.');
      return;
    }
    setCacheStatus('Saving Hajj Guide pages for offline access…');
    try {
      const cache = await caches.open('albait-hajj-offline-v1');
      await Promise.all(
        PAGES_TO_CACHE.map((url) =>
          fetch(url)
            .then((res) => (res.ok ? cache.put(url, res) : null))
            .catch(() => null)
        )
      );
      setCacheStatus('Saved! Core guide pages, Duas and Arabic addresses are cached offline.');
    } catch {
      setCacheStatus('Could not complete offline caching.');
    }
  };

  return (
    <GuidePageShell
      eyebrow="Installable Mobile Experience"
      title="Offline App (PWA) & Home Screen Setup"
      subtitle="Install Al Bait Guests on your phone so your Emergency Card, Manasik Duas, Checklist and Arabic hotel addresses open even with weak data in Mina or Arafat."
      activeHref="/hajj-guide/offline-app"
    >
      <div className="offline-status-grid">
        <div className="guide-panel offline-stat-card">
          {online ? <Wifi size={22} /> : <WifiOff size={22} />}
          <div>
            <strong>Connection Status</strong>
            <span>{online ? 'Online — ready to sync & cache' : 'Offline — serving cached guide'}</span>
          </div>
        </div>

        <div className="guide-panel offline-stat-card">
          <CheckCircle2 size={22} />
          <div>
            <strong>Offline Service Worker</strong>
            <span>{swReady ? 'Active & protecting core pages' : 'Registering on HTTPS / localhost'}</span>
          </div>
        </div>

        <div className="guide-panel offline-stat-card">
          <Smartphone size={22} />
          <div>
            <strong>Installable Web App</strong>
            <span>Works on Android Chrome, Edge &amp; iPhone Safari</span>
          </div>
        </div>
      </div>

      <div className="guide-panel offline-actions-panel">
        <h2 className="guide-panel-title">Save &amp; Install on Your Phone</h2>
        <div className="guide-action-row">
          {installPrompt && (
            <button type="button" className="btn btn-purple" onClick={triggerInstall}>
              <Download size={16} aria-hidden="true" />
              <span>Install App to Home Screen</span>
            </button>
          )}
          <button type="button" className="btn btn-gold" onClick={cacheGuideNow}>
            <Download size={16} aria-hidden="true" />
            <span>Cache All Guide Pages Offline</span>
          </button>
        </div>
        {cacheStatus && <p className="offline-cache-msg">{cacheStatus}</p>}

        <div className="offline-steps-grid">
          <div className="nusuk-card">
            <span className="tag">ANDROID / CHROME</span>
            <h3>Add to Home Screen</h3>
            <p>
              Tap the 3-dot browser menu in Chrome and choose <b>Install app</b> or{' '}
              <b>Add to Home screen</b>.
            </p>
          </div>
          <div className="nusuk-card">
            <span className="tag">IPHONE / SAFARI</span>
            <h3>Add to Home Screen</h3>
            <p>
              Tap the <b>Share</b> icon at the bottom of Safari, scroll down, and tap{' '}
              <b>Add to Home Screen</b>.
            </p>
          </div>
        </div>
      </div>
    </GuidePageShell>
  );
}
