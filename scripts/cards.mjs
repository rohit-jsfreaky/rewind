/**
 * Renders the six share cards (1080x1920) from the bundled sample recap to PNG,
 * via playwright-core against installed Chrome. The studio exports the same cards
 * client-side with html-to-image.
 */
import { readFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'out');
const CARDS = ['cover', 'numbers', 'languages', 'repos', 'activity', 'persona'];

async function launch() {
  for (const channel of ['chrome', 'msedge']) {
    try { return await chromium.launch({ channel }); } catch { /* next */ }
  }
  return chromium.launch();
}

async function main() {
  await mkdir(resolve(OUT, 'preview'), { recursive: true });
  const browser = await launch();
  for (const id of CARDS) {
    const src = pathToFileURL(resolve(OUT, 'html', `card-${id}.html`)).href;
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    await page.goto(src, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    await page.screenshot({ path: resolve(OUT, 'preview', `card-${id}.png`), clip: { x: 0, y: 0, width: 1080, height: 1920 } });
    await page.close();
    console.log(`  ✓ out/preview/card-${id}.png`);
  }
  await browser.close();
  console.log(`\n${CARDS.length} cards written. Render first with \`npm run render\`.`);
}

main().catch((err) => { console.error(err); process.exit(1); });
