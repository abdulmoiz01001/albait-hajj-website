'use client';

import { useEffect, useMemo, useState } from 'react';
import { Minus, Plus, RefreshCw, MessageCircle } from 'lucide-react';
import GuidePageShell from '../../components/GuidePageShell';
import { currencyMeta, fallbackCurrencyRates } from '../../data/hajjGuideData';
import { formatSar, getWhatsAppUrl, packages } from '../../data/siteData';

const CURRENCIES = Object.keys(currencyMeta);

export default function CurrencyCalculatorPage() {
  const [pkgCode, setPkgCode] = useState('B5200');
  const [room, setRoom] = useState('triple');
  const [people, setPeople] = useState(2);
  const [currency, setCurrency] = useState('PKR');
  const [rates, setRates] = useState(fallbackCurrencyRates);
  const [rateSource, setRateSource] = useState('Reference rates');
  const [loadingRates, setLoadingRates] = useState(false);

  const fetchRates = async () => {
    setLoadingRates(true);
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/SAR');
      if (!res.ok) throw new Error('Rate fetch failed');
      const json = await res.json();
      if (json?.rates) {
        const merged = { ...fallbackCurrencyRates };
        for (const c of CURRENCIES) {
          if (typeof json.rates[c] === 'number') merged[c] = json.rates[c];
        }
        setRates(merged);
        setRateSource('Live exchange rates');
      }
    } catch {
      setRateSource('Offline reference rates');
    } finally {
      setLoadingRates(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  const selectedPkg = useMemo(
    () => packages.find((p) => p.code === pkgCode) || packages[2],
    [pkgCode]
  );

  const sarPerPerson = selectedPkg[room];
  const sarTotal = sarPerPerson * people;
  const rate = rates[currency] || 1;
  const convertedTotal = sarTotal * rate;
  const meta = currencyMeta[currency];

  const formatConverted = (amount) =>
    new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(amount);

  return (
    <GuidePageShell
      eyebrow="Budget Planning"
      title="Multi-Currency Package Calculator"
      subtitle="Estimate your group total in SAR alongside PKR, HKD, USD, GBP, EUR, AED or INR using live exchange rates."
      activeHref="/hajj-guide/currency-calculator"
    >
      <div className="calc currency-calc-box">
        <div className="calc-main">
          <div className="currency-head-row">
            <div>
              <h3>Select Package, Room &amp; Currency</h3>
              <p className="currency-rate-note">
                1 SAR ≈ {rate.toFixed(3)} {currency} ({rateSource})
              </p>
            </div>
            <button
              type="button"
              className="map-back-btn"
              onClick={fetchRates}
            >
              <RefreshCw size={14} className={loadingRates ? 'is-spinning' : ''} />
              <span>Refresh Rates</span>
            </button>
          </div>

          <div className="currency-fields">
            <div className="field">
              <label htmlFor="cc-pkg">Package</label>
              <select
                id="cc-pkg"
                value={pkgCode}
                onChange={(e) => setPkgCode(e.target.value)}
              >
                {packages.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.code} — {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="cc-room">Room Sharing</label>
              <select
                id="cc-room"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
              >
                <option value="double">Double sharing</option>
                <option value="triple">Triple sharing</option>
                <option value="quad">Quad sharing</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="cc-currency">Display Currency</label>
              <select
                id="cc-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                {CURRENCIES.map((c) => (
                  <option key={c} value={c}>
                    {c} — {currencyMeta[c].name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="cc-people">Pilgrims</label>
              <div className="stepper" id="cc-people">
                <button
                  type="button"
                  onClick={() => setPeople(Math.max(1, people - 1))}
                  aria-label="Decrease pilgrims"
                >
                  <Minus size={15} />
                </button>
                <strong>{people}</strong>
                <button
                  type="button"
                  onClick={() => setPeople(Math.min(50, people + 1))}
                  aria-label="Increase pilgrims"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="calc-result">
          <small>Estimated total ({currency})</small>
          <strong>
            {meta.symbol} {formatConverted(convertedTotal)}
          </strong>
          <small>
            {formatSar(sarTotal)} SAR ({formatSar(sarPerPerson)} SAR × {people})
          </small>
          <a
            className="btn btn-purple calc-cta"
            target="_blank"
            rel="noreferrer"
            href={getWhatsAppUrl(
              `Assalamu Alaikum, please confirm ${selectedPkg.code} ${selectedPkg.name}, ${room} sharing, ${people} person(s). Total: ${formatSar(
                sarTotal
              )} SAR (approx ${meta.symbol} ${formatConverted(convertedTotal)}).`
            )}
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Confirm on WhatsApp</span>
          </a>
        </div>
      </div>

      <div className="guide-panel currency-table-panel">
        <h2 className="guide-panel-title">
          All Packages Comparison ({room} sharing · per person in {currency})
        </h2>
        <div className="currency-table-wrap">
          <table className="currency-table">
            <thead>
              <tr>
                <th>Package</th>
                <th>Duration</th>
                <th>Mode</th>
                <th>Rate (SAR)</th>
                <th>Approx ({currency})</th>
              </tr>
            </thead>
            <tbody>
              {packages.map((item) => (
                <tr key={item.code}>
                  <td>
                    <b>{item.code}</b> · {item.name}
                  </td>
                  <td>{item.nights} Nights</td>
                  <td>{item.mode}</td>
                  <td>{formatSar(item[room])} SAR</td>
                  <td>
                    <b>
                      {meta.symbol} {formatConverted(item[room] * rate)}
                    </b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </GuidePageShell>
  );
}
