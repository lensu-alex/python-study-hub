Python Study Hub
================

Study site for Algorithms Programming (Programarea Algoritmilor, in Python), University of Bucharest, year 1, Fall 2026.
Lectures: Ciprian Ceaușescu, Marius Adrian Dumitran. Labs and seminars: Giulian Buzatu.
Source: https://sites.google.com/view/ciprian-ceausescu/teaching/pa_26_27 (found through 151fmi.com).

Open it
  python3 exams/server.py --open      http://localhost:8646 , whole site, works offline, Claude grades written exams
  sh ../lensu-alex.github.io/local/make-shortcut.sh   once per laptop: one "Study Hubs" shortcut for all hubs
  Opening index.html from disk works too; Python is then downloaded from a CDN.

Pages
  index.html     lectures, seminars and lab sheets with an explanation beside every page; quizzes, flashcards, cheat sheet,
                 glossary, search; #/practice = written exam exercises by subject
  python.html    Python lab: lessons (l01...), exercises checked by tests, "What does it print?" drills, timed lab tests,
                 playground with step-by-step view. Real Python in the browser (vendor/pyodide, run by assets/pyrun.js in a worker)
  exams.html     written exams: past papers translated + practice; graded by Claude with the server, self-marked without it

Files
  data/          slides.js (generated), notes-N, quiz-N, theory-N (flashcards), gloss-N, cheats-N, practice-N, lessons-N, ex-N,
                 drills-N, labtests-N. N = block: 1 basics and strings, 2 files and lists, 3 sets, dicts and functions,
                 4 complexity, Greedy, Divide and Conquer, 5 DP and backtracking. Formats: tools/CONTENT-GUIDE.md
  exams/bank/    written exams as JSON (after adding one: python3 exams/make-index.py)
  assets/pyharness.js   the Python code that runs programs and tests, shared by the site and the checker
  pdfs/, src/    original PDFs and extracted text (gitignored)

After any change
  node tools/py-check.js        runs every solution, lesson snippet, drill and exam solution ("all good")
  python3 tools/scripts.py      refreshes the script tags and ?v= hashes

Adding a lecture (e.g. course 9)
  1. Save the PDF as pdfs/c9.pdf, add a line to DOCS in tools/build.py.
  2. python3 -m venv .venv && .venv/bin/pip install pymupdf && .venv/bin/python tools/build.py
  3. Add notes, titles, quiz, theory and cheats for c9 (a new data/notes-9.js etc.), then check and refresh as above.
