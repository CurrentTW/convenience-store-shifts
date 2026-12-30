import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const source = readFileSync(new URL('../embed-resize.js', import.meta.url), 'utf8');
function environment(standalone = false) {
  const listeners = new Map(); const timers = new Map(); const animations = new Map(); const sent = [];
  let height = 579; let id = 0; let observer;
  const parent = { postMessage(data, origin) { sent.push({ data, origin }); } };
  const window = { parent, addEventListener(t, f) { listeners.set(t, f); }, removeEventListener(t) { listeners.delete(t); } };
  if (standalone) window.parent = window;
  const context = { window, document: { querySelector: () => ({ offsetTop: 0, getBoundingClientRect: () => ({ height }) }),
    fonts: { ready: { then() {} }, addEventListener(t, f) { listeners.set(t, f); }, removeEventListener(t) { listeners.delete(t); } } },
    ResizeObserver: class { constructor(callback) { this.callback = callback; observer = this; } observe() {} disconnect() { this.disconnected = true; } },
    getComputedStyle: () => ({ marginBottom: '0px' }),
    setTimeout(fn) { timers.set(++id, fn); return id; }, clearTimeout(i) { timers.delete(i); },
    requestAnimationFrame(fn) { animations.set(++id, fn); return id; }, cancelAnimationFrame(i) { animations.delete(i); } };
  vm.runInNewContext(source, context);
  const flush = () => { for (const map of [timers, animations]) { const batch = [...map.values()]; map.clear(); batch.forEach(f => f()); } };
  const init = (data, origin = 'https://current-preview.pages.dev', source = parent) => listeners.get('message')?.({ data, origin, source });
  return { listeners, timers, animations, sent, init, flush, observer, setHeight(h) { height = h; observer.callback(); } };
}
const init = { type: 'current:embed:init', version: 1, session: '12345678-1234-4123-8123-123456789abc' };
assert.equal(environment(true).listeners.size, 0);
const e = environment();
for (const bad of [null, [], {}, { ...init, version: 2 }, { ...init, type: 'other' },
  { ...init, session: 'bad' }, { ...init, url: 'https://example.test' }]) e.init(bad);
e.init(init, 'http://localhost:4193'); e.init(init, undefined, {}); e.flush();
assert.equal(e.sent.length, 0);
e.init(init); e.flush(); assert.equal(e.sent.at(-1).data.height, 579);
e.setHeight(400); e.flush(); assert.equal(e.sent.at(-1).data.height, 400);
e.setHeight(1089); e.flush(); assert.equal(e.sent.at(-1).data.height, 1089);
const count = e.sent.length;
for (let i = 0; i < 1000; i++) e.setHeight(1089);
assert.equal(e.timers.size, 1); e.flush(); assert.equal(e.sent.length, count);
for (const h of [NaN, Infinity, -1, 0, 6001]) { e.setHeight(h); e.flush(); }
assert.equal(e.sent.length, count);
e.setHeight(600); e.init({ ...init, session: '12345678-1234-4123-8123-123456789abd' }, 'https://thecurrentsnews.com'); e.flush();
assert.equal(e.sent.at(-1).origin, 'https://thecurrentsnews.com');
assert.equal(e.sent.at(-1).data.session, '12345678-1234-4123-8123-123456789abd');
for (const m of e.sent) {
 assert.notEqual(m.origin, '*');
 assert.deepEqual(Object.keys(m.data).sort(), ['height', 'session', 'type', 'version']);
}
e.listeners.get('pagehide')(); assert.equal(e.observer.disconnected, true);
assert.equal(e.timers.size, 0); assert.equal(e.animations.size, 0); assert.equal(e.listeners.has('message'), false);
console.log('Shifts resize protocol security, intrinsic growth/shrink, deduplication, standalone and cleanup PASS');
