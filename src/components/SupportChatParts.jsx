// Shared pieces of the Student ↔ Founder chat (student panel + admin inbox).
// Messages are always rendered as plain text by React, never as HTML.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import styles from './SupportChat.module.css';
import { SUPPORT_MAX_LENGTH, charCount, formatDay, formatTime } from '../supportChat.js';

/** Grey ✓ = sent · blue ✓✓ = seen · clock = sending */
export function Ticks({ message }) {
  if (message.pending) {
    return (
      <svg className={styles.tickPending} width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-label="Sending">
        <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
      </svg>
    );
  }
  if (message.read_at) {
    return (
      <svg className={styles.tickSeen} width="17" height="12" viewBox="0 0 26 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-label={`Seen at ${formatTime(message.read_at)}`}>
        <title>{`Seen ${formatTime(message.read_at)}`}</title>
        <path d="M1.5 8.5l4.5 4.5L15 3" /><path d="M10 12.5l1 0.5L20.5 3" />
      </svg>
    );
  }
  return (
    <svg className={styles.tickSent} width="13" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-label="Sent">
      <title>Sent</title>
      <path d="M2 8.5l4 4L14 3.5" />
    </svg>
  );
}

export function TypingBubble({ label }) {
  return (
    <div className={styles.typingRow} aria-live="polite">
      <span className={styles.typingDots} aria-hidden="true"><i /><i /><i /></span>
      <span className={styles.typingLabel}>{label}</span>
    </div>
  );
}

/**
 * viewer: 'student' | 'founder' — whose screen this is (their messages go on the right).
 * onDelete(message) — admin only; shows a delete button with confirmation.
 */
export function MessageList({ messages, viewer, peerLabel, typingLabel, onDelete, emptyContent }) {
  const endRef = useRef(null);
  const [confirmId, setConfirmId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useLayoutEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages.length, typingLabel]);

  const days = messages.map(m => formatDay(m.created_at));
  return (
    <div className={styles.messages} role="log" aria-live="polite" aria-label="Messages">
      {messages.length === 0 && emptyContent}
      {messages.map((m, i) => {
        const day = days[i];
        const showDay = i === 0 || day !== days[i - 1];
        const mine = m.sender === viewer;
        return (
          <div key={m.id}>
            {showDay && <div className={styles.daySep}><span>{day}</span></div>}
            <div className={`${styles.row} ${mine ? styles.rowMine : styles.rowTheirs}`}>
              <div className={`${styles.bubble} ${mine ? styles.bubbleMine : styles.bubbleTheirs} ${m.failed ? styles.bubbleFailed : ''}`}>
                {!mine && peerLabel && <div className={styles.senderLabel}>{peerLabel}</div>}
                <div className={styles.body}>{m.body}</div>
                <div className={styles.meta}>
                  <time dateTime={m.created_at}>{formatTime(m.created_at)}</time>
                  {mine && <Ticks message={m} />}
                </div>
              </div>
              {onDelete && !m.pending && (
                confirmId === m.id ? (
                  <div className={styles.confirmDelete}>
                    <span>Delete?</span>
                    <button
                      type="button"
                      className={styles.confirmYes}
                      disabled={deletingId === m.id}
                      onClick={async () => {
                        setDeletingId(m.id);
                        try { await onDelete(m); } finally { setDeletingId(null); setConfirmId(null); }
                      }}
                    >
                      {deletingId === m.id ? '…' : 'Yes'}
                    </button>
                    <button type="button" className={styles.confirmNo} onClick={() => setConfirmId(null)}>No</button>
                  </div>
                ) : (
                  <button type="button" className={styles.deleteBtn} onClick={() => setConfirmId(m.id)} aria-label="Delete message" title="Delete message">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                    </svg>
                  </button>
                )
              )}
            </div>
          </div>
        );
      })}
      {typingLabel && <TypingBubble label={typingLabel} />}
      <div ref={endRef} />
    </div>
  );
}

/** Text box with a live character counter. Enter sends, Shift+Enter adds a new line. */
export function Composer({ onSend, onTyping, disabled, placeholder, autoFocus }) {
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const ref = useRef(null);
  const count = charCount(text);
  const over = count > SUPPORT_MAX_LENGTH;
  const canSend = !disabled && !sending && text.trim().length > 0 && !over;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [text]);

  useEffect(() => { if (autoFocus) ref.current?.focus(); }, [autoFocus]);

  async function submit() {
    if (!canSend) return;
    const value = text;
    setSending(true);
    setText('');
    try {
      const ok = await onSend(value.trim());
      if (ok === false) setText(value); // keep the text if sending failed
    } finally {
      setSending(false);
      ref.current?.focus();
    }
  }

  return (
    <div className={styles.composer}>
      <textarea
        ref={ref}
        className={styles.input}
        value={text}
        rows={1}
        maxLength={SUPPORT_MAX_LENGTH * 2}
        placeholder={placeholder}
        disabled={disabled}
        aria-label="Message"
        onChange={(e) => { setText(e.target.value); if (e.target.value) onTyping?.(); }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            submit();
          }
        }}
      />
      <div className={styles.composerSide}>
        <span className={`${styles.counter} ${over ? styles.counterOver : count > SUPPORT_MAX_LENGTH * 0.9 ? styles.counterNear : ''}`} aria-live="polite">
          {count}/{SUPPORT_MAX_LENGTH}
        </span>
        <button type="button" className={styles.sendBtn} onClick={submit} disabled={!canSend} aria-label="Send message" title="Send (Enter)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
