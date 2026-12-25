#!/usr/bin/env python3
"""Render the course PDFs (pdfs/<id>.pdf, gitignored) to slides/ + thumbs/ and write data/slides.js.
   python3 -m venv .venv && .venv/bin/pip install pymupdf && .venv/bin/python tools/build.py [id ...]"""
import sys, os, re, json, concurrent.futures as cf
import pymupdf
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COURSE = "https://sites.google.com/view/ciprian-ceausescu/teaching/pa_26_27"
D = lambda i, kind, n, title, blurb, topics=(), **k: dict(id=i, kind=kind, n=n, title=title, blurb=blurb, topics=list(topics), url=COURSE, **k)
DOCS = [
    D("c1", "lecture", 1, "Introduction to Python, data types", "How Python runs a program, what a variable really is, print and input, and every operator, including the bitwise ones.",
      ["bytecode", "data types", "variables & references", "print / input", "operators", "bitwise", "priorities"]),
    D("c2", "lecture", 2, "Statements", "Assignment, if / elif / else, while, for and range, break, continue and the loop's else.",
      ["assignment", "if / elif / else", "while", "for / range", "break / continue", "loop else"]),
    D("c3", "lecture", 3, "Strings", "Strings are immutable. Indexing and slices, string operators, the methods worth knowing and three ways to format output.",
      ["immutability", "slices", "string methods", "split / join", "formatting"]),
    D("c4", "lecture", 4, "Text files and exceptions", "Opening, reading, writing and closing text files, and what to do when something goes wrong.",
      ["open / with", "read / readline / readlines", "write", "exceptions"]),
    D("c5", "lecture", 5, "Lists and tuples", "Creating, slicing and changing lists, comprehensions, copies and aliases, matrices, then tuples and unpacking.",
      ["list comprehension", "list methods", "copy / deepcopy", "matrices", "tuples", "unpacking"]),
    D("c6", "lecture", 6, "Sets and dictionaries", "Hashing, sets and set operations, dictionaries and how to build them, and what each operation costs.",
      ["hash tables", "sets", "frozenset", "dictionaries", "comprehensions", "costs"]),
    D("c7", "lecture", 7, "Functions, sorting, recursion, generators", "Parameters of every kind, scope, lambda and callbacks, sorting by several keys, recursion and generators.",
      ["parameters", "*args / **kwargs", "scope", "lambda", "sorting with key", "recursion", "generators"]),
    D("c8", "lecture", 8, "Algorithm complexity", "What O(...) means, how to count operations, the common classes and how to read a loop's cost.",
      ["Big-O", "best / worst case", "complexity classes", "two pointers"]),
    D("s1", "seminar", 1, "Bitwise operators", "XOR tricks, powers of two, counting bits, missing numbers and subsets as bit masks."),
    D("s2", "seminar", 2, "Strings", "Substring search, rhymes, anagrams, encodings and replacing text."),
    D("s3", "seminar", 3, "Data collections and text files", "Sets and dictionaries used on real files: missing numbers, common words, word groups."),
    D("s4", "seminar", 4, "Functions", "Triangular matrices, functions with many parameters, recursion and generators."),
    D("s5", "seminar", 5, "Complexity and the Greedy method", "The majority candidate, two-pointer problems and the classic Greedy proofs."),
    D("s6", "seminar", 6, "Greedy, Divide and Conquer", "Optimal merging with a priority queue, then binary search ideas and splitting problems in halves."),
    D("s1b", "extra", 0, "Seminar 1 slides: bitwise operators", "The step-by-step slides shown in seminar 1."),
    D("cx", "extra", 0, "Algorithm complexity and the Master Theorem", "O, Ω and Θ, the average case and the Master Theorem, with solved recurrences. Subject 1c of the exam."),
    D("eff", "extra", 0, "Measuring the performance of code", "Timing Python code and why a different data structure is often the real fix."),
    D("lab1", "lab", 1, "Lab 1: reading and printing", "Input, output and simple formulas."),
    D("lab2", "lab", 2, "Lab 2: statements", "Conditions and loops."),
    D("lab3", "lab", 3, "Lab 3: strings", "Slices, methods and simple text processing."),
    D("lab4", "lab", 4, "Lab 4: lists", "Comprehensions, list operations and arrays."),
    D("lab5", "lab", 5, "Lab 5: matrices and files", "Matrices as lists of lists, reading and writing files."),
    D("lab6", "lab", 6, "Lab 6: dictionaries", "Sorting by a key, grouping words, word frequencies."),
    D("lab7", "lab", 7, "Lab 7: dictionaries and functions", "Functions with variable parameters and a full test-style problem."),
    D("lab8", "lab", 8, "Lab 8: translate, regex, datetime", "Text translation tables, regular expressions, dates and times."),
    D("mt", "lab", 0, "Lab test model", "The official model of the laboratory test, with the rules of the day."),
]
norm = lambda s: re.sub(r"\s+", " ", s).strip()
SKIP = re.compile(r"ALGORITHM PROGRAMMING|^\W*\d{0,3}\W*$|^(LECTURE|SEMINAR) \d+$|^Examples?:?$|^Solution:?$", re.I)
def title(page, i):
    best = []
    for b in page.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            t = norm("".join(s["text"] for s in l["spans"])); s = l["spans"][0]
            if len(t) > 3 and not SKIP.search(t): best.append((round(s["size"] + (1.5 if s["flags"] & 16 else 0), 1), -l["bbox"][1], t))
    if not best: return f"Page {i}"
    t = max(best)[2]
    return t if len(t) <= 64 else t[:61].rstrip() + "…"
def render(doc):
    d = pymupdf.open(os.path.join(ROOT, "pdfs", doc["id"] + ".pdf")); pages = []
    for k in ("slides", "thumbs"): os.makedirs(os.path.join(ROOT, k, doc["id"]), exist_ok=True)
    for i, p in enumerate(d, 1):
        for k, w, q in (("slides", 1500 if p.rect.width > p.rect.height else 1240, 74), ("thumbs", 320, 66)):
            z = w / p.rect.width
            p.get_pixmap(matrix=pymupdf.Matrix(z, z), alpha=False).save(os.path.join(ROOT, k, doc["id"], f"{i:03d}.jpg"), jpg_quality=q)
        pages.append(dict(t=title(p, i), x=norm(p.get_text())))
    return dict(doc, ar=round(d[0].rect.width / d[0].rect.height, 4), pdf=doc["id"] + ".pdf", pages=pages)
if __name__ == "__main__":
    with cf.ProcessPoolExecutor() as ex: out = list(ex.map(render, DOCS))
    with open(os.path.join(ROOT, "data", "slides.js"), "w") as f:
        f.write("// Generated by tools/build.py from the course PDFs: page titles and searchable text.\nwindow.PA_DOCS = ")
        json.dump(out, f, ensure_ascii=False, separators=(",", ":")); f.write(";\n")
    for d in out: print(d["id"], len(d["pages"]), "|", " / ".join(p["t"] for p in d["pages"][:4])[:150])
