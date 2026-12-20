// Student side of the Student ↔ Founder chat: a slide-in panel.
import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './SupportChat.module.css';
import { Composer, MessageList } from './SupportChatParts.jsx';
import {
  joinTypingChannel, nameFromEmail, subscribeSupportMessages, supportApi, upsertMessage, FOUNDER_NAME, FOUNDER_INITIALS,
} from '../supportChat.js';

const POLL_MS = 10000; // only used while the live connection is down

export default function SupportChatPanel({ user, onClose, onUnreadChange }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sendError, setSendError] = useState('');
  const [live, setLive] = useState(false);
  const [founderTyping, setFounderTyping] = useState(false);
  const typingRef = useRef(null);
  const typingTimer = useRef(null);
  const tmpId = useRef(0);
  const studentId = user?.id;

  const markRead = useCallback(() => {
    supportApi.markRead().then(() => onUnreadChange?.(0)).catch(() => {});
  }, [onUnreadChange]);

  const load = useCallback(async () => {
    try {
      const data = await supportApi.list();
      setMessages((prev) => {
        const pending = prev.filter(m => m.pending);
        return [...(data.messages || []), ...pending];
      });
      setError('');
      if ((data.messages || []).some(m => m.sender === 'founder' && !m.read_at)) markRead();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [markRead]);

  // First load + live updates (with a 10 s fallback while disconnected).
  useEffect(() => {
    if (!studentId) return undefined;
    const firstLoad = setTimeout(load, 0);
    let pollTimer = null;
    const stopPolling = () => { if (pollTimer) { clearInterval(pollTimer); pollTimer = null; } };
    const unsubscribe = subscribeSupportMessages({
      studentId,
      onChange: (ev) => {
        if (ev.type === 'delete') {
          setMessages(prev => prev.filter(m => m.id !== ev.id));
        } else if (ev.row && ev.row.student_id === studentId) {
          const { id, sender, body, created_at, read_at } = ev.row;
          setMessages(prev => upsertMessage(prev, { id, sender, body, created_at, read_at }));
          if (ev.type === 'insert' && sender === 'founder') {
            setFounderTyping(false);
            if (document.visibilityState === 'visible') markRead();
          }
        }
      },
      onStatus: (status) => {
        if (status === 'SUBSCRIBED') {
          setLive(true);
          stopPolling();
          load(); // catch anything missed while reconnecting
        } else {
          setLive(false);
          if (!pollTimer) pollTimer = setInterval(load, POLL_MS);
        }
      },
    });
    typingRef.current = joinTypingChannel(studentId, 'student', () => {
      setFounderTyping(true);
      clearTimeout(typingTimer.current);
      typingTimer.current = setTimeout(() => setFounderTyping(false), 3500);
    });
    return () => {
      clearTimeout(firstLoad);
      unsubscribe();
      stopPolling();
      typingRef.current?.leave();
      typingRef.current = null;
      clearTimeout(typingTimer.current);
    };
  }, [studentId, load, markRead]);

  // Seen ticks when the student comes back to the tab.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible' && messages.some(m => m.sender === 'founder' && !m.read_at)) markRead();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [messages, markRead]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  async function send(text) {
    setSendError('');
    const temp = { id: `tmp-${++tmpId.current}`, sender: 'student', body: text, created_at: new Date().toISOString(), read_at: null, pending: true };
    setMessages(prev => [...prev, temp]);
    try {
      const { message } = await supportApi.send(text);
      setMessages(prev => upsertMessage(prev.filter(m => m.id !== temp.id), message));
      return true;
    } catch (err) {
      setMessages(prev => prev.filter(m => m.id !== temp.id));
      setSendError(err.message);
      return false;
    }
  }

  const name = nameFromEmail(user?.email);
  const welcome = (
    <div className={styles.welcome}>
      <div className={styles.welcomeAvatar} aria-hidden="true">{FOUNDER_INITIALS}</div>
      <h3 className={styles.welcomeTitle}>Hi {name}, welcome!</h3>
      <p className={styles.welcomeText}>
        I&apos;m {FOUNDER_NAME}, founder of Smart Compiler, and this is a direct chat with me. Ask about bugs, features, the tutor or anything
        you are stuck on. I read every message and reply personally, usually within a few hours.
      </p>
      <ul className={styles.welcomeTips}>
        <li>Up to 1000 characters per message</li>
        <li>A blue double tick means your message was seen</li>
      </ul>
    </div>
  );

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} />
      <aside className={styles.panel} role="dialog" aria-modal="true" aria-label={`Chat with ${FOUNDER_NAME}`}>
        <header className={styles.panelHeader}>
          <div className={styles.headerAvatar} aria-hidden="true">{FOUNDER_INITIALS}</div>
          <div className={styles.headerText}>
            <div className={styles.headerTitle}>{FOUNDER_NAME}</div>
            <div className={styles.headerSub}>
              {founderTyping ? 'typing…' : (
                <><span className={`${styles.liveDot} ${live ? styles.liveDotOn : ''}`} aria-hidden="true" />{live ? 'Founder, Smart Compiler' : 'Connecting…'} · usually replies within a few hours</>
              )}
            </div>
          </div>
          <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close chat">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </header>

        {loading ? (
          <div className={styles.centerState}><div className={styles.spinner} />Loading messages…</div>
        ) : error && messages.length === 0 ? (
          <div className={styles.centerState}>
            <span className={styles.errorText}>{error}</span>
            <button type="button" className={styles.retryBtn} onClick={() => { setLoading(true); load(); }}>Try again</button>
          </div>
        ) : (
          <MessageList
            messages={messages}
            viewer="student"
            peerLabel={FOUNDER_NAME}
            typingLabel={founderTyping ? `${FOUNDER_NAME} is typing…` : ''}
            emptyContent={welcome}
          />
        )}

        {sendError && <div className={styles.sendError} role="alert">{sendError}</div>}
        <Composer
          onSend={send}
          onTyping={() => typingRef.current?.sendTyping()}
          disabled={loading || (Boolean(error) && messages.length === 0)}
          placeholder="Type your message…"
          autoFocus
        />
      </aside>
    </>
  );
}
