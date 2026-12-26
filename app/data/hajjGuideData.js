export const hajjGuideLinks = [
  {
    href: '/hajj-guide/emergency-card',
    title: 'Pilgrim Emergency Card',
    desc: 'Downloadable Arabic & English hotel ID card',
    badge: 'ID Card',
  },
  {
    href: '/hajj-guide/manasik',
    title: 'Hajj Manasik & Duas',
    desc: 'Step-by-step 8–13 Dhul Hijjah rituals & audio',
    badge: 'Rituals',
  },
  {
    href: '/hajj-guide/prayer-times',
    title: 'Prayer Times & Weather',
    desc: 'Live Makkah & Madinah Salah & heat alert',
    badge: 'Live',
  },
  {
    href: '/hajj-guide/packing-checklist',
    title: 'Hajj Packing Checklist',
    desc: 'Interactive checklist saved on your phone',
    badge: 'Checklist',
  },
  {
    href: '/hajj-guide/currency-calculator',
    title: 'Multi-Currency Calculator',
    desc: 'Convert SAR packages to HKD, PKR, USD, GBP',
    badge: 'Rates',
  },
  {
    href: '/hajj-guide/nusuk-arabic',
    title: 'Nusuk & Arabic Phrases',
    desc: 'Rawdah guide, Ihram rules & taxi phrases',
    badge: 'Helper',
  },
  {
    href: '/hajj-guide/offline-app',
    title: 'Offline App (PWA)',
    desc: 'Install on home screen for offline access',
    badge: 'Offline',
  },
];

export const hotelArabicDirectory = [
  {
    name: 'Madinah Hilton',
    arabicName: 'فندق هيلتون المدينة',
    city: 'Madinah',
    arabicAddress: 'شارع الملك فهد، بضاعة، المنطقة المركزية الشمالية، المدينة المنورة',
    englishAddress: "King Fahd Street, Bada'ah, Northern Central Area, Madinah",
    landmark: 'Facing King Fahd Gate (Gates 20–22), Al-Masjid an-Nabawi',
  },
  {
    name: 'Conrad Makkah',
    arabicName: 'فندق كونراد جبل عمر مكة',
    city: 'Makkah',
    arabicAddress: 'طريق إبراهيم الخليل، جبل عمر، مكة المكرمة',
    englishAddress: 'Ibrahim Al Khalil Road, Jabal Omar, Makkah',
    landmark: 'Steps from King Fahd Gate (Gate 79), Al-Masjid al-Haram',
  },
  {
    name: 'Diyar Ajwa by Hilton',
    arabicName: 'فندق ديار عجوة من هيلتون',
    city: 'Madinah',
    arabicAddress: '١٥٩ شارع مصعب بن عمير، حي بضاعة، المدينة المنورة',
    englishAddress: "159 Mus'ab bin Umair Street, Buddaah District, Madinah",
    landmark: 'Near Northern Courtyard & Al-Majidi Gate',
  },
  {
    name: 'Al-Kiswah Towers',
    arabicName: 'فندق أبراج الكسوة',
    city: 'Makkah',
    arabicAddress: 'حي التيسير، القشلة، مكة المكرمة',
    englishAddress: 'At-Tayseer District, Al Gashla, Makkah',
    landmark: 'North of Masjid al-Haram (~1.3 km / hotel shuttle)',
  },
  {
    name: 'Winner Inn Al Kheir',
    arabicName: 'فندق وينر إن الخير',
    city: 'Madinah',
    arabicAddress: 'شارع سعد بن معاذ، المنطقة المركزية الشمالية، المدينة المنورة',
    englishAddress: 'Saad Bin Moath Street, Northern Central Area, Madinah',
    landmark: 'Near Northern Central Gates 12–14 / 326',
  },
  {
    name: 'Hilton Convention Jabal Omar',
    arabicName: 'فندق هيلتون للمؤتمرات جبل عمر',
    city: 'Makkah',
    arabicAddress: 'جبل عمر، أم القرى، مكة المكرمة',
    englishAddress: 'Jabal Omar, Umm Al Qura Road, Makkah',
    landmark: 'Jabal Omar complex overlooking Masjid al-Haram',
  },
  {
    name: 'Maden Hotel',
    arabicName: 'فندق مادن المدينة',
    city: 'Madinah',
    arabicAddress: 'المنطقة المركزية الشمالية، المدينة المنورة',
    englishAddress: 'Northern Central Area, Madinah',
    landmark: 'Short walk to northern courtyards of Al-Masjid an-Nabawi',
  },
  {
    name: 'Valy Almadinah Hotel',
    arabicName: 'فندق فالي المدينة',
    city: 'Madinah',
    arabicAddress: 'المنطقة المركزية، المدينة المنورة',
    englishAddress: 'Central Area, Madinah',
    landmark: 'Central Madinah precinct',
  },
];

