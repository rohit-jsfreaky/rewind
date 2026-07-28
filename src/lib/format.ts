/** Escape a string for safe interpolation into HTML. */
export function esc(s: string): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** 4820 -> "4,820" */
export function num(n: number): string {
  return (n || 0).toLocaleString('en-US');
}

/** 4820 -> "4.8k" */
export function compact(n: number): string {
  n = n || 0;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10_000 ? 0 : 1).replace(/\.0$/, '')}k`;
  return String(n);
}
