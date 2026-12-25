/* Runs Python in a background worker (real CPython compiled to WebAssembly, vendor/pyodide), so an endless loop never freezes the page.
   PyRun.run(code, {stdin, files, onOut}) · PyRun.tests(code, tests) · PyRun.trace(code, {stdin, files}) · PyRun.stop() */
(() => {
'use strict';
const VERSION = '314.0.8';
// Opened straight from disk (file:) a page may not read its own .wasm file, so the same version comes from the CDN there.
const BASE = location.protocol === 'file:' ? `https://cdn.jsdelivr.net/npm/pyodide@${VERSION}/` : new URL('vendor/pyodide/', document.baseURI).href;
const SRC = `
let py, ready = (async () => {
  const { loadPyodide } = await import(${JSON.stringify(BASE + 'pyodide.mjs')});
  py = await loadPyodide({ indexURL: ${JSON.stringify(BASE)} });
  py.runPython(${JSON.stringify(window.PY_HARNESS)});
})();
ready.then(() => postMessage({ ready: true }), e => postMessage({ fatal: String(e && e.message || e) }));
onmessage = async ev => {
  const m = ev.data; await ready;
  const f = n => py.globals.get(n);
  try {
    if (m.kind === 'run') {
      let buf = '', last = 0;
      const flush = () => { if (buf) { postMessage({ id: m.id, chunk: buf }); buf = ''; } last = performance.now(); };
      const r = f('run_play')(m.code, m.stdin, JSON.stringify(m.files || {}), s => { buf += s; if (performance.now() - last > 40) flush(); });
      flush(); postMessage({ id: m.id, done: JSON.parse(r) });
    } else if (m.kind === 'test') postMessage({ id: m.id, done: JSON.parse(f('run_test')(m.code, JSON.stringify(m.test))) });
    else if (m.kind === 'trace') postMessage({ id: m.id, done: JSON.parse(f('run_trace')(m.code, m.stdin, JSON.stringify(m.files || {}))) });
  } catch (e) { postMessage({ id: m.id, crash: String(e && e.message || e) }); }
};`;
let w = null, isReady = false, seq = 0, readyP = null, queue = Promise.resolve();
const jobs = new Map(), listeners = new Set();
const say = s => listeners.forEach(f => f(s));
let state = 'off';
const set = s => { state = s; say(s); };

function start() {
  if (w) return readyP;
  isReady = false; set('loading');
  const url = URL.createObjectURL(new Blob([SRC], { type: 'text/javascript' }));
  const me = w = new Worker(url, { type: 'module' });
  readyP = new Promise((res, rej) => {
    me.onmessage = ev => {
      if (me !== w) return;
      const m = ev.data;
      if (m.ready) { isReady = true; URL.revokeObjectURL(url); set('ready'); return res(); }
      if (m.fatal) { const e = new Error('Python could not start: ' + m.fatal); kill(e); set('failed'); return rej(e); }
      const j = jobs.get(m.id); if (!j) return;
      if (m.chunk != null) return j.onOut && j.onOut(m.chunk);
      jobs.delete(m.id); clearTimeout(j.timer);
      m.crash ? j.rej(new Error(m.crash)) : j.res(m.done);
    };
    me.onerror = e => { const x = new Error('Python could not start: ' + (e.message || 'the runtime was blocked')); kill(x); set('failed'); rej(x); };
  });
  readyP.catch(() => {});
  return readyP;
}
function kill(err) {
  if (w) { w.terminate(); w = null; }
  const all = Array.from(jobs.values()); jobs.clear();
  all.forEach(j => { clearTimeout(j.timer); j.rej(err); });
}
function one(msg, { onOut, limit } = {}) {
  const p = queue.then(async () => {
    await start();
    return new Promise((res, rej) => {
      const id = ++seq, j = { res, rej, onOut };
      jobs.set(id, j);
      if (limit) j.timer = setTimeout(() => { kill(Object.assign(new Error('time'), { time: true })); start(); }, limit);
      w.postMessage({ ...msg, id });
    });
  });
  queue = p.catch(() => {});
  return p;
}
window.PyRun = {
  start, onState(f) { listeners.add(f); f(state); return () => listeners.delete(f); },
  get state() { return state; },
  run: (code, o = {}) => one({ kind: 'run', code, stdin: o.stdin || '', files: o.files }, { onOut: o.onOut }),
  trace: (code, o = {}) => one({ kind: 'trace', code, stdin: o.stdin || '', files: o.files }, { limit: 15000 }),
  async tests(code, tests) {
    const out = [];
    for (const test of tests) {
      try { out.push(await one({ kind: 'test', code, test }, { limit: 6000 })); }
      catch (e) { out.push({ ok: false, fails: [], out: '', err: { type: e.time ? 'Timeout' : 'Stopped', msg: '', line: null, text: e.time ? 'Still running after 6 seconds: probably an endless loop, or an algorithm that is far too slow.' : e.message } }); if (!e.time) break; }
    }
    return out;
  },
  stop() { const busy = jobs.size; kill(Object.assign(new Error('Stopped.'), { stopped: true })); set('off'); if (busy) start(); },
};
})();
