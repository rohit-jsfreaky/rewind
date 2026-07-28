# __NAME__

> __ONE_LINE_PITCH__
>
> Built with [Unlayer Elements](https://github.com/unlayer/elements) for the
> **Build With Elements Challenge**. `#BuiltWithElements`

![__HERO_ALT__](out/preview/__HERO_SLUG__-desktop.png)

## What this is

__WHAT_THIS_IS__

Everything below is rendered from **one typed record** in `src/data/` — change the data,
every artifact updates. That is the point of Elements: one component tree, three outputs.

| Artifact | Mode | Output |
|---|---|---|
| __ARTIFACT_TABLE__ |

## Why Elements

<!-- Explain what the email+web+PDF-from-one-tree model bought this specific project. -->
__WHY_ELEMENTS__

## Run it locally

```bash
git clone __REPO_URL__
cd __SLUG__
npm install
npm run render     # HTML + plain-text + design JSON -> out/
```

Open `out/index.html` to preview every artifact.

To also produce PDFs and screenshots (needs Google Chrome installed):

```bash
npm run build      # render + pdf + shots
```

| Command | What it does |
|---|---|
| `npm run render` | HTML, plain-text email parts, and Unlayer design JSON |
| `npm run pdf` | `<Document>` artifacts → real PDFs via Chrome |
| `npm run shots` | Desktop + mobile screenshots of every artifact |
| `npm run typecheck` | TypeScript check |

## Screenshots

__SCREENSHOTS__

## Project structure

```
src/
  data/        typed record + realistic sample data — the single source of truth
  lib/         theme (palette, type scale) and shared helpers
  templates/   one file per artifact; index.ts is the manifest
scripts/
  render.tsx   templates -> HTML / text / design JSON
  pdf.mjs      document HTML -> PDF
  shots.mjs    screenshots for this README
out/           generated (previews are committed so images resolve on GitHub)
```

## Adapting this for your product

__ADAPTING__

## Elements features used

__FEATURES_USED__

## Credits

Built with [`@unlayer/react-elements`](https://github.com/unlayer/elements) (MIT) by
[Unlayer](https://unlayer.com). This project is MIT licensed.
