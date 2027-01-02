'use client';

import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { getWhatsAppUrl, packages } from '../data/siteData';

const CHAT_ENDPOINT =
  'https://vmn8n-machine-cah7d5daaeatbwdz.eastasia-01.azurewebsites.net/webhook/60379920-310a-443c-80a3-49ab78a2cd40/chat';
const SESSION_STORAGE_KEY = 'albait-n8n-chat-session-id';
const REQUEST_TIMEOUT_MS = 90000;
const FALLBACK_ERROR_MESSAGE =
  'Sorry, the assistant is not available right now. Please contact us on WhatsApp.';

function getOrCreateSessionId() {
  try {
    const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (existing) return existing;
  } catch {
    // Ignore sessionStorage read errors
  }

  const id = crypto.randomUUID();
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, id);
  } catch {
    // Ignore sessionStorage write errors
  }
  return id;
}

export default function Chatbot() {
  const [show, setShow] = useState(false);
  const [messages, setMessages] = useState([
    {
      who: 'bot',
      text: 'السلام علیکم!\nمیں البیت گیسٹس کا پیکج اسسٹنٹ ہوں۔ آپ کس حج پیکج کی تفصیل جاننا چاہتے ہیں؟ نیچے کسی پیکج کو منتخب کریں۔',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sessionIdRef = useRef(null);
  const abortRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    sessionIdRef.current = getOrCreateSessionId();
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  useEffect(() => {
    if (show && bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [show, messages, loading]);

  const send = async (rawText) => {
    const text = rawText.trim();
    if (!text || loading) return;

    if (!sessionIdRef.current) {
      sessionIdRef.current = getOrCreateSessionId();
    }

    setMessages((prev) => [...prev, { who: 'user', text }]);
    setInput('');
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(CHAT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'sendMessage',
          sessionId: sessionIdRef.current,
          chatInput: text,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const cleanedOutput = (typeof data?.output === 'string' ? data.output : '')
        .replace(/\*\*/g, '')
        .trim();

      if (!cleanedOutput) {
        throw new Error('Empty output');
      }

      setMessages((prev) => [...prev, { who: 'bot', text: cleanedOutput }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          who: 'bot',
          text: FALLBACK_ERROR_MESSAGE,
          isError: true,
        },
      ]);
    } finally {
      clearTimeout(timeoutId);
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setLoading(false);
    }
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

          <div className="chat-body" ref={bodyRef}>
            {messages.map((message, index) => (
              <div
                key={index}
                className={`bubble ${message.who === 'user' ? 'user' : ''}`}
                dir={message.isError ? 'ltr' : 'auto'}
              >
                {message.text}
                {message.isError && (
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="chat-wa-link"
                  >
                    WhatsApp Support →
                  </a>
                )}
              </div>
            ))}

            {loading && (
              <div
                className="bubble chat-typing"
                aria-live="polite"
                aria-label="Assistant is typing"
              >
                <span />
                <span />
                <span />
              </div>
            )}

            <div className="chat-options">
              {packages.map((pkg) => (
                <button
                  key={pkg.code}
                  type="button"
                  disabled={loading}
                  onClick={() => send(pkg.code)}
                >
                  {pkg.code} — {pkg.name} کی تفصیل
                </button>
              ))}
              <button
                type="button"
                disabled={loading}
                onClick={() => send('price')}
              >
                قیمت اور روم کی معلومات
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => send('contact')}
              >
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
            <button
              type="submit"
              aria-label="Send message"
              disabled={loading}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