export const manasikDays = [
  {
    id: 'day-8',
    dayLabel: '8th Dhul Hijjah',
    title: 'Yaum al-Tarwiyah — Ihram & Mina',
    location: 'Makkah → Mina',
    summary:
      'Enter the state of Ihram from your hotel in Makkah (if Tamattu), make intention (Niyyah) for Hajj, recite the Talbiyah continuously, and travel to Mina where you offer Dhuhr, Asr, Maghrib, Isha and Fajr shortened (Qasr) without combining.',
    checklist: [
      'Take Ghusl, wear Ihram garments (men), apply non-scented hygiene items.',
      'Pray two Sunnah rakats (outside prohibited times) and make Hajj intention.',
      'Recite Talbiyah frequently on the coach to Mina.',
      'Stay overnight in Mina camp (Al-Muaisem) and keep hydrated.',
    ],
    dua: {
      title: 'Talbiyah',
      arabic:
        'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
      transliteration:
        'Labbayka Allahumma labbayk, labbayka la sharika laka labbayk, innal-hamda wan-ni‘mata laka wal-mulk, la sharika lak.',
      english:
        'Here I am, O Allah, here I am. You have no partner, here I am. Surely all praise, grace and dominion belong to You. You have no partner.',
      urdu:
        'حاضر ہوں اے اللہ میں حاضر ہوں، تیرا کوئی شریک نہیں، تمام تعریفیں، نعمتیں اور بادشاہی تیرے ہی لیے ہے، تیرا کوئی شریک نہیں۔',
    },
  },
  {
    id: 'day-9',
    dayLabel: '9th Dhul Hijjah',
    title: 'Day of Arafah & Muzdalifah',
    location: 'Mina → Arafat → Muzdalifah',
    summary:
      'After Fajr, proceed to Arafat. Listen to the Khutbah and offer Dhuhr and Asr combined and shortened at Dhuhr time. Spend the afternoon standing in heartfelt Dua facing the Qiblah until sunset. After sunset, depart for Muzdalifah without praying Maghrib until you arrive, combine Maghrib and Isha, rest under the open sky, and collect pebbles.',
    checklist: [
      'Ensure you are inside the boundaries of Arafat before sunset.',
      'Pray Dhuhr + Asr combined (2+2 rakats) with one Adhan and two Iqamahs.',
      'Dedicate the afternoon to Dua, Istighfar, and Quran recitation.',
      'Wait until after sunset to leave for Muzdalifah; pray Maghrib + Isha there.',
      'Collect 49–70 small chickpea-sized pebbles in Muzdalifah (or Mina).',
    ],
    dua: {
      title: 'Best Dua of the Day of Arafah',
      arabic:
        'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
      transliteration:
        'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa ‘ala kulli shay’in qadir.',
      english:
        'There is no deity worthy of worship except Allah alone, without partner. To Him belongs dominion and praise, and He is over all things omnipotent.',
      urdu:
        'اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی اور اسی کے لیے تمام تعریف ہے اور وہ ہر چیز پر قادر ہے۔',
    },
  },
  {
    id: 'day-10',
    dayLabel: '10th Dhul Hijjah',
    title: 'Yaum al-Nahr — Jamarat, Hady, Halq & Tawaf al-Ifadah',
    location: 'Muzdalifah → Mina → Makkah',
    summary:
      'Pray Fajr in Muzdalifah and make Dua until bright daylight. Return to Mina and stone Jamarat al-Aqabah (the largest pillar) with 7 pebbles, reciting "Allahu Akbar" with each throw. Follow with Qurbani (Hady), shave or trim hair (Halq/Taqsir) to exit first Ihram restrictions, and perform Tawaf al-Ifadah & Sa‘i in Makkah.',
    checklist: [
      'Throw 7 pebbles at Jamarat al-Aqabah (largest pillar) saying Allahu Akbar.',
      'Confirm your Hady / Qurbani sacrifice has been arranged.',
      'Men shave or trim hair; women trim a fingertip length from hair ends.',
      'Perform Tawaf al-Ifadah (7 circuits) and Sa‘i between Safa and Marwah.',
    ],
    dua: {
      title: 'Dua at Safa & Marwah / Tawaf',
      arabic:
        'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
      transliteration:
        'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar.',
      english:
        'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
      urdu:
        'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی عطا فرما اور ہمیں آگ کے عذاب سے بچا۔',
    },
  },
  {
    id: 'day-11',
    dayLabel: '11th Dhul Hijjah',
    title: 'First Day of Tashreeq — Stone All 3 Jamarat',
    location: 'Mina',
    summary:
      'After solar noon (Zawal), stone all three Jamarat in order: Small (Sughra), Middle (Wusta), then Large (Aqabah), throwing 7 pebbles at each. Pause after the first and second pillars facing the Qiblah to make long Dua.',
    checklist: [
      'Wait until after Zawal (Dhuhr time) before stoning.',
      'Stone Small Jamarah (7 pebbles) → step aside and make long Dua.',
      'Stone Middle Jamarah (7 pebbles) → step aside and make long Dua.',
      'Stone Large Jamarah al-Aqabah (7 pebbles) → do not stop for Dua; return to camp.',
    ],
    dua: {
      title: 'Takbeer During Days of Tashreeq',
      arabic:
        'اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ',
      transliteration:
        'Allahu Akbar, Allahu Akbar, la ilaha illallah, wallahu Akbar, Allahu Akbar wa lillahil-hamd.',
      english:
        'Allah is the Greatest, Allah is the Greatest. There is no deity worthy of worship except Allah. Allah is the Greatest, Allah is the Greatest, and to Allah belongs all praise.',
      urdu:
        'اللہ سب سے بڑا ہے، اللہ سب سے بڑا ہے، اللہ کے سوا کوئی معبود نہیں، اور اللہ سب سے بڑا ہے، تمام تعریفیں اللہ کے لیے ہیں۔',
    },
  },
  {
    id: 'day-12',
    dayLabel: '12th Dhul Hijjah',
    title: 'Second Day of Tashreeq — Stone 3 Jamarat',
    location: 'Mina (→ Makkah)',
    summary:
      'After Zawal, repeat the stoning of all three Jamarat (7 pebbles each) with Dua after the first two. Pilgrims who leave Mina before sunset finish their stay early; otherwise, stay for the 13th Dhul Hijjah.',
    checklist: [
      'Follow your group leader schedule for safe crowd timings at Jamarat.',
      'Stone Small, Middle, and Large Jamarat after Dhuhr.',
      'Confirm with your group organiser whether leaving Mina on the 12th or 13th.',
    ],
    dua: {
      title: 'While Throwing Each Pebble',
      arabic: 'بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ',
      transliteration: 'Bismillahi, Allahu Akbar.',
      english: 'In the name of Allah, Allah is the Greatest.',
      urdu: 'اللہ کے نام سے، اللہ سب سے بڑا ہے۔',
    },
  },
  {
    id: 'day-13',
    dayLabel: '13th Dhul Hijjah',
    title: 'Final Day in Mina & Farewell Tawaf (al-Wada)',
    location: 'Mina → Masjid al-Haram',
    summary:
      'If staying on the 13th, stone all three Jamarat after Zawal and depart Mina. Before leaving Makkah for home or Madinah, perform Tawaf al-Wada (7 circuits around the Kaaba followed by 2 rakats behind Maqam Ibrahim) as your final act of worship in Makkah.',
    checklist: [
      'Stone all three Jamarat after Zawal (if staying on the 13th).',
      'Pack belongings and perform Tawaf al-Wada before departing Makkah.',
      'Offer 2 rakats at Maqam Ibrahim and drink Zamzam water with Dua.',
    ],
    dua: {
      title: 'Dua for Acceptance of Hajj',
      arabic: 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ',
      transliteration: 'Rabbana taqabbal minna innaka Antas-Sami‘ul-‘Alim.',
      english:
        'Our Lord, accept this from us. Indeed, You are the All-Hearing, the All-Knowing.',
      urdu: 'اے ہمارے رب! ہم سے قبول فرما، بے شک تو ہی سننے والا اور جاننے والا ہے۔',
    },
  },
];

