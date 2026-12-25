/* Python lab (python.html): lessons, exercises, drills, lab tests and a playground. Python itself: assets/pyrun.js. */
(() => {
'use strict';
const LESSONS = (window.PY_LESSONS || []).slice().sort((a, b) => a.id < b.id ? -1 : 1);
const EXS = (window.PY_EX || []).slice(), DRILLS = window.PY_DRILLS || [], TESTS = window.PY_TESTS || [];
const DOCS = Object.fromEntries((window.PA_DOCNAMES || []).map(d => [d[0], d[1]]));
const lesIx = Object.fromEntries(LESSONS.map((l, i) => [l.id, i]));
EXS.forEach((e, i) => { e._i = i; });
EXS.sort((a, b) => (lesIx[a.lesson] ?? 99) - (lesIx[b.lesson] ?? 99) || a.lvl - b.lvl || a._i - b._i);

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const app = $('#app');
const store = {
  get(k, d) { try { const v = localStorage.getItem('pa.py.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('pa.py.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const emph = s => s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*\s][^*]*)\*/g, '<em>$1</em>');
const inline = s => String(s).split('`').map((p, i) => i % 2 ? `<code>${esc(p)}</code>` : emph(esc(p))).join('');
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const LEVEL = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
const dots = n => `<span class="lvl" title="${LEVEL[n]}">${'●'.repeat(n)}${'○'.repeat(3 - n)}</span>`;

/* ---------- highlighting ---------- */
const KW = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case'.split(' '));
const BI = new Set('abs all any bin bool chr dict divmod enumerate eval filter float format frozenset hash hex id input int isinstance iter len list map max min next object oct open ord pow print range repr reversed round set slice sorted str sum super tuple type zip Exception ValueError IndexError KeyError TypeError ZeroDivisionError FileNotFoundError'.split(' '));
const TOK = /(#[^\n]*)|([rRbBfFuU]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(\b(?:0[xXbBoO][\da-fA-F_]+|\d[\d_]*\.?\d*(?:[eE][-+]?\d+)?)\b)|([A-Za-z_]\w*)/g;
function highlight(code) {
  let out = '', last = 0, m; TOK.lastIndex = 0;
  while ((m = TOK.exec(code))) {
    out += esc(code.slice(last, m.index)); last = TOK.lastIndex;
    const t = esc(m[0]), c = m[1] ? 'com' : m[2] ? 'str' : m[3] ? 'num' : KW.has(m[4]) ? 'kw' : BI.has(m[4]) && code[m.index - 1] !== '.' ? 'bi' : '';
    out += c ? `<span class="h-${c}">${t}</span>` : t;
  }
  return out + esc(code.slice(last));
}

/* ---------- lesson text (format: tools/CONTENT-GUIDE.md; tools/py-check.js reads blocks the same way) ---------- */
const BLOCKS = [];
function rich(body, { run = true } = {}) {
  let html = '', list = false, b = null;
  const endList = () => { if (list) { html += '</ul>'; list = false; } };
  const endBlock = () => {
    if (!b) return;
    while (b.code.length && b.code[b.code.length - 1] === '') b.code.pop();
    const code = b.code.join('\n'), n = BLOCKS.push({ code, stdin: b.stdin || '', files: b.files }) - 1;
    const given = [b.stdin ? `Input: <code>${esc(b.stdin.trim())}</code>` : '', ...Object.entries(b.files).map(([f, t]) => `${esc(f)}: <code>${esc(t.trim())}</code>`)].filter(Boolean).join('<br>');
    html += `<div class="code-block">${given ? `<p class="given">${given}</p>` : ''}<pre>${highlight(code)}</pre>${b.out.length ? `<pre class="block-out" aria-label="Output">${esc(b.out.join('\n'))}</pre>` : ''}${run && !b.norun ? `<div class="cb-act"><button class="btn ghost small" type="button" data-run="${n}">Run</button><button class="btn ghost small" type="button" data-open="${n}">Edit in the playground</button></div><div class="live"></div>` : ''}</div>`;
    b = null;
  };
  (body || []).forEach(l => {
    if (l.startsWith('    ')) {
      endList(); if (!b || b.out.length) { endBlock(); b = { code: [], out: [], files: {} }; }
      const c = l.slice(4); let m;
      if (!b.code.length && (m = /^#stdin: ?(.*)$/.exec(c))) b.stdin = m[1].split('|').join('\n') + '\n';
      else if (!b.code.length && (m = /^#file (\S+): ?(.*)$/.exec(c))) b.files[m[1]] = m[2].split('|').join('\n') + '\n';
      else if (!b.code.length && /^#(error|norun)\s*$/.test(c)) b[c.trim().slice(1)] = true;
      else b.code.push(c);
      return;
    }
    if (l === '' && b && !b.out.length) { b.code.push(''); return; }
    if (l.startsWith('>') && b) { b.out.push(l.replace(/^> ?/, '')); return; }
    endBlock();
    if (l.startsWith('- ')) { if (!list) { html += '<ul>'; list = true; } html += `<li>${inline(l.slice(2))}</li>`; return; }
    endList();
    if (l.startsWith('## ')) html += `<h3 class="rich-h">${inline(l.slice(3))}</h3>`;
    else if (l.startsWith('! ')) html += `<p class="keep"><b>Remember</b>${inline(l.slice(2))}</p>`;
    else if (l.trim()) html += `<p>${inline(l)}</p>`;
  });
  endBlock(); endList();
  return html;
}
document.addEventListener('click', async e => {
  const r = e.target.closest('[data-run]'), o = e.target.closest('[data-open]');
  if (o) { const x = BLOCKS[+o.dataset.open]; store.set('code.play', x.code); store.set('io.play', { stdin: x.stdin, files: x.files }); location.hash = '#/play'; return; }
  if (!r) return;
  const x = BLOCKS[+r.dataset.run], live = $('.live', r.closest('.code-block'));
  r.disabled = true; live.innerHTML = '<pre class="out"><span class="o-dim">Running…</span></pre>';
  try { const d = await PyRun.run(x.code, x); live.innerHTML = `<pre class="out">${esc(d.out)}${d.err ? `<span class="o-err">${esc(d.err.text)}</span>` : ''}${!d.out && !d.err ? '<span class="o-dim">(nothing printed)</span>' : ''}</pre>`; }
  catch (err) { live.innerHTML = `<pre class="out"><span class="o-err">${esc(err.message)}</span></pre>`; }
  r.disabled = false;
});

/* ---------- editor + output ---------- */
function Lab(root, o) {
  const io = store.get('io.' + o.key, null), given = () => ({ ...(o.files || {}) });
  let files = io && io.files ? io.files : given(), made = {}, tab = null, trace = null, at = 0, busy = false, errLine = 0;
  root.innerHTML = `<div class="sim">
    <div class="sim-left">
      <div class="sim-bar"><button class="btn small" type="button" data-a="run">Run</button><button class="btn ghost small" type="button" data-a="step">Step through</button><button class="btn ghost small" type="button" data-a="stop" disabled>Stop</button><span class="run-state" role="status"></span></div>
      <div class="editor"><div class="gutter" aria-hidden="true"></div><div class="ed-main"><div class="cur-line" hidden></div><pre class="ed-hl" aria-hidden="true"></pre><textarea class="ed-ta" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Python code"></textarea></div></div>
      <p class="ed-hint">Ctrl or ⌘ + Enter runs. Tab indents, Shift + Tab removes an indent. Esc, then Tab, leaves the editor.</p>
    </div>
    <div class="sim-right">
      <div class="panel steps" hidden><h4>Step by step <button class="linkish" type="button" data-a="close">close</button></h4>
        <div class="steps-bar"><button class="btn ghost small" type="button" data-a="prev" aria-label="Previous step">←</button><input type="range" min="0" value="0" aria-label="Step"><button class="btn small" type="button" data-a="next" aria-label="Next step">→</button><span class="run-state sn"></span></div>
        <div class="step-what"></div><div class="frames"></div></div>
      <div class="panel"><h4>Output</h4><pre class="out" aria-live="polite"><span class="o-dim">Press Run.</span></pre></div>
      <div class="panel"><h4>Input <small>one line per input()</small></h4><textarea class="stdin" rows="3" spellcheck="false" aria-label="Input for the program"></textarea></div>
      <div class="panel"><h4>Files <button class="linkish" type="button" data-a="addf">add a file</button></h4><div class="ftabs"></div><textarea class="stdin fbody" rows="6" spellcheck="false" hidden aria-label="File contents"></textarea></div>
    </div></div>`;
  const ta = $('.ed-ta', root), hl = $('.ed-hl', root), gut = $('.gutter', root), out = $('.out', root), sin = $('.sim-right .stdin', root), fb = $('.fbody', root), st = $('.sim-bar .run-state', root), cur = $('.cur-line', root), sp = $('.steps', root);
  const btn = a => $(`[data-a="${a}"]`, root);
  sin.value = io && io.stdin != null ? io.stdin : (o.stdin || '');
  const saveIo = () => store.set('io.' + o.key, { stdin: sin.value, files });
  const scroll = () => { hl.style.transform = `translate(${-ta.scrollLeft}px, ${-ta.scrollTop}px)`; gut.scrollTop = ta.scrollTop; cur.style.top = (+cur.dataset.l - 1) * 20 + 8 - ta.scrollTop + 'px'; };
  const line = (l, bad) => { cur.hidden = !l; if (l) { cur.dataset.l = l; cur.classList.toggle('bad', !!bad); const y = (l - 1) * 20; if (y < ta.scrollTop || y > ta.scrollTop + ta.clientHeight - 40) ta.scrollTop = Math.max(0, y - ta.clientHeight / 3); scroll(); } };
  const draw = () => { hl.innerHTML = highlight(ta.value) + '\n'; const n = ta.value.split('\n').length; if (gut.childElementCount !== n) gut.innerHTML = Array.from({ length: n }, (_, i) => `<span class="ln">${i + 1}</span>`).join(''); $$('.ln', gut).forEach((g, i) => g.classList.toggle('err', i + 1 === errLine)); scroll(); };
  const setCode = c => { ta.value = c; errLine = 0; line(0); draw(); store.set('code.' + o.key, c); };
  const drawFiles = () => {
    const all = Object.keys(files).concat(Object.keys(made).filter(n => !(n in files)));
    if (!all.includes(tab)) tab = all[0] || null;
    $('.ftabs', root).innerHTML = all.map(n => `<button type="button" class="ftab${n === tab ? ' on' : ''}${n in files ? '' : ' new'}" data-f="${esc(n)}">${esc(n)}</button>`).join('') || '<span class="muted" style="font-size:13px">Files your program reads or writes appear here.</span>';
    fb.hidden = !tab; if (tab) { fb.value = tab in files ? files[tab] : made[tab]; fb.readOnly = !(tab in files); }
  };
  const edit = (s, e, t) => { ta.setSelectionRange(s, e); if (!document.execCommand('insertText', false, t)) { ta.setRangeText(t, s, e, 'end'); ta.dispatchEvent(new Event('input')); } };
  let escaped = false;
  ta.oninput = () => { errLine = 0; if (trace) closeTrace(); line(0); draw(); store.set('code.' + o.key, ta.value); };
  ta.onscroll = scroll;
  ta.onkeydown = e => {
    const s = ta.selectionStart, en = ta.selectionEnd, v = ta.value, ls = v.lastIndexOf('\n', s - 1) + 1;
    if (e.key === 'Escape') { escaped = true; return; }
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); return run(); }
    if ((e.metaKey || e.ctrlKey) && e.key === '/') {
      e.preventDefault(); const le = (v.indexOf('\n', en) + 1 || v.length + 1) - 1, L = v.slice(ls, le).split('\n'), on = L.every(x => !x.trim() || /^\s*#/.test(x));
      const t = L.map(x => on ? x.replace(/^(\s*)# ?/, '$1') : x.trim() ? x.replace(/^(\s*)/, '$1# ') : x).join('\n'); edit(ls, le, t); ta.setSelectionRange(ls, ls + t.length); return;
    }
    if (e.key === 'Tab' && !escaped) {
      e.preventDefault();
      if (s !== en || e.shiftKey) { const le = (v.indexOf('\n', en) + 1 || v.length + 1) - 1, t = v.slice(ls, le).split('\n').map(x => e.shiftKey ? x.replace(/^ {1,4}/, '') : x ? '    ' + x : x).join('\n'); edit(ls, le, t); if (s !== en) ta.setSelectionRange(ls, ls + t.length); else ta.setSelectionRange(Math.max(ls, s - 4), Math.max(ls, s - 4)); }
      else edit(s, en, ' '.repeat(4 - (s - ls) % 4));
    } else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); const before = v.slice(ls, s), ind = /^\s*/.exec(before)[0]; edit(s, en, '\n' + (/:\s*(#.*)?$/.test(before) ? ind + '    ' : /^\s*(return|break|continue|pass)\b/.test(before) ? ind.slice(4) : ind)); }
    else if (e.key === 'Backspace' && s === en && s > ls && /^ +$/.test(v.slice(ls, s)) && (s - ls) % 4 === 0) { e.preventDefault(); ta.setSelectionRange(s - 4, s); if (!document.execCommand('delete')) edit(s - 4, s, ''); }
    if (e.key !== 'Tab') escaped = false;
  };
  sin.oninput = saveIo; fb.oninput = () => { if (tab in files) { files[tab] = fb.value; saveIo(); } };
  const state = (t, b) => { busy = !!b; st.textContent = t; st.classList.toggle('busy', busy); ['run', 'step'].forEach(a => { btn(a).disabled = busy; }); btn('stop').disabled = !busy; };
  const showErr = err => { if (!err) return; out.insertAdjacentHTML('beforeend', `<span class="o-err">${esc((out.textContent && !out.textContent.endsWith('\n') ? '\n' : '') + err.text)}</span>`); if (err.line) { errLine = err.line; draw(); line(err.line, true); } };
  const waiting = () => PyRun.state === 'ready' ? 'Running…' : 'Starting Python (about 12 MB the first time)…';
  async function run() {
    if (busy) return; closeTrace(); errLine = 0; draw(); line(0); out.textContent = ''; state(waiting(), true);
    const off = PyRun.onState(s => { if (busy && s === 'ready') st.textContent = 'Running…'; });
    try {
      const d = await PyRun.run(ta.value, { stdin: sin.value, files, onOut: s => { out.append(s); out.scrollTop = out.scrollHeight; } });
      showErr(d.err); if (!out.textContent) out.innerHTML = '<span class="o-dim">The program ended without printing anything.</span>';
      made = {}; Object.entries(d.files).forEach(([n, t]) => { if (files[n] !== t) { made[n] = t; if (n in files) { files[n] = t; delete made[n]; } else tab = n; } });
      drawFiles(); state(d.err ? d.err.type : 'Finished');
    } catch (e) { showErr({ text: e.message }); state(e.stopped ? 'Stopped' : 'Failed'); }
    off();
  }
  function closeTrace() { trace = null; sp.hidden = true; $$('.ln.now', gut).forEach(x => x.classList.remove('now')); }
  async function step() {
    if (busy) return; closeTrace(); errLine = 0; draw(); line(0); state(waiting(), true);
    try { const d = await PyRun.trace(ta.value, { stdin: sin.value, files }); state('');
      if (!d.steps.length) { out.textContent = d.out; showErr(d.err); return; }
      trace = d; sp.hidden = false; const r = $('input[type=range]', sp); r.max = d.steps.length - 1; show(0); if (matchMedia('(max-width: 900px)').matches) sp.scrollIntoView({ block: 'nearest' }); }
    catch (e) { state(e.time ? 'Too slow to trace' : 'Stopped'); }
  }
  function show(i) {
    const S = trace.steps; at = Math.max(0, Math.min(S.length - 1, i)); const s = S[at], p = S[at - 1], last = at === S.length - 1;
    $('input[type=range]', sp).value = at; $('.sn', sp).textContent = `${at + 1} / ${S.length}`; btn('prev').disabled = !at; btn('next').disabled = last;
    const src = (ta.value.split('\n')[s.l - 1] || '').trim();
    $('.step-what', sp).innerHTML = s.e === 'return' ? (s.r != null ? `<code>${esc(s.f)}</code> returns <code>${esc(s.r)}</code>` : 'The program is finished.') : s.e === 'call' ? `Enter the function <code>${esc(s.f)}</code>` : `Next to run, line ${s.l}: <code>${esc(src)}</code>`;
    if (last && (trace.trunc || trace.err)) $('.step-what', sp).insertAdjacentHTML('beforeend', trace.trunc ? '<br>Only the first 600 steps are recorded. Try smaller input.' : `<br><span class="bad">${esc(trace.err.type)}: ${esc(trace.err.msg)}</span>`);
    const old = {}; if (p) p.s.forEach((f, k) => f[1].forEach(v => { old[k + f[0] + v[0]] = v[1]; }));
    const owners = {}; s.s.forEach(f => f[1].forEach(v => { if (v[3]) (owners[v[3]] = owners[v[3]] || []).push([f[0], v[0]]); }));
    $('.frames', sp).innerHTML = s.s.map((f, k) => ({ f, k })).reverse().map(({ f, k }) => `<div class="frame${k === s.s.length - 1 ? ' act' : ''}"><b>${f[0] === 'global' ? 'main program' : esc(f[0]) + '( )'}</b>${f[1].map(v => {
      const same = v[3] ? owners[v[3]].filter(w => !(w[0] === f[0] && w[1] === v[0])) : [], key = k + f[0] + v[0];
      return `<div class="vrow${p && old[key] !== v[1] ? ' ch' : ''}"><b>${esc(v[0])}</b><span>${esc(v[1])}${same.length ? `<i>same object as ${same.map(w => esc(w[1])).filter((x, i, a) => a.indexOf(x) === i).join(', ')}${same[0][0] !== f[0] ? ` in ${same[0][0] === 'global' ? 'the main program' : esc(same[0][0])}` : ''}</i>` : ''}</span><em>${esc(v[2])}</em></div>`; }).join('') || '<div class="vrow"><em>no variables yet</em></div>'}</div>`).join('');
    out.textContent = trace.out.slice(0, last ? undefined : s.o); if (last) showErr(trace.err); out.scrollTop = out.scrollHeight;
    if (!(last && trace.err)) line(s.l); $$('.ln', gut).forEach((g, j) => g.classList.toggle('now', j + 1 === s.l));
  }
  $('input[type=range]', sp).oninput = e => show(+e.target.value);
  root.onclick = e => {
    const f = e.target.closest('.ftab'); if (f) { tab = f.dataset.f; return drawFiles(); }
    const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a;
    if (a === 'run') run(); else if (a === 'step') step(); else if (a === 'stop') PyRun.stop(); else if (a === 'prev') show(at - 1); else if (a === 'next') show(at + 1);
    else if (a === 'close') { closeTrace(); line(0); } else if (a === 'addf') { const n = (prompt('File name', 'data.in') || '').trim(); if (n && !/[\/\\]/.test(n)) { files[n] = files[n] || ''; tab = n; saveIo(); drawFiles(); fb.focus(); } }
  };
  setCode(store.get('code.' + o.key, null) ?? o.code ?? ''); drawFiles();
  PyRun.start().catch(e => { if (!busy) state(e.message); });
  return { get code() { return ta.value; }, set code(c) { closeTrace(); setCode(c); }, reset() { files = given(); made = {}; sin.value = o.stdin || ''; saveIo(); drawFiles(); setCode(o.code || ''); }, fail(l) { errLine = l; draw(); line(l, true); } };
}

/* ---------- test results ---------- */
function resultsHtml(res, tests) {
  const pre = t => `<pre>${esc(t === '' ? '(nothing)' : t)}</pre>`;
  return `<div class="tests">${res.map((r, i) => {
    const t = tests[i], name = t.name || `Test ${i + 1}`;
    if (r.ok) return `<div class="t-row"><b>✓</b><span>${esc(name)}</span></div>`;
    const inp = [t.stdin ? `<div class="full">Input${pre(t.stdin.trimEnd())}</div>` : '', ...Object.entries(t.files || {}).map(([n, c]) => `<div class="full">${esc(n)}${pre(c.trimEnd())}</div>`)].join('');
    return `<div class="t-row bad"><b>✗</b><span>${esc(name)}${t.call ? `: <code>${esc(t.call)}</code>` : ''}</span>${r.err ? `<div class="full">Your program stopped with an error${pre(r.err.text)}</div>` : r.fails.map(f => f.what === 'check' ? `<div class="full">${esc(f.want)}${pre(f.got)}</div>` : `<div class="cmp"><div>Expected ${esc(f.what)}${pre(f.want)}</div><div>Yours${pre(f.got)}</div></div>`).join('')}${inp}</div>`;
  }).join('')}</div>`;
}

/* ---------- routes ---------- */
let cleanup = null;
function route() {
  if (cleanup) { cleanup(); cleanup = null; }
  const p = location.hash.replace(/^#\/?/, '').split('/'); window.scrollTo(0, 0); BLOCKS.length = 0; document.title = 'Python Lab';
  $$('.nav a').forEach(a => { const on = a.dataset.nav === (/^tests?$/.test(p[0]) ? 'tests' : 'lab'); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  ({ lesson, ex: exercise, play, drill, test: labTest, tests: testsPage, exercises }[p[0]] || hub)(p[1], p[2]);
}
const doneOf = l => { const d = store.get('done', {}), e = EXS.filter(x => x.lesson === l); return [e.filter(x => d[x.id]).length, e.length]; };
const exRow = (e, d) => `<a class="exrow${d[e.id] ? ' done' : ''}" href="#/ex/${e.id}">${dots(e.lvl)}<b>${esc(e.title)}${e.src ? `<br><small class="muted">${esc(e.src)}</small>` : ''}</b>${d[e.id] ? '<i aria-label="solved">✓</i>' : ''}</a>`;

function hub() {
  const read = store.get('read', {}), d = store.get('done', {}), ds = store.get('drills', {}), best = store.get('best', {});
  const parts = []; LESSONS.forEach(l => { let p = parts.find(x => x[0] === l.part); if (!p) parts.push(p = [l.part, []]); p[1].push(l); });
  const next = LESSONS.find(l => { const [a, b] = doneOf(l.id); return !read[l.id] || a < Math.min(2, b); }) || LESSONS[0];
  app.innerHTML = `<section class="page"><header class="page-head"><h1>Python lab</h1>
    <p>Learn the whole course by writing code: ${LESSONS.length} short lessons from the first <code>print</code> to backtracking, each followed by exercises that check themselves. Python runs in this page, on a phone too.</p>
    <div class="hero-row" style="margin-top:16px">${next ? `<a class="btn big" href="#/lesson/${next.id}">${Object.keys(read).length ? 'Continue' : 'Start'}: ${esc(next.title)}</a>` : ''}<a class="btn ghost big" href="#/play">Playground</a><a class="btn ghost big" href="#/drill">What does it print?</a><a class="btn ghost big" href="#/tests">Lab tests</a><a class="btn ghost big" href="#/exercises">All exercises</a></div></header>
    <div class="stats"><div class="stat"><b>${LESSONS.filter(l => read[l.id]).length}<small> / ${LESSONS.length}</small></b><span>lessons read</span></div><div class="stat"><b>${EXS.filter(e => d[e.id]).length}<small> / ${EXS.length}</small></b><span>exercises solved</span></div><div class="stat"><b>${Object.values(ds).filter(v => v === 1).length}<small> / ${DRILLS.length}</small></b><span>drills right</span></div><a class="stat link" href="#/tests"><b>${Object.keys(best).length}<small> / ${TESTS.length}</small></b><span>lab tests taken</span></a></div>
    ${parts.map(([p, ls]) => `<h2 class="sec">${esc(p)}</h2><ol class="lessons">${ls.map(l => { const [a, b] = doneOf(l.id); return `<li><a href="#/lesson/${l.id}" class="${read[l.id] && b && a === b ? 'done' : ''}"><span class="lec-n">${lesIx[l.id] + 1}</span><span><b>${esc(l.title)}</b><small>${esc(l.blurb)}</small><span class="prog">${read[l.id] ? 'read · ' : ''}${a} / ${b} exercises</span></span></a></li>`; }).join('')}</ol>`).join('')}
    <p class="muted foot">Your code and progress stay in this browser. The progress file on the <a href="index.html#/cards">Flashcards page</a> carries them to another device.</p></section>`;
}

function lesson(id) {
  const i = lesIx[id], l = LESSONS[i]; if (!l) return hub();
  document.title = `${l.title} · Python Lab`;
  const d = store.get('done', {}), mine = EXS.filter(e => e.lesson === id), first = (l.ex || []).map(x => mine.find(e => e.id === x)).filter(Boolean), rest = mine.filter(e => !first.includes(e)), dr = DRILLS.filter(x => x.lesson === id).length;
  app.innerHTML = `<section class="page narrow lesson"><a class="back" href="#/">← Python lab</a>
    <header class="page-head"><p class="eyebrow">${esc(l.part)} · lesson ${i + 1} of ${LESSONS.length}</p><h1>${esc(l.title)}</h1><p>${inline(l.blurb)}</p></header>
    <div class="rich">${rich(l.body)}</div>
    ${(l.docs || []).length ? `<p class="muted ref">In the course: ${l.docs.map(x => `<a href="index.html#/doc/${x[0]}/${x[1]}">${esc(DOCS[x[0]] || x[0])}, page ${x[1]}</a>`).join(' · ')}</p>` : ''}
    ${mine.length ? `<h2 class="sec">Now practise</h2><div class="exlist">${first.map(e => exRow(e, d)).join('')}</div>${rest.length ? `<details><summary>${rest.length} more on this lesson</summary><div class="exlist" style="margin-top:10px">${rest.map(e => exRow(e, d)).join('')}</div></details>` : ''}` : ''}
    ${dr ? `<p style="margin-top:16px"><a class="btn ghost" href="#/drill/${id}">What does it print? · ${plural(dr, 'drill')}</a></p>` : ''}
    <nav class="pager">${LESSONS[i - 1] ? `<a class="btn ghost" href="#/lesson/${LESSONS[i - 1].id}">← ${esc(LESSONS[i - 1].title)}</a>` : '<span></span>'}${LESSONS[i + 1] ? `<a class="btn" href="#/lesson/${LESSONS[i + 1].id}">${esc(LESSONS[i + 1].title)} →</a>` : ''}</nav></section>`;
  const read = store.get('read', {}); read[id] = 1; store.set('read', read); PyRun.start().catch(() => {});
}

function exercises() {
  let lvl = store.get('f.lvl', 0), todo = store.get('f.todo', false), src = store.get('f.src', false);
  app.innerHTML = `<section class="page"><a class="back" href="#/">← Python lab</a><header class="page-head"><h1>All exercises</h1><p>Every problem from the labs and seminars, plus new ones for each lesson.</p></header>
    <div class="chips-row" id="fl">${[0, 1, 2, 3].map(n => `<button type="button" data-l="${n}">${n ? LEVEL[n] : 'All levels'}</button>`).join('')}<button type="button" data-t="todo">Not solved yet</button><button type="button" data-t="src">From labs and seminars</button></div><div id="el"></div></section>`;
  const draw = () => {
    const d = store.get('done', {}), ok = e => (!lvl || e.lvl === lvl) && (!todo || !d[e.id]) && (!src || e.src);
    $$('#fl button').forEach(b => { const on = b.dataset.l != null ? +b.dataset.l === lvl : b.dataset.t === 'todo' ? todo : src; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('#el').innerHTML = LESSONS.map(l => { const es = EXS.filter(e => e.lesson === l.id && ok(e)); return es.length ? `<h3 class="topic">${esc(l.title)}</h3><div class="exlist">${es.map(e => exRow(e, d)).join('')}</div>` : ''; }).join('') || '<div class="empty"><h2>Nothing left here</h2><p>No exercises match these filters.</p></div>';
  };
  $('#fl').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.l != null) store.set('f.lvl', lvl = +b.dataset.l); else if (b.dataset.t === 'todo') store.set('f.todo', todo = !todo); else store.set('f.src', src = !src); draw(); };
  draw();
}

function play() {
  app.innerHTML = '<section class="page wide"><a class="back" href="#/">← Python lab</a><header class="page-head"><h1>Playground</h1><p>Write anything and run it. <b>Step through</b> shows every variable after each line, and which names share the same object.</p></header><div id="lab"></div></section>';
  Lab($('#lab'), { key: 'play', code: 'def digit_sum(n):\n    total = 0\n    while n > 0:\n        total += n % 10\n        n //= 10\n    return total\n\nn = int(input("n = "))\nprint("digit sum:", digit_sum(n))\n', stdin: '2026\n' });
}

function exercise(id) {
  const i = EXS.findIndex(e => e.id === id), x = EXS[i]; if (!x) return hub();
  document.title = `${x.title} · Python Lab`; let hint = 0;
  const l = LESSONS[lesIx[x.lesson]];
  app.innerHTML = `<section class="page wide"><a class="back" href="#/lesson/${x.lesson}">← ${esc(l ? l.title : 'Python lab')}</a>
    <header class="page-head"><p class="eyebrow">${LEVEL[x.lvl]}${x.src ? ` · ${x.doc ? `<a href="index.html#/doc/${x.doc}/${x.p}">${esc(x.src)}</a>` : esc(x.src)}` : ''}<span id="sv">${store.get('done', {})[id] ? ' · <b class="good">solved</b>' : ''}</span></p><h1>${esc(x.title)}</h1></header>
    <div class="ex-task rich">${rich(x.task, { run: false })}</div><div id="lab"></div>
    <div class="ex-actions"><button class="btn" id="check" type="button">Check · ${plural(x.tests.length, 'test')}</button><button class="btn ghost" id="hint" type="button">Hint 1 of ${x.hints.length}</button><button class="btn ghost" id="sol" type="button">Show the solution</button><button class="btn ghost" id="reset" type="button">Start over</button><span class="spacer"></span>${EXS[i - 1] ? `<a class="btn ghost" href="#/ex/${EXS[i - 1].id}" aria-label="Previous exercise">←</a>` : ''}${EXS[i + 1] ? `<a class="btn ghost" href="#/ex/${EXS[i + 1].id}">Next →</a>` : ''}</div>
    <div id="hints"></div><div id="result" aria-live="polite"></div><div id="solution"></div></section>`;
  const lab = Lab($('#lab'), { key: 'ex.' + id, code: x.starter, files: x.files, stdin: x.stdin });
  const solution = () => { $('#solution').innerHTML = `<h2 class="sec">Solution</h2><div class="code-block"><pre>${highlight(x.solution)}</pre><div class="cb-act"><button class="btn ghost small" id="load" type="button">Load it into the editor</button></div></div><div class="rich">${rich(x.explain)}</div>`; $('#load').onclick = () => { if (confirm('Replace your code with the solution?')) lab.code = x.solution; }; };
  $('#check').onclick = async e => {
    e.target.disabled = true; $('#result').innerHTML = '<div class="callout">Running the tests…</div>';
    const r = await PyRun.tests(lab.code, x.tests), ok = r.length === x.tests.length && r.every(t => t.ok), n = r.filter(t => t.ok).length; if (!$('#result')) return;
    if (ok) { const d = store.get('done', {}); d[id] = 1; store.set('done', d); $('#sv').innerHTML = ' · <b class="good">solved</b>'; }
    const bad = r.find(t => t.err && t.err.line); if (bad) lab.fail(bad.err.line);
    $('#result').innerHTML = `<div class="callout ${ok ? 'good' : 'bad'}"><div><strong>${ok ? 'All tests pass.' : `${n} of ${x.tests.length} tests pass.`}</strong>${ok ? ' Compare with the solution below.' : ''}</div>${ok && EXS[i + 1] ? `<a class="btn" href="#/ex/${EXS[i + 1].id}">Next exercise →</a>` : ''}</div>${resultsHtml(r, x.tests)}`;
    if (ok) solution(); e.target.disabled = false;
  };
  $('#hint').onclick = e => { $('#hints').insertAdjacentHTML('beforeend', `<div class="callout"><div><strong>Hint ${hint + 1}.</strong> ${inline(x.hints[hint])}</div></div>`); if (++hint >= x.hints.length) e.target.remove(); else e.target.textContent = `Hint ${hint + 1} of ${x.hints.length}`; };
  $('#sol').onclick = solution;
  $('#reset').onclick = () => { if (confirm('Throw away your code and start again?')) lab.reset(); };
}

/* ---------- what does it print? ---------- */
function drill(only) {
  const st = () => store.get('drills', {}); let x = null;
  if (only && !LESSONS[lesIx[only]]) only = '';
  const pool = DRILLS.filter(d => !only || d.lesson === only);
  app.innerHTML = `<section class="page narrow"><a class="back" href="${only ? '#/lesson/' + only : '#/'}">← ${only ? esc(LESSONS[lesIx[only]].title) : 'Python lab'}</a><header class="page-head"><h1>What does it print?</h1><p>Run the program in your head and type its output. If it ends in an error, write the error's name on the last line, for example <code>IndexError</code>.</p></header><p class="muted" id="dc"></p><div id="d"></div></section>`;
  const next = () => {
    const s = st(), un = pool.filter(d => s[d.id] == null && d !== x), wrong = pool.filter(d => s[d.id] === 0 && d !== x);
    const from = un.length ? un : wrong.length ? wrong : pool.filter(d => d !== x); x = un.length ? from[0] : from[Math.floor(Math.random() * from.length)] || pool[0];
    $('#dc').textContent = `${pool.filter(d => s[d.id] === 1).length} of ${pool.length} right${wrong.length ? ` · ${wrong.length} to repeat` : ''}`;
    if (!x) { $('#d').innerHTML = '<div class="empty"><h2>No drills here yet</h2></div>'; return; }
    $('#d').innerHTML = `<article class="tq drill"><div class="tq-h"><b>${esc(LESSONS[lesIx[x.lesson]] ? LESSONS[lesIx[x.lesson]].title : '')}</b><span>${dots(x.lvl)}</span></div><div class="code-block">${x.stdin ? `<p class="given">Input: <code>${esc(x.stdin.trim())}</code></p>` : ''}${Object.entries(x.files || {}).map(([n, t]) => `<p class="given">${esc(n)}: <code>${esc(t.trim())}</code></p>`).join('')}<pre>${highlight(x.code)}</pre></div><label class="sr" for="da">Output</label><textarea class="dans" id="da" spellcheck="false" autocapitalize="off" placeholder="The output"></textarea><div class="ex-actions"><button class="btn" id="dok" type="button">Check</button><button class="btn ghost" id="dskip" type="button">Skip</button></div><div id="dr" class="tq-r" aria-live="polite"></div></article>`;
    $('#dok').onclick = check; $('#dskip').onclick = next; $('#da').onkeydown = e => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') check(); };
  };
  const norm = t => t.replace(/[ \t]+$/gm, '').replace(/^\n+|\n+$/g, '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
  const check = () => {
    const ok = norm($('#da').value) === norm(x.out), s = st(); s[x.id] = ok ? 1 : 0; store.set('drills', s);
    $('#dr').innerHTML = `<p class="${ok ? 'good' : 'bad'}"><b>${ok ? 'Right.' : 'Not quite. It prints:'}</b></p>${ok ? '' : `<pre class="block-out" style="border:0;border-radius:8px">${esc(x.out)}</pre>`}<div class="rich" style="margin-top:10px">${rich(x.why)}</div><div class="ex-actions"><button class="btn" id="dn" type="button">Next</button><button class="btn ghost" id="dt" type="button">Step through it</button></div>`;
    $('#dok').remove(); $('#dskip').remove(); $('#dn').onclick = next; $('#dn').focus();
    $('#dt').onclick = () => { store.set('code.play', x.code); store.set('io.play', { stdin: x.stdin || '', files: x.files || {} }); location.hash = '#/play'; };
  };
  next();
}

/* ---------- lab tests ---------- */
function testsPage() {
  const best = store.get('best', {}), run = store.get('run', {});
  const row = t => `<a class="trow" href="#/test/${t.id}"><span class="tkind ${t.kind}">${t.kind === 'past' ? 'past' : 'practice'}</span><span><b>${esc(t.title)}</b><small>${plural(t.problems.length, 'problem')} · ${t.total} points · ${t.minutes} min</small></span>${best[t.id] != null ? `<em>best ${best[t.id]} / ${t.total}</em>` : `<em class="none">${run[t.id] ? 'started' : 'not taken'}</em>`}</a>`;
  app.innerHTML = `<section class="page"><a class="back" href="#/">← Python lab</a><header class="page-head"><h1>Lab tests</h1><p>The laboratory test is done on a faculty computer with only the offline Python documentation: two problems, usually a matrix read from a file and then nested data with functions and sorting. These papers run against a clock and every part is marked automatically.</p></header>
    <h2 class="sec">Past papers and official models <small>translated</small></h2><div class="tlist">${TESTS.filter(t => t.kind === 'past').map(row).join('')}</div>
    <h2 class="sec">Practice papers <small>from easier to harder</small></h2><div class="tlist">${TESTS.filter(t => t.kind !== 'past').map(row).join('')}</div></section>`;
}
function labTest(id) {
  const t = TESTS.find(x => x.id === id); if (!t) return testsPage();
  const run = store.get('run', {}), started = run[id]; document.title = `${t.title} · Python Lab`;
  const head = `<a class="back" href="#/tests">← Lab tests</a><header class="page-head row"><div><h1>${esc(t.title)}</h1><p>${t.minutes} minutes · ${t.total} points</p></div>${started ? '<span class="timer" id="tm" role="timer"></span>' : ''}</header>${(t.intro || []).length ? `<div class="rich" style="margin-bottom:18px">${rich(t.intro, { run: false })}</div>` : ''}`;
  if (!started) {
    app.innerHTML = `<section class="page narrow">${head}<div class="ex-task rich"><ul><li>One program per problem. Read files by the names in the statement.</li><li>You may use the official Python documentation, nothing else.</li><li>You can check each problem as often as you like. For a real rehearsal, check only at the end.</li></ul></div><button class="btn big" id="go" type="button">Start the clock</button></section>`;
    $('#go').onclick = () => { run[id] = Date.now(); store.set('run', run); route(); }; PyRun.start().catch(() => {}); return;
  }
  app.innerHTML = `<section class="page wide">${head}${t.problems.map(p => `<article class="prob" data-p="${esc(p.id)}"><h2 class="sec">Problem ${esc(p.id)}: ${esc(p.title)} <small>${plural(p.points, 'point')}</small></h2><div class="ex-task rich">${rich(p.task, { run: false })}</div><div class="plab"></div><div class="ex-actions"><button class="btn" type="button" data-c="mark">Mark this problem</button><button class="btn ghost" type="button" data-c="sol">Show the solution</button></div><div class="pres" aria-live="polite"></div><div class="psol"></div></article>`).join('')}
    <div class="callout" style="margin-top:36px"><div><strong id="tot">Not marked yet.</strong> One point is free on the official scale.</div><button class="btn ghost" id="again" type="button">Finish and reset the paper</button></div></section>`;
  const scores = store.get('scores.' + id, {}), labs = {};
  const total = () => { const s = t.problems.reduce((a, p) => a + (scores[p.id] || 0), 0), free = Math.max(0, t.total - t.problems.reduce((a, p) => a + p.points, 0)), n = Math.round((s + free) * 100) / 100; if (!Object.keys(scores).length) return; $('#tot').textContent = `${n} of ${t.total} points.`; const b = store.get('best', {}); if (b[id] == null || n > b[id]) { b[id] = n; store.set('best', b); } };
  t.problems.forEach(p => { const el = $(`.prob[data-p="${p.id}"]`); labs[p.id] = Lab($('.plab', el), { key: `t.${id}.${p.id}`, code: p.starter, files: p.files, stdin: p.stdin });
    $('[data-c=mark]', el).onclick = async e => {
      e.target.disabled = true; const box = $('.pres', el); box.innerHTML = '<div class="callout">Running the tests…</div>'; const code = labs[p.id].code, res = [];
      for (const a of p.parts) res.push(await PyRun.tests(code, a.tests));
      // a part earns its points in proportion to the tests it passes, like partial credit on the paper
      const got = p.parts.map((a, i) => Math.round(a.points * res[i].filter(r => r.ok).length / a.tests.length * 100) / 100); scores[p.id] = Math.round(got.reduce((x, y) => x + y, 0) * 100) / 100; store.set('scores.' + id, scores);
      box.innerHTML = `<div class="part-pts">${p.parts.map((a, i) => `<span class="${got[i] === a.points ? 'ok' : 'no'}">${esc(a.id)}) ${got[i]} / ${a.points}</span>`).join('')}</div>${p.parts.map((a, i) => `<h3 class="topic">${esc(a.id)}) ${esc(a.label || '')}</h3>${resultsHtml(res[i], a.tests)}`).join('')}`; total(); e.target.disabled = false;
    };
    $('[data-c=sol]', el).onclick = () => { if (!$('.psol', el).innerHTML && scores[p.id] == null && !confirm('Look at the solution before marking your own?')) return; $('.psol', el).innerHTML = `<h3 class="topic">Solution</h3><div class="code-block"><pre>${highlight(p.solution)}</pre></div><div class="rich">${rich(p.explain, { run: false })}</div>`; };
  });
  total();
  $('#again').onclick = () => { if (!confirm('Stop the clock and clear your code for this paper? Your best score is kept.')) return; delete run[id]; store.set('run', run); store.set('scores.' + id, {}); t.problems.forEach(p => ['code', 'io'].forEach(k => { try { localStorage.removeItem(`pa.py.${k}.t.${id}.${p.id}`); } catch (e) { /* private mode */ } })); location.hash = '#/tests'; };
  const tick = () => { const s = Math.round(t.minutes * 60 - (Date.now() - started) / 1000), a = Math.abs(s); $('#tm').textContent = (s < 0 ? 'over by ' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0'); $('#tm').classList.toggle('late', s < 300); };
  tick(); const iv = setInterval(tick, 1000); cleanup = () => clearInterval(iv);
}

$('#theme').onclick = () => { const r = document.documentElement, c = r.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'), n = c === 'dark' ? 'light' : 'dark'; r.dataset.theme = n; try { localStorage.setItem('pa.theme', JSON.stringify(n)); } catch (e) { /* private mode */ } };
window.addEventListener('hashchange', route); route();
})();
