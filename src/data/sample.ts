import type { Recap } from './types.js';

/**
 * The bundled demo recap — a realistic developer so the studio and landing show
 * something before you connect a handle. Marked `sample: true`; the real value is
 * fetching your own username.
 */
const activityLevels = [0.35, 0.5, 0.2, 0.7, 0.9, 0.45, 0.6, 1, 0.75, 0.3, 0.55, 0.85];

export const sampleRecap: Recap = {
  handle: 'riverkit',
  name: 'River Okonjo',
  avatar: '',
  sinceYear: 2017,
  publicRepos: 63,
  followers: 1240,
  following: 182,
  totalStars: 4820,
  topLangs: [
    { name: 'TypeScript', count: 24, pct: 39 },
    { name: 'JavaScript', count: 14, pct: 23 },
    { name: 'Rust', count: 9, pct: 15 },
    { name: 'Go', count: 7, pct: 11 },
    { name: 'CSS', count: 5, pct: 8 },
    { name: 'Shell', count: 3, pct: 4 },
  ],
  topRepos: [
    { name: 'wander', stars: 2140, language: 'TypeScript', url: 'https://github.com/riverkit/wander', description: 'A tiny type-safe router for anywhere.' },
    { name: 'phosphor-ui', stars: 1180, language: 'TypeScript', url: 'https://github.com/riverkit/phosphor-ui', description: 'Terminal-flavoured components.' },
    { name: 'gitwrap-cli', stars: 640, language: 'Rust', url: 'https://github.com/riverkit/gitwrap-cli', description: 'Your year in code, in the terminal.' },
    { name: 'notes.sh', stars: 210, language: 'Shell', url: 'https://github.com/riverkit/notes.sh', description: 'Plain-text notes, zero deps.' },
  ],
  activity: activityLevels.map((level) => ({ level, count: Math.round(level * 41) })),
  recentPushes: 214,
  persona: { title: 'The Open Source Star', tagline: 'Your work has 4,820 reasons to be proud.' },
  year: 2026,
  sample: true,
};
