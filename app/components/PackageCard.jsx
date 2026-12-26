'use client';

import { Moon, CalendarDays, Hotel, Star } from 'lucide-react';
import IconBadge from './IconBadge';
import WhatsAppIcon from './WhatsAppIcon';
import { formatSar } from '../data/siteData';

export default function PackageCard({ pkg, onSelect, index }) {
  const lowestRate = Math.min(pkg.double, pkg.triple, pkg.quad);

  return (
    <article
      className="package-card"
      data-reveal=""
      style={{ '--reveal-delay': `${index * 60}ms` }}
    >
      <div className="package-top">
        <div className="package-heading">
          <div className="package-code">{pkg.code}</div>
          <div className="package-type">{pkg.name}</div>
          <div className="star-row" aria-label={`${pkg.stars} star rating`}>
            {Array.from({ length: pkg.stars }).map((_, idx) => (
              <Star
                key={idx}
                size={14}
                fill="#d49d34"
                color="#d49d34"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
        <span className="tag">{pkg.mode}</span>
      </div>

      <div className="package-meta">
        <div className="package-meta-row">
          <IconBadge icon={Moon} variant="square" size="xs" />
          <span>{pkg.nights} Nights</span>
        </div>
        <div className="package-meta-row">
          <IconBadge icon={CalendarDays} variant="square" size="xs" />
          <span>Arrive: {pkg.arrival}</span>
        </div>
        <div className="package-meta-row">
          <IconBadge icon={CalendarDays} variant="square" size="xs" />
          <span>Depart: {pkg.departure}</span>
        </div>
        <div className="package-meta-row">
          <IconBadge icon={Hotel} variant="square" size="xs" />
          <span className="package-hotels">{pkg.hotels.slice(0, 2).join(' · ')}</span>
        </div>
      </div>

      <div className="pricebar">
        <div className="pricebar-info">
          <small>From · per person</small>
          <strong>
            {formatSar(lowestRate)} <em>SAR</em>
          </strong>
        </div>
        <button
          type="button"
          className="pricebar-btn"
          aria-label={`View details for ${pkg.code}`}
          onClick={() => onSelect(pkg)}
        >
          <WhatsAppIcon size={19} />
        </button>
      </div>
    </article>
  );
}
