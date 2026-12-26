'use client';

import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { packages, PHONE_DISPLAY, urduScripts } from '../data/siteData';

export default function Chatbot() {
  const [show, setShow] = useState(false);
  const [messages, setMessages] = useState([
    {
      who: 'bot',
      text: 'السلام علیکم!\nمیں البیت گیسٹس کا پیکج اسسٹنٹ ہوں۔ آپ کس حج پیکج کی تفصیل جاننا چاہتے ہیں؟ نیچے کسی پیکج کو منتخب کریں۔',
    },
  ]);
  const [input, setInput] = useState('');

  const reply = (text) => {
    const normalized = text.toLowerCase();
    const matchedPkg = packages.find((item) =>
      normalized.includes(item.code.toLowerCase())
    );
    if (matchedPkg) return urduScripts[matchedPkg.code];
    if (normalized.includes('price') || normalized.includes('قیمت')) {
      return 'قیمت فی کس سعودی ریال میں ہے اور فلائٹس شامل نہیں۔ ڈبل، ٹرپل یا کواڈ روم کے حساب سے قیمت بدلتی ہے۔ درست دستیابی اور تازہ قیمت کے لیے براہِ کرم واٹس ایپ پر رابطہ کریں۔';
    }
    if (normalized.includes('flight') || normalized.includes('فلائٹ')) {
      return 'پیکج کی دکھائی گئی قیمت میں فلائٹس شامل نہیں ہیں۔ کچھ پیکجز میں گروپ فلائٹس کی دستیابی درج ہے۔ روانگی کے شہر اور فلائٹ کی تفصیل کے لیے Brother Yasser سے رابطہ کریں۔';
    }
    if (normalized.includes('contact') || normalized.includes('رابطہ')) {
      return `آپ Brother Yasser سے واٹس ایپ پر رابطہ کر سکتے ہیں: ${PHONE_DISPLAY}۔`;
    }
    return 'جی ضرور۔ آپ B3300، B3400، B5200، A5500، B1410 یا B1610 میں سے پیکج کوڈ لکھیں، میں اس کی اردو میں تفصیل بتا دوں گا۔ مزید تصدیق کے لیے Brother Yasser سے واٹس ایپ پر رابطہ کریں۔';
  };

  const send = (text) => {
    if (!text.trim()) return;
    setMessages((prev) => [
      ...prev,
      { who: 'user', text },
      { who: 'bot', text: reply(text) },
    ]);
    setInput('');
  };

  return (
    <>
      <button
        type="button"
        className="chat-launch"
        onClick={() => setShow((prev) => !prev)}
        aria-label={show ? 'Close Urdu package assistant' : 'Open Urdu package assistant'}
        aria-expanded={show}
      >
        {show ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {show && (
        <div
          className="chat-panel"
          role="dialog"
          aria-label="Urdu Hajj Packages Assistant"
        >
          <div className="chat-head">
            <div>
              <b>Hajj Packages Assistant</b>
              <small dir="rtl">اردو میں پیکج کی معلومات</small>
            </div>
            <button
              type="button"
              className="chat-close-btn"
              onClick={() => setShow(false)}
              aria-label="Close assistant"
            >
              <X size={18} />
            </button>
          </div>

          <div className="chat-body">
            <div className="bubble" dir="rtl">
              یہ خودکار معلوماتی اسسٹنٹ ہے۔ کوئی AI یا بیرونی API استعمال نہیں ہوتی۔
            </div>

            {messages.map((message, index) => (
              <div
                key={index}
                className={`bubble ${message.who === 'user' ? 'user' : ''}`}
                dir={message.who === 'bot' ? 'rtl' : 'auto'}
              >
                {message.text}
              </div>
            ))}

            <div className="chat-options">
              {packages.map((pkg) => (
                <button
                  key={pkg.code}
                  type="button"
                  onClick={() => send(pkg.code)}
                >
                  {pkg.code} — {pkg.name} کی تفصیل
                </button>
              ))}
              <button type="button" onClick={() => send('price')}>
                قیمت اور روم کی معلومات
              </button>
              <button type="button" onClick={() => send('contact')}>
                رابطہ کیسے کریں؟
              </button>
            </div>
          </div>

          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اپنا سوال لکھیں…"
              dir="rtl"
              aria-label="Ask a question in Urdu or enter a package code"
            />
            <button type="submit" aria-label="Send message">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
