import puppeteer from 'puppeteer';
import { mkdirSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// ---- Configure each service -----------------------------------------
const SERVICES = [
  {
    name: 'web-development',
    url: 'https://broadoakschools.com',
    // Optional: scroll down a bit before capture
    scrollY: 0,
  },
  {
    name: 'ai-solutions',
    url: 'https://justcbtai.com',
    scrollY: 0,
  },
  {
    name: 'edtech',
    url: 'https://iquire.vercel.app',
    scrollY: 0,
  },
  {
    name: 'mobile-apps',
    url: 'https://iquire.vercel.app',
    // Mobile viewport for a phone-style shot
    mobile: true,
  },
  {
    name: 'training',
    url: 'https://justcbtai.com',
    scrollY: 0,
  },
];

// ---- Where to save ---------------------------------------------------
const OUT_DIR = resolve(__dirname, '../src/assets/services');
mkdirSync(OUT_DIR, { recursive: true });

// ---- Capture ---------------------------------------------------------
(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  for (const svc of SERVICES) {
    const page = await browser.newPage();

    // 4:5 aspect ratio, high DPR for retina
    const width = svc.mobile ? 480 : 1200;
    const height = svc.mobile ? 960 : 1500;

    await page.setViewport({
      width,
      height,
      deviceScaleFactor: 2,
    });

    console.log(`→ Capturing ${svc.name}…`);
    try {
      await page.goto(svc.url, { waitUntil: 'networkidle2', timeout: 45000 });
    } catch (err) {
      console.warn(`  ⚠ Page load warning for ${svc.name}: ${err.message}`);
    }

    // Give the page a moment to settle (fonts, images)
    await new Promise((r) => setTimeout(r, 1500));

    // Optional scroll
    if (svc.scrollY) {
      await page.evaluate((y) => window.scrollTo(0, y), svc.scrollY);
      await new Promise((r) => setTimeout(r, 500));
    }

    const outPath = `${OUT_DIR}/${svc.name}.png`;
    await page.screenshot({ path: outPath, type: 'png' });
    console.log(`  ✓ Saved ${outPath}`);

    await page.close();
  }

  await browser.close();
  console.log('\nAll done. Drop into src/assets/services/');
})();