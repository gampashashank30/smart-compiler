// Admin side of the Student ↔ Founder chat: inbox list + conversation, inside the Admin Dashboard.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import styles from './SupportChat.module.css';
import { Composer, MessageList } from './SupportChatParts.jsx';
import {
  formatShort, joinTypingChannel, subscribeSupportMessages, supportApi, upsertMessage,
} from '../supportChat.js';

const POLL_MS = 10000; // only while the live connection is down

export default function SupportInbox({ onUnreadChange }) {
  const [threads, setThreads] = useState([]);
  const [totals, setTotals] = useState({ conversations: 0, messages: 0, unread: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [live, setLive] = useState(false);
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [threadLoading, setThreadLoading] = useState(false);
  const [actionError, setActionError] = useState('');
  const [studentTyping, setStudentTyping] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearing, setClearing] = useState(false);
  const activeRef = useRef(null);
  const typingRef = useRef(null);
  const typingTimer = useRef(null);
  const refreshTimer = useRef(null);
  const tmpId = useRef(0);

  useEffect(() => { activeRef.current = activeId; }, [activeId]);

  const loadThreads = useCallback(async () => {
    try {
      const data = await supportApi.threads();
      setThreads(data.threads || []);
      setTotals(data.totals || { conversations: 0, messages: 0, unread: 0 });
      onUnreadChange?.(data.totals?.unread || 0);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [onUnreadChange]);

  // Coalesce bursts of live events into one refresh of the list/counts.
  const scheduleThreadsRefresh = useCallback(() => {
    clearTimeout(refreshTimer.current);
    refreshTimer.current = setTimeout(loadThreads, 400);
  }, [loadThreads]);

  const markActiveRead = useCallback((sid) => {
    supportApi.markThreadRead(sid).then(scheduleThreadsRefresh).catch(() => {});
  }, [scheduleThreadsRefresh]);

  const loadThread = useCallback(async (sid, { quiet = false } = {}) => {
    try {
      const data = await supportApi.thread(sid);
      if (activeRef.current !== sid) return;
      setMessages(data.messages || []);
      if ((data.messages || []).some(m => m.sender === 'student' && !m.read_at)) markActiveRead(sid);
    } catch (err) {
      setActionError(err.message);
    } finally {
      if (!quiet) setThreadLoading(false);
    }
  }, [markActiveRead]);

  // Live updates for every conversation (admin), 10 s fallback when disconnected.
  useEffect(() => {
    const firstLoad = setTimeout(loadThreads, 0);
    let pollTimer = null;
    const stopPolling = () => { if (pollTimer) { clearInterval(pollTimer); pollTimer = null; } };
    const unsubscribe = subscribeSupportMessages({
      studentId: null,
      onChange: (ev) => {
        const sid = activeRef.current;
        if (ev.type === 'delete') {
          setMessages(prev => prev.filter(m => m.id !== ev.id));
        } else if (ev.row && sid && ev.row.student_id === sid) {
          const { id, sender, body, created_at, read_at } = ev.row;
          setMessages(prev => upsertMessage(prev, { id, sender, body, created_at, read_at }));
          if (ev.type === 'insert' && sender === 'student') {
            setStudentTyping(false);
            if (document.visibilityState === 'visible') markActiveRead(sid);
          }
        }
        scheduleThreadsRefresh();
      },
      onStatus: (status) => {
        if (status === 'SUBSCRIBED') {
          setLive(true);
          stopPolling();
          loadThreads();
          if (activeRef.current) loadThread(activeRef.current, { quiet: true });
        } else {
          setLive(false);
          if (!pollTimer) {
            pollTimer = setInterval(() => {
              loadThreads();
              if (activeRef.current) loadThread(activeRef.current, { quiet: true });
            }, POLL_MS);
          }
        }
      },
    });
    return () => { clearTimeout(firstLoad); unsubscribe(); stopPolling(); clearTimeout(refreshTimer.current); };
  }, [loadThreads, loadThread, markActiveRead, scheduleThreadsRefresh]);

  // Open a conversation: load it and join its typing channel.
  useEffect(() => {
    if (!activeId) return undefined;
    const firstLoad = setTimeout(() => loadThread(activeId), 0);
    typingRef.current = joinTypingChannel(activeId, 'founder', () => {
      setStudentTyping(true);
      clearTimeout(typingTimer.current);
      typingTimer.current = setTimeout(() => setStudentTyping(false), 3500);
    });
    return () => {
      clearTimeout(firstLoad);
      typingRef.current?.leave();
      typingRef.current = null;
      clearTimeout(typingTimer.current);
    };
  }, [activeId, loadThread]);

  // Open a conversation (reset the view first, then the effect above loads it).
  const openThread = useCallback((sid) => {
    if (sid === activeRef.current) return;
    setMessages([]);
    setActionError('');
    setConfirmClear(false);
    setStudentTyping(false);
    setThreadLoading(true);
    setActiveId(sid);
  }, []);

  const active = threads.find(t => t.student_id === activeId) || null;

  const visibleThreads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return q ? threads.filter(t => t.name.toLowerCase().includes(q) || t.email.toLowerCase().includes(q)) : threads;
  }, [threads, search]);

  async function reply(text) {
    const sid = activeId;
    if (!sid) return false;
    setActionError('');
    const temp = { id: `tmp-${++tmpId.current}`, sender: 'founder', body: text, created_at: new Date().toISOString(), read_at: null, pending: true };
    setMessages(prev => [...prev, temp]);
    try {
      const { message } = await supportApi.reply(sid, text);
      setMessages(prev => upsertMessage(prev.filter(m => m.id !== temp.id), message));
      scheduleThreadsRefresh();
      return true;
    } catch (err) {
      setMessages(prev => prev.filter(m => m.id !== temp.id));
      setActionError(err.message);
      return false;
    }
  }

  async function deleteMessage(m) {
    setActionError('');
    try {
      await supportApi.deleteMessage(m.id);
      setMessages(prev => prev.filter(x => x.id !== m.id));
      scheduleThreadsRefresh();
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function clearConversation() {
    if (!activeId) return;
    setClearing(true);
    setActionError('');
    try {
      await supportApi.clearThread(activeId);
      setMessages([]);
      setActiveId(null);
      await loadThreads();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setClearing(false);
      setConfirmClear(false);
    }
  }

  if (loading) {
    return <div className={styles.centerState}><div className={styles.spinner} />Loading messages…</div>;
  }
  if (error && threads.length === 0) {
    return (
      <div className={styles.centerState}>
        <span className={styles.errorText}>{error}</span>
        <span className={styles.mutedText}>Run support_chat_migration.sql in Supabase if you have not yet.</span>
        <button type="button" className={styles.retryBtn} onClick={() => { setLoading(true); loadThreads(); }}>Try again</button>
      </div>
    );
  }

  return (
    <div className={styles.inbox}>
      <div className={styles.inboxStats}>
        <div className={styles.inboxStat}><strong>{totals.conversations}</strong><span>Conversations</span></div>
        <div className={styles.inboxStat}><strong>{totals.messages}</strong><span>Messages</span></div>
        <div className={`${styles.inboxStat} ${totals.unread ? styles.inboxStatAlert : ''}`}><strong>{totals.unread}</strong><span>Unread</span></div>
        <div className={styles.inboxLive}>
          <span className={`${styles.liveDot} ${live ? styles.liveDotOn : ''}`} aria-hidden="true" />{live ? 'Live' : 'Connecting…'}
        </div>
      </div>

      <div className={styles.inboxBody}>
        <div className={`${styles.threadList} ${activeId ? styles.threadListHiddenMobile : ''}`}>
          <input
            className={styles.threadSearch}
            type="search"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search conversations"
          />
          {visibleThreads.length === 0 ? (
            <div className={styles.threadEmpty}>{threads.length === 0 ? 'No messages from students yet.' : 'No match.'}</div>
          ) : visibleThreads.map(t => (
            <button
              key={t.student_id}
              type="button"
              className={`${styles.threadItem} ${t.student_id === activeId ? styles.threadItemActive : ''}`}
              onClick={() => openThread(t.student_id)}
            >
              <span className={styles.threadAvatar} aria-hidden="true">{(t.name[0] || '?').toUpperCase()}</span>
              <span className={styles.threadMain}>
                <span className={styles.threadTop}>
                  <span className={styles.threadName}>{t.name}</span>
                  <span className={styles.threadTime}>{formatShort(t.last_at)}</span>
                </span>
                <span className={styles.threadEmail}>{t.email}</span>
                <span className={styles.threadBottom}>
                  <span className={`${styles.threadPreview} ${t.unread_count ? styles.threadPreviewUnread : ''}`}>
                    {t.last_sender === 'founder' ? 'You: ' : ''}{t.last_body}
                  </span>
                  <span className={styles.threadCounts}>
                    <span className={styles.threadTotal} title="Messages in this conversation">{t.total_count}</span>
                    {t.unread_count > 0 && <span className={styles.threadUnread} title="Unread">{t.unread_count}</span>}
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>

        <div className={`${styles.thread} ${!activeId ? styles.threadHiddenMobile : ''}`}>
          {!active && !activeId ? (
            <div className={styles.centerState}><span className={styles.mutedText}>Select a conversation to read and reply.</span></div>
          ) : (
            <>
              <div className={styles.threadHeader}>
                <button type="button" className={styles.backBtn} onClick={() => setActiveId(null)} aria-label="Back to conversations">‹</button>
                <div className={styles.threadAvatar} aria-hidden="true">{((active?.name || '?')[0]).toUpperCase()}</div>
                <div className={styles.headerText}>
                  <div className={styles.headerTitle}>{active?.name || 'Student'}</div>
                  <div className={styles.headerSub}>
                    {studentTyping ? 'typing…' : `${active?.email || ''} · ${messages.length} message${messages.length === 1 ? '' : 's'}`}
                  </div>
                </div>
                {confirmClear ? (
                  <div className={styles.confirmDelete}>
                    <span>Delete whole chat?</span>
                    <button type="button" className={styles.confirmYes} onClick={clearConversation} disabled={clearing}>{clearing ? '…' : 'Yes'}</button>
                    <button type="button" className={styles.confirmNo} onClick={() => setConfirmClear(false)}>No</button>
                  </div>
                ) : (
                  <button type="button" className={styles.clearBtn} onClick={() => setConfirmClear(true)} disabled={messages.length === 0}>
                    Clear chat
                  </button>
                )}
              </div>
              {threadLoading ? (
                <div className={styles.centerState}><div className={styles.spinner} />Loading…</div>
              ) : (
                <MessageList
                  messages={messages}
                  viewer="founder"
                  peerLabel={active?.name || 'Student'}
                  typingLabel={studentTyping ? `${active?.name || 'Student'} is typing…` : ''}
                  onDelete={deleteMessage}
                  emptyContent={<div className={styles.centerState}><span className={styles.mutedText}>No messages.</span></div>}
                />
              )}
              {actionError && <div className={styles.sendError} role="alert">{actionError}</div>}
              <Composer
                key={activeId}
                onSend={reply}
                onTyping={() => typingRef.current?.sendTyping()}
                disabled={threadLoading}
                placeholder={`Reply to ${active?.name || 'student'}…`}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
