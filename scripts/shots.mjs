/**
 * Screenshots every artifact at desktop + mobile widths for the README.
 *
 * The mobile pass doubles as a real check that Elements' responsive columns
 * stack correctly at the mobile breakpoint — look at the -mobile.png files.
 *
 * Output: out/preview/<slug>-desktop.png and <slug>-mobile.png (committed).
 */
import { readFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'out');

const DESKTOP_WIDTH = { email: 700, page: 1180, document: 900 };
const MOBILE_WIDTH = 390;

async function main() {
  const manifest = JSON.parse(
    await readFile(resolve(OUT, 'manifest.json'), 'utf8'),
  );
  await mkdir(resolve(OUT, 'preview'), { recursive: true });

  const browser = await launch();

  for (const item of manifest) {
    const src = pathToFileURL(resolve(OUT, 'html', `${item.slug}.html`)).href;

    for (const [variant, width] of [
      ['desktop', DESKTOP_WIDTH[item.mode] ?? 800],
      ['mobile', MOBILE_WIDTH],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        deviceScaleFactor: 2,
      });
      await page.goto(src, { waitUntil: 'networkidle' });
      await page.screenshot({
        path: resolve(OUT, 'preview', `${item.slug}-${variant}.png`),
        fullPage: true,
      });
      await page.close();
      console.log(`  ✓ out/preview/${item.slug}-${variant}.png`);
    }
  }

  await browser.close();
  console.log(`\n${manifest.length * 2} screenshots written.`);
}

async function launch() {
  for (const channel of ['chrome', 'msedge']) {
    try {
      return await chromium.launch({ channel });
    } catch {
      /* try the next one */
    }
  }
  try {
    return await chromium.launch();
  } catch {
    throw new Error(
      'Could not launch a browser. Install Google Chrome, or run:\n' +
        '  npm i -D playwright && npx playwright install chromium',
    );
  }
}

main().catch((err) => {
  console.error('\nScreenshots failed:\n', err.message || err);
  process.exit(1);
});
