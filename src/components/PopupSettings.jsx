// Admin Dashboard → Popups: turn the founder greeting on/off and build the announcement popup.
import { useEffect, useMemo, useState } from 'react';
import styles from './PopupSettings.module.css';
import { GreetingCard, AnnouncementCard } from './SitePopups.jsx';
import { popupsApi, POPUP_LIMITS, safeLink } from '../sitePopups.js';
import { charCount } from '../supportChat.js';

const EMPTY = {
  greeting: { enabled: true },
  announcement: { enabled: false, title: '', body: '', link_url: '', link_label: '', frequency: 'daily' },
};

function Toggle({ checked, onChange, label, id }) {
  return (
    <label className={styles.toggle} htmlFor={id}>
      <input id={id} type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className={styles.toggleTrack} aria-hidden="true"><span className={styles.toggleThumb} /></span>
      <span className={styles.toggleLabel}>{label}</span>
    </label>
  );
}

function Counter({ value, max }) {
  const n = charCount(value);
  return <span className={`${styles.counter} ${n > max ? styles.counterOver : ''}`}>{n}/{max}</span>;
}

/** Same checks as the server, so problems show before saving. */
function problemsOf(s) {
  const a = s.announcement;
  const out = {};
  if (charCount(a.title.trim()) > POPUP_LIMITS.title) out.title = `Max ${POPUP_LIMITS.title} characters.`;
  if (a.enabled && !a.title.trim()) out.title = 'Add a heading to turn the announcement on.';
  if (charCount(a.body.trim()) > POPUP_LIMITS.body) out.body = `Max ${POPUP_LIMITS.body} characters.`;
  if (charCount(a.link_label.trim()) > POPUP_LIMITS.link_label) out.link_label = `Max ${POPUP_LIMITS.link_label} characters.`;
  if (a.link_url.trim() && !safeLink(a.link_url.trim())) out.link_url = 'Use a full address starting with https://';
  if (a.link_label.trim() && !a.link_url.trim()) out.link_url = 'Add the link for this button, or clear the button text.';
  return out;
}

