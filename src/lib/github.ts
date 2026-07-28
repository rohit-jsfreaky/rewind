import type { LangStat, Recap, RepoLite, WeekBar } from '../data/types.js';
import { derivePersona } from './persona.js';

/**
 * Build a Recap from the public GitHub API — no auth, CORS-open, three calls:
 * the profile, the owned repos, and recent public events. The unauthenticated
 * limit is 60 requests/hour per IP; a recap costs three, and errors are surfaced
 * honestly.
 */
const API = 'https://api.github.com';

export type FetchResult = { ok: true; recap: Recap } | { ok: false; error: string };

async function get(path: string): Promise<Response> {
  return fetch(`${API}${path}`, { headers: { Accept: 'application/vnd.github+json' } });
}

function normalizeHandle(input: string): string {
  const s = (input || '').trim();
  const m = s.match(/github\.com\/([^/?#]+)/i);
  return (m ? m[1] : s).replace(/^@/, '').trim();
}

function langStats(repos: any[]): LangStat[] {
  const counts = new Map<string, number>();
  for (const r of repos) {
    if (r.fork) continue;
    const l = r.language;
    if (l) counts.set(l, (counts.get(l) || 0) + 1);
  }
  const total = [...counts.values()].reduce((a, b) => a + b, 0) || 1;
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count, pct: Math.round((count / total) * 100) }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
}

function topRepos(repos: any[]): RepoLite[] {
  return repos
    .filter((r) => !r.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 4)
    .map((r) => ({ name: r.name, stars: r.stargazers_count, language: r.language || '', url: r.html_url, description: r.description || '' }));
}

function activityBars(events: any[], now: number): { activity: WeekBar[]; recentPushes: number } {
  const weeks = 12;
  const buckets = new Array(weeks).fill(0);
  let pushes = 0;
  for (const e of events) {
    if (e.type !== 'PushEvent') continue;
    const t = Date.parse(e.created_at);
    if (!t) continue;
    const wk = Math.floor((now - t) / (7 * 864e5));
    const n = e.payload?.size || e.payload?.commits?.length || 1;
    pushes += n;
    if (wk >= 0 && wk < weeks) buckets[weeks - 1 - wk] += n;
  }
  const max = Math.max(1, ...buckets);
  return { activity: buckets.map((c) => ({ level: c / max, count: c })), recentPushes: pushes };
}

export async function fetchRecap(input: string): Promise<FetchResult> {
  const handle = normalizeHandle(input);
  if (!handle) return { ok: false, error: 'Type a GitHub username to wrap.' };
  try {
    const uRes = await get(`/users/${encodeURIComponent(handle)}`);
    if (uRes.status === 404) return { ok: false, error: `No GitHub user called “${handle}”.` };
    if (uRes.status === 403) return { ok: false, error: 'GitHub’s hourly limit is reached. Try again in a little while.' };
    if (!uRes.ok) return { ok: false, error: `GitHub returned ${uRes.status}. Try again shortly.` };
    const u = await uRes.json();

    const [rRes, eRes] = await Promise.all([
      get(`/users/${encodeURIComponent(handle)}/repos?per_page=100&sort=pushed&type=owner`),
      get(`/users/${encodeURIComponent(handle)}/events/public?per_page=100`),
    ]);
    const repos: any[] = rRes.ok ? await rRes.json() : [];
    const events: any[] = eRes.ok ? await eRes.json() : [];

    const now = Date.now();
    const langs = langStats(repos);
    const totalStars = repos.filter((r) => !r.fork).reduce((s, r) => s + (r.stargazers_count || 0), 0);
    const { activity, recentPushes } = activityBars(events, now);

    const recap: Recap = {
      handle: u.login || handle,
      name: u.name || u.login || handle,
      avatar: u.avatar_url || '',
      sinceYear: u.created_at ? new Date(u.created_at).getUTCFullYear() : new Date().getUTCFullYear(),
      publicRepos: u.public_repos || repos.length,
      followers: u.followers || 0,
      following: u.following || 0,
      totalStars,
      topLangs: langs,
      topRepos: topRepos(repos),
      activity,
      recentPushes,
      persona: derivePersona(langs, totalStars, u.public_repos || repos.length),
      year: new Date(now).getUTCFullYear(),
      sample: false,
    };
    return { ok: true, recap };
  } catch {
    return { ok: false, error: 'Could not reach GitHub. Check your connection and try again.' };
  }
}
