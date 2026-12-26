'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Home, LayoutGrid, Calculator, Info, Phone } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home', href: '#home', icon: Home },
  { id: 'packages', label: 'Packages', href: '#packages', icon: LayoutGrid },
  { id: 'calculator', label: 'Calculator', href: '#calculator', icon: Calculator, center: true },
  { id: 'about', label: 'About', href: '#about', icon: Info },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Phone },
];

export default function MobileBottomNav() {
  const [activeId, setActiveId] = useState('home');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="mobile-bottom-nav"
      aria-label="Mobile bottom navigation"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeId === item.id;

        if (item.center) {
          return (
            <a
              key={item.id}
              href={item.href}
              className={`mbn-item mbn-item--center ${isActive ? 'is-active' : ''}`}
              aria-label="Calculate your package"
              onClick={() => setActiveId(item.id)}
            >
              <motion.span
                className="mbn-center-orb"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: [0, -4, 0],
                        boxShadow: [
                          '0 8px 20px rgba(212, 167, 68, 0.42)',
                          '0 13px 26px rgba(212, 167, 68, 0.62)',
                          '0 8px 20px rgba(212, 167, 68, 0.42)',
                        ],
                      }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                }
                whileTap={{ scale: 0.94 }}
              >
                <Icon size={22} strokeWidth={2.1} aria-hidden="true" />
              </motion.span>
              <span className="mbn-label mbn-label--center">{item.label}</span>
            </a>
          );
        }

        return (
          <a
            key={item.id}
            href={item.href}
            className={`mbn-item ${isActive ? 'is-active' : ''}`}
            onClick={() => setActiveId(item.id)}
          >
            <span className="mbn-icon" aria-hidden="true">
              <Icon size={19} strokeWidth={isActive ? 2.2 : 1.85} />
            </span>
            <span className="mbn-label">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
