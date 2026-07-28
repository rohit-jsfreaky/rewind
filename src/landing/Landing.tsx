import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { renderToHtml } from '@unlayer/react-elements';
import { cardHtml, CARD_W, CARD_H } from '../lib/cards.js';
import { artifact } from '../templates/index.js';
import { sampleRecap } from '../data/sample.js';
import { type Channel } from '../lib/palette.js';
import type { CardId } from '../data/types.js';
import { FONT_IMPORT } from '../lib/fonts.js';

function CardPreview({ id, channel, scale, className }: { id: CardId; channel: Channel; scale: number; className?: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const html = useMemo(
    () => `<!doctype html><html><head><meta charset="utf-8"><style>${FONT_IMPORT} html,body{margin:0}</style></head><body>${cardHtml(sampleRecap, { channel }, id)}</body></html>`,
    [id, channel],
  );
  useEffect(() => {
    const d = ref.current?.contentDocument;
    if (!d) return;
    d.open(); d.write(html); d.close();
  }, [html]);
  return (
    <div className={`card-paper ${className || ''}`} style={{ width: Math.round(CARD_W * scale), height: Math.round(CARD_H * scale) }}>
      <iframe ref={ref} title={id} scrolling="no" style={{ width: CARD_W, height: CARD_H, transform: `scale(${scale})`, transformOrigin: 'top left', border: 0 }} />
    </div>
  );
}

/** A scaled web-recap preview for the "under the hood" section. */
function WebPreview({ scale }: { scale: number }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [h, setH] = useState(1600);
  const html = useMemo(() => renderToHtml(artifact(sampleRecap, { channel: 'synth' }, 'page'), { title: 'recap' }), []);
  useEffect(() => {
    const d = ref.current?.contentDocument;
    if (!d) return;
    d.open(); d.write(html); d.close();
    const id = setTimeout(() => setH(d.body?.scrollHeight || 1600), 90);
    return () => clearTimeout(id);
  }, [html]);
  return (
    <div className="card-paper web" style={{ width: Math.round(720 * scale), height: Math.round(h * scale) }}>
      <iframe ref={ref} title="web" scrolling="no" style={{ width: 720, height: h, transform: `scale(${scale})`, transformOrigin: 'top left', border: 0 }} />
    </div>
  );
}

const Eyebrow = ({ children }: { children: ReactNode }) => (
  <span className="eyebrow"><span className="sq" /> {children}</span>
);

const SIX: Array<{ id: CardId; channel: Channel; label: string }> = [
  { id: 'cover', channel: 'phosphor', label: 'Cover' },
  { id: 'numbers', channel: 'phosphor', label: 'The numbers' },
  { id: 'languages', channel: 'amber', label: 'Languages' },
  { id: 'repos', channel: 'synth', label: 'Top repos' },
  { id: 'activity', channel: 'amber', label: 'Activity' },
  { id: 'persona', channel: 'phosphor', label: 'Your vibe' },
];

const STEPS = [
  { n: '01', h: 'Connect a handle', p: 'Type your GitHub username. Rewind reads the public API — no login, no scopes, three requests.' },
  { n: '02', h: 'Flip through your cards', p: 'Stars, top languages, top repos, recent activity, and a persona. Switch the channel: phosphor, amber, or synth.' },
  { n: '03', h: 'Share it', p: 'Download the 1080×1920 cards for stories, copy the web recap to host, or copy the email digest.' },
];

export function Landing({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="lp">
      <header className="lp-nav">
        <div className="rails nav-rails">
          <button className="lp-brand" onClick={onEnter}><span className="p">&gt;</span> rewind</button>
          <nav className="lp-links">
            <a href="#how"><span>How it works</span></a>
            <a href="#cards"><span>The cards</span></a>
            <a href="#craft"><span>Under the hood</span></a>
            <button className="pill sm" onClick={onEnter}>Open the studio</button>
          </nav>
        </div>
      </header>

      <section className="lp-hero">
        <div className="rails hero-rails">
          <div className="lp-hero-copy">
            <Eyebrow>One handle · six cards</Eyebrow>
            <h1 className="display">Your year in code, <em>made to share.</em></h1>
            <p className="lede">
              Connect your GitHub username and Rewind wraps your public profile into six
              share-ready story cards, a web recap, and an email digest. Real stars, real
              languages, a persona, and a recap worth sharing.
            </p>
            <div className="lp-prompt">
              <span className="pre">&gt; github.com/</span><span className="cur">your-username</span>
            </div>
            <div className="lp-hero-actions">
              <button className="pill lg" onClick={onEnter}>Open the studio <span className="arw">&rarr;</span></button>
              <a className="lp-quiet" href="#cards">See the cards <span className="arw">&rarr;</span></a>
            </div>
          </div>
          <div className="lp-hero-art">
            <CardPreview id="persona" channel="phosphor" scale={0.24} className="fan back" />
            <CardPreview id="numbers" channel="phosphor" scale={0.28} className="fan front" />
          </div>
        </div>
      </section>

      <section className="lp-statement">
        <div className="rails statement-rails">
          <p>Developers ship all year and never get a moment that is <em>theirs.</em> Rewind is that moment.</p>
        </div>
      </section>

      <section className="lp-sec" id="how">
        <div className="rails">
          <div className="lp-sec-head">
            <Eyebrow>How it works</Eyebrow>
            <h2>Three steps to a <em>shareable year.</em></h2>
          </div>
        </div>
        <div className="rails no-pad">
          <div className="lp-grid three">
            {STEPS.map((s) => (
              <div className="cell" key={s.n}>
                <span className="num">{s.n}</span>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
                <span className="growrule" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-sec alt" id="cards">
        <div className="rails">
          <div className="lp-sec-head center">
            <Eyebrow>The cards</Eyebrow>
            <h2>Six cards, <em>one glow.</em></h2>
          </div>
          <div className="lp-cards">
            {SIX.map((c) => (
              <figure key={c.id}>
                <CardPreview id={c.id} channel={c.channel} scale={0.24} />
                <figcaption>{c.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-sec" id="craft">
        <div className="rails">
          <div className="lp-craft">
            <div className="lp-craft-copy">
              <Eyebrow>Under the hood</Eyebrow>
              <h2>One recap, <em>three ways.</em></h2>
              <p>
                The share cards are the product, but the same numbers render as a live web recap
                (a Page) and an email digest (an Email) through Unlayer Elements.
              </p>
              <ul>
                <li><b>A custom bar tool.</b> The language chart is a <code>registerTool</code> with per-mode exporters: a flex fill on web, a real <code>width="NN%"</code> table cell in email.</li>
                <li><b>Real public data.</b> Stars, languages, top repos, and recent pushes come straight from the GitHub API. The persona is a vibe, clearly labelled.</li>
                <li><b>All client-side.</b> The fetch, the cards, and the PNG export all run in the browser. It deploys static.</li>
              </ul>
            </div>
            <div className="lp-craft-art">
              <div className="window">
                <div className="window-bar">
                  <span className="tl" /><span className="tl" /><span className="tl" />
                  <span className="fn">recap.html</span>
                  <span className="st">live</span>
                </div>
                <div className="window-body">
                  <WebPreview scale={0.42} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="band" aria-hidden="true"><div className="rails band-rails" /></div>

      <section className="lp-final">
        <div className="rails final-rails">
          <h2>Wrap your <em>year in code.</em></h2>
          <button className="pill lg" onClick={onEnter}>Open the studio <span className="arw">&rarr;</span></button>
        </div>
      </section>

      <footer className="lp-foot">
        <div className="band"><div className="rails band-rails" /></div>
        <div className="rails foot-rails">
          <div className="lp-brand sm"><span className="p">&gt;</span> rewind</div>
          <span className="foot-note">Built with Unlayer Elements · #BuiltWithElements</span>
        </div>
      </footer>
    </div>
  );
}
