// Popups students see when they open the app: the admin's announcement (centre)
// and then the founder's greeting (bottom-right card). Each at most once a day.
import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, ExternalLink, Megaphone } from 'lucide-react';
import styles from './SitePopups.module.css';
import { FOUNDER_NAME, FOUNDER_INITIALS, nameFromEmail } from '../supportChat.js';
import {
  popupsApi, safeLink, shouldShowGreeting, markGreetingShown, shouldShowAnnouncement, markAnnouncementShown,
} from '../sitePopups.js';

/** Bottom-right greeting card. `preview` renders it inline (Admin Dashboard). */
export function GreetingCard({ name, onChat, onClose, preview = false }) {
  return (
    <div
      className={`${styles.greeting} ${preview ? styles.greetingPreview : ''}`}
      role={preview ? undefined : 'dialog'}
      aria-label={preview ? undefined : `Message from ${FOUNDER_NAME}`}
    >
      <div className={styles.greetingHead}>
        <div className={styles.avatar} aria-hidden="true">{FOUNDER_INITIALS}<span className={styles.onlineDot} /></div>
        <div className={styles.greetingWho}>
          <div className={styles.greetingName}>{FOUNDER_NAME}</div>
          <div className={styles.greetingRole}>Founder, Smart Compiler</div>
        </div>
        <button type="button" className={styles.iconBtn} onClick={onClose} aria-label="Close message">
          <X size={16} aria-hidden="true" />
        </button>
      </div>
      <p className={styles.greetingText}>
        Hi {name} <span aria-hidden="true">👋</span> I&apos;m {FOUNDER_NAME}, I built Smart Compiler for students like you.
        Found a bug or have an idea? Message me, I reply personally.
      </p>
      <button type="button" className={styles.primaryBtn} onClick={onChat}>
        <MessageCircle size={16} aria-hidden="true" /> Chat with me
      </button>
    </div>
  );
}

/** Centre announcement. `preview` renders it inline without the backdrop. */
export function AnnouncementCard({ ann, onClose, preview = false }) {
  const href = safeLink(ann.link_url);
  const card = (
    <div
      className={`${styles.announce} ${preview ? styles.announcePreview : ''}`}
      role={preview ? undefined : 'dialog'}
      aria-modal={preview ? undefined : 'true'}
      aria-labelledby={preview ? undefined : 'site-announcement-title'}
    >
      <button type="button" className={`${styles.iconBtn} ${styles.announceClose}`} onClick={onClose} aria-label="Close announcement">
        <X size={18} aria-hidden="true" />
      </button>
      <div className={styles.announceEyebrow}><Megaphone size={14} aria-hidden="true" /> Announcement</div>
      <h2 id={preview ? undefined : 'site-announcement-title'} className={styles.announceTitle}>
        {ann.title || 'Your heading'}
      </h2>
      {ann.body && <p className={styles.announceBody}>{ann.body}</p>}
      <div className={styles.announceActions}>
        {href && (
          <a className={styles.primaryBtn} href={href} target="_blank" rel="noopener noreferrer" onClick={preview ? undefined : onClose}>
            {ann.link_label || 'Open link'} <ExternalLink size={14} aria-hidden="true" />
          </a>
        )}
        <button type="button" className={href ? styles.secondaryBtn : styles.primaryBtn} onClick={onClose}>
          {href ? 'Maybe later' : 'Got it'}
        </button>
      </div>
    </div>
  );
  if (preview) return card;
  return (
    <div className={styles.announceBackdrop} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      {card}
    </div>
  );
}

export default function SitePopups({ user, chatOpen, onOpenChat }) {
  const uid = user?.id;
  const [announcement, setAnnouncement] = useState(null);
  const [greeting, setGreeting] = useState(false);
  const pendingGreeting = useRef(false);
  const greetTimer = useRef(null);

  const showGreetingSoon = (delay) => {
    if (!pendingGreeting.current) return;
    clearTimeout(greetTimer.current);
    greetTimer.current = setTimeout(() => {
      pendingGreeting.current = false;
      markGreetingShown(uid);
      setGreeting(true);
    }, delay);
  };

  // Load settings once per signed-in student.
  useEffect(() => {
    if (!uid) return undefined;
    let cancelled = false;
    const start = setTimeout(() => {
      popupsApi.get().then((data) => {
        if (cancelled) return;
        pendingGreeting.current = Boolean(data?.greeting?.enabled) && shouldShowGreeting(uid);
        const ann = data?.announcement;
        if (ann && shouldShowAnnouncement(uid, ann)) {
          markAnnouncementShown(uid, ann);
          setAnnouncement(ann);            // greeting waits until this is closed
        } else {
          showGreetingSoon(600);
        }
      }).catch(() => {});
    }, 700);
    return () => { cancelled = true; clearTimeout(start); clearTimeout(greetTimer.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid]);

  // Opening the chat (from anywhere) means the greeting has done its job.
  useEffect(() => {
    if (!chatOpen) return undefined;
    const t = setTimeout(() => { pendingGreeting.current = false; setGreeting(false); }, 0);
    return () => clearTimeout(t);
  }, [chatOpen]);

  // Escape closes the announcement.
  useEffect(() => {
    if (!announcement) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') closeAnnouncement(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [announcement]);

  function closeAnnouncement() {
    setAnnouncement(null);
    showGreetingSoon(800);
  }

  if (!uid) return null;
  return (
    <>
      {announcement && <AnnouncementCard ann={announcement} onClose={closeAnnouncement} />}
      {greeting && !announcement && !chatOpen && (
        <GreetingCard
          name={nameFromEmail(user.email)}
          onClose={() => setGreeting(false)}
          onChat={() => { setGreeting(false); onOpenChat?.(); }}
        />
      )}
    </>
  );
}
