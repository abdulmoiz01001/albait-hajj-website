import {
  BusFront,
  Utensils,
  TrainFront,
  Headset,
  TentTree,
  MapPinned,
  Hotel,
  ShieldCheck,
  Plane,
  HeartHandshake,
} from 'lucide-react';

export const WA_NUMBER = '85259010100';
export const PHONE_DISPLAY = '+852 59010100';

export function formatSar(amount) {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(amount);
}

export function getWhatsAppUrl(
  text = 'Assalamu Alaikum, I would like information about Hajj 2027 packages.'
) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Packages', href: '#packages' },
  { label: 'Journey', href: '#journey' },
  { label: 'Hotels', href: '#hotels' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const heroSlides = [
  {
    title: 'Your Hajj journey, thoughtfully arranged',
    sub: 'Comfortable stays, reliable transfers and helpful guidance for a more peaceful pilgrimage.',
  },
  {
    title: 'Hajj 2027 group packages',
    sub: 'Compare six package options, hotel stays and room-based prices in one place.',
  },
  {
    title: 'Support throughout your journey',
    sub: 'From coach transfers to Haramain train arrangements and Mina camp support.',
  },
];

export const heroPoints = [
  'Carefully selected hotels',
  'Group travel options',
  'Guidance & support',
];

export const trustHighlights = [
  {
    icon: ShieldCheck,
    title: 'Trusted pilgrimage support',
    sub: 'Clear package information',
  },
  {
    icon: Plane,
    title: 'Group flight availability',
    sub: 'Check departure options',
  },
  {
    icon: HeartHandshake,
    title: 'Guidance throughout',
    sub: 'Support for your journey',
  },
];

export const packages = [
  {
    code: 'B3300',
    name: 'Luxury Classic',
    stars: 5,
    nights: 14,
    arrival: '6 May',
    departure: '20 May',
    mode: 'Non-shifting',
    double: 65651.64,
    triple: 56366.53,
    quad: 49706.95,
    hotels: ['Madinah Hilton', 'Conrad Makkah'],
    detail:
      'A premium 14-night stay with 4 nights in Madinah and 10 nights in Makkah. Includes group flights availability, coach Hajj transfers, breakfast and dinner, Haramain train transfer, guidance and Mina camp.',
  },
  {
    code: 'B3400',
    name: 'Premium Extended',
    stars: 4,
    nights: 16,
    arrival: '5 May',
    departure: '21 May',
    mode: 'Shifting',
    double: 42997.91,
    triple: 37999.8,
    quad: 35703.18,
    hotels: ['Diyar Ajwa by Hilton', 'Conrad Makkah', 'Rawabi Mina'],
    detail:
      'A 16-night shifting package with stays in Madinah, Makkah and Aziziyah, plus Rawabi Mina accommodation. Group flights available and the listed package services are included.',
  },
  {
    code: 'B5200',
    name: 'Standard Extended',
    stars: 3,
    nights: 20,
    arrival: '2 May',
    departure: '22 May',
    mode: 'Non-shifting',
    double: 35772.38,
    triple: 30987.18,
    quad: 28525.42,
    hotels: ['Winner Inn Al Kheir', 'Al-Kiswah Towers'],
    detail:
      'A 20-night non-shifting package with 4 nights in Madinah and 16 nights in Makkah. Includes coach Hajj transfers, breakfast and dinner, Haramain train transfer, tours and guidance, and Mina camp.',
  },
  {
    code: 'A5500',
    name: 'Standard Classic',
    stars: 3,
    nights: 15,
    arrival: '10 May',
    departure: '25 May',
    mode: 'Non-shifting',
    double: 33000.94,
    triple: 28465.59,
    quad: 25487.07,
    hotels: ['Al-Kiswah Towers', 'Waqf Outhman'],
    detail:
      'A 15-night non-shifting option, with the displayed itinerary showing Makkah followed by Madinah. Includes coach transfers, meals, Haramain train transfer, support and Mina camp.',
  },
  {
    code: 'B1410',
    name: 'Luxury Extended',
    stars: 5,
    nights: 16,
    arrival: '4 May',
    departure: '20 May',
    mode: 'Shifting',
    double: 39776.03,
    triple: 34178.73,
    quad: 32013.4,
    hotels: ['Maden Hotel', 'Hilton Convention Jabal Omar'],
    detail:
      'A 16-day shifting itinerary with Madinah and Makkah hotel stays, followed by Mina camp. Group flights are shown from multiple departure regions in the supplied package artwork.',
  },
  {
    code: 'B1610',
    name: 'Standard Extended',
    stars: 3,
    nights: 20,
    arrival: '2 May',
    departure: '22 May',
    mode: 'Shifting',
    double: 31052.73,
    triple: 27626.86,
    quad: 26497.96,
    hotels: ['Valy Almadinah Hotel', 'Hilton Convention Jabal Omar', 'Manazel AlKhair Hotel'],
    detail:
      'A 20-day shifting itinerary across Madinah, Makkah and Aziziyah, with a Mina camp stay. The package artwork lists coach Hajj transfer, meals, Haramain train transfer and support.',
  },
];

export const services = [
  { icon: BusFront, title: 'Hajj Transfers', sub: 'By coach' },
  { icon: Utensils, title: 'Meals', sub: 'Breakfast & dinner' },
  { icon: TrainFront, title: 'Train Transfer', sub: 'Haramain line' },
  { icon: Headset, title: 'Support', sub: 'Tours & Islamic guidance' },
  { icon: TentTree, title: 'Mina Camp', sub: 'Al-Muaisem' },
];

export const journeyStops = [
  {
    icon: MapPinned,
    title: 'Madinah',
    description:
      'Hotel stay and time near Al-Masjid an-Nabawi, where included in your selected itinerary.',
  },
  {
    icon: Hotel,
    title: 'Makkah',
    description:
      'Hotel accommodation near Al-Masjid al-Haram, according to the package details.',
  },
  {
    icon: TentTree,
    title: 'Mina & Hajj',
    description:
      'Mina camp and Hajj transfer arrangements are listed among the package inclusions.',
  },
  {
    icon: Headset,
    title: 'Return',
    description:
      'Support and return arrangements. Confirm the final schedule with the organiser.',
  },
];

export const bookingSteps = [
  {
    step: 'STEP 01',
    title: 'Choose a package',
    description:
      'Compare dates, duration, hotels and room-sharing prices on this page.',
  },
  {
    step: 'STEP 02',
    title: 'Ask the team',
    description:
      'Send your selected package code, group size and room preference to Brother Yasser.',
  },
  {
    step: 'STEP 03',
    title: 'Confirm details',
    description:
      'Verify current availability, flights, final dates, terms and payment instructions directly before booking.',
  },
];

export const hotels = [
  {
    name: 'Madinah Hilton',
    dates: '6–10 May · 4 nights',
    walk: '3 min walk to an-Nabawi',
    img: '/images/hotel-madinah-hilton.jpg',
    city: 'Madinah',
    cropPosition: 'center center',
    cropScale: 1.08,
    cropOrigin: 'center center',
    holySite: 'Al-Masjid an-Nabawi',
    holyCityLabel: 'Madinah Holy Precinct',
    distanceMetric: '~320 m',
    distancePercent: 24,
    walkSummary: '3–4 min walk to King Fahd Gate (Gates 20–22)',
    address: "King Fahd Street, Bada'ah, Madinah 41419, Saudi Arabia",
    lat: 24.47211,
    lng: 39.6108,
    holyLat: 24.4672,
    holyLng: 39.6112,
    mapQuery: 'Madinah Hilton, King Fahd Street, Madinah, Saudi Arabia',
    highlights:
      'Situated directly in the northern central courtyard area facing Al-Masjid an-Nabawi, offering fast pedestrian access to King Fahd Gate and surrounding facilities.',
  },
  {
    name: 'Conrad Makkah',
    dates: '10–20 May · 10 nights',
    walk: '2 min walk to al-Haram',
    img: '/images/hotel-conrad-makkah.jpg',
    city: 'Makkah',
    cropPosition: 'center center',
    cropScale: 1.08,
    cropOrigin: 'center center',
    holySite: 'Al-Masjid al-Haram',
    holyCityLabel: 'Makkah Holy Mosque',
    distanceMetric: '~350 m',
    distancePercent: 26,
    walkSummary: '2–5 min walk toward King Fahd Gate (Gate 79)',
    address: 'Ibrahim Al Khalil Road, Jabal Omar, Makkah 21955, Saudi Arabia',
    lat: 21.419191,
    lng: 39.821746,
    holyLat: 21.422487,
    holyLng: 39.826206,
    mapQuery: 'Conrad Jabal Omar Makkah, Saudi Arabia',
    highlights:
      'Located inside the Jabal Omar complex on the western-southwestern side of Al-Masjid al-Haram with direct plaza access toward King Fahd Gate.',
  },
  {
    name: 'Diyar Ajwa by Hilton',
    dates: '5–9 May · 4 nights',
    walk: '3 min walk to an-Nabawi',
    img: '/images/hotel-diyar-ajwa.jpg',
    city: 'Madinah',
    cropPosition: 'center center',
    cropScale: 1.08,
    cropOrigin: 'center center',
    holySite: 'Al-Masjid an-Nabawi',
    holyCityLabel: 'Madinah Holy Precinct',
    distanceMetric: '~280 m',
    distancePercent: 21,
    walkSummary: '3–4 min walk to northern courtyard & Al-Majidi Gate',
    address: "159 Mus'ab bin Umair Street, Buddaah District, Madinah 42311, Saudi Arabia",
    lat: 24.47201,
    lng: 39.60848,
    holyLat: 24.4672,
    holyLng: 39.6112,
    mapQuery: 'Diyar Ajwa, Tapestry Collection by Hilton, Madinah, Saudi Arabia',
    highlights:
      'Positioned in the Buddaah central area just north-west of Al-Masjid an-Nabawi, giving convenient level walking access to the mosque courtyards.',
  },
  {
    name: 'Al-Kiswah Towers',
    dates: '6–22 May · 16 nights',
    walk: '15–20 min walk to al-Haram',
    img: '/images/hotel-kiswah-towers.jpg',
    city: 'Makkah',
    cropPosition: 'left top',
    cropScale: 1.9,
    cropOrigin: '16% 0%',
    holySite: 'Al-Masjid al-Haram',
    holyCityLabel: 'Makkah Holy Mosque',
    distanceMetric: '~1.3 km',
    distancePercent: 78,
    walkSummary: '15–20 min walk (~1.3–1.6 km) · scheduled shuttle available',
    address: 'At-Tayseer District, Al Gashla, Makkah 24231, Saudi Arabia',
    lat: 21.428,
    lng: 39.825,
    holyLat: 21.422487,
    holyLng: 39.826206,
    mapQuery: 'Al Kiswah Towers Hotel, At-Tayseer, Makkah, Saudi Arabia',
    highlights:
      'Located north of the Haram in the At-Tayseer district. Guests typically walk 15–20 minutes toward the northern/Umrah expansion gates or use shuttle services.',
  },
  {
    name: 'Winner Inn Al Kheir',
    dates: '2–6 May · 4 nights',
    walk: '3 min walk to an-Nabawi',
    img: '/images/hotel-winner-inn.jpg',
    city: 'Madinah',
    cropPosition: 'left top',
    cropScale: 1.9,
    cropOrigin: '16% 0%',
    holySite: 'Al-Masjid an-Nabawi',
    holyCityLabel: 'Madinah Holy Precinct',
    distanceMetric: '~350 m',
    distancePercent: 28,
    walkSummary: '3–6 min walk to Northern Central gates (Gates 12–14 / 326)',
    address: "Saad Bin Moath Street, Bada'ah District, Madinah 42311, Saudi Arabia",
    lat: 24.4716,
    lng: 39.60691,
    holyLat: 24.4672,
    holyLng: 39.6112,
    mapQuery: 'Winner Inn Al Kheir Hotel, Madinah, Saudi Arabia',
    highlights:
      'Set in the Northern Central (Al Markaziah) area of Madinah, within easy walking distance of the northern mosque courtyards and gates.',
  },
];

export const reviewPlaceholders = [
  {
    text: 'We are preparing this space for genuine feedback from Al Bait Guests pilgrims.',
    label: 'Verified guest feedback',
  },
  {
    text: 'Share your experience with the team so future pilgrims can make informed decisions.',
    label: 'Guest experience',
  },
  {
    text: 'Only confirmed customer reviews should be published in this section.',
    label: 'Community feedback',
  },
];

export const aboutBadges = [
  'Pilgrimage Services',
  'Group travel options',
  'Hajj 2027',
];

export const aboutChecklist = [
  'Compare double, triple and quad prices',
  'Review hotel and itinerary highlights',
  'Ask questions directly on WhatsApp',
];

export const urduScripts = {
  B3300:
    'لگژری کلاسک پیکج B3300 چودہ راتوں کا پیکج ہے۔ آمد 6 مئی اور روانگی 20 مئی ہے۔ ڈبل روم میں فی کس قیمت 65,651 سعودی ریال، ٹرپل میں 56,366 ریال اور کواڈ میں 49,706 ریال ہے۔ اس میں مدینہ ہلٹن اور کونراڈ مکہ کے ہوٹلز دکھائے گئے ہیں۔ کوچ کے ذریعے حج ٹرانسفر، ناشتہ اور رات کا کھانا، حرمین ٹرین، رہنمائی اور منیٰ کیمپ شامل ہیں۔ فلائٹس اس قیمت میں شامل نہیں ہیں۔',
  B3400:
    'پریمیم ایکسٹینڈڈ پیکج B3400 سولہ راتوں کا ہے۔ آمد 5 مئی اور روانگی 21 مئی ہے۔ ڈبل روم 42,997 ریال، ٹرپل 37,999 ریال اور کواڈ 35,703 ریال فی کس ہے۔ اس کے سفرنامے میں مدینہ، مکہ اور عزیزیہ کے قیام کے ساتھ منیٰ کیمپ شامل ہے۔ کوچ ٹرانسفر، کھانے، حرمین ٹرین اور سپورٹ بھی شامل ہیں۔ فلائٹس قیمت میں شامل نہیں ہیں۔',
  B5200:
    'اسٹینڈرڈ ایکسٹینڈڈ پیکج B5200 بیس راتوں کا ہے۔ آمد 2 مئی اور روانگی 22 مئی ہے۔ ڈبل روم فی کس 35,772 ریال، ٹرپل 30,987 ریال اور کواڈ 28,525 ریال ہے۔ مدینہ میں ونر اِن الخیر اور مکہ میں الکسوہ ٹاورز درج ہیں۔ پیکج میں کوچ حج ٹرانسفر، ناشتہ اور رات کا کھانا، حرمین ٹرین، رہنمائی اور منیٰ کیمپ شامل ہیں۔',
  A5500:
    'اسٹینڈرڈ کلاسک پیکج A5500 پندرہ راتوں کا ہے۔ آمد 10 مئی اور روانگی 25 مئی ہے۔ ڈبل روم 33,000 ریال، ٹرپل 28,465 ریال اور کواڈ 25,487 ریال فی کس ہے۔ ہوٹلز میں الکسوہ ٹاورز اور وقف عثمان درج ہیں۔ کوچ ٹرانسفر، ناشتہ اور رات کا کھانا، حرمین ٹرین، سپورٹ اور منیٰ کیمپ شامل ہیں۔',
  B1410:
    'لگژری ایکسٹینڈڈ پیکج B1410 سولہ دن کا ہے۔ آمد 4 مئی اور روانگی 20 مئی ہے۔ ڈبل روم فی کس 39,776 ریال، ٹرپل 34,178 ریال اور کواڈ 32,013 ریال ہے۔ اس میں مدینہ کا میڈن ہوٹل اور مکہ کا ہلٹن کنونشن جبل عمر دکھایا گیا ہے۔ پیکج میں کوچ ٹرانسفر، کھانے، حرمین ٹرین، سپورٹ اور منیٰ کیمپ شامل ہیں۔',
  B1610:
    'اسٹینڈرڈ ایکسٹینڈڈ پیکج B1610 بیس دن کا ہے۔ آمد 2 مئی اور روانگی 22 مئی ہے۔ ڈبل روم فی کس 31,052 ریال، ٹرپل 27,626 ریال اور کواڈ 26,497 ریال ہے۔ اس کے ہوٹلز میں ویلی المدینہ، ہلٹن کنونشن جبل عمر اور منازل الخیر شامل ہیں۔ کوچ ٹرانسفر، کھانے، حرمین ٹرین، سپورٹ اور منیٰ کیمپ شامل ہیں۔',
};
