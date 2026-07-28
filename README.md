# Rewind

> **Your year in code, made to share.**
>
> Connect your GitHub username and Rewind wraps your public profile into six share-ready story
> cards, a web recap, and an email digest. Real stars, real languages, a persona, and a
> phosphor glow.
>
> Built with [Unlayer Elements](https://github.com/unlayer/elements). `#BuiltWithElements`

![Rewind landing page](out/preview/landing.png)

## Why this exists

Spotify Wrapped works because the thing you share is *you*. Developers ship all year and never
get a moment like that. Rewind is that moment: paste a handle, get a set of loud, 9:16 story
cards you can actually post — no login, no account, no waiting.

It is not a template with sample data: it runs on **your GitHub**, live.

## How it works

1. **Connect a handle** — type a GitHub username. Rewind reads the public API (no auth,
   CORS-open, three requests): the profile, the owned repos, and recent public events.
2. **Flip through your cards** — a cover, the numbers (stars + repos), your top languages, your
   top repos, recent activity, and a persona. Switch the channel: **phosphor**, **amber**, or
   **synth**.
3. **Share it** — download the 1080×1920 cards for stories (rendered client-side to PNG with
   `html-to-image`), copy the web recap to host, or copy the email digest.

| Format | Mode | Output |
|---|---|---|
| Share cards | HTML → PNG | Six **1080×1920** story cards, the true product |
| Web recap | `<Page>` | A scrollable recap page with every section |
| Email digest | `<Email>` | A compact year-in-code email |

![The studio — connect a handle, flip your cards](out/preview/studio-live.png)

## The cards

![Six cards](out/preview/card-cover.png)

| The numbers | Languages | Your vibe |
|---|---|---|
| ![Numbers](out/preview/card-numbers.png) | ![Languages](out/preview/card-languages.png) | ![Persona](out/preview/card-persona.png) |

## One recap, three ways

The share cards are the product, but the same numbers render as a live web recap (a `<Page>`)
and an email digest (an `<Email>`) through Unlayer Elements.

The language chart is a custom Elements tool — `registerTool('rewind-bars')` — with **per-mode
exporters**, because a percentage-width fill is exactly what email mangles:

```ts
registerTool({
  name: 'rewind-bars',
  renderer: {
    exporters: {
      web:   (v) => flexFill(v),   // a flex row with a coloured bar
      email: (v) => tableFill(v),  // a nested table cell with width="NN%" + bgcolor
    },
  },
});
```

## Honest notes

- **Elements is a stretch here, and that is the point of shipping it last.** Rewind is
  image-first; the true deliverable is a PNG. So the cards are authored as self-contained HTML
  and rasterised client-side, while Elements powers the web recap and the email digest — the
  two pieces that genuinely want its email-safe / responsive rendering. The custom bar tool is
  exercised in both.
- **The numbers are real, the persona is a vibe.** Stars, languages, top repos, and recent
  pushes come straight from the public API. Star totals sum the fetched repos (the API returns
  up to 100 at a time), and "recent activity" is push events from the last ~90 days (the events
  API window) — both labelled honestly on the cards. The persona is derived from your top
  language and breadth; it is clearly a label, not a statistic.
- The unauthenticated GitHub limit is 60 requests/hour per IP; a recap costs three, and errors
  (unknown user, rate limit) are surfaced honestly.

## Run it

```bash
git clone https://github.com/rohit-jsfreaky/rewind
cd rewind
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Landing + studio — **start here** |
| `npm run build` | Static build to `dist/` (deploys anywhere) |
| `npm run render` | Web recap + email + the six card HTMLs from the sample → `out/` |
| `npm run cards` | The six cards → PNG via Chrome |
| `npm run shots` | Web + email screenshots |
| `npm run typecheck` | TypeScript check |

Everything is client-side: `@unlayer/react-elements` imports no Node builtins, the GitHub fetch
runs in the browser, and the cards rasterise to PNG in the browser too. A judge pastes a handle
and downloads their own cards.

## Project structure

```
src/
  data/
    types.ts       the Recap contract + the six card ids
    sample.ts      the bundled demo recap (marked sample:true)
  lib/
    github.ts      browser GitHub client -> Recap (profile + repos + events)
    persona.ts     the derived vibe
    cards.ts       the six 1080x1920 story cards
    recap.ts       language bars + activity graph helpers
    langColors.ts  language colours, tuned for the dark ground
    palette.ts     the three channels (phosphor / amber / synth)
    format.ts      number formatting, escaping
    theme.ts / fonts.ts   JetBrains Mono
  tools/
    bars.ts        the custom tool — the bar chart, per-mode exporters
  templates/
    webRecap.tsx   the web recap (Page)
    emailDigest.tsx the email digest (Email)
    index.tsx      artifact(recap, design, mode)
  studio/          connect a handle, flip cards, export PNG
  landing/         the landing page
scripts/           render / cards / screenshots
out/               generated (previews committed so images resolve on GitHub)
```

## Credits

Built with [`@unlayer/react-elements`](https://github.com/unlayer/elements) (MIT) by
[Unlayer](https://unlayer.com). Card PNGs via [`html-to-image`](https://github.com/bubkoo/html-to-image)
(MIT). MIT licensed.
