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

const quickPrompts = [
  ...packages.map((pkg) => ({
    label: pkg.code,
    prompt: `Tell me about package ${pkg.code} (${pkg.name})`,
  })),
  { label: 'Prices', prompt: 'What are the room prices and sharing options?' },
  { label: 'Hotels', prompt: 'Which hotels are included and how far are they?' },
  { label: 'Inclusions', prompt: 'What services are included in the packages?' },
  { label: 'Contact', prompt: 'How can I contact the team to book?' },
];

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
      text: 'Assalamu Alaikum! I am the Al Bait Guests Hajj Assistant.\nAsk me about Hajj 2027 packages, hotels, dates, or pricing, or tap a quick topic below.',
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
        aria-label={show ? 'Close Hajj package assistant' : 'Open Hajj package assistant'}
        aria-expanded={show}
      >
        {show ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {show && (
        <div
          className="chat-panel"
          role="dialog"
          aria-label="Al Bait Hajj Assistant"
        >
          <div className="chat-head">
            <div>
              <b>Al Bait Hajj Assistant</b>
              <small>Packages, hotels &amp; pricing help</small>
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
                    Chat on WhatsApp →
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
          </div>

          <div className="chat-options" aria-label="Quick questions">
            {quickPrompts.map((item) => (
              <button
                key={item.label}
                type="button"
                disabled={loading}
                onClick={() => send(item.prompt)}
              >
                {item.label}
              </button>
            ))}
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
              placeholder="Ask about packages, hotels, prices…"
              aria-label="Type your question"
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
