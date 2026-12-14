import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { launch } from '../shared/browser.mjs';
import { PROJECT_DIR } from '../shared/config.mjs';

test('Pilot yields to an expanding overlay and returns when it collapses', async () => {
  const browser = await launch();
  try {
    for (const width of [390, 1280]) {
      const context = await browser.newContext({
        viewport: { width, height: 844 }, reducedMotion: 'reduce',
      });
      await context.route('http://fixture.test/**', async (route) => {
        const pathname = new URL(route.request().url()).pathname;
        if (pathname === '/') {
          await route.fulfill({
            contentType: 'text/html',
            body: `<!doctype html><html><head><title>Overlay fixture</title></head>
              <body><header></header><main><div><h1>Resources</h1></div></main>
              <div class="safety" style="position:fixed;bottom:0;left:0;width:100%;height:150px">Safety information</div>
              <script type="module" src="/scripts/wtt-pilot.js"></script></body></html>`,
          });
        } else if (pathname === '/scripts/wtt-config.js') {
          await route.fulfill({
            contentType: 'text/javascript',
            body: 'export default { pilot: { fillText: false, handsFree: false }, profile: { overlays: [{ selector: ".safety" }] } };',
          });
        } else if (/^\/scripts\/wtt-[a-z]+\.js$/.test(pathname) || pathname === '/styles/wtt.css') {
          await route.fulfill({
            contentType: pathname.endsWith('.css') ? 'text/css' : 'text/javascript',
            body: await readFile(path.join(PROJECT_DIR, pathname.slice(1)), 'utf8'),
          });
        } else await route.abort();
      });
      const page = await context.newPage();
      await page.goto('http://fixture.test/');
      await page.waitForFunction(() => window.walkTheTalk);
      await page.evaluate(() => window.walkTheTalk.open(true));
      const clearOfSafety = () => {
        const pilot = document.querySelector('.wtt-pilot');
        return getComputedStyle(pilot).visibility === 'visible'
          && pilot.getBoundingClientRect().bottom <= document.querySelector('.safety').getBoundingClientRect().top;
      };
      await page.waitForFunction(clearOfSafety);
      await page.evaluate(() => { document.querySelector('.safety').style.height = '800px'; });
      await page.waitForFunction(() => getComputedStyle(document.querySelector('.wtt-pilot')).visibility === 'hidden');
      assert.equal(await page.locator('.wtt-pilot').isVisible(), false);
      await page.evaluate(() => { document.querySelector('.safety').style.height = '150px'; });
      await page.waitForFunction(clearOfSafety);
      assert.equal(await page.locator('.wtt-pilot').isVisible(), true);
      await context.close();
    }
  } finally {
    await browser.close();
  }
});
