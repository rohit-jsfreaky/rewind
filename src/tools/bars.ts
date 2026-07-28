import { registerTool } from '@unlayer/react-elements';
import { esc } from '../lib/format.js';
import { FONT } from '../lib/theme.js';

/**
 * A horizontal bar chart — a label, a coloured fill, a value. The language
 * breakdown leans on it in every format.
 *
 * Per-mode exporters, because a percentage-width flex fill is exactly what email
 * mangles: the web exporter is a flex row with a coloured bar; the email exporter
 * is a nested table whose filled cell carries a real `width="NN%"` and bgcolor.
 */
export interface Bar {
  label: string;
  value: string;
  pct: number;
  color: string;
}
export interface BarsValues {
  bars: Bar[];
  ink: string;
  dim: string;
  track: string;
  labelW: number;
  size: number;
  gap: number;
}

export function barsHtml(v: BarsValues): string {
  return v.bars
    .map(
      (b) => `<div style="display:flex;align-items:center;gap:${Math.round(v.size * 0.6)}px;margin-bottom:${v.gap}px;">
      <span style="width:${v.labelW}px;font-family:${FONT.mono.value};font-size:${v.size}px;font-weight:500;color:${v.ink};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(b.label)}</span>
      <span style="flex:1;height:${Math.round(v.size * 0.82)}px;background:${v.track};border-radius:3px;overflow:hidden;">
        <span style="display:block;height:100%;width:${Math.max(3, b.pct)}%;background:${b.color};border-radius:3px;"></span>
      </span>
      <span style="width:${Math.round(v.size * 2.4)}px;text-align:right;font-family:${FONT.mono.value};font-size:${Math.round(v.size * 0.86)}px;color:${v.dim};">${esc(b.value)}</span>
    </div>`,
    )
    .join('');
}

export function barsEmail(v: BarsValues): string {
  return v.bars
    .map(
      (b) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:${v.gap}px;"><tr>
      <td width="${v.labelW}" style="font-family:${FONT.mono.value};font-size:${v.size}px;color:${v.ink};white-space:nowrap;">${esc(b.label)}</td>
      <td style="padding:0 12px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${v.track};border-radius:3px;"><tr>
          <td width="${Math.max(3, b.pct)}%" style="background:${b.color};height:${Math.round(v.size * 0.82)}px;font-size:0;line-height:0;border-radius:3px;">&nbsp;</td>
          <td>&nbsp;</td>
        </tr></table>
      </td>
      <td align="right" style="font-family:${FONT.mono.value};font-size:${Math.round(v.size * 0.86)}px;color:${v.dim};white-space:nowrap;">${esc(b.value)}</td>
    </tr></table>`,
    )
    .join('');
}

export const Bars = registerTool({
  name: 'rewind-bars',
  values: {
    bars: [] as Bar[],
    ink: '#D8E8D6', dim: '#7C8F7C', track: '#1B271B', labelW: 130, size: 15, gap: 10,
  },
  renderer: {
    exporters: {
      web: (v: BarsValues) => barsHtml(v),
      email: (v: BarsValues) => barsEmail(v),
    },
  },
});