export default function PopupSettings() {
  const [saved, setSaved] = useState(null);     // last saved settings
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);   // { ok, text }
  const [previewMode, setPreviewMode] = useState('announcement');

  const load = () => popupsApi.adminGet()
    .then((d) => {
      const s = d.settings || EMPTY;
      const next = { greeting: { ...s.greeting }, announcement: { ...EMPTY.announcement, ...s.announcement } };
      setSaved(next);
      setForm(next);
      setLoadError('');
    })
    .catch((e) => setLoadError(e.message))
    .finally(() => setLoading(false));

  useEffect(() => {
    const t = setTimeout(load, 0);
    return () => clearTimeout(t);
  }, []);

  const problems = useMemo(() => problemsOf(form), [form]);
  const hasProblems = Object.keys(problems).length > 0;
  const dirty = useMemo(() => {
    if (!saved) return false;
    const pick = (s) => JSON.stringify({
      g: s.greeting.enabled,
      a: ['enabled', 'title', 'body', 'link_url', 'link_label', 'frequency'].map(k => s.announcement[k]),
    });
    return pick(saved) !== pick(form);
  }, [saved, form]);

  const setGreeting = (enabled) => { setForm(f => ({ ...f, greeting: { enabled } })); setStatus(null); };
  const setAnn = (key, value) => { setForm(f => ({ ...f, announcement: { ...f.announcement, [key]: value } })); setStatus(null); };

  async function save() {
    if (hasProblems || saving) return;
    setSaving(true);
    setStatus(null);
    try {
      const a = form.announcement;
      const d = await popupsApi.adminSave({
        greeting: { enabled: form.greeting.enabled },
        announcement: {
          enabled: a.enabled, title: a.title, body: a.body,
          link_url: a.link_url.trim(), link_label: a.link_label, frequency: a.frequency,
        },
      });
      const next = { greeting: { ...d.settings.greeting }, announcement: { ...EMPTY.announcement, ...d.settings.announcement } };
      setSaved(next);
      setForm(next);
      setStatus({ ok: true, text: 'Saved. Students see it the next time they open Smart Compiler.' });
    } catch (e) {
      setStatus({ ok: false, text: e.message });
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className={styles.state}><div className={styles.spinner} />Loading popup settings…</div>;
  if (loadError) {
    return (
      <div className={styles.state}>
        <span className={styles.errorText}>{loadError}</span>
        <button type="button" className={styles.ghostBtn} onClick={() => { setLoading(true); load(); }}>Try again</button>
      </div>
    );
  }

  const a = form.announcement;
  const lastPublished = saved?.announcement?.version ? new Date(saved.announcement.version).toLocaleString() : null;

  return (
    <div className={styles.wrap}>
      <div className={styles.forms}>
        {/* ── Greeting ── */}
        <section className={styles.card}>
          <div className={styles.cardHead}>
            <div>
              <h3 className={styles.cardTitle}>Welcome greeting from Shashank</h3>
              <p className={styles.cardHint}>Small card in the bottom-right corner inviting students to chat. Each student sees it once a day.</p>
            </div>
            <Toggle id="popup-greeting-toggle" checked={form.greeting.enabled} onChange={setGreeting} label={form.greeting.enabled ? 'On' : 'Off'} />
          </div>
        </section>

        {/* ── Announcement ── */}
        <section className={styles.card}>
          <div className={styles.cardHead}>
            <div>
              <h3 className={styles.cardTitle}>Announcement popup</h3>
              <p className={styles.cardHint}>Shown in the centre of the screen when students open the app, before the greeting.</p>
            </div>
            <Toggle id="popup-announcement-toggle" checked={a.enabled} onChange={(v) => setAnn('enabled', v)} label={a.enabled ? 'On' : 'Off'} />
          </div>

          <div className={styles.field}>
            <label htmlFor="popup-title">Heading <span className={styles.req}>*</span></label>
            <input id="popup-title" className={`${styles.input} ${problems.title ? styles.inputBad : ''}`} value={a.title}
              placeholder="e.g. New: Java Tutor quizzes are live!" onChange={(e) => setAnn('title', e.target.value)} />
            <div className={styles.fieldFoot}><span className={styles.fieldError}>{problems.title}</span><Counter value={a.title} max={POPUP_LIMITS.title} /></div>
          </div>

          <div className={styles.field}>
            <label htmlFor="popup-body">Message</label>
            <textarea id="popup-body" rows={4} className={`${styles.input} ${styles.textarea} ${problems.body ? styles.inputBad : ''}`} value={a.body}
              placeholder="What do you want students to know?" onChange={(e) => setAnn('body', e.target.value)} />
            <div className={styles.fieldFoot}><span className={styles.fieldError}>{problems.body}</span><Counter value={a.body} max={POPUP_LIMITS.body} /></div>
          </div>

          <div className={styles.row2}>
            <div className={styles.field}>
              <label htmlFor="popup-link">Link (optional)</label>
              <input id="popup-link" type="url" inputMode="url" className={`${styles.input} ${problems.link_url ? styles.inputBad : ''}`} value={a.link_url}
                placeholder="https://…" onChange={(e) => setAnn('link_url', e.target.value)} />
              <div className={styles.fieldFoot}><span className={styles.fieldError}>{problems.link_url}</span></div>
            </div>
            <div className={styles.field}>
              <label htmlFor="popup-label">Button text</label>
              <input id="popup-label" className={`${styles.input} ${problems.link_label ? styles.inputBad : ''}`} value={a.link_label}
                placeholder="Open link" onChange={(e) => setAnn('link_label', e.target.value)} />
              <div className={styles.fieldFoot}><span className={styles.fieldError}>{problems.link_label}</span><Counter value={a.link_label} max={POPUP_LIMITS.link_label} /></div>
            </div>
          </div>

          <fieldset className={styles.radios}>
            <legend>How often</legend>
            <label><input type="radio" name="popup-frequency" value="daily" checked={a.frequency === 'daily'} onChange={() => setAnn('frequency', 'daily')} /> Once a day</label>
            <label><input type="radio" name="popup-frequency" value="once" checked={a.frequency === 'once'} onChange={() => setAnn('frequency', 'once')} /> Only once per student</label>
          </fieldset>
          <p className={styles.cardHint}>Changing the heading, message, link or frequency shows it again to everyone{lastPublished ? ` · last changed ${lastPublished}` : ''}.</p>
        </section>

        <div className={styles.saveBar}>
          <button type="button" className={styles.saveBtn} onClick={save} disabled={!dirty || hasProblems || saving}>
            {saving ? 'Saving…' : 'Save changes'}
          </button>
          {dirty && !saving && <button type="button" className={styles.ghostBtn} onClick={() => { setForm(saved); setStatus(null); }}>Discard</button>}
          {dirty && !status && <span className={styles.unsaved}>Unsaved changes</span>}
          {status && <span className={status.ok ? styles.okText : styles.errorText} role="status">{status.text}</span>}
        </div>
      </div>

      {/* ── Live preview ── */}
      <aside className={styles.preview}>
        <div className={styles.previewTabs} role="tablist" aria-label="Preview">
          <button type="button" role="tab" aria-selected={previewMode === 'announcement'} className={previewMode === 'announcement' ? styles.previewTabOn : ''} onClick={() => setPreviewMode('announcement')}>Announcement</button>
          <button type="button" role="tab" aria-selected={previewMode === 'greeting'} className={previewMode === 'greeting' ? styles.previewTabOn : ''} onClick={() => setPreviewMode('greeting')}>Greeting</button>
        </div>
        <div className={styles.previewStage}>
          {previewMode === 'announcement'
            ? <AnnouncementCard preview ann={{ ...a, title: a.title.trim(), body: a.body.trim(), link_url: safeLink(a.link_url.trim()) }} onClose={() => {}} />
            : <GreetingCard preview name="ravi.kumar22" onChat={() => {}} onClose={() => {}} />}
        </div>
        <p className={styles.previewNote}>
          {previewMode === 'announcement'
            ? (a.enabled ? 'Live preview: students will see this.' : 'Preview only: the announcement is off.')
            : (form.greeting.enabled ? 'Preview: students see this with their own name.' : 'Preview only: the greeting is off.')}
        </p>
      </aside>
    </div>
  );
}
