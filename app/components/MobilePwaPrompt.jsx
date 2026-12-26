'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Download, Share, X } from 'lucide-react';

const DISMISS_KEY = 'albait-mobile-pwa-dismissed-v1';

/**
 * Mobile-only popup recommending PWA installation when visiting on a phone.
 * Hidden on desktop (>= 768px) and when already running in standalone mode.
 */
export default function MobilePwaPrompt({ ready }) {
  const [visible, setVisible] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isIos, setIsIos] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isMobileViewport = window.matchMedia('(max-width: 767px)').matches;
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    if (!isMobileViewport || isStandalone) return;

    try {
      if (localStorage.getItem(DISMISS_KEY) === '1') return;
    } catch {
      // Ignore storage access errors
    }

    const ua = navigator.userAgent || '';
    const iosDevice = /iPhone|iPad|iPod/i.test(ua);
    setIsIos(iosDevice);

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };

    const onInstalled = () => {
      setVisible(false);
      setInstallPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);

    let timer;
    if (ready) {
      timer = setTimeout(() => {
        if (window.matchMedia('(max-width: 767px)').matches) {
          setVisible(true);
        }
      }, 900);
    }

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [ready]);

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore
    }
  };

  const handleInstall = async () => {
    if (installPrompt) {
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice?.outcome === 'accepted') {
        dismiss();
      } else {
        setInstallPrompt(null);
      }
      return;
    }
    setShowHint((prev) => !prev);
  };

  if (!visible) return null;

  return (
    <aside
      className="pwa-mobile-popup"
      role="dialog"
      aria-modal="false"
      aria-label="Install Al Bait Hajj App"
    >
      <div className="pwa-popup-card">
        <button
          type="button"
          className="pwa-popup-close"
          onClick={dismiss}
          aria-label="Dismiss install recommendation"
        >
          <X size={16} />
        </button>

        <div className="pwa-popup-top">
          <div className="pwa-popup-icon">
            <Image
              src="/pwa-192.png"
              alt="Al Bait Hajj App Icon"
              width={48}
              height={48}
            />
          </div>
          <div className="pwa-popup-copy">
            <span className="pwa-popup-kicker">Recommended for Mobile</span>
            <strong>Install Al Bait Hajj App</strong>
            <p>
              Quick home-screen access to Emergency Card, Manasik Duas, Prayer Times &amp; offline guide.
            </p>
          </div>
        </div>

        {(showHint || isIos) && (
          <div className="pwa-popup-hint">
            {isIos ? (
              <span>
                Tap <Share size={13} aria-hidden="true" /> <b>Share</b> in Safari, then choose{' '}
                <b>Add to Home Screen</b>.
              </span>
            ) : (
              <span>
                Open your browser <b>⋮ menu</b> and tap <b>Install app</b> or{' '}
                <b>Add to Home screen</b>.
              </span>
            )}
          </div>
        )}

        <div className="pwa-popup-actions">
          {!isIos ? (
            <button
              type="button"
              className="btn btn-purple pwa-install-btn"
              onClick={handleInstall}
            >
              <Download size={16} aria-hidden="true" />
              <span>{installPrompt ? 'Install App' : 'Download / Install'}</span>
            </button>
          ) : (
            <Link
              href="/hajj-guide/offline-app"
              className="btn btn-purple pwa-install-btn"
              onClick={dismiss}
            >
              <Download size={16} aria-hidden="true" />
              <span>How to Install</span>
            </Link>
          )}
          <button type="button" className="pwa-later-btn" onClick={dismiss}>
            Not now
          </button>
        </div>
      </div>
    </aside>
  );
}
