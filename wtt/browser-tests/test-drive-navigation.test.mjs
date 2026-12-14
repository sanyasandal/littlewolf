import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { once } from 'node:events';
import { loadConfig } from '../shared/config.mjs';
import { testDrive } from '../test-drive/run.mjs';

test('Test Drive loads the success page and rejects an HTTP error there', async () => {
  let destinationStatus = 200;
  let arrivals = 0;
  const server = http.createServer(async (req, res) => {
    if (req.url === '/v1/systemone') {
      let raw = '';
      for await (const chunk of req) raw += chunk;
      const { questions } = JSON.parse(raw);
      const criteria = questions.next.criteria;
      const choice = Object.keys(criteria).find((key) => criteria[key].includes('"Target"'));
      res.setHeader('content-type', 'application/json');
      res.end(JSON.stringify({
        model: 'fixture-only',
        answers: { next: { choice, probabilities: Object.fromEntries(Object.keys(criteria).map((key) => [key, key === choice ? 1 : 0])) } },
      }));
      return;
    }
    if (req.url === '/target') arrivals += 1;
    res.writeHead(req.url === '/target' ? destinationStatus : 200, { 'content-type': 'text/html' });
    res.end(`<!doctype html><html><head><title>Fixture</title></head><body class="appear">
      <header></header><main><div><h1>${req.url === '/target' ? 'Destination' : 'Start'}</h1>
      <a href="/target">Target</a></div></main></body></html>`);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;
  const previous = {
    endpoint: process.env.JAM_ENDPOINT, key: process.env.JAM_API_KEY, model: process.env.WTT_DECISION_MODEL,
  };
  process.env.JAM_ENDPOINT = origin;
  process.env.JAM_API_KEY = 'fixture-only';
  process.env.WTT_DECISION_MODEL = 'jam';
  try {
    const config = await loadConfig();
    config.testDrive.a11y = false;
    const run = () => testDrive({
      config, env: 'preview', origin, runs: 1, seed: 7, maxSteps: 1, log: () => {},
      personas: [{ id: 'target', persona: 'Visitor', task: 'Find Target', device: 'desktop', start: '/', successPage: '/target' }],
    });
    const success = await run();
    assert.equal(success.personas[0].runs[0].outcome, 'success');
    assert.equal(arrivals, 1, 'the destination must actually be requested');
    destinationStatus = 404;
    const failure = await run();
    assert.equal(failure.personas[0].runs[0].outcome, 'error');
    assert.match(failure.personas[0].runs[0].error, /HTTP 404/);
    assert.equal(arrivals, 2);
  } finally {
    for (const [key, value] of Object.entries({
      JAM_ENDPOINT: previous.endpoint, JAM_API_KEY: previous.key, WTT_DECISION_MODEL: previous.model,
    })) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    server.close();
    await once(server, 'close');
  }
});
