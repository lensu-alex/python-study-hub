#!/usr/bin/env node
// Validate content (format: tools/CONTENT-GUIDE.md) by running it in the site's own Python.
//   node tools/py-check.js                          everything in data/ and exams/bank/
//   node tools/py-check.js data/ex-1.js x.json ...  only these files
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
global.window = {};
require(path.join(ROOT, 'data/slides.js'));
const chap = path.join(ROOT, 'data/practice-chapters.js'); if (fs.existsSync(chap)) require(chap);
const docs = Object.fromEntries(window.PA_DOCS.map(d => [d.id, d]));
const args = process.argv.slice(2), FULL = !args.length;
const files = (FULL ? fs.readdirSync(path.join(ROOT, 'data')).filter(f => f.endsWith('.js') && !/^(slides|docnames|practice-chapters)\.js$/.test(f)).map(f => 'data/' + f)
  .concat(fs.readdirSync(path.join(ROOT, 'exams/bank')).filter(f => f.endsWith('.json') && f !== 'index.json').map(f => 'exams/bank/' + f)) : args).map(f => path.resolve(FULL ? ROOT : process.cwd(), f));
const problems = [], jobs = [], count = {}, ids = {};
const bad = (w, m) => problems.push(`${w}: ${m}`);
const add = (id, code, test, on) => jobs.push({ id, code, test, on });
const uniq = (kind, id, w) => { if (!id) return bad(w, 'missing id'); const k = kind + '|' + id; if (ids[k]) bad(w, `duplicate id ${id}`); ids[k] = 1; };
const page = (w, doc, p) => { if (!docs[doc]) bad(w, `unknown doc ${doc}`); else if (!(Number.isInteger(p) && p >= 1 && p <= docs[doc].pages.length)) bad(w, `page ${p} is not in ${doc} (1..${docs[doc].pages.length})`); };
const need = (w, x, ks) => ks.forEach(k => { if (x[k] == null || x[k] === '' || (Array.isArray(x[k]) && !x[k].length)) bad(w, `missing ${k}`); });
const text = (w, v) => { if (!Array.isArray(v) || v.some(l => typeof l !== 'string')) return bad(w, 'must be an array of strings'); v.forEach(l => { if (l.includes('\n')) bad(w, `a line contains a newline: ${JSON.stringify(l.slice(0, 50))}`); }); };
const tests = (w, code, list, min = 3) => {
  if (!Array.isArray(list) || list.length < min) return bad(w, `needs at least ${min} tests`);
  list.forEach((t, i) => {
    if (!('stdout' in t || 'value' in t || t.outFiles || t.check)) bad(`${w} test ${i + 1}`, 'checks nothing');
    if ('value' in t && !t.call) bad(`${w} test ${i + 1}`, 'value without call');
    add(`${w} test ${i + 1}${t.name ? ' (' + t.name + ')' : ''}`, code, t, r => { if (!r.ok) bad(r.id, r.err ? r.err.text.trim() : r.fails.map(f => `${f.what}\n      want ${JSON.stringify(f.want)}\n      got  ${JSON.stringify(f.got)}`).join('\n    ')); });
  });
};
// lesson body -> runnable blocks (same rules as assets/lab.js)
function blocks(body) {
  const out = []; let cur = null;
  body.forEach(l => {
    if (l.startsWith('    ')) { if (!cur || cur.out.length) out.push(cur = { code: [], out: [], files: {} }); const c = l.slice(4); let m;
      if (!cur.code.length && (m = /^#stdin: ?(.*)$/.exec(c))) cur.stdin = m[1].split('|').join('\n') + '\n';
      else if (!cur.code.length && (m = /^#file (\S+): ?(.*)$/.exec(c))) cur.files[m[1]] = m[2].split('|').join('\n') + '\n';
      else if (!cur.code.length && /^#(error|norun)\s*$/.test(c)) cur[c.trim().slice(1)] = true; else cur.code.push(c); return; }
    if (l === '' && cur && !cur.out.length) { cur.code.push(''); return; }
    if (l.startsWith('>')) { if (cur) { cur.out.push(l.replace(/^> ?/, '')); return; } }
    cur = null;
  });
  return out;
}
const KIN = {
  PY_LESSONS: (x, w) => { uniq('lesson', x.id, w); need(w, x, ['part', 'title', 'blurb', 'body', 'ex']); text(w, x.body || []); (x.docs || []).forEach(d => page(w, d[0], d[1]));
    blocks(x.body || []).forEach((b, i) => { if (b.norun) return; const n = `${w} block ${i + 1}`, code = b.code.join('\n');
      add(n, code, { stdin: b.stdin, files: b.files, ...(b.out.length && !b.error ? { stdout: b.out.join('\n') } : {}) }, r => {
        if (b.error) { if (!r.err) bad(n, 'marked #error but it runs fine'); } else if (!r.ok) bad(n, r.err ? r.err.text.trim() + '\n' + code : 'output differs\n      page   ' + JSON.stringify(r.fails[0].want) + '\n      really ' + JSON.stringify(r.fails[0].got)); }); }); },
  PY_EX: (x, w) => { uniq('ex', x.id, w); need(w, x, ['title', 'lesson', 'task', 'starter', 'solution', 'hints', 'explain']); text(w + ' task', x.task || []); text(w + ' explain', x.explain || []);
    if (![1, 2, 3].includes(x.lvl)) bad(w, 'lvl'); if (x.doc) page(w, x.doc, x.p); tests(w, x.solution || '', x.tests);
    if (x.tests && x.tests.length) add(w + ' starter', x.starter || '', x.tests[0], r => { if (r.ok && x.tests.length < 4) bad(w, 'the starter already passes test 1'); if (r.err && r.err.type.includes('Syntax')) bad(w, 'starter has a syntax error'); if (r.err && r.err.type === 'IndentationError') bad(w, 'starter has an indentation error (add pass)'); }); },
  PY_DRILLS: (x, w) => { uniq('drill', x.id, w); need(w, x, ['lesson', 'topic', 'code', 'why']); text(w, x.why || []);
    add(w, x.code, { stdin: x.stdin, files: x.files, check: '' }, r => { const got = (r.out.replace(/[ \t]+$/gm, '').replace(/\n+$/, '') + (r.err ? '\n' + r.err.type : '')).replace(/^\n+/, ''); const want = String(x.out).replace(/[ \t]+$/gm, '').replace(/\n+$/, '').replace(/^\n+/, ''); if (got !== want) bad(w, `out is ${JSON.stringify(want)}, the program prints ${JSON.stringify(got)}`); }); },
  PY_TESTS: (x, w) => { uniq('test', x.id, w); need(w, x, ['title', 'kind', 'minutes', 'total', 'problems']); let sum = 0;
    (x.problems || []).forEach(p => { const wp = `${w} problem ${p.id}`; need(wp, p, ['title', 'points', 'task', 'starter', 'solution', 'explain', 'parts']); text(wp, p.task || []); text(wp, p.explain || []); let s = 0; (p.parts || []).forEach(a => { s += a.points; tests(`${wp}${a.id}`, p.solution, a.tests, 2); }); if (Math.abs(s - p.points) > 1e-9) bad(wp, `part points add up to ${s}, not ${p.points}`); sum += p.points; });
    if (sum > x.total) bad(w, `problem points ${sum} exceed total ${x.total}`); },
  PA_PRACTICE: (x, w) => { uniq('practice', x.id, w); need(w, x, ['ch', 'topic', 'q', 'hints', 'a', 'ans']); if (x.doc) page(w, x.doc, x.p); if (![1, 2, 3].includes(x.lvl)) bad(w, 'lvl');
    const S = (window.PA_PRACTICE_SETS || {})[x.set]; if (!S || !S.chapters.some(c => c.id === x.ch)) bad(w, `unknown set/chapter ${x.set}/${x.ch}`);
    ['q', 'a'].forEach(k => { if (String(x[k]).split('\n').filter(l => l.trim() === '```').length % 2) bad(w, `${k}: unclosed code block`); });
    if (x.run) add(w + ' run', x.run.code, {}, r => { if (r.err) bad(w + ' run', r.err.text.trim()); }); },
  PA_THEORY: (x, w) => { if (x.length !== 4) return bad(w, 'needs 4 items'); page(w, 'c' + x[2], x[3]); },
  PA_CMDS: (x, w) => { page(w, x[2], x[3]); if (!'csfpn'.includes(x[4] || 'c')) bad(w, 'kind'); },
  PA_GLOSS: (x, w) => { if (x.length < 3 || x.some(v => typeof v !== 'string')) bad(w, 'needs [term, short, meaning, "n"]'); },
};
const exam = (e, w) => { need(w, e, ['id', 'title', 'kind', 'minutes', 'total', 'subjects']); const free = e.bonus || 0; let sum = 0;
  (e.subjects || []).forEach(s => { let t = 0; s.parts.forEach(p => { const wp = `${w} ${p.id}`; need(wp, p, ['points', 'q', 'answer', 'rubric']); t += p.points; const r = (p.rubric || []).reduce((a, l) => a + parseFloat(l), 0); if (Math.abs(r - p.points) > 1e-9) bad(wp, `rubric adds up to ${r}, not ${p.points}`);
    (p.refs || []).forEach(q => { const m = /^(\w+) p(\d+)$/.exec(q); if (!m) bad(wp, `ref ${q}`); else page(wp, m[1], +m[2]); }); if (p.tests && !p.sol) bad(wp, 'tests without sol'); if (p.sol) tests(wp, p.sol, p.tests, 2); }); if (Math.abs(t - s.points) > 1e-9) bad(`${w} subject ${s.n}`, `parts add up to ${t}, not ${s.points}`); if (!e.choose || s.n <= (e.must || 1)) sum += s.points; });
  if (e.choose) sum += e.choose * e.subjects[e.must || 1].points; if (Math.abs(sum + free - e.total) > 1e-9) bad(w, `points add up to ${sum + free}, not ${e.total}`); };
const html = ['index.html', 'python.html'].map(f => { try { return fs.readFileSync(path.join(ROOT, f), 'utf8'); } catch (e) { return ''; } }).join('');
for (const f of files) {
  const rel = path.relative(ROOT, f);
  if (f.endsWith('.json')) { try { const e = JSON.parse(fs.readFileSync(f, 'utf8')); exam(e, rel); if (e.id !== path.basename(f, '.json')) bad(rel, 'id must equal the file name'); count.exams = (count.exams || 0) + 1; } catch (e) { bad(rel, e.message); } continue; }
  if (FULL && !html.includes(`src="${rel}`)) bad(rel, 'not loaded by index.html or python.html');
  const keep = { PA_DOCS: window.PA_DOCS, PA_PRACTICE_SETS: window.PA_PRACTICE_SETS }; global.window = { ...keep };
  try { delete require.cache[f]; require(f); } catch (e) { bad(rel, 'does not load: ' + e.message); continue; }
  for (const [k, v] of Object.entries(window)) {
    if (keep[k]) continue;
    if (KIN[k]) { v.forEach((x, i) => KIN[k](x, `${rel} ${x.id || (Array.isArray(x) ? JSON.stringify(x[0]) : '#' + i)}`)); count[k] = (count[k] || 0) + v.length; }
    else if (k === 'PA_NOTES' || k === 'PA_TITLES') for (const [d, m] of Object.entries(v)) { const N = docs[d] ? docs[d].pages.length : 0; if (!N) bad(rel, `unknown doc ${d}`); for (let i = 1; i <= N; i++) if (!m[i]) bad(rel, `${k} ${d} has no page ${i}`); if (k === 'PA_NOTES') Object.entries(m).forEach(([p, l]) => text(`${rel} ${d} p${p}`, l)); count[k] = (count[k] || 0) + Object.keys(m).length; }
    else if (k === 'PA_QUIZ') for (const [d, qs] of Object.entries(v)) qs.forEach((q, i) => { const w = `${rel} ${d} question ${i + 1}`; need(w, q, ['q', 'o', 'e', 'p']); if ((q.o || []).length < 3 || new Set(q.o).size !== q.o.length) bad(w, 'options'); page(w, d, q.p); count[k] = (count[k] || 0) + 1; });
    else bad(rel, `unknown global ${k}`);
  }
}
// run the jobs in parallel processes; a job that hangs is reported and the rest continue
const BOOT = 25000, TIMEOUT = 5000, N = Math.min(3, os.cpus().length, Math.ceil(jobs.length / 12) || 1);
function worker(list) { return new Promise(done => { if (!list.length) return done();
  const p = spawn(process.execPath, [path.join(__dirname, 'pyjobs.mjs')], { stdio: ['pipe', 'pipe', 'pipe'] }); let buf = '', at = -1, cur = null, timer, errs = '';
  const arm = () => { clearTimeout(timer); const ms = cur ? TIMEOUT : BOOT; timer = setTimeout(() => { bad(cur || 'python', `took over ${ms / 1000} s (endless loop?)`); p.kill('SIGKILL'); }, ms); };
  p.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1); let r; try { r = JSON.parse(line); } catch (e) { continue; } if ('start' in r) { cur = r.start; at++; } else { if (r.ms > 2500) bad(r.id, `slow: ${r.ms} ms`); list[at].on(r); cur = null; } arm(); } });
  p.stderr.on('data', d => { errs += d; });
  p.on('close', c => { clearTimeout(timer); if (at < list.length - 1 || cur) { if (at < 0) { bad('python', errs.slice(0, 400)); return done(); } worker(list.slice(at + 1)).then(done); } else done(); });
  arm(); p.stdin.on('error', () => {}); p.stdin.end(JSON.stringify(list.map(j => ({ id: j.id, code: j.code, test: j.test })))); }); }
Promise.all(Array.from({ length: N }, (_, i) => worker(jobs.filter((_, j) => j % N === i)))).then(() => {
  console.log(Object.entries(count).map(([k, v]) => `${v} ${k}`).join(', ') + `; ${jobs.length} programs run`);
  if (problems.length) { console.log(problems.slice(0, 40).map(p => ' ✗ ' + p).join('\n')); console.log(`${problems.length} problem(s)`); process.exit(1); }
  console.log('all good');
});
