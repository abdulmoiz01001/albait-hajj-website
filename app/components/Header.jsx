'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, ChevronRight } from 'lucide-react';
import { navLinks, getWhatsAppUrl } from '../data/siteData';
import BrandMark from './BrandMark';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const waHref = getWhatsAppUrl(
    'Assalamu Alaikum, please contact me about Hajj 2027 packages.'
  );

  return (
    <>
      <header className="header">
        <div className="container nav">
          <BrandMark onClick={() => setOpen(false)} />

          <nav className="navlinks" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              className="btn btn-purple nav-cta"
              href={waHref}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
            <button
              type="button"
              className="menu-btn"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              aria-controls="mobile-navigation-drawer"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
          >
            <motion.aside
              id="mobile-navigation-drawer"
              className="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="drawer-head">
                <BrandMark onClick={() => setOpen(false)} />
                <button
                  type="button"
                  className="icon-btn-circle"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation drawer"
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="drawer-links" aria-label="Mobile menu links">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="drawer-link"
                    onClick={() => setOpen(false)}
                  >
                    <span>{link.label}</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </nav>

              <div className="drawer-footer">
                <a
                  className="btn btn-purple drawer-cta"
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
