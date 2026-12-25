# Handoff

**2026-12-25 (evening):** one Desktop shortcut, "Study Hubs", opens the front page with all hubs at http://localhost:8640 and Claude corrects exams in each of them (server: `../lensu-alex.github.io/local/`, shortcut: `sh ../lensu-alex.github.io/local/make-shortcut.sh`, once per laptop). `exams/start.sh` now opens that server; the per-hub shortcut and script are gone. This hub's `exams/server.py` still does its own grading logic. Every page links back to "All subjects".

Python study hub (Algorithms Programming, UniBuc FMI year 1). Live: https://lensu-alex.github.io/python-study-hub/
**State (2026-12-25):** complete. 37 lessons, 413 exercises, 181 drills, 14 lab tests, 15 written exams, 294 pages explained.
Python runs in the browser (Pyodide in vendor/pyodide). The public site is self-check only; Claude grading runs on the
laptop: `sh exams/start.sh` (port 8646).
**After editing content:** `node tools/py-check.js` (runs every program, must say "all good"), `python3 exams/make-index.py`,
`python3 tools/scripts.py` (cache hashes). Formats: tools/CONTENT-GUIDE.md.
**Next:** add lectures/labs after lecture 8 when they appear on the course page (tools/build.py renders pages).
**Machine-specific:** pdfs/, src/, exams/results/ are gitignored, listed in .sync-data (`proj data pull`).
pbinfo-only lab problems (Lab 2.13-15, 3.9-14) were rebuilt from the official solutions; wording may differ.
