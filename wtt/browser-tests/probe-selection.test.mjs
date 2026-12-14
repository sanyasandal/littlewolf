import { test } from 'node:test';
import assert from 'node:assert/strict';
import { launch, wttSource } from '../shared/browser.mjs';
import { probePage } from '../compiler/probe.mjs';

test('Probe recognises carousel selection changes and skips an already selected tab', async () => {
  const browser = await launch();
  try {
    const context = await browser.newContext();
    await context.route('http://fixture.test/**', (route) => route.fulfill({
      contentType: 'text/html',
      body: `<!doctype html><html><head><title>Selection fixture</title></head>
        <body><header></header><main><div class="section"><div class="slideshow block" data-block-name="slideshow">
        <button aria-label="Next" onclick="document.querySelectorAll('[role=tab]').forEach((tab,i)=>tab.setAttribute('aria-selected',String(i===1)))">Next</button>
        <div role="tablist"><button role="tab" aria-label="First" aria-selected="true">First</button>
        <button role="tab" aria-label="Second" aria-selected="false">Second</button></div>
        </div></div></main></body></html>`,
    }));
    const page = await context.newPage();
    const reopen = async () => {
      await page.goto('http://fixture.test/');
      await page.evaluate(await wttSource());
      return page;
    };
    await reopen();
    const scan = await page.evaluate(() => window.__wtt.scan({}));
    scan.affordances = scan.affordances.filter((a) => ['First', 'Next'].includes(a.name))
      .sort((a) => (a.name === 'First' ? -1 : 1));
    const { stats } = await probePage(page, scan, { profile: {}, reopen });
    assert.equal(scan.affordances.find((a) => a.name === 'First').probed, 'skipped');
    assert.equal(scan.affordances.find((a) => a.name === 'Next').probed, 'ok');
    assert.equal(stats.noEffect, 0);
    await context.close();
  } finally {
    await browser.close();
  }
});
