import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { hajjGuideLinks } from '../data/hajjGuideData';

export default function GuidePageShell({
  eyebrow,
  title,
  subtitle,
  activeHref,
  children,
}) {
  return (
    <main className="guide-main">
      <section className="guide-hero">
        <div className="container">
          <div className="guide-breadcrumb">
            <Link href="/" className="guide-back-link">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            {activeHref && activeHref !== '/hajj-guide' && (
              <Link href="/hajj-guide" className="guide-back-link">
                <span>All Hajj Guide Tools</span>
              </Link>
            )}
          </div>

          <span className="eyebrow guide-eyebrow">{eyebrow}</span>
          <h1 className="guide-title">{title}</h1>
          <p className="guide-sub">{subtitle}</p>

          <nav className="guide-pills" aria-label="Hajj Guide pages">
            {hajjGuideLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`guide-pill ${activeHref === item.href ? 'is-active' : ''}`}
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="section guide-content">
        <div className="container">{children}</div>
      </section>
    </main>
  );
}
