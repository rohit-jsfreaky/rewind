import type { ReactElement } from 'react';
import type { Design, Recap } from '../data/types.js';
import type { RenderMode } from '../lib/artifact.js';
import { webRecap } from './webRecap.js';
import { emailDigest } from './emailDigest.js';

/**
 * The Elements artifacts — the web recap (Page) and the email digest (Email).
 * The six share cards are 1080x1920 HTML rendered to PNG (see lib/cards.ts); they
 * are the true product, but the page and email carry the same numbers.
 */
export function artifact(recap: Recap, design: Design, mode: RenderMode): ReactElement {
  if (mode === 'email') return emailDigest(recap, design);
  return webRecap(recap, design);
}

export const artifacts: Array<{ id: string; title: string; blurb: string; mode: RenderMode }> = [
  { id: 'web', title: 'Web recap', blurb: 'A shareable recap page', mode: 'page' },
  { id: 'email', title: 'Email digest', blurb: 'A compact year-in-code email', mode: 'email' },
];
