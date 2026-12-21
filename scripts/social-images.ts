/**
 * Writes the social cards and the PNG favicons to `public/`.
 * Usage: pnpm build && pnpm preview, then `pnpm social-images` in another terminal.
 */
import { chromium } from 'playwright';

const site = 'http://localhost:4321/PortfolioDGV/';
const browser = await chromium.launch();

// Cards: the hero itself (photo, name, role and the cluster), so they always match the page.
for (const [locale, path] of [
  ['en', ''],
  ['es', 'es/'],
]) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'dark', reducedMotion: 'reduce' });
  const response = await page.goto(site + path);
  if (!response?.ok()) throw new Error(`${site}${path} is not being served`);
  await page.addStyleTag({
    content: `
      header, .hero a, .hero ul, .hero .wrap > div:last-child { display: none !important; }
      .hero { margin: 0 !important; padding: 0 !important; }
      .hero .wrap { min-height: 630px !important; padding: 0 64px !important; }
      .hero p { font-size: 30px !important; line-height: 1.3 !important; max-width: 31ch !important; }
    `,
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  await page.screenshot({ path: `public/og-${locale}.png` });
}

for (const [file, size] of [
  ['favicon-32.png', 32],
  ['apple-touch-icon.png', 180],
] as const) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.goto(`${site}favicon.svg`);
  await page.screenshot({ path: `public/${file}` });
}

await browser.close();