export const packingCategories = [
  { id: 'all', label: 'All Items' },
  { id: 'ihram', label: 'Ihram & Men' },
  { id: 'women', label: 'Women' },
  { id: 'docs', label: 'Documents & Nusuk' },
  { id: 'health', label: 'Health & Heat Care' },
  { id: 'tech', label: 'Electronics & Comfort' },
];

export const defaultPackingItems = [
  { id: 'p1', category: 'ihram', label: '2 sets of white Ihram sheets (plus spare)' },
  { id: 'p2', category: 'ihram', label: 'Ihram money belt / waist pouch with zipper' },
  { id: 'p3', category: 'ihram', label: 'Open-toe sandals leaving ankles & instep uncovered' },
  { id: 'p4', category: 'ihram', label: 'Safety pins or clips for Ihram stability' },
  { id: 'p5', category: 'women', label: '4–5 breathable cotton abayas / modest loose outfits' },
  { id: 'p6', category: 'women', label: 'Lightweight cotton hijabs & non-slip underscarves' },
  { id: 'p7', category: 'women', label: 'Comfortable walking shoes + thick cotton socks for marble floors' },
  { id: 'p8', category: 'women', label: 'Small crossbody pouch for shoes, phone & Dua book' },
  { id: 'p9', category: 'docs', label: 'Passport, Hajj Visa printout & flight tickets' },
  { id: 'p10', category: 'docs', label: 'Nusuk app installed & Nusuk Card / vaccination proof' },
  { id: 'p11', category: 'docs', label: 'Printed & phone-wallpaper Pilgrim Emergency Card' },
  { id: 'p12', category: 'docs', label: 'SAR cash in small notes + international debit/credit card' },
  { id: 'p13', category: 'health', label: 'Unscented soap, deodorant & petroleum jelly (for chafing)' },
  { id: 'p14', category: 'health', label: 'UV-blocking folding umbrella & refillable water bottle' },
  { id: 'p15', category: 'health', label: 'Oral Rehydration Salts (ORS) / electrolyte sachets' },
  { id: 'p16', category: 'health', label: 'Prescribed medicines + pain relievers & blister plasters' },
  { id: 'p17', category: 'health', label: 'Disposable face masks & travel pocket tissues' },
  { id: 'p18', category: 'tech', label: '10,000–20,000 mAh power bank (carry in cabin bag!)' },
  { id: 'p19', category: 'tech', label: 'Saudi Type-G (3-pin UK style) universal travel adapter' },
  { id: 'p20', category: 'tech', label: 'Drawstring shoe bag (for carrying footwear inside Haram)' },
  { id: 'p21', category: 'tech', label: 'Pocket prayer mat & lightweight neck pillow for Mina/bus' },
];

