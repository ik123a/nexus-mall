import { test } from 'node:test';
import assert from 'node:assert/strict';

const origin = new URL(process.env.NEXUS_TEST_URL || 'http://127.0.0.1:3000');
assert(['127.0.0.1', 'localhost', '[::1]'].includes(origin.hostname),
  'Point the smoke test at a local Nexus Mall server only');

for (const path of ['/', '/mall', '/shop', '/cart', '/wishlist', '/orders', '/checkout', '/search', '/compare']) {
  test(`local ${path} serves application HTML`, async () => {
    const response = await fetch(new URL(path, origin), {
      redirect: 'manual',
      signal: AbortSignal.timeout(15_000),
    });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type') || '', /^text\/html\b/i);
    assert.match(await response.text(), /<main\b/i);
  });
}
