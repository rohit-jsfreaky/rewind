import type { CardId, Design, Recap } from '../data/types.js';
import { rewindTheme, type RewindTheme } from './palette.js';
import { FONT } from './theme.js';
import { esc, num, compact } from './format.js';
import { langColor } from './langColors.js';
import { barsHtml } from '../tools/bars.js';

/**
 * The share cards — six 1080x1920 (9:16) story cards, terminal-dev. Rendered to
 * PNG for posting; the web recap and email digest reuse the same numbers.
 */
export const CARD_W = 1080;
export const CARD_H = 1920;
export const CARDS_ORDER: CardId[] = ['cover', 'numbers', 'languages', 'repos', 'activity', 'persona'];

const mono = FONT.mono.value;

function eyebrow(t: RewindTheme, no: string, label: string): string {
  return `<div style="font-family:${mono};font-size:30px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:${t.accent};">${no ? `${no} · ` : ''}${esc(label)}</div>`;
}

function statBlock(t: RewindTheme, value: string, label: string): string {
  return `<div style="text-align:left;">
    <div style="font-family:${mono};font-size:82px;font-weight:800;color:${t.ink};line-height:1;">${esc(value)}</div>
    <div style="font-family:${mono};font-size:26px;color:${t.dim};margin-top:10px;letter-spacing:0.04em;">${esc(label)}</div>
  </div>`;
}

function inner(recap: Recap, t: RewindTheme, id: CardId): string {
  switch (id) {
    case 'cover':
      return `<div>
        <div style="font-family:${mono};font-size:32px;letter-spacing:0.34em;text-transform:uppercase;color:${t.dim};margin-bottom:44px;">Your ${recap.year} in code</div>
        <div style="font-family:${mono};font-size:132px;font-weight:800;line-height:0.98;color:${t.ink};word-break:break-word;">${esc(recap.handle)}<span style="color:${t.accent};">_</span></div>
        <div style="font-family:${mono};font-size:38px;color:${t.dim};margin-top:40px;">${esc(recap.name)}</div>
        <div style="font-family:${mono};font-size:32px;color:${t.faint};margin-top:12px;">coding since ${recap.sinceYear}</div>
      </div>`;

    case 'numbers':
      return `<div>
        ${eyebrow(t, '01', 'The numbers')}
        <div style="font-family:${mono};font-size:260px;font-weight:800;color:${t.accent};line-height:0.86;margin:34px 0 8px;text-shadow:0 0 60px ${t.glow};">${compact(recap.totalStars)}</div>
        <div style="font-family:${mono};font-size:46px;color:${t.ink};">stars earned across ${recap.publicRepos} repos</div>
        <div style="display:flex;gap:70px;margin-top:96px;">
          ${statBlock(t, num(recap.publicRepos), 'public repos')}
          ${statBlock(t, compact(recap.followers), 'followers')}
          ${statBlock(t, String(recap.sinceYear), 'since')}
        </div>
      </div>`;

    case 'languages': {
      const bars = recap.topLangs.slice(0, 5).map((l) => ({ label: l.name, value: `${l.pct}%`, pct: l.pct, color: langColor(l.name) }));
      const top = recap.topLangs[0]?.name || 'code';
      return `<div>
        ${eyebrow(t, '02', 'Your languages')}
        <div style="font-family:${mono};font-size:62px;font-weight:700;line-height:1.15;margin:28px 0 64px;color:${t.ink};">You wrote mostly<br><span style="color:${t.accent};">${esc(top)}</span></div>
        ${barsHtml({ bars, ink: t.ink, dim: t.dim, track: t.line, labelW: 340, size: 34, gap: 30 })}
      </div>`;
    }

    case 'repos':
      return `<div>
        ${eyebrow(t, '03', 'Top repos')}
        <div style="margin-top:36px;">
          ${recap.topRepos.slice(0, 4).map((r, i) => `<div style="padding:36px 0;${i ? `border-top:1px solid ${t.line};` : ''}">
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:24px;">
              <span style="font-family:${mono};font-size:50px;font-weight:700;color:${t.accent};overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(r.name)}</span>
              <span style="font-family:${mono};font-size:42px;color:${t.dim};white-space:nowrap;">★ ${num(r.stars)}</span>
            </div>
            ${r.description ? `<div style="font-family:${mono};font-size:29px;color:${t.dim};margin-top:12px;line-height:1.4;">${esc(r.description)}</div>` : ''}
          </div>`).join('')}
        </div>
      </div>`;

    case 'activity': {
      const bars = recap.activity.length ? recap.activity : new Array(12).fill({ level: 0.1, count: 0 });
      return `<div>
        ${eyebrow(t, '04', 'Recent activity')}
        <div style="font-family:${mono};font-size:230px;font-weight:800;color:${t.accent};line-height:0.86;margin:34px 0 4px;text-shadow:0 0 60px ${t.glow};">${num(recap.recentPushes)}</div>
        <div style="font-family:${mono};font-size:42px;color:${t.ink};">commits in the last 90 days</div>
        <div style="display:flex;align-items:flex-end;gap:18px;height:360px;margin-top:90px;">
          ${bars.map((w) => `<div style="flex:1;height:${Math.max(3, Math.round(w.level * 100))}%;background:${t.accent};border-radius:6px 6px 0 0;opacity:${(0.35 + 0.65 * w.level).toFixed(2)};box-shadow:0 0 24px ${t.glow};"></div>`).join('')}
        </div>
        <div style="font-family:${mono};font-size:24px;color:${t.faint};margin-top:22px;text-align:right;">12 weeks</div>
      </div>`;
    }

    case 'persona':
      return `<div>
        ${eyebrow(t, '05', 'Your vibe')}
        <div style="font-family:${mono};font-size:36px;color:${t.dim};margin:34px 0 22px;">You are</div>
        <div style="font-family:${mono};font-size:104px;font-weight:800;line-height:1;color:${t.accent};text-shadow:0 0 60px ${t.glow};">${esc(recap.persona.title)}</div>
        <div style="font-family:${mono};font-size:42px;color:${t.ink};line-height:1.4;margin-top:44px;">${esc(recap.persona.tagline)}</div>
      </div>`;
  }
}

