// Runs [{code, test}] from stdin (JSON) in the site's own Python; one JSON result per line. Used by py-check.js.
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';
const require = createRequire(import.meta.url), here = path.dirname(fileURLToPath(import.meta.url));
const { loadPyodide } = await import('../vendor/pyodide/pyodide.mjs');
const py = await loadPyodide({ indexURL: path.join(here, '../vendor/pyodide/') });
py.runPython(require('../assets/pyharness.js').HARNESS);
let s = ''; for await (const c of process.stdin) s += c;
const run = py.globals.get('run_test');
for (const j of JSON.parse(s)) {
  process.stdout.write(JSON.stringify({ start: j.id }) + '\n');
  const t0 = Date.now(), r = JSON.parse(run(j.code, JSON.stringify(j.test)));
  process.stdout.write(JSON.stringify({ id: j.id, ms: Date.now() - t0, ...r }) + '\n');
}
