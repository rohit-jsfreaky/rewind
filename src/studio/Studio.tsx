import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Design, Recap } from '../data/types.js';
import { DEFAULT_DESIGN, CARDS } from '../data/types.js';
import { CHANNEL_LABELS, CHANNEL_ORDER, rewindTheme, type Channel } from '../lib/palette.js';
import { cardHtml, CARDS_ORDER, CARD_W, CARD_H } from '../lib/cards.js';
import { FONT_IMPORT } from '../lib/fonts.js';
import { fetchRecap } from '../lib/github.js';
import { artifact } from '../templates/index.js';
import { sampleRecap } from '../data/sample.js';
import { downloadCardPng, copyRich, copyText, htmlOf } from './export.js';
import { ChevL, ChevR, Download, Arrow, Globe, Mail, Stack, Expand, Close } from '../ui/icons.js';

const KEY = 'rewind:v1';

function cardDoc(html: string): string {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${FONT_IMPORT} html,body{margin:0}</style></head><body>${html}</body></html>`;
}

/* ------------------------------------------------- card preview (double buffer) */
function CardFrame({ doc, onOpen }: { doc: string; onOpen: () => void }) {
  const card = useRef<HTMLButtonElement>(null);
  const a = useRef<HTMLIFrameElement>(null);
  const b = useRef<HTMLIFrameElement>(null);
  const frontRef = useRef(0);
  const [front, setFront] = useState(0);
  const [scale, setScale] = useState(0.3);

  // Measure the parent .stage (a stable box), NOT the card itself — measuring the
  // card would feed its own size back in and collapse the scale to the minimum.
  useLayoutEffect(() => {
    const el = card.current?.parentElement;
    if (!el) return;
    const measure = () => {
      const availH = el.clientHeight - 46;   // stage vertical padding
      const availW = el.clientWidth - 196;   // two nav buttons + gaps + padding
      setScale(Math.max(0.14, Math.min(availH / CARD_H, availW / CARD_W)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const back = (frontRef.current === 0 ? b : a).current;
    const d = back?.contentDocument;
    if (!d) return;
    d.open(); d.write(doc); d.close();
    const id = setTimeout(() => { frontRef.current = frontRef.current === 0 ? 1 : 0; setFront(frontRef.current); }, 70);
    return () => clearTimeout(id);
  }, [doc]);

  const w = Math.round(CARD_W * scale);
  const h = Math.round(CARD_H * scale);
  const fs = (isFront: boolean): React.CSSProperties => ({
    position: 'absolute', top: 0, left: 0, width: CARD_W, height: CARD_H,
    transform: `scale(${scale})`, transformOrigin: 'top left', opacity: isFront ? 1 : 0, transition: 'opacity .14s ease',
  });
  return (
    <button className="card-shadow" style={{ width: w, height: h }} ref={card} onClick={onOpen} title="View full size">
      <iframe ref={a} title="card-a" style={fs(front === 0)} scrolling="no" />
      <iframe ref={b} title="card-b" style={fs(front === 1)} scrolling="no" />
      <span className="card-open"><Expand /> View full</span>
    </button>
  );
}

/* ------------------------------------------------- full-size lightbox */
function FullCard({ doc, label, onClose, onPrev, onNext }: { doc: string; label: React.ReactNode; onClose: () => void; onPrev: () => void; onNext: () => void }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(0.4);

  useLayoutEffect(() => {
    const measure = () => setScale(Math.min((window.innerHeight * 0.9) / CARD_H, (window.innerWidth * 0.6) / CARD_W));
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  useEffect(() => {
    const d = ref.current?.contentDocument;
    if (!d) return;
    d.open(); d.write(doc); d.close();
  }, [doc]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onPrev();
      else if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onPrev, onNext]);

  const w = Math.round(CARD_W * scale);
  const h = Math.round(CARD_H * scale);
  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lb-close" onClick={onClose}><Close /> Close <span className="kbd">Esc</span></button>
      <button className="lb-nav" onClick={(e) => { e.stopPropagation(); onPrev(); }} aria-label="Previous"><ChevL /></button>
      <div className="lb-card" style={{ width: w, height: h }} onClick={(e) => e.stopPropagation()}>
        <iframe ref={ref} title="full" scrolling="no" style={{ width: CARD_W, height: CARD_H, transform: `scale(${scale})`, transformOrigin: 'top left', border: 0 }} />
      </div>
      <button className="lb-nav" onClick={(e) => { e.stopPropagation(); onNext(); }} aria-label="Next"><ChevR /></button>
      <div className="lb-label">{label}</div>
    </div>
  );
}

/* ============================================================== studio */
export function Studio({ onExit }: { onExit: () => void }) {
  const [recap, setRecap] = useState<Recap>(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) { const p = JSON.parse(raw); if (p?.handle) return p as Recap; } } catch { /* ignore */ }
    return sampleRecap;
  });
  const [design, setDesign] = useState<Design>(DEFAULT_DESIGN);
  const [input, setInput] = useState('');
  const [idx, setIdx] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [full, setFull] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(recap)); } catch { /* ignore */ } }, [recap]);
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(null), 1900); };

  const id = CARDS_ORDER[idx];
  const divHtml = useMemo(() => cardHtml(recap, design, id), [recap, design, id]);
  const doc = useMemo(() => cardDoc(divHtml), [divHtml]);

  const wrap = async () => {
    if (loading) return;
    setLoading(true); setError('');
    const res = await fetchRecap(input);
    setLoading(false);
    if (res.ok) { setRecap(res.recap); setIdx(0); flash(`Wrapped @${res.recap.handle}`); }
    else setError(res.error);
  };

  const prev = () => setIdx((i) => (i - 1 + CARDS_ORDER.length) % CARDS_ORDER.length);
  const next = () => setIdx((i) => (i + 1) % CARDS_ORDER.length);

  const dlOne = async () => { flash('Rendering PNG…'); const ok = await downloadCardPng(cardHtml(recap, design, id), `rewind-${recap.handle}-${id}.png`); flash(ok ? 'Card downloaded' : 'Export failed'); };
  const dlAll = async () => {
    flash('Rendering 6 cards…');
    let ok = true;
    for (const c of CARDS_ORDER) {
      const done = await downloadCardPng(cardHtml(recap, design, c), `rewind-${recap.handle}-${c}.png`);
      ok = ok && done;
      await new Promise((r) => setTimeout(r, 350));
    }
    flash(ok ? 'All 6 cards downloaded' : 'Some cards failed');
  };
  const copyWeb = async () => flash((await copyText(htmlOf(artifact(recap, design, 'page'), recap.handle))) ? 'Web recap HTML copied' : 'Copy failed');
  const copyMail = async () => flash((await copyRich(artifact(recap, design, 'email'))) ? 'Email digest copied' : 'Copy failed');

  return (
    <div className="app">
      <div className="topbar">
        <button className="wordmark" onClick={onExit} title="Home"><span className="p">&gt;</span> rewind</button>
        <div className="spacer" />
        <div className="channels">
          {CHANNEL_ORDER.map((c) => (
            <button key={c} className={`channel${design.channel === c ? ' on' : ''}`} onClick={() => setDesign({ channel: c as Channel })}>
              <span className="dot" style={{ background: rewindTheme(c).accent }} /><span className="nm">{CHANNEL_LABELS[c]}</span>
            </button>
          ))}
        </div>
        <button className="ghost" onClick={onExit}>Home</button>
      </div>

      <div className="connect">
        <div className="connect-head"><span className="eyebrow"><span className="sq" /> Connect a handle</span></div>
        <div className="prompt">
          <span className="pre">&gt; github.com/</span>
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') wrap(); }} placeholder="your-username" spellCheck={false} autoCapitalize="off" />
          <button className="go" onClick={wrap} disabled={loading}>{loading ? <span className="spin" /> : <Arrow />} Wrap it</button>
        </div>
        <div className={`connect-note${error ? ' err' : ''}`}>
          {error ? error : recap.sample ? <><span className="badge">sample</span> This is a demo. Enter your username for your real rewind.</> : <>Wrapped from the public GitHub API — no login, {CARDS.length - 1} cards + a web recap + an email.</>}
        </div>
      </div>

      <div className="carousel">
        <div className="stage" ref={stageRef}>
          <button className="nav-btn" onClick={prev} aria-label="Previous"><ChevL /></button>
          <CardFrame doc={doc} onOpen={() => setFull(true)} />
          <button className="nav-btn" onClick={next} aria-label="Next"><ChevR /></button>
        </div>
        <div className="filmstrip">
          <div className="dots">
            {CARDS_ORDER.map((c, i) => <button key={c} className={`dot-btn${i === idx ? ' on' : ''}`} onClick={() => setIdx(i)} aria-label={c} />)}
          </div>
          <span className="card-label"><b>{String(idx + 1).padStart(2, '0')}</b> / {CARDS_ORDER.length} · {CARDS[idx].label}</span>
        </div>
      </div>

      <div className="export-bar">
        <span className="hint">the share cards are <b>1080×1920</b>, ready for stories</span>
        <div className="spacer" />
        <button className="btn" onClick={copyWeb}><Globe /> Web recap</button>
        <button className="btn" onClick={copyMail}><Mail /> Email</button>
        <button className="btn" onClick={dlAll}><Stack /> All 6</button>
        <button className="btn btn-primary" onClick={dlOne}><Download /> This card</button>
      </div>

      {full ? (
        <FullCard
          doc={doc}
          label={<><b>{String(idx + 1).padStart(2, '0')}</b> / {CARDS_ORDER.length} · {CARDS[idx].label}</>}
          onClose={() => setFull(false)}
          onPrev={prev}
          onNext={next}
        />
      ) : null}

      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  );
}
