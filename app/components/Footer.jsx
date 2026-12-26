import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import BrandMark from './BrandMark';
import IconBadge from './IconBadge';
import { PHONE_DISPLAY, getWhatsAppUrl } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandMark className="footer-brand" />
            <p className="footer-desc">
              Hajj 2027 package information, hotel highlights, pilgrim tools and direct
              enquiry support.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <div className="footer-links">
              <Link href="/#packages">Hajj Packages</Link>
              <Link href="/#hotels">Hotels</Link>
              <Link href="/#calculator">Price Calculator</Link>
              <Link href="/hajj-guide">Hajj Guide &amp; Tools</Link>
              <Link href="/#about">About Us</Link>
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
  );
}
