'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPinned,
  Footprints,
  Landmark,
  Hotel,
  ArrowLeft,
  ExternalLink,
  MessageCircle,
  Map,
} from 'lucide-react';
import IconBadge from './IconBadge';
import { getWhatsAppUrl } from '../data/siteData';

export default function HotelModal({ hotel, onClose }) {
  const [mapExpanded, setMapExpanded] = useState(false);
  const [mapMode, setMapMode] = useState('hotel'); // 'hotel' | 'route'
  const [satellite, setSatellite] = useState(false);

  useEffect(() => {
    setMapExpanded(false);
    setMapMode('hotel');
    setSatellite(false);
  }, [hotel]);

  useEffect(() => {
    if (!hotel) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (mapExpanded) setMapExpanded(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hotel, mapExpanded, onClose]);

  if (!hotel) {
    return <AnimatePresence />;
  }

  const mapType = satellite ? 'k' : 'm';
  const hotelPinUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    hotel.mapQuery
  )}&ll=${hotel.lat},${hotel.lng}&t=${mapType}&z=16&output=embed`;
  const routeEmbedUrl = `https://maps.google.com/maps?saddr=${hotel.lat},${hotel.lng}&daddr=${hotel.holyLat},${hotel.holyLng}&dirflg=w&t=${mapType}&output=embed`;
  const externalMapUrl = `https://www.google.com/maps/dir/?api=1&origin=${hotel.lat},${hotel.lng}&destination=${hotel.holyLat},${hotel.holyLng}&travelmode=walking`;

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="hotel-modal-title"
      >
        <motion.div
          className={`modal-card hotel-modal-card ${mapExpanded ? 'is-map-expanded' : ''}`}
          initial={{ y: 20, scale: 0.97 }}
          animate={{ y: 0, scale: 1 }}
          exit={{ y: 20, scale: 0.97 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-header">
            <div>
              <div className="eyebrow">
                {hotel.city} · {hotel.dates}
              </div>
              <h2 id="hotel-modal-title" className="modal-title">
                {hotel.name}
              </h2>
            </div>
            <button
              type="button"
              className="icon-btn-circle"
              onClick={onClose}
              aria-label="Close hotel details"
            >
              <X size={18} />
            </button>
          </div>

          {!mapExpanded ? (
            <div className="hotel-modal-body">
              <div className="hotel-modal-hero">
                <div className="hotel-modal-photo">
                  <Image
                    src={hotel.img}
                    alt={hotel.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="hotel-img"
                    style={{
                      objectPosition: hotel.cropPosition,
                      transform: `scale(${hotel.cropScale})`,
                      transformOrigin: hotel.cropOrigin,
                    }}
                  />
                </div>
                <div className="hotel-modal-summary">
                  <p className="hotel-modal-desc">{hotel.highlights}</p>
                  <div className="hotel-address-row">
                    <IconBadge icon={MapPinned} variant="square" size="xs" />
                    <span>{hotel.address}</span>
                  </div>
                </div>
              </div>

              {/* Distance Visualization to Makkah / Madinah Holy Site */}
              <div className="distance-viz">
                <div className="distance-viz-head">
                  <span className="distance-viz-title">
                    Distance to {hotel.holySite}
                  </span>
                  <span className="tag">
                    {hotel.distanceMetric} · {hotel.walk}
                  </span>
                </div>

                <div className="distance-track">
                  <div className="distance-node">
                    <IconBadge icon={Hotel} variant="circle" size="md" />
                    <b>{hotel.name}</b>
                    <small>{hotel.city}</small>
                  </div>

                  <div className="distance-line-wrap" aria-hidden="true">
                    <div className="distance-pill">
                      <Footprints size={14} />
                      <span>{hotel.distanceMetric}</span>
                    </div>
                    <div className="distance-bar">
                      <div
                        className="distance-bar-fill"
                        style={{ width: `${hotel.distancePercent}%` }}
                      />
                    </div>
                    <span className="distance-sub">{hotel.walkSummary}</span>
                  </div>

                  <div className="distance-node">
                    <IconBadge icon={Landmark} variant="circle" size="md" />
                    <b>{hotel.holySite}</b>
                    <small>{hotel.holyCityLabel}</small>
                  </div>
                </div>
              </div>

              {/* Small Embedded Google Map Preview */}
              <div className="hotel-mini-map">
                <div className="hotel-mini-map-head">
                  <span>
                    Location Preview ({hotel.lat.toFixed(4)}° N, {hotel.lng.toFixed(4)}° E)
                  </span>
                  <span>{hotel.city}</span>
                </div>
                <div className="hotel-mini-frame">
                  <span className="map-loading-hint" aria-hidden="true">
                    Loading Google Map…
                  </span>
                  <iframe
                    title={`${hotel.name} location map preview`}
                    src={hotelPinUrl}
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>

              <div className="hotel-modal-actions">
                <button
                  type="button"
                  className="btn btn-purple"
                  onClick={() => setMapExpanded(true)}
                >
                  <Map size={17} aria-hidden="true" />
                  <span>Google Map</span>
                </button>
                <a
                  className="btn btn-gold"
                  href={getWhatsAppUrl(
                    `Assalamu Alaikum, I would like to enquire about packages featuring ${hotel.name} (${hotel.city}).`
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="hotel-map-expanded">
              <div className="hotel-map-toolbar">
                <button
                  type="button"
                  className="map-back-btn"
                  onClick={() => setMapExpanded(false)}
                >
                  <ArrowLeft size={16} />
                  <span>Back to details</span>
                </button>

                <div className="map-mode-group">
                  <button
                    type="button"
                    className={`map-chip ${mapMode === 'hotel' ? 'active' : ''}`}
                    onClick={() => setMapMode('hotel')}
                  >
                    Hotel Location
                  </button>
                  <button
                    type="button"
                    className={`map-chip ${mapMode === 'route' ? 'active' : ''}`}
                    onClick={() => setMapMode('route')}
                  >
                    Route to {hotel.holySite}
                  </button>
                  <button
                    type="button"
                    className={`map-chip ${satellite ? 'active' : ''}`}
                    onClick={() => setSatellite((s) => !s)}
                  >
                    {satellite ? 'Map View' : 'Satellite'}
                  </button>
                </div>
              </div>

              <div className="hotel-full-frame">
                <span className="map-loading-hint" aria-hidden="true">
                  Loading Google Map…
                </span>
                <iframe
                  title={`${hotel.name} interactive Google Map`}
                  src={mapMode === 'route' ? routeEmbedUrl : hotelPinUrl}
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="hotel-map-footer">
                <div>
                  <b>{hotel.address}</b>
                  <small>
                    {hotel.walkSummary} · {hotel.distanceMetric} to {hotel.holySite}
                  </small>
                </div>
                <a
                  href={externalMapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="map-external-link"
                >
                  <span>Open in Google Maps app</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
