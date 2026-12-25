/* The Python side of the lab: runs a program, runs a test, records a step-by-step trace.
   Used by the browser worker (assets/pyrun.js) and by tools/py-check.js, so a solution that passes the checker passes on the site. */
(function (root) {
const HARNESS = String.raw`
import builtins, sys, io, os, json, traceback, ast, shutil, copy, math
WORK = '/work'
FNAME = 'program.py'
_real_input = builtins.input

class _Out(io.TextIOBase):
    LIMIT = 200_000
    def __init__(self, sink=None): self.parts, self.n, self.sink = [], 0, sink
    def writable(self): return True
    def write(self, s):
        if self.n > self.LIMIT: raise RuntimeError('Stopped: the program printed more than 200,000 characters (an endless loop?)')
        self.parts.append(s); self.n += len(s)
        if self.sink: self.sink(s)
        return len(s)
    def text(self): return ''.join(self.parts)

def _setup(files):
    os.makedirs(WORK, exist_ok=True); os.chdir(WORK)
    for n in os.listdir('.'):
        shutil.rmtree(n) if os.path.isdir(n) else os.remove(n)
    for n, t in (files or {}).items():
        if os.path.dirname(n): os.makedirs(os.path.dirname(n), exist_ok=True)
        with open(n, 'w', encoding='utf-8') as f: f.write(t)

def _files():
    out = {}
    for n in sorted(os.listdir(WORK)):
        p = os.path.join(WORK, n)
        if os.path.isfile(p) and not n.startswith('.'):
            try:
                with open(p, encoding='utf-8') as f: out[n] = f.read(50_000)
            except Exception: out[n] = '(not a text file)'
    return out

def _io(stdin, out, echo):
    src = io.StringIO(stdin or '')
    def _input(prompt=''):
        if echo: out.write(str(prompt))
        line = src.readline()
        if not line: raise EOFError('input() was called, but there is no more input. Add lines to the Input box.')
        line = line.rstrip('\n')
        if echo: out.write(line + '\n')
        return line
    return src, _input

def _err(e, code):
    if isinstance(e, SyntaxError) and e.filename == FNAME:
        return {'type': type(e).__name__, 'msg': e.msg, 'line': e.lineno, 'text': ''.join(traceback.format_exception_only(type(e), e))}
    fr = [f for f in traceback.extract_tb(e.__traceback__) if f.filename == FNAME]
    src = code.split('\n'); t = ''
    if fr:
        t = 'Traceback (most recent call last):\n'
        show = fr if len(fr) <= 8 else fr[:3] + [None] + fr[-3:]
        for f in show:
            if f is None: t += f'  ... {len(fr) - 6} more calls ...\n'; continue
            t += f'  line {f.lineno}, in {f.name}\n'
            if f.lineno and f.lineno <= len(src): t += '    ' + src[f.lineno - 1].strip() + '\n'
    t += ''.join(traceback.format_exception_only(type(e), e))
    return {'type': type(e).__name__, 'msg': str(e), 'line': fr[-1].lineno if fr else None, 'text': t}

class _Session:
    def __init__(self, stdin, files, echo, sink=None):
        _setup(files); self.out = _Out(sink); self.src, self.inp = _io(stdin, self.out, echo)
    def __enter__(self):
        self.old = sys.stdout, sys.stdin, sys.stderr, builtins.input
        sys.stdout = sys.stderr = self.out; sys.stdin = self.src; builtins.input = self.inp
        import random; random.seed()
        return self
    def __exit__(self, *a):
        sys.stdout, sys.stdin, sys.stderr, builtins.input = self.old
        sys.settrace(None); return False

def _ns(): return {'__name__': '__main__', '__builtins__': builtins, '__file__': FNAME}

def _exec(code, ns): exec(compile(code, FNAME, 'exec', dont_inherit=True), ns)

def run_play(code, stdin, files_json, sink):
    err = None
    with _Session(stdin, json.loads(files_json), True, sink) as s:
        try: _exec(code, _ns())
        except SystemExit: pass
        except BaseException as e: err = _err(e, code)
        import gc; gc.collect()
    return json.dumps({'out': s.out.text(), 'err': err, 'files': _files()})

def _same(a, b):
    if isinstance(a, bool) or isinstance(b, bool): return a is b or (type(a) == type(b) and a == b)
    if isinstance(a, (int, float)) and isinstance(b, (int, float)): return a == b or math.isclose(a, b, rel_tol=1e-6, abs_tol=1e-6)
    if type(a) is not type(b) and not (isinstance(a, dict) and isinstance(b, dict)): return False
    if isinstance(a, (list, tuple)): return len(a) == len(b) and all(_same(x, y) for x, y in zip(a, b))
    if isinstance(a, dict): return a.keys() == b.keys() and all(_same(a[k], b[k]) for k in a)
    return a == b

_norm = lambda t: '\n'.join(l.rstrip() for l in str(t).replace('\r', '').split('\n')).strip('\n')

def run_test(code, test_json):
    """One test: stdin / files -> run the program -> check stdout, files, the value of an expression, or assertions."""
    t = json.loads(test_json); fails = []; err = None; got = None; show = {}
    with _Session(t.get('stdin', ''), t.get('files'), False) as s:
        ns = _ns(); ns['__name__'] = '__main__'
        try:
            _exec(code, ns)
        except SystemExit: pass
        except BaseException as e: err = _err(e, code)
        out = s.out.text()
        if err is None and 'call' in t:
            try:
                got = eval(compile(t['call'], '<test>', 'eval'), ns)
                if hasattr(got, '__next__'): 
                    import itertools; got = list(itertools.islice(got, 10_000))
                show['value'] = repr(got)[:2000]
            except SystemExit: pass
            except BaseException as e: err = _err(e, code)
        import gc; gc.collect(); files = _files()
        if err is None and 'value' in t:
            want = eval(t['value'], {'__builtins__': builtins})
            if not _same(got, want): fails.append({'what': 'value of ' + t['call'], 'want': repr(want)[:2000], 'got': repr(got)[:2000]})
        if err is None and 'stdout' in t:
            a, b = _norm(out), _norm(t['stdout'])
            if t.get('anyOrder'): a, b = '\n'.join(sorted(a.split('\n'))), '\n'.join(sorted(b.split('\n')))
            if a != b: fails.append({'what': 'printed output' + (' (lines in any order)' if t.get('anyOrder') else ''), 'want': _norm(t['stdout']), 'got': _norm(out)[:3000]})
        if err is None:
            for n, w in (t.get('outFiles') or {}).items():
                if n not in files: fails.append({'what': 'file ' + n, 'want': _norm(w), 'got': '(the file was not created)'})
                elif _norm(files[n]) != _norm(w): fails.append({'what': 'file ' + n, 'want': _norm(w), 'got': _norm(files[n])[:3000]})
        if err is None and t.get('check'):
            ns2 = dict(ns); ns2.update(out=_norm(out), lines=[l for l in _norm(out).split('\n') if l.strip()], got=got, files=files)
            try: exec(compile(t['check'], '<check>', 'exec'), ns2)
            except AssertionError as e: fails.append({'what': 'check', 'want': str(e) or t['check'], 'got': (repr(got) if 'call' in t else _norm(out))[:3000]})
            except BaseException as e: fails.append({'what': 'check', 'want': t['check'], 'got': f'{type(e).__name__}: {e}'})
    return json.dumps({'ok': err is None and not fails, 'fails': fails, 'err': err, 'out': out[:5000]})

# ---- step-by-step trace ----
_SKIP = (type(sys), type(lambda: 0), type, type(len))
def _r(v, n=160):
    try: t = repr(v)
    except Exception as e: t = f'<{type(v).__name__}>'
    return t if len(t) <= n else t[:n - 1] + '…'
def _vars(d):
    rows = []
    for k, v in d.items():
        if k.startswith('__') or (isinstance(v, _SKIP) and not k.startswith('.')): continue
        rows.append([k, _r(v), type(v).__name__, id(v) if isinstance(v, (list, dict, set, bytearray)) else 0])
    return rows

def run_trace(code, stdin, files_json, limit=600):
    steps = []; err = None; trunc = False
    class _Stop(BaseException): pass
    with _Session(stdin, json.loads(files_json), True) as s:
        g = _ns()
        def tracer(fr, ev, arg):
            if fr.f_code.co_filename != FNAME: return None
            if fr.f_code.co_name in ('<genexpr>',): return None
            if ev in ('line', 'return', 'call'):
                if ev == 'call' and fr.f_code.co_name == '<module>': return tracer
                if len(steps) >= limit: raise _Stop()
                stack = []; f = fr
                while f:
                    if f.f_code.co_filename == FNAME:
                        n = f.f_code.co_name
                        stack.append([n if n != '<module>' else 'global', _vars(f.f_globals if n == '<module>' else f.f_locals), f.f_lineno])
                    f = f.f_back
                stack.reverse()
                steps.append({'l': fr.f_lineno, 'e': ev, 'f': fr.f_code.co_name, 's': stack[-12:], 'o': s.out.n, 'r': _r(arg) if ev == 'return' and fr.f_code.co_name != '<module>' else None})
            return tracer
        try:
            c = compile(code, FNAME, 'exec', dont_inherit=True)
            sys.settrace(tracer)
            try: exec(c, g)
            finally: sys.settrace(None)
        except _Stop: trunc = True
        except SystemExit: pass
        except BaseException as e: err = _err(e, code)
    return json.dumps({'steps': steps, 'out': s.out.text(), 'err': err, 'trunc': trunc})
`;
if (typeof module !== 'undefined' && module.exports) module.exports = { HARNESS };
else root.PY_HARNESS = HARNESS;
})(typeof window !== 'undefined' ? window : globalThis);
