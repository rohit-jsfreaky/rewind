import { toPng } from 'html-to-image';
import { renderToHtml, renderToHtmlParts, renderToPlainText } from '@unlayer/react-elements';
import type { ReactElement } from 'react';

/**
 * Render a self-contained card HTML string into a hidden 1080x1920 node and
 * rasterise it to a PNG download. The cards use only inline styles + JetBrains
 * Mono (already loaded on the page), so html-to-image reproduces them faithfully.
 */
export async function downloadCardPng(html: string, filename: string): Promise<boolean> {
  const holder = document.createElement('div');
  holder.style.cssText = 'position:fixed;left:-10000px;top:0;width:1080px;height:1920px;pointer-events:none;';
  holder.innerHTML = html;
  document.body.appendChild(holder);
  const node = holder.firstElementChild as HTMLElement | null;
  if (!node) { holder.remove(); return false; }
  try {
    if (document.fonts?.ready) await document.fonts.ready;
    await new Promise((r) => setTimeout(r, 80));
    // JetBrains Mono is already loaded on the page and the foreignObject uses it,
    // so skip the (cross-origin, error-noisy) attempt to re-inline the font CSS.
    const url = await toPng(node, { width: 1080, height: 1920, pixelRatio: 1, cacheBust: true, skipFonts: true });
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    return true;
  } catch {
    return false;
  } finally {
    holder.remove();
  }
}

export function htmlOf(element: ReactElement, title: string): string {
  return renderToHtml(element, { title });
}

export async function copyRich(element: ReactElement): Promise<boolean> {
  try {
    const parts = renderToHtmlParts(element);
    const html = (parts && parts.body) || renderToHtml(element, {});
    const text = renderToPlainText(element);
    if (navigator.clipboard && 'write' in navigator.clipboard && typeof ClipboardItem !== 'undefined') {
      await navigator.clipboard.write([
        new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([text], { type: 'text/plain' }) }),
      ]);
      return true;
    }
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export async function copyText(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}
