import localFont from 'next/font/local';
import './globals.css';
import SiteChrome from './components/SiteChrome';

const sans = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  weight: '400 800',
  style: 'normal',
  variable: '--font-sans',
  display: 'swap',
});

const amiri = localFont({
  src: [
    {
      path: './fonts/amiri-400-arabic.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/amiri-700-arabic.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-arabic',
  display: 'swap',
});

const siteTitle = 'Al Bait Guests | Hajj 2027 Packages, Makkah & Madinah Hotels';
const siteDescription =
  'Compare Al Bait Guests Hajj 2027 packages (14–20 nights) in SAR, Makkah & Madinah hotels near the Haramain, group pricing calculator & WhatsApp booking support.';

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    'Al Bait Guests',
    'Hajj 2027 packages',
    'Hajj packages SAR',
    'Makkah hotels',
    'Madinah hotels',
    'Pilgrimage services',
    'Hong Kong Hajj packages',
    'Al-Masjid al-Haram hotels',
    'Al-Masjid an-Nabawi hotels',
  ],
  authors: [{ name: 'Al Bait Guests' }],
  creator: 'Al Bait Guests',
  publisher: 'Al Bait Guests',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Al Bait Guests',
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: '/images/og-kaaba.jpg',
        width: 1200,
        height: 630,
        alt: 'Al Bait Guests Hajj 2027 — The Holy Kaaba at dawn',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/images/og-kaaba.jpg'],
  },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [{ url: '/icon.png', type: 'image/png', sizes: '128x128' }],
    apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
    shortcut: ['/icon.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${amiri.variable}`}>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