export const arabicPhrases = [
  {
    category: 'Hotel & Taxi',
    english: 'Please take me to this hotel (show hotel card).',
    arabic: 'مِنْ فَضْلِكَ خُذْنِي إِلَى هٰذَا الْفُنْدُقِ',
    transliteration: 'Min fadlika khudhni ila hadhal-funduq.',
    urdu: 'براہِ کرم مجھے اس ہوٹل لے چلیں۔',
  },
  {
    category: 'Hotel & Taxi',
    english: 'How much is the fare to Masjid al-Haram?',
    arabic: 'بِكَمِ الأُجْرَةُ إِلَى الْمَسْجِدِ الْحَرَامِ؟',
    transliteration: 'Bikamil-ujratu ilal-Masjidil-Haram?',
    urdu: 'مسجد الحرام تک کرایہ کتنا ہے؟',
  },
  {
    category: 'Masjid Navigation',
    english: 'Where is King Fahd Gate (Gate 79)?',
    arabic: 'أَيْنَ بَوَّابَةُ الْمَلِكِ فَهْد (بَاب ٧٩)؟',
    transliteration: 'Ayna bawwabatul-Malik Fahd (Bab 79)?',
    urdu: 'باب الملک فہد (گیٹ 79) کس طرف ہے؟',
  },
  {
    category: 'Masjid Navigation',
    english: 'Where is the women’s prayer entrance?',
    arabic: 'أَيْنَ مَدْخَلُ مُصَلَّى النِّسَاءِ؟',
    transliteration: 'Ayna madkhalu musallan-nisa’?',
    urdu: 'خواتین کی نماز کا راستہ کہاں ہے؟',
  },
  {
    category: 'Support & Assistance',
    english: 'I need a wheelchair / electric cart for Tawaf and Sa‘i.',
    arabic: 'أَحْتَاجُ إِلَى كُرْسِيٍّ مُتَحَرِّكٍ لِلطَّوَافِ وَالسَّعْيِ',
    transliteration: 'Ahtaju ila kursiyyin mutaharrikin lit-tawafi was-sa‘i.',
    urdu: 'مجھے طواف اور سعی کے لیے وہیل چیئر درکار ہے۔',
  },
  {
    category: 'Support & Assistance',
    english: 'I am lost. Please call my group leader on this number.',
    arabic: 'أَنَا تَائِهٌ، مِن فَضْلِكَ اتَّصِلْ بِمُشْرِفِ الْحَمْلَةِ عَلَى هٰذَا الرَّقْمِ',
    transliteration: 'Ana ta’ihun, min fadlik ittasal bi-mushrifil-hamlah ‘ala hadhar-raqm.',
    urdu: 'میں راستہ بھول گیا ہوں، براہِ کرم اس نمبر پر میرے گروپ لیڈر کو کال کریں۔',
  },
  {
    category: 'Health & Pharmacy',
    english: 'Where is the nearest medical center or pharmacy?',
    arabic: 'أَيْنَ أَقْرَبُ مَرْكَزٍ طِبِّيٍّ أَوْ صَيْدَلِيَّةٍ؟',
    transliteration: 'Ayna aqrabu markazin tibbiyyin aw saydaliyyah?',
    urdu: 'قریب ترین کلینک یا میڈیکل اسٹور کہاں ہے؟',
  },
  {
    category: 'Hotel Reception',
    english: 'Can you please share the Wi-Fi password and breakfast timing?',
    arabic: 'مُمْكِنْ رَمْزُ الْوَايْ فَايْ وَمَوْعِدُ الإِفْطَارِ؟',
    transliteration: 'Mumkin ramzul-WiFi wa maw‘idul-iftar?',
    urdu: 'براہِ کرم وائی فائی پاسورڈ اور ناشتے کا وقت بتا دیں۔',
  },
];

