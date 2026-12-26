'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Calculator } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import Loader from './Loader';
import TilawatPlayer from './TilawatPlayer';
import Chatbot from './Chatbot';
import MobileBottomNav from './MobileBottomNav';
import MobilePwaPrompt from './MobilePwaPrompt';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppUrl } from '../data/siteData';

export default function SiteChrome({ children }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [done, setDone] = useState(!isHome);

  useEffect(() => {
    if (!isHome) {
      setDone(true);
      return;
    }
    const timer = setTimeout(() => setDone(true), 2000);
    return () => clearTimeout(timer);
  }, [isHome]);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      'serviceWorker' in navigator &&
      window.isSecureContext
    ) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  return (
    <>
      <Loader done={done} />
      <Header />

      {children}

      <Footer />

      <Link
        className="floating-calc"
        href="/#calculator"
        aria-label="Calculate your package total"
      >
        <span className="floating-calc-icon" aria-hidden="true">
          <Calculator size={17} />
        </span>
        <span className="floating-calc-text">
          <b>Calculate</b>
          <small>your package</small>
        </span>
      </Link>

      <a
        className="floating-wa"
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon size={26} />
      </a>

      <TilawatPlayer ready={done} />
      <Chatbot />
      <MobilePwaPrompt ready={done} />
      <MobileBottomNav />
    </>
  );
}
