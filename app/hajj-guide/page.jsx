import Link from 'next/link';
import {
  IdCard,
  BookOpen,
  Clock,
  CheckSquare,
  Coins,
  Languages,
  Smartphone,
  ArrowRight,
} from 'lucide-react';
import GuidePageShell from '../components/GuidePageShell';
import IconBadge from '../components/IconBadge';
import { hajjGuideLinks } from '../data/hajjGuideData';

const iconByHref = {
  '/hajj-guide/emergency-card': IdCard,
  '/hajj-guide/manasik': BookOpen,
  '/hajj-guide/prayer-times': Clock,
  '/hajj-guide/packing-checklist': CheckSquare,
  '/hajj-guide/currency-calculator': Coins,
  '/hajj-guide/nusuk-arabic': Languages,
  '/hajj-guide/offline-app': Smartphone,
};

export const metadata = {
  title: 'Hajj Guide & Pilgrim Tools | Al Bait Guests',
  description:
    'Essential tools for Hajj 2027 pilgrims: Emergency Arabic ID card, step-by-step Manasik & Duas, Makkah/Madinah prayer times, packing checklist, currency converter, Nusuk guide and offline PWA.',
};

export default function HajjGuideIndexPage() {
  return (
    <GuidePageShell
      eyebrow="Pilgrim Companion"
      title="Hajj Guide & Essential Tools"
      subtitle="Everything pilgrims need before departure and on the ground in Makkah, Madinah and Mina—in one organized place."
      activeHref="/hajj-guide"
    >
      <div className="guide-hub-grid">
        {hajjGuideLinks.map((item) => {
          const Icon = iconByHref[item.href] || BookOpen;
          return (
            <Link key={item.href} href={item.href} className="guide-hub-card">
              <div className="guide-hub-top">
                <IconBadge icon={Icon} variant="square" size="lg" />
                <span className="tag">{item.badge}</span>
              </div>
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
              <span className="guide-hub-cta">
                <span>Open Tool</span>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>
    </GuidePageShell>
  );
}