export const nusukSteps = [
  {
    step: '01',
    title: 'Verify Your Nusuk Account & Passport',
    detail:
      'Download the official Nusuk app before departure, log in with your passport/visa details, and confirm your Saudi phone number or email works for OTP.',
  },
  {
    step: '02',
    title: 'Book Riyad ul-Jannah (Rawdah) Permit Early',
    detail:
      'Slots for Al-Masjid an-Nabawi’s Rawdah open in scheduled windows inside Nusuk. Check regularly during your Madinah dates and save a screenshot of the QR permit.',
  },
  {
    step: '03',
    title: 'Keep Your Nusuk Card Visible in Makkah & Mina',
    detail:
      'During Hajj days, always wear your official Nusuk ID card lanyard. It contains your camp sector, hotel details, and official checkpoint clearance.',
  },
  {
    step: '04',
    title: 'Save Hotel Arabic Names Offline',
    detail:
      'Take a screenshot of our Emergency Card and Arabic Taxi phrases so even if mobile data drops in Mina/Arafat, you can still communicate clearly.',
  },
];

export const ihramRules = {
  allowed: [
    'Unscented soap, unscented wet wipes, and unscented petroleum jelly',
    'Wearing glasses, watch, belt/pouch, and medical braces',
    'Using an umbrella for shade and changing into fresh Ihram sheets',
    'Women wear normal modest stitched clothing (without niqab/gloves touching face/hands)',
  ],
  avoid: [
    'Perfumes, scented lotions, scented tissues, or perfumed soap after Niyyah',
    'Cutting hair, trimming nails, or plucking hair while in Ihram',
    'Stitched fitted clothing for men (shirts, trousers, underwear, closed shoes)',
    'Covering the head directly with a cap/towel for men, or arguments & disputes',
  ],
};

export const fallbackCurrencyRates = {
  SAR: 1,
  HKD: 2.07,
  PKR: 74.2,
  USD: 0.2666,
  GBP: 0.211,
  EUR: 0.246,
  AED: 0.979,
  INR: 22.8,
};

export const currencyMeta = {
  SAR: { symbol: 'SAR', name: 'Saudi Riyal' },
  HKD: { symbol: 'HK$', name: 'Hong Kong Dollar' },
  PKR: { symbol: 'Rs', name: 'Pakistani Rupee' },
  USD: { symbol: '$', name: 'US Dollar' },
  GBP: { symbol: '£', name: 'British Pound' },
  EUR: { symbol: '€', name: 'Euro' },
  AED: { symbol: 'AED', name: 'UAE Dirham' },
  INR: { symbol: '₹', name: 'Indian Rupee' },
};
