'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ done }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          role="status"
          aria-live="polite"
          aria-label="Preparing your Hajj and Umrah experience"
        >
          <div className="loader-inner">
            <div className="loader-media">
              <Image
                src="/images/kaaba-dawn.png"
                alt="The Holy Kaaba at dawn"
                fill
                priority
                sizes="(max-width: 480px) 88vw, 420px"
                className="loader-img"
              />
            </div>

            <div className="bismillah" lang="ar" dir="rtl">
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </div>
            <p className="bismillah-sub">Bismillah</p>

            <div className="loader-ring" aria-hidden="true" />
            <p className="loader-caption">Preparing your Hajj &amp; Umrah experience…</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
