import Link from 'next/link';
import Image from 'next/image';

export default function BrandMark({ className = '', onClick }) {
  return (
    <Link href="/#home" className={`brand ${className}`.trim()} onClick={onClick}>
      <span className="brand-mark">
        <Image
          src="/images/kaaba-dawn.png"
          alt="Al Bait Guests Kaaba logo"
          fill
          sizes="42px"
          priority
          className="brand-logo-img"
        />
      </span>
      <span className="brand-text">
        Al Bait Guests
        <small>PILGRIMAGE SERVICES</small>
      </span>
    </Link>
  );
}