export function cardHtml(recap: Recap, design: Design, id: CardId): string {
  const t = rewindTheme(design.channel);
  return `<div style="width:${CARD_W}px;height:${CARD_H}px;background:${t.bg};position:relative;overflow:hidden;font-family:${mono};color:${t.ink};display:flex;flex-direction:column;padding:92px 84px;">
    <div style="position:absolute;top:-240px;left:50%;transform:translateX(-50%);width:900px;height:640px;background:radial-gradient(closest-side, ${t.glow}, transparent 70%);pointer-events:none;"></div>
    <div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg, transparent 0 3px, rgba(0,0,0,0.14) 3px 4px);opacity:0.5;pointer-events:none;"></div>

    <div style="position:relative;display:flex;justify-content:space-between;align-items:center;">
      <span style="font-family:${mono};font-size:30px;font-weight:700;color:${t.accent};">&gt; rewind</span>
      <span style="font-family:${mono};font-size:26px;color:${t.dim};">${id === 'cover' ? recap.year : `${['cover', 'numbers', 'languages', 'repos', 'activity', 'persona'].indexOf(id)} / 5`}</span>
    </div>

    <div style="position:relative;flex:1;display:flex;flex-direction:column;justify-content:center;">
      ${inner(recap, t, id)}
    </div>

    <div style="position:relative;display:flex;justify-content:space-between;align-items:center;font-family:${mono};font-size:24px;color:${t.faint};">
      <span>@${esc(recap.handle)}</span>
      <span>rewind · your ${recap.year} in code</span>
    </div>
  </div>`;
}
