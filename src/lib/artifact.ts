import type { ReactElement } from 'react';

/** The three Elements render modes, each with its own root wrapper. */
export type RenderMode = 'email' | 'page' | 'document';

/**
 * One rendered output. `element` must be an already-created root element
 * (<Email>/<Page>/<Document>) — call your template function, do not pass <Template />.
 * The renderers read the root element type, so a wrapper component is not recognised.
 */
export interface Artifact {
  /** kebab-case file stem for all outputs */
  slug: string;
  /** human title, used for <title> and the preview index */
  title: string;
  /** one-line explanation shown in the preview index */
  blurb: string;
  mode: RenderMode;
  element: ReactElement;
}

/** Viewport width used when screenshotting each mode. */
export const DESKTOP_WIDTH: Record<RenderMode, number> = {
  email: 700,
  page: 1180,
  document: 900,
};

export const MOBILE_WIDTH = 390;
