/**
 * Rewind — your year in code, made to share.
 *
 * A `Recap` is built from the public GitHub API (no auth) and is the single
 * source of truth. The share cards, the web recap, and the email digest are all
 * pure functions of it.
 */

export interface RepoLite {
  name: string;
  stars: number;
  language: string;
  url: string;
  description: string;
}

export interface LangStat {
  name: string;
  count: number;
  pct: number; // 0..100
}

export interface WeekBar {
  /** column height 0..1 for the activity graph */
  level: number;
  count: number;
}

export interface Persona {
  title: string;
  tagline: string;
}

export interface Recap {
  handle: string;
  name: string;
  avatar: string;
  /** year the account was created */
  sinceYear: number;
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
  topLangs: LangStat[];
  topRepos: RepoLite[];
  /** recent public push activity (last ~12 weeks) */
  activity: WeekBar[];
  recentPushes: number;
  persona: Persona;
  /** the year the recap is for (label) */
  year: number;
  /** true when this is the bundled demo, not a live fetch */
  sample: boolean;
}

import type { Channel } from '../lib/palette.js';

export interface Design {
  channel: Channel;
}

export const DEFAULT_DESIGN: Design = { channel: 'phosphor' };

export type CardId = 'cover' | 'numbers' | 'languages' | 'repos' | 'activity' | 'persona';

export interface CardMeta {
  id: CardId;
  no: string;
  label: string;
}

export const CARDS: CardMeta[] = [
  { id: 'cover', no: '', label: 'Cover' },
  { id: 'numbers', no: '01', label: 'The numbers' },
  { id: 'languages', no: '02', label: 'Languages' },
  { id: 'repos', no: '03', label: 'Top repos' },
  { id: 'activity', no: '04', label: 'Activity' },
  { id: 'persona', no: '05', label: 'Your vibe' },
];
