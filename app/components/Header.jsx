'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, ChevronRight, ChevronDown, Compass } from 'lucide-react';
import { navLinks, getWhatsAppUrl } from '../data/siteData';
import { hajjGuideLinks } from '../data/hajjGuideData';
import BrandMark from './BrandMark';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [mobileGuideOpen, setMobileGuideOpen] = useState(true);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setGuideOpen(false);
      }
    };
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setGuideOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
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

  const primaryLinks = navLinks.slice(0, 5);
  const trailingLinks = navLinks.slice(5);

  return (
    <>
      <header className="header">
        <div className="container nav">
          <BrandMark
            onClick={() => {
              setOpen(false);
              setGuideOpen(false);
            }}
          />

          <nav className="navlinks" aria-label="Main navigation">
            {primaryLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}

            <div className="nav-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className={`nav-dropdown-trigger ${guideOpen ? 'is-open' : ''}`}
                aria-expanded={guideOpen}
                aria-haspopup="true"
                onClick={() => setGuideOpen((prev) => !prev)}
              >
                <span>Hajj Guide</span>
                <ChevronDown size={14} aria-hidden="true" />
              </button>

              {guideOpen && (
                <div className="nav-dropdown-menu" role="menu" aria-label="Hajj Guide pages">
                  <Link
                    href="/hajj-guide"
                    className="nav-dropdown-header"
                    role="menuitem"
                    onClick={() => setGuideOpen(false)}
                  >
                    <Compass size={16} aria-hidden="true" />
                    <div>
                      <strong>All Pilgrim Tools &amp; Guides</strong>
                      <small>Essential services for Hajj &amp; Umrah</small>
                    </div>
                  </Link>

                  <div className="nav-dropdown-list">
                    {hajjGuideLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="nav-dropdown-item"
                        role="menuitem"
                        onClick={() => setGuideOpen(false)}
                      >
                        <div>
                          <b>{item.title}</b>
                          <small>{item.desc}</small>
                        </div>
                        <span className="nav-dropdown-badge">{item.badge}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {trailingLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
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
                {primaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="drawer-link"
                    onClick={() => setOpen(false)}
                  >
                    <span>{link.label}</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </Link>
                ))}

                <div className="drawer-dropdown">
                  <button
                    type="button"
                    className="drawer-link drawer-dropdown-btn"
                    aria-expanded={mobileGuideOpen}
                    onClick={() => setMobileGuideOpen((prev) => !prev)}
                  >
                    <span className="drawer-guide-label">
                      <Compass size={16} aria-hidden="true" />
                      <span>Hajj Guide</span>
                    </span>
                    <ChevronDown
                      size={16}
                      className={mobileGuideOpen ? 'is-rotated' : ''}
                      aria-hidden="true"
                    />
                  </button>

                  {mobileGuideOpen && (
                    <div className="drawer-sublinks">
                      <Link
                        href="/hajj-guide"
                        className="drawer-sublink drawer-sublink--all"
                        onClick={() => setOpen(false)}
                      >
                        All Pilgrim Tools
                      </Link>
                      {hajjGuideLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="drawer-sublink"
                          onClick={() => setOpen(false)}
                        >
                          <span>{item.title}</span>
                          <span className="nav-dropdown-badge">{item.badge}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {trailingLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="drawer-link"
                    onClick={() => setOpen(false)}
                  >
                    <span>{link.label}</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </Link>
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
