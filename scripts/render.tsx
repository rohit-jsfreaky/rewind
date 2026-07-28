/**
 * Static pipeline: renders the web recap + email digest (Elements) and the six
 * share-card HTMLs from the bundled sample recap, for screenshots. The app itself
 * fetches a live GitHub handle.
 */
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderToHtml, renderToPlainText, renderToJson } from '@unlayer/react-elements';
import { artifact, artifacts } from '../src/templates/index.js';
import { cardHtml, CARDS_ORDER } from '../src/lib/cards.js';
import { sampleRecap } from '../src/data/sample.js';
import { DEFAULT_DESIGN } from '../src/data/types.js';
import { FONT_IMPORT } from '../src/lib/fonts.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'out');

async function main() {
  for (const dir of ['html', 'text', 'json']) {
    await rm(resolve(OUT, dir), { recursive: true, force: true });
    await mkdir(resolve(OUT, dir), { recursive: true });
  }

  const manifest: Array<{ slug: string; title: string; blurb: string; mode: string }> = [];
  for (const a of artifacts) {
    const element = artifact(sampleRecap, DEFAULT_DESIGN, a.mode);
    await writeFile(resolve(OUT, 'html', `${a.id}.html`), renderToHtml(element, { title: `${sampleRecap.handle} — ${a.title}` }), 'utf8');
    if (a.mode === 'email') await writeFile(resolve(OUT, 'text', `${a.id}.txt`), renderToPlainText(element), 'utf8');
    await writeFile(resolve(OUT, 'json', `${a.id}.json`), JSON.stringify(renderToJson(element), null, 2), 'utf8');
    manifest.push({ slug: a.id, title: a.title, blurb: a.blurb, mode: a.mode });
    console.log(`  ✓ ${a.mode.padEnd(8)} ${a.id}`);
  }

  // the six cards, each a standalone 1080x1920 HTML for screenshotting
  for (const id of CARDS_ORDER) {
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>${FONT_IMPORT} html,body{margin:0}</style></head><body>${cardHtml(sampleRecap, DEFAULT_DESIGN, id)}</body></html>`;
    await writeFile(resolve(OUT, 'html', `card-${id}.html`), html, 'utf8');
    console.log(`  ✓ card     ${id}`);
  }

  await writeFile(resolve(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  console.log(`\n${artifacts.length} artifacts + ${CARDS_ORDER.length} cards → out/  (studio: npm run dev)`);
}

main().catch((err) => {
  console.error('\nRender failed:\n', err);
  process.exit(1);
});
