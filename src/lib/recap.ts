import type { Recap } from '../data/types.js';
import type { RewindTheme } from './palette.js';
import { langColor } from './langColors.js';
import type { Bar } from '../tools/bars.js';

/** The language bars for a recap, in the theme's track. */
export function langBars(recap: Recap, top = 5): Bar[] {
  return recap.topLangs.slice(0, top).map((l) => ({ label: l.name, value: `${l.pct}%`, pct: l.pct, color: langColor(l.name) }));
}

/** A small monospace activity graph as inline HTML (used on web + email is text). */
export function activityGraphHtml(recap: Recap, t: RewindTheme, height: number): string {
  const bars = recap.activity.length ? recap.activity : new Array(12).fill({ level: 0.1, count: 0 });
  return `<div style="display:flex;align-items:flex-end;gap:6px;height:${height}px;">
    ${bars.map((w) => `<div style="flex:1;height:${Math.max(4, Math.round(w.level * 100))}%;background:${t.accent};border-radius:2px 2px 0 0;opacity:${(0.35 + 0.65 * w.level).toFixed(2)};"></div>`).join('')}
  </div>`;
}
