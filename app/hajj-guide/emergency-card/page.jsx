'use client';

import { useMemo, useState } from 'react';
import { Download, Printer, MessageCircle, ShieldAlert } from 'lucide-react';
import GuidePageShell from '../../components/GuidePageShell';
import { hotelArabicDirectory } from '../../data/hajjGuideData';
import { PHONE_DISPLAY, getWhatsAppUrl, packages } from '../../data/siteData';

const BLOOD_GROUPS = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

export default function EmergencyCardPage() {
  const [name, setName] = useState('Haji Muhammad Ahmed');
  const [pkgCode, setPkgCode] = useState('B3300');
  const [makkahHotel, setMakkahHotel] = useState('Conrad Makkah');
  const [madinahHotel, setMadinahHotel] = useState('Madinah Hilton');
  const [minaCamp, setMinaCamp] = useState('Al-Muaisem Camp');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [familyPhone, setFamilyPhone] = useState('+852 ');
  const [medicalNote, setMedicalNote] = useState('None');

  const makkahInfo = useMemo(
    () => hotelArabicDirectory.find((h) => h.name === makkahHotel) || hotelArabicDirectory[1],
    [makkahHotel]
  );
  const madinahInfo = useMemo(
    () => hotelArabicDirectory.find((h) => h.name === madinahHotel) || hotelArabicDirectory[0],
    [madinahHotel]
  );
  const selectedPkg = useMemo(
    () => packages.find((p) => p.code === pkgCode) || packages[0],
    [pkgCode]
  );

  const downloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#290435';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Header band
    const grad = ctx.createLinearGradient(0, 0, 1080, 260);
    grad.addColorStop(0, '#5b0b70');
    grad.addColorStop(1, '#3a044a');
    ctx.fillStyle = grad;
    ctx.fillRect(40, 40, 1000, 210);

    ctx.strokeStyle = '#d6ad58';
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, 1000, 1400);

    ctx.fillStyle = '#f6df98';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('AL BAIT GUESTS · HAJJ 2027 EMERGENCY CARD', 78, 102);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 46px sans-serif';
    ctx.fillText(name || 'Pilgrim Name', 78, 168);

    ctx.fillStyle = '#e8d3ec';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText(
      `Package: ${selectedPkg.code} (${selectedPkg.name})  |  Blood Group: ${bloodGroup}`,
      78,
      218
    );

    // Body white panel
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(68, 280, 944, 1120);

    const drawBlock = (y, label, primary, secondary, rtlText) => {
      ctx.fillStyle = '#7b1590';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(label, 102, y);

      ctx.fillStyle = '#25142e';
      ctx.font = 'bold 32px sans-serif';
      ctx.fillText(primary, 102, y + 42);

      if (secondary) {
        ctx.fillStyle = '#5b4d63';
        ctx.font = '24px sans-serif';
        ctx.fillText(secondary, 102, y + 80);
      }

      if (rtlText) {
        ctx.save();
        ctx.direction = 'rtl';
        ctx.textAlign = 'right';
        ctx.fillStyle = '#40104e';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText(rtlText, 978, y + 124);
        ctx.restore();
      }

      ctx.strokeStyle = '#eaddec';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(102, y + 150);
      ctx.lineTo(978, y + 150);
      ctx.stroke();
    };

    drawBlock(
      340,
      'MAKKAH HOTEL (FOR TAXI / VOLUNTEERS)',
      makkahInfo.name,
      makkahInfo.englishAddress,
      `${makkahInfo.arabicName} — ${makkahInfo.arabicAddress}`
    );

    drawBlock(
      535,
      'MADINAH HOTEL (FOR TAXI / VOLUNTEERS)',
      madinahInfo.name,
      madinahInfo.englishAddress,
      `${madinahInfo.arabicName} — ${madinahInfo.arabicAddress}`
    );

    drawBlock(
      730,
      'MINA CAMP & MEDICAL NOTE',
      minaCamp || 'Al-Muaisem',
      `Medical / Allergy: ${medicalNote || 'None'}`,
      'أنا حاج، يرجى مساعدتي للوصول إلى فندقي أو مشرف الحملة'
    );

    drawBlock(
      925,
      'GROUP LEADER / ORGANISER (AL BAIT GUESTS)',
      `Brother Yasser: ${PHONE_DISPLAY}`,
      `Family Emergency Contact: ${familyPhone || 'Not provided'}`,
      `مشرف الحملة: ${PHONE_DISPLAY}`
    );

    ctx.fillStyle = '#5b0b70';
    ctx.fillRect(102, 1135, 876, 190);
    ctx.fillStyle = '#f6df98';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('KEEP THIS CARD SAVED ON YOUR PHONE LOCK SCREEN', 135, 1195);
    ctx.fillStyle = '#ffffff';
    ctx.font = '24px sans-serif';
    ctx.fillText('Also carry a printed copy inside your Ihram waist pouch or lanyard.', 135, 1245);
    ctx.fillText('Saudi Emergency: 911  |  Ambulance: 997  |  Al Bait Guests', 135, 1290);

    const link = document.createElement('a');
    link.download = `hajj-emergency-card-${(name || 'pilgrim').toLowerCase().replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const whatsappSummary = `Assalamu Alaikum, here is my Hajj Emergency Card:\nName: ${name}\nPackage: ${pkgCode}\nMakkah Hotel: ${makkahInfo.name} (${makkahInfo.arabicName})\nMadinah Hotel: ${madinahInfo.name} (${madinahInfo.arabicName})\nMina Camp: ${minaCamp}\nBlood Group: ${bloodGroup}\nFamily Contact: ${familyPhone}`;

  return (
    <GuidePageShell
      eyebrow="Safety & Identification"
      title="Pilgrim Emergency Card Generator"
      subtitle="Create a bilingual English & Arabic emergency hotel ID card. Save it as your phone lock-screen wallpaper or print a copy for your waist pouch."
      activeHref="/hajj-guide/emergency-card"
    >
      <div className="guide-split">
        <form
          className="guide-panel no-print"
          onSubmit={(e) => {
            e.preventDefault();
            downloadPng();
          }}
        >
          <h2 className="guide-panel-title">Enter Pilgrim Details</h2>

          <div className="guide-form-grid">
            <div className="field">
              <label htmlFor="ec-name">Pilgrim Full Name</label>
              <input
                id="ec-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name as on passport"
              />
            </div>

            <div className="field">
              <label htmlFor="ec-pkg">Package Code</label>
              <select
                id="ec-pkg"
                value={pkgCode}
                onChange={(e) => setPkgCode(e.target.value)}
              >
                {packages.map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.code} — {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="ec-makkah">Makkah Hotel</label>
              <select
                id="ec-makkah"
                value={makkahHotel}
                onChange={(e) => setMakkahHotel(e.target.value)}
              >
                {hotelArabicDirectory
                  .filter((h) => h.city === 'Makkah')
                  .map((h) => (
                    <option key={h.name} value={h.name}>
                      {h.name}
                    </option>
                  ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="ec-madinah">Madinah Hotel</label>
              <select
                id="ec-madinah"
                value={madinahHotel}
                onChange={(e) => setMadinahHotel(e.target.value)}
              >
                {hotelArabicDirectory
                  .filter((h) => h.city === 'Madinah')
                  .map((h) => (
                    <option key={h.name} value={h.name}>
                      {h.name}
                    </option>
                  ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="ec-mina">Mina Camp</label>
              <input
                id="ec-mina"
                value={minaCamp}
                onChange={(e) => setMinaCamp(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="ec-blood">Blood Group</label>
              <select
                id="ec-blood"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
              >
                {BLOOD_GROUPS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="ec-family">Family Emergency Number</label>
              <input
                id="ec-family"
                value={familyPhone}
                onChange={(e) => setFamilyPhone(e.target.value)}
                placeholder="+852 / +92 ..."
              />
            </div>

            <div className="field">
              <label htmlFor="ec-med">Medical Note / Allergies</label>
              <input
                id="ec-med"
                value={medicalNote}
                onChange={(e) => setMedicalNote(e.target.value)}
                placeholder="Diabetes, Asthma, None..."
              />
            </div>
          </div>

          <div className="guide-action-row">
            <button type="submit" className="btn btn-purple">
              <Download size={16} aria-hidden="true" />
              <span>Download Card (PNG)</span>
            </button>
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => window.print()}
            >
              <Printer size={16} aria-hidden="true" />
              <span>Print Card</span>
            </button>
            <a
              className="btn btn-wa-green"
              href={getWhatsAppUrl(whatsappSummary)}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Save to WhatsApp</span>
            </a>
          </div>
        </form>

        <div className="emergency-preview-wrap">
          <article className="emergency-card" aria-label="Emergency Card Preview">
            <div className="emergency-card-head">
              <div>
                <span className="emergency-badge">
                  <ShieldAlert size={14} aria-hidden="true" />
                  <span>AL BAIT GUESTS · HAJJ 2027</span>
                </span>
                <h2>{name || 'Pilgrim Name'}</h2>
              </div>
              <div className="emergency-meta-chips">
                <span>Pkg: {selectedPkg.code}</span>
                <span>Blood: {bloodGroup}</span>
              </div>
            </div>

            <div className="emergency-card-body">
              <div className="emergency-row">
                <small>MAKKAH HOTEL (SHOW TO TAXI / POLICE)</small>
                <strong>{makkahInfo.name}</strong>
                <span>{makkahInfo.englishAddress}</span>
                <p className="emergency-arabic" lang="ar" dir="rtl">
                  {makkahInfo.arabicName} — {makkahInfo.arabicAddress}
                </p>
              </div>

              <div className="emergency-row">
                <small>MADINAH HOTEL (SHOW TO TAXI / POLICE)</small>
                <strong>{madinahInfo.name}</strong>
                <span>{madinahInfo.englishAddress}</span>
                <p className="emergency-arabic" lang="ar" dir="rtl">
                  {madinahInfo.arabicName} — {madinahInfo.arabicAddress}
                </p>
              </div>

              <div className="emergency-row">
                <small>MINA CAMP &amp; HEALTH INFO</small>
                <strong>{minaCamp || 'Al-Muaisem'}</strong>
                <span>Medical Note: {medicalNote || 'None'}</span>
                <p className="emergency-arabic" lang="ar" dir="rtl">
                  أنا حاج، يرجى مساعدتي للوصول إلى فندقي أو مشرف الحملة
                </p>
              </div>

              <div className="emergency-row emergency-row--contacts">
                <div>
                  <small>GROUP ORGANISER</small>
                  <strong>Brother Yasser</strong>
                  <span>{PHONE_DISPLAY}</span>
                </div>
                <div>
                  <small>FAMILY EMERGENCY</small>
                  <strong>Relative Contact</strong>
                  <span>{familyPhone || 'Not added'}</span>
                </div>
                <div>
                  <small>SAUDI EMERGENCY</small>
                  <strong>911 / Ambulance 997</strong>
                  <span>Haram / Makkah Support</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </GuidePageShell>
  );
}
