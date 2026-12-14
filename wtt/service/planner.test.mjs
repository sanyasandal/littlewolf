import { test } from 'node:test';
import assert from 'node:assert/strict';
import { plan, verbOf, fillSteps } from './planner.mjs';
import { indexPack } from './targets.mjs';
import { fixturePack } from './fixture.mjs';

const pack = fixturePack();
indexPack(pack);
const t = (page, id, kind) => ({ page, id, kind, key: `${page}::${id}` });

test('verbs', () => {
  assert.equal(verbOf('close the card'), 'close');
  assert.equal(verbOf('pause the video'), 'pause');
  assert.equal(verbOf('show me the card'), 'open');
});

test('passage on another page: navigate + highlight; page on this page: back to top', () => {
  assert.deepEqual(plan(pack, t('/kit', 's1-b0~whats-inside', 'passage'), { page: '/' }).map((s) => s.do), ['navigate', 'highlight']);
  assert.deepEqual(plan(pack, { page: '/', kind: 'page' }, { page: '/' }).map((s) => s.do), ['scroll']);
});

test('a visitor-only control is never pressed: focus only', () => {
  const steps = plan(pack, t('/kit', 's2-b0|submit|request', 'submit'), { page: '/kit' });
  assert.deepEqual(steps.map((s) => s.do), ['focus']);
});

test('visitor-only links are focused without navigating or activating', () => {
  const fresh = fixturePack();
  fresh.pages.find((p) => p.path === '/kit').affordances.push({
    id: 'visitor-cart', unit: 's2-b0', kind: 'link', name: 'Your Cart',
    href: 'https://shop.test/cart', visitorOnly: true, visible: true,
  });
  indexPack(fresh);
  assert.deepEqual(plan(fresh, t('/kit', 'visitor-cart', 'link'), { page: '/kit' }), [
    { do: 'focus', target: 'visitor-cart', label: 'Your Cart' },
  ]);
});

test('fill steps skip visitor-only fields and hand over at the first required one left', () => {
  const page = pack.__index.pages.get('/kit');
  const steps = fillSteps(page, page.forms[0], { 's2-b0|field|email': 'a@b.co', 's2-b0|checkbox|18-or-older': 'yes' }, {});
  assert.deepEqual(steps.map((s) => s.do), ['scroll', 'fill', 'focus']);
  assert.equal(steps[2].target, 's2-b0|field|first-name');
});
