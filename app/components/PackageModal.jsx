'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle } from 'lucide-react';
import { formatSar, getWhatsAppUrl } from '../data/siteData';

export default function PackageModal({ detail, onClose }) {
  useEffect(() => {
    if (!detail) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detail, onClose]);

  return (
    <AnimatePresence>
      {detail && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="package-modal-title"
        >
          <motion.div
            className="modal-card"
            initial={{ y: 20, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 20, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <div className="eyebrow">{detail.code}</div>
                <h2 id="package-modal-title" className="modal-title">
                  {detail.name}
                </h2>
              </div>
              <button
                type="button"
                className="icon-btn-circle"
                onClick={onClose}
                aria-label="Close package details"
              >
                <X size={18} />
              </button>
            </div>

            <p className="modal-detail">{detail.detail}</p>

            <div className="modal-pricing">
              <b>Per person · SAR · excluding flights</b>
              <div className="modal-pricing-rows">
                <span>Double: {formatSar(detail.double)} SAR</span>
                <span>Triple: {formatSar(detail.triple)} SAR</span>
                <span>Quad: {formatSar(detail.quad)} SAR</span>
              </div>
              <span className="modal-dates">
                {detail.nights} nights · {detail.arrival} to {detail.departure} 2027 ·{' '}
                {detail.mode}
              </span>
            </div>

            <a
              className="btn btn-purple modal-cta"
              href={getWhatsAppUrl(
                `Assalamu Alaikum, please send booking details for ${detail.code} ${detail.name}.`
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>Ask about this package</span>
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
