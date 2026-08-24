import { chromium } from 'playwright';

const base = process.argv[2] ?? 'before';
const url = process.argv[3] ?? 'http://localhost:3001';
const prefix = process.argv[4] ?? 'home';
const shots = [
  ['375', 375, 812],
  ['768', 768, 1024],
  ['1440', 1440, 1000],
];

const browser = await chromium.launch();
const page = await browser.newPage();

for (const [name, width, height] of shots) {
  await page.setViewportSize({ width, height });
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(1500);
  const file = `docs/ui-review/brissel/${base}/${prefix}-${name}.png`;
  await page.screenshot({ path: file, fullPage: true });
  console.log('saved', file);
}

await browser.close();
