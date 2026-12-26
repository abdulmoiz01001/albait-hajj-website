'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator,
  Plus,
  Minus,
  MessageCircle,
  Send,
  Star,
  Clock3,
  Check,
  ArrowRight,
  MapPinned,
} from 'lucide-react';
import Header from './components/Header';
import Loader from './components/Loader';
import IconBadge from './components/IconBadge';
import BrandMark from './components/BrandMark';
import PackageCard from './components/PackageCard';
import PackageModal from './components/PackageModal';
import HotelModal from './components/HotelModal';
import Chatbot from './components/Chatbot';
import MobileBottomNav from './components/MobileBottomNav';
import WhatsAppIcon from './components/WhatsAppIcon';
import { useScrollReveal } from './hooks/useScrollReveal';
import {
  PHONE_DISPLAY,
  aboutBadges,
  aboutChecklist,
  bookingSteps,
  formatSar,
  getWhatsAppUrl,
  heroPoints,
  heroSlides,
  hotels,
  journeyStops,
  packages,
  reviewPlaceholders,
  services,
  trustHighlights,
} from './data/siteData';

export default function Home() {
  const [done, setDone] = useState(false);
  const [active, setActive] = useState(0);
  const [pkg, setPkg] = useState('B5200');
  const [room, setRoom] = useState('triple');
  const [people, setPeople] = useState(2);
  const [detail, setDetail] = useState(null);
  const [selectedHotel, setSelectedHotel] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useScrollReveal();

  const chosen = packages.find((item) => item.code === pkg) || packages[2];
  const total = useMemo(() => chosen[room] * people, [chosen, room, people]);

  return (
    <>
      <Loader done={done} />
      <Header />

      <main>
        <section className="hero" id="home">
          <div className="container hero-container">
            <div className="hero-inner">
            <span className="eyebrow hero-eyebrow">Al Bait Guests · Hajj 2027</span>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <h1>{heroSlides[active].title}</h1>
                <p className="hero-sub">{heroSlides[active].sub}</p>
              </motion.div>
            </AnimatePresence>

            <div className="hero-points">
              {heroPoints.map((point) => (
                <span key={point} className="hero-point">
                  <IconBadge icon={Check} variant="gold" size="xs" />
                  <span>{point}</span>
                </span>
              ))}
            </div>

            <div className="hero-actions">
              <a href="#packages" className="btn btn-gold">
                <span>Explore Packages</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <p className="hero-note">
              Package prices are per person, in SAR, and exclude flights. Dates are
              indicative and subject to official Hajj announcements and availability.
            </p>

            <div className="hero-dots" role="tablist" aria-label="Hero highlights">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  aria-label={`Slide ${index + 1}: ${slide.title}`}
                  onClick={() => setActive(index)}
                  className={`hero-dot ${active === index ? 'active' : ''}`}
                />
              ))}
            </div>
            </div>
          </div>
        </section>

        <div className="container">
          <div className="strip" data-reveal="">
            {trustHighlights.map((item) => (
              <div key={item.title} className="strip-item">
                <IconBadge icon={item.icon} variant="square" size="md" />
                <div>
                  <b>{item.title}</b>
                  <span>{item.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <section className="section" id="packages">
          <div className="container">
            <div data-reveal="">
              <span className="eyebrow eyebrow--center">Find your package</span>
              <h2 className="section-title">Hajj 2027 Packages</h2>
              <p className="section-sub">
                Compare the package codes, stay durations and room-based prices. Select any
                package to read its details or ask us on WhatsApp.
              </p>
            </div>

            <div className="package-grid">
              {packages.map((item, index) => (
                <PackageCard
                  key={item.code}
                  pkg={item}
                  index={index}
                  onSelect={setDetail}
                />
              ))}
            </div>

            <p className="section-footnote">
              Prices shown are per person in Saudi Riyals (SAR), excluding flights. Final
              price, availability, hotel allocation and dates must be reconfirmed with the
              organiser.
            </p>
          </div>
        </section>

        <section className="section section--tinted section--compact">
          <div className="container">
            <div data-reveal="">
              <h2 className="section-title">What Your Package Includes</h2>
              <p className="section-sub">
                The services displayed across the supplied package information.
              </p>
            </div>

            <div className="includes">
              {services.map(({ icon, title, sub }, index) => (
                <div
                  className="include-item"
                  key={title}
                  data-reveal=""
                  style={{ '--reveal-delay': `${index * 55}ms` }}
                >
                  <IconBadge icon={icon} variant="circle" size="xl" />
                  <span className="include-title">{title}</span>
                  <span className="include-sub">{sub}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--tinted section--compact" id="journey">
          <div className="container">
            <div data-reveal="">
              <span className="eyebrow eyebrow--center">A simple overview</span>
              <h2 className="section-title">Your Hajj Journey</h2>
              <p className="section-sub">
                A general visual guide to the main locations mentioned in the package
                itineraries. The exact order and dates vary by package.
              </p>
            </div>

            <div className="journey-grid">
              {journeyStops.map((stop, index) => (
                <article
                  key={stop.title}
                  className="journey-card"
                  data-reveal=""
                  style={{ '--reveal-delay': `${index * 65}ms` }}
                >
                  <IconBadge icon={stop.icon} variant="square" size="lg" />
                  <h3>{stop.title}</h3>
                  <p>{stop.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="how-it-works">
          <div className="container">
            <div data-reveal="">
              <span className="eyebrow eyebrow--center">Getting started</span>
              <h2 className="section-title">How to Enquire &amp; Book</h2>
              <p className="section-sub">
                A straightforward way to discuss the package before making a booking.
              </p>
            </div>

            <div className="steps-grid">
              {bookingSteps.map((item, index) => (
                <article
                  key={item.step}
                  className="step-card"
                  data-reveal=""
                  style={{ '--reveal-delay': `${index * 70}ms` }}
                >
                  <span className="tag">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="hotels">
          <div className="container">
            <div data-reveal="">
              <span className="eyebrow eyebrow--center">Stay close to the holy sites</span>
              <h2 className="section-title">Hotel Highlights</h2>
              <p className="section-sub">
                Hotel names and walking-distance notes are taken from the package artwork.
                Exact allocation depends on the selected package.
              </p>
            </div>

            <div className="hotel-grid">
              {hotels.map((hotel, index) => (
                <article
                  key={hotel.name}
                  className="hotel-card hotel-card--interactive"
                  data-reveal="scale"
                  style={{ '--reveal-delay': `${index * 65}ms` }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open details, distance and Google Map for ${hotel.name}`}
                  onClick={() => setSelectedHotel(hotel)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedHotel(hotel);
                    }
                  }}
                >
                  <div className="hotel-media">
                    <Image
                      src={hotel.img}
                      alt={hotel.name}
                      width={1024}
                      height={768}
                      loading="eager"
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="hotel-img"
                    />
                  </div>
                  <div className="hotel-body">
                    <h3>{hotel.name}</h3>
                    <p className="hotel-meta">
                      <b>{hotel.city}</b> · {hotel.dates}
                    </p>
                    <p className="hotel-walk">{hotel.walk}</p>
                    <span className="hotel-card-hint">
                      <span>Distance &amp; Google Map</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section calc-section" id="calculator">
          <div className="container">
            <div className="calc" data-reveal="scale">
              <div className="calc-main">
                <div className="calc-head">
                  <IconBadge icon={Calculator} variant="square" size="md" />
                  <div>
                    <h3>Package Price Calculator</h3>
                    <p>
                      Estimate the package total for your group using the listed
                      per-person room rate.
                    </p>
                  </div>
                </div>

                <div className="calc-fields">
                  <div className="field">
                    <label htmlFor="calc-package">Select Package</label>
                    <select
                      id="calc-package"
                      value={pkg}
                      onChange={(e) => setPkg(e.target.value)}
                    >
                      {packages.map((item) => (
                        <option key={item.code} value={item.code}>
                          {item.code} — {item.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="calc-room">Room Sharing</label>
                    <select
                      id="calc-room"
                      value={room}
                      onChange={(e) => setRoom(e.target.value)}
                    >
                      <option value="double">Double sharing</option>
                      <option value="triple">Triple sharing</option>
                      <option value="quad">Quad sharing</option>
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="calc-people">Number of people</label>
                    <div className="stepper" id="calc-people">
                      <button
                        type="button"
                        onClick={() => setPeople(Math.max(1, people - 1))}
                        aria-label="Decrease people"
                      >
                        <Minus size={15} />
                      </button>
                      <strong>{people}</strong>
                      <button
                        type="button"
                        onClick={() => setPeople(Math.min(50, people + 1))}
                        aria-label="Increase people"
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="calc-result">
                <small>Estimated group total</small>
                <strong>{formatSar(total)} SAR</strong>
                <small>
                  {formatSar(chosen[room])} SAR × {people} person(s)
                </small>
                <a
                  className="btn btn-purple calc-cta"
                  target="_blank"
                  rel="noreferrer"
                  href={getWhatsAppUrl(
                    `Assalamu Alaikum, please confirm ${chosen.code} ${chosen.name}, ${room} sharing, ${people} person(s). Estimated total: ${formatSar(total)} SAR.`
                  )}
                >
                  Confirm on WhatsApp
                </a>
              </div>
            </div>

            <p className="section-footnote">
              Calculator estimate only. It multiplies the selected room-sharing rate by
              the number of people; it does not include flights, optional extras or any
              unlisted fees.
            </p>
          </div>
        </section>

        <section className="section section--tinted" id="reviews">
          <div className="container">
            <div data-reveal="">
              <h2 className="section-title">Guest Reviews</h2>
              <p className="section-sub">
                We value every pilgrim&apos;s experience. Verified guest reviews will be
                added here when supplied by the business.
              </p>
            </div>

            <div className="review-grid">
              {reviewPlaceholders.map((review, index) => (
                <article
                  key={review.label}
                  className="review"
                  data-reveal=""
                  style={{ '--reveal-delay': `${index * 70}ms` }}
                >
                  <div className="review-stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={17}
                        fill="#d49d34"
                        color="#d49d34"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p>{review.text}</p>
                  <b>{review.label}</b>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container about-grid">
            <div data-reveal="">
              <span className="eyebrow">A little about us</span>
              <h2 className="section-title section-title--left">
                About Al Bait Guests
              </h2>
              <p className="about-copy">
                Al Bait Guests provides pilgrimage package information and support for
                people planning their Hajj journey. Explore the available package
                options, compare hotel arrangements and room prices, then contact the team
                to confirm the details before booking.
              </p>
              <div className="about-badges">
                {aboutBadges.map((badge) => (
                  <span key={badge} className="tag">
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className="about-card" data-reveal="" style={{ '--reveal-delay': '80ms' }}>
              <h3>Plan with clear information</h3>
              <p>
                Package prices, hotels and dates on this website are based on the supplied
                Al Bait Guests package images. Final arrangements can change and should be
                confirmed directly with the organiser.
              </p>
              <div className="about-checklist">
                {aboutChecklist.map((item) => (
                  <div key={item} className="about-check-item">
                    <IconBadge icon={Check} variant="circle" size="sm" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section--tinted" id="contact">
          <div className="container contact-grid">
            <div data-reveal="">
              <span className="eyebrow">We&apos;re here to help</span>
              <h2 className="section-title section-title--left">Contact Us</h2>
              <p className="contact-lead">
                For package availability, hotel confirmation, flight details or booking
                enquiries, contact Brother Yasser.
              </p>

              <div className="contact-list">
                <div className="contact-row">
                  <IconBadge icon={MessageCircle} variant="square" size="md" />
                  <span>
                    <b>Brother Yasser</b>
                    <br />
                    {PHONE_DISPLAY}
                  </span>
                </div>
                <div className="contact-row">
                  <IconBadge icon={MapPinned} variant="square" size="md" />
                  <span>Hong Kong</span>
                </div>
                <div className="contact-row">
                  <IconBadge icon={Clock3} variant="square" size="md" />
                  <span>
                    Contact the team for current availability and response hours.
                  </span>
                </div>
              </div>

              <a
                className="btn btn-purple contact-cta"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <form
              className="about-card contact-form"
              data-reveal=""
              style={{ '--reveal-delay': '80ms' }}
              onSubmit={(e) => {
                e.preventDefault();
                const form = new FormData(e.currentTarget);
                const msg = `Assalamu Alaikum, my name is ${form.get('name')}. WhatsApp: ${form.get('phone')}. Enquiry: ${form.get('message')}`;
                window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
              }}
            >
              <h3>Send a booking enquiry</h3>
              <input
                name="name"
                placeholder="Your name"
                aria-label="Your name"
                required
              />
              <input
                name="phone"
                placeholder="Your WhatsApp number"
                aria-label="Your WhatsApp number"
                required
              />
              <textarea
                name="message"
                placeholder="Tell us which package you are interested in…"
                aria-label="Your enquiry message"
                required
              />
              <button className="btn btn-purple contact-submit" type="submit">
                <Send size={16} aria-hidden="true" />
                <span>Send enquiry on WhatsApp</span>
              </button>
              <small className="contact-note">
                Your message opens in WhatsApp. No information is sent to a website
                server.
              </small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <BrandMark className="footer-brand" />
              <p className="footer-desc">
                Hajj 2027 package information, hotel highlights and direct enquiry
                support.
              </p>
            </div>

            <div>
              <h4>Quick Links</h4>
              <div className="footer-links">
                <a href="#packages">Hajj Packages</a>
                <a href="#hotels">Hotels</a>
                <a href="#calculator">Price Calculator</a>
                <a href="#about">About Us</a>
              </div>
            </div>

            <div>
              <h4>Contact</h4>
              <p className="footer-contact-text">
                Brother Yasser
                <br />
                {PHONE_DISPLAY}
                <br />
                Hong Kong
              </p>
              <a
                className="footer-channel"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
              >
                <IconBadge icon={MessageCircle} variant="dark-circle" size="sm" />
                <span>WhatsApp enquiry →</span>
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Al Bait Guests. All rights reserved.</span>
            <span>
              Prices exclude flights · Dates subject to official Hajj calendar and
              confirmation.
            </span>
          </div>
        </div>
      </footer>

      <a
        className="floating-calc"
        href="#calculator"
        aria-label="Calculate your package total"
      >
        <span className="floating-calc-icon" aria-hidden="true">
          <Calculator size={17} />
        </span>
        <span className="floating-calc-text">
          <b>Calculate</b>
          <small>your package</small>
        </span>
      </a>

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

      <Chatbot />
      <MobileBottomNav />

      <PackageModal detail={detail} onClose={() => setDetail(null)} />
      <HotelModal hotel={selectedHotel} onClose={() => setSelectedHotel(null)} />
    </>
  );
}
