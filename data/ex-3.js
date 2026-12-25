// Exercises for lessons 15-21: labs 6-7, seminars 3-4 and new ones.
window.PY_EX = (window.PY_EX || []).concat([
{ id: "n15-1", title: "Count the distinct words", lvl: 1, lesson: "l15",
  task: [
    "Read one line of text from the keyboard. Words are separated by spaces.",
    "Print how many **different** words it has. Capital and small letters count as the same.",
    "For `Ana are mere si ana are pere` the answer is `5`.",
  ],
  stdin: "Ana are mere si ana are pere\n",
  starter: String.raw`line = input()
# your code
`,
  solution: String.raw`line = input()
words = line.lower().split()
print(len(set(words)))
`,
  hints: [
    "`lower()` makes the case not matter. `split()` gives the list of words.",
    "A set keeps each value once. What does `len` of a set tell you?",
  ],
  explain: [
    "`set(words)` drops the duplicates and `len` counts what is left. The cost is O(n) on average.",
    "Without a set you would check `if w not in seen` on a list, which is O(n) for each word and O(n²) in total.",
  ],
  tests: [
    { name: "example", stdin: String.raw`Ana are mere si ana are pere
`, stdout: "5" },
    { name: "all the same", stdin: String.raw`da DA Da
`, stdout: "1" },
    { name: "empty line", stdin: String.raw`
`, stdout: "0" },
    { name: "extra spaces", stdin: String.raw`a  b   a
`, stdout: "2" },
  ] },
{ id: "n15-2", title: "Is it a pangram?", lvl: 1, lesson: "l15",
  task: [
    "A **pangram** is a text that contains every letter of the English alphabet at least once.",
    "Write a function `pangram(text)` that returns `True` if the text is a pangram and `False` otherwise. Capital and small letters are the same; other characters are ignored.",
  ],
  starter: String.raw`def pangram(text):
    # your code
    pass
`,
  solution: String.raw`def pangram(text):
    letters = set("abcdefghijklmnopqrstuvwxyz")
    return letters <= set(text.lower())
`,
  hints: [
    "Build the set of the 26 letters and the set of the characters in the text.",
    "\"Every element of A is in B\" is one operator between sets.",
  ],
  explain: [
    "`A <= B` is true when A is included in B. The spaces and punctuation in the text do no harm, because the test only asks that the 26 letters are there.",
    "Instead of typing the alphabet you can use `string.ascii_lowercase` after `import string`.",
  ],
  tests: [
    { name: "example", call: "pangram(\"The quick brown fox jumps over the lazy dog\")", value: "True" },
    { name: "one letter missing", call: "pangram(\"The quick brown fox jumps over the lazy cat\")", value: "False" },
    { name: "empty", call: "pangram(\"\")", value: "False" },
    { name: "capitals", call: "pangram(\"ABCDEFGHIJKLM nopqrstuvwxyz!\")", value: "True" },
  ] },
{ id: "n15-3", title: "Compare two lists", lvl: 1, lesson: "l15",
  task: [
    "Write a function `compare(A, B)` that receives two lists of integers and returns a tuple with three **sorted lists without duplicates**: the numbers only in `A`, the numbers in both, the numbers only in `B`.",
    "For `compare([3, 1, 3, 5], [5, 2, 1])` the result is `([3], [1, 5], [2])`.",
  ],
  starter: String.raw`def compare(A, B):
    # your code
    pass
`,
  solution: String.raw`def compare(A, B):
    a = set(A)
    b = set(B)
    return sorted(a - b), sorted(a & b), sorted(b - a)
`,
  hints: [
    "Turn both lists into sets first.",
    "Difference `-` and intersection `&` do the work. `sorted` turns a set into a sorted list.",
  ],
  explain: [
    "Three set operations and three sorts. The set operations are linear on average, the sorts O(n log n).",
    "The commas in `return x, y, z` build the tuple.",
  ],
  tests: [
    { name: "example", call: "compare([3, 1, 3, 5], [5, 2, 1])", value: "([3], [1, 5], [2])" },
    { name: "nothing in common", call: "compare([2, 1], [4, 3])", value: "([1, 2], [], [3, 4])" },
    { name: "one empty list", call: "compare([], [7, 7])", value: "([], [], [7])" },
    { name: "equal content", call: "compare([1, 2], [2, 1, 1])", value: "([], [1, 2], [])" },
  ] },
{ id: "n15-4", title: "Two numbers with a given sum", lvl: 3, lesson: "l15",
  task: [
    "Write a function `pair_with_sum(L, s)` that returns `True` if the list `L` has two elements **at different positions** whose sum is `s`, and `False` otherwise.",
    "The function must go through the list once, so it must be O(n) on average.",
    "`pair_with_sum([3, 9, 4, 8], 12)` is `True` (4 + 8). `pair_with_sum([6, 1], 12)` is `False`, because 6 may be used only once.",
  ],
  starter: String.raw`def pair_with_sum(L, s):
    # your code
    pass
`,
  solution: String.raw`def pair_with_sum(L, s):
    seen = set()
    for x in L:
        if s - x in seen:
            return True
        seen.add(x)
    return False
`,
  hints: [
    "When you are at `x`, which number do you need to have seen before?",
    "Keep the numbers already seen in a set, because `in` is fast there.",
    "Test first, add `x` after. In the other order, `x` could be paired with itself.",
  ],
  explain: [
    "For each `x` the partner must be `s - x`. The set answers \"was it there before?\" in O(1) on average, so the whole function is O(n).",
    "The first idea, two nested loops over all the pairs, is O(n²).",
  ],
  tests: [
    { name: "example", call: "pair_with_sum([3, 9, 4, 8], 12)", value: "True" },
    { name: "one 6 is not enough", call: "pair_with_sum([6, 1], 12)", value: "False" },
    { name: "two equal elements", call: "pair_with_sum([6, 1, 6], 12)", value: "True" },
    { name: "empty", call: "pair_with_sum([], 0)", value: "False" },
    { name: "negative numbers", call: "pair_with_sum([-5, 2, 5], 0)", value: "True" },
    { name: "large list", call: "pair_with_sum(list(range(0, 60000, 2)), 59999)", value: "False" },
  ] },
{ id: "s3-1", title: "The missing number (with sets)", lvl: 1, lesson: "l15", src: "Seminar 3 · problem 1", doc: "s3", p: 1,
  task: [
    "The first line of the file `missing_number.txt` contains n - 1 **distinct** numbers out of 1, 2, ..., n. Print the missing one, in the form:",
    "    The missing number is: 3",
    "If the file does not exist, print `The file does not exist!`.",
    "For the line `2 1 5 4` the missing number is 3.",
  ],
  files: { "missing_number.txt": String.raw`2 1 5 4
` },
  starter: String.raw`try:
    f = open("missing_number.txt")
    # your code
    f.close()
except FileNotFoundError:
    print("The file does not exist!")
`,
  solution: String.raw`try:
    f = open("missing_number.txt")
    have = {int(x) for x in f.readline().split()}
    f.close()
    n = len(have) + 1
    missing = set(range(1, n + 1)) - have
    print("The missing number is:", *missing)
except FileNotFoundError:
    print("The file does not exist!")
`,
  hints: [
    "If the file has 4 numbers, what is n?",
    "Build the set of all the numbers from 1 to n and subtract the set from the file.",
  ],
  explain: [
    "The line has n - 1 numbers, so n is one more than their count. The difference of the two sets has exactly one element, and the star prints it without braces.",
    "Time O(n) on average, memory O(n). With the sum there is no need for a set: `n * (n + 1) // 2 - sum(numbers)`.",
  ],
  tests: [
    { name: "example", files: { "missing_number.txt": String.raw`2 1 5 4
` }, stdout: "The missing number is: 3" },
    { name: "the last one is missing", files: { "missing_number.txt": String.raw`3 1 2
` }, stdout: "The missing number is: 4" },
    { name: "the first one is missing", files: { "missing_number.txt": String.raw`2
` }, stdout: "The missing number is: 1" },
    { name: "no file", stdout: "The file does not exist!" },
  ] },
{ id: "s3-2", title: "Numbers that are on every line", lvl: 2, lesson: "l15", src: "Seminar 3 · problem 2", doc: "s3", p: 1,
  task: [
    "The file `numbers.txt` contains natural numbers separated by spaces, on several lines. Write in the file `common_numbers.txt` the numbers that occur on **all** the lines, each once, in ascending order, separated by spaces, on one line.",
    "If there is no such number, write `There are no numbers common to all the lines!`.",
    "Stop reading as soon as you know that the answer is \"no numbers\".",
  ],
  files: { "numbers.txt": String.raw`2 1 5 1 3
1 4 2 2
2 1 1 6 8
` },
  starter: String.raw`f = open("numbers.txt")
# your code
f.close()
`,
  solution: String.raw`f = open("numbers.txt")
common = {int(x) for x in f.readline().split()}
for line in f:
    common &= {int(x) for x in line.split()}
    if not common:
        break
f.close()

g = open("common_numbers.txt", "w")
if common:
    g.write(" ".join(str(x) for x in sorted(common)) + "\n")
else:
    g.write("There are no numbers common to all the lines!\n")
g.close()
`,
  hints: [
    "Start with the set of the numbers on the first line. Starting with an empty set would never work.",
    "For each next line, intersect with the set of its numbers.",
    "`if not common` is true for an empty set.",
  ],
  explain: [
    "`common &= M` keeps only the numbers that are also on the current line. After the last line, only those that were on every line are left.",
    "If N is the number of values in the file, the reading costs O(N) on average, plus the sort of the answer. The `break` helps on many files but does not change the worst case.",
    "The seminar writes the numbers in the order of the set, which is not guaranteed. Here they are sorted, so that the result is always the same.",
  ],
  tests: [
    { name: "example", files: { "numbers.txt": String.raw`2 1 5 1 3
1 4 2 2
2 1 1 6 8
` }, outFiles: { "common_numbers.txt": "1 2" } },
    { name: "nothing in common", files: { "numbers.txt": String.raw`1 2
3 4
1 2
` }, outFiles: { "common_numbers.txt": "There are no numbers common to all the lines!" } },
    { name: "one line", files: { "numbers.txt": String.raw`7 10 7 9
` }, outFiles: { "common_numbers.txt": "7 9 10" } },
  ] },
{ id: "n16-1", title: "Letter frequencies", lvl: 1, lesson: "l16",
  task: [
    "Write a function `frequencies(text)` that returns a dictionary letter -> number of occurrences. Capital letters count as small ones. Characters that are not letters are ignored.",
    "For `\"Ana, ana!\"` the result is `{'a': 4, 'n': 2}`.",
  ],
  starter: String.raw`def frequencies(text):
    d = {}
    # your code
    return d
`,
  solution: String.raw`def frequencies(text):
    d = {}
    for c in text.lower():
        if c.isalpha():
            d[c] = d.get(c, 0) + 1
    return d
`,
  hints: [
    "`c.isalpha()` is `True` for a letter.",
    "`d.get(c, 0)` gives the count so far, or 0 for a letter not seen yet.",
  ],
  explain: [
    "One pass over the text, with O(1) work per character on average: O(n).",
    "The version `{c: text.count(c) for c in set(text)}` is shorter, but it reads the whole text once for each distinct character.",
  ],
  tests: [
    { name: "example", call: "frequencies(\"Ana, ana!\")", value: "{'a': 4, 'n': 2}" },
    { name: "no letters", call: "frequencies(\"12 34!\")", value: "{}" },
    { name: "one word", call: "frequencies(\"Barbar\")", value: "{'b': 2, 'a': 2, 'r': 2}" },
  ] },
{ id: "n16-2", title: "Turn a dictionary around", lvl: 2, lesson: "l16",
  task: [
    "Write a function `invert(d)` that receives a dictionary name -> grade and returns a dictionary grade -> list of the names with that grade, each list in alphabetical order. The given dictionary must not change.",
    "For `{'Ion': 9, 'Ana': 10, 'Dan': 9}` the result is `{9: ['Dan', 'Ion'], 10: ['Ana']}`.",
  ],
  starter: String.raw`def invert(d):
    # your code
    pass
`,
  solution: String.raw`def invert(d):
    r = {}
    for name, grade in d.items():
        if grade not in r:
            r[grade] = []
        r[grade].append(name)
    for grade in r:
        r[grade].sort()
    return r
`,
  hints: [
    "This is grouping: the key is the grade.",
    "`for name, grade in d.items()` gives both parts of each pair.",
    "Sort the lists at the end, not at each step.",
  ],
  explain: [
    "Several names can share a grade, so the value must be a list. This is the grouping pattern of lecture 6.",
    "If you go through the names in order, `for name in sorted(d)`, the lists are sorted from the start and the second loop is not needed.",
  ],
  tests: [
    { name: "example", call: "invert({'Ion': 9, 'Ana': 10, 'Dan': 9})", value: "{9: ['Dan', 'Ion'], 10: ['Ana']}" },
    { name: "empty", call: "invert({})", value: "{}" },
    { name: "one grade", call: "invert({'c': 5, 'b': 5, 'a': 5})", value: "{5: ['a', 'b', 'c']}" },
    { name: "the argument is not changed", check: String.raw`d = {'Ion': 9, 'Ana': 10}
invert(d)
assert d == {'Ion': 9, 'Ana': 10}, 'invert must not change its argument'` },
  ] },
{ id: "s3-3", title: "Words made of the same letters", lvl: 3, lesson: "l16", src: "Seminar 3 · problem 3", doc: "s3", p: 2,
  task: [
    "The file `example.txt` contains a text on several lines. The words are separated by spaces and the punctuation marks `, . : ; ? !`.",
    "Write in `word_groups.txt` the distinct words, grouped by the **set of letters** they use. Capital and small letters are the same (write everything in small letters). One group per line, in the form:",
    "    Letters ent: ten, tent",
    "- Groups with more letters come first. For the same number of letters, sort the groups alphabetically by their letters.",
    "- In the header the letters are in alphabetical order.",
    "- In a group the words are in alphabetical order.",
  ],
  files: { "example.txt": String.raw`Ten silent men sat in a
tent, still; a man on a
hill listens and lists,
then all enlist in it.
` },
  starter: String.raw`f = open("example.txt")
text = f.read().lower()
f.close()
# your code
`,
  solution: String.raw`f = open("example.txt")
text = f.read().lower()
f.close()
for c in ",.:;?!":
    text = text.replace(c, " ")

groups = {}
for word in text.split():
    letters = "".join(sorted(set(word)))
    if letters not in groups:
        groups[letters] = set()
    groups[letters].add(word)

g = open("word_groups.txt", "w")
for letters in sorted(groups, key=lambda k: (-len(k), k)):
    g.write("Letters " + letters + ": " + ", ".join(sorted(groups[letters])) + "\n")
g.close()
`,
  hints: [
    "Replace each punctuation mark with a space, then use `split()`.",
    "You need a dictionary whose key describes the set of letters. A `set` cannot be a key. A `frozenset` or a sorted string can.",
    "Sort the keys with `(-len(k), k)`.",
  ],
  explain: [
    "The seminar uses a `frozenset` as key and later turns it into a sorted string for printing. Here the key is that sorted string from the start: `\"tent\"` and `\"ten\"` both give `\"ent\"`. This saves a step.",
    "The values are sets, so a word that appears twice (such as `a` or `in`) is kept once.",
    "The cost is dominated by the sorting of the groups and of the words.",
  ],
  tests: [
    { name: "example", files: { "example.txt": String.raw`Ten silent men sat in a
tent, still; a man on a
hill listens and lists,
then all enlist in it.
` }, outFiles: { "word_groups.txt": String.raw`Letters eilnst: enlist, listens, silent
Letters ehnt: then
Letters ilst: lists, still
Letters adn: and
Letters amn: man
Letters ast: sat
Letters emn: men
Letters ent: ten, tent
Letters hil: hill
Letters al: all
Letters in: in
Letters it: it
Letters no: on
Letters a: a
` } },
    { name: "no space after a comma", files: { "example.txt": String.raw`Tea,eat!Ate
` }, outFiles: { "word_groups.txt": "Letters aet: ate, eat, tea" } },
    { name: "repeated words", files: { "example.txt": String.raw`no No on
an
` }, outFiles: { "word_groups.txt": String.raw`Letters an: an
Letters no: no, on
` } },
  ] },
{ id: "s3-4", title: "Anagrams", lvl: 1, lesson: "l16", src: "Seminar 3 · problem 4", doc: "s3", p: 4,
  task: [
    "Two words are **anagrams** if they are made of the same letters, each used the same number of times.",
    "Write a function `anagrams(s, t)` that returns `True` if the two strings of small letters are anagrams and `False` otherwise. `teacher` and `cheater` are anagrams, `teacher` and `teaches` are not.",
    "Try to write it in two ways: with sorting, and with a frequency dictionary in O(n).",
  ],
  starter: String.raw`def anagrams(s, t):
    # your code
    pass
`,
  solution: String.raw`def anagrams(s, t):
    if len(s) != len(t):
        return False
    freq = {}
    for c in s:
        freq[c] = freq.get(c, 0) + 1
    for c in t:
        if freq.get(c, 0) == 0:
            return False
        freq[c] -= 1
    return True
`,
  hints: [
    "Shortest way: when are the sorted lists of letters equal?",
    "For O(n), count the letters of `s`, then use up the counts with the letters of `t`.",
  ],
  explain: [
    "The dictionary holds how many of each letter are still unused. A letter of `t` with no unused copy means that the words are not anagrams. Since the lengths are equal, nothing is left over at the end. The cost is O(n) on average.",
    "The short version is one line, O(n log n):",
    "    def anagrams(s, t):",
    "        return sorted(s) == sorted(t)",
    "    print(anagrams(\"teacher\", \"cheater\"))",
    "The seminar has six versions; the ones that call `find` or `count` in a loop are O(n²).",
  ],
  tests: [
    { name: "example", call: "anagrams(\"teacher\", \"cheater\")", value: "True" },
    { name: "one letter differs", call: "anagrams(\"teacher\", \"teaches\")", value: "False" },
    { name: "same letters, other counts", call: "anagrams(\"aaab\", \"abbb\")", value: "False" },
    { name: "different lengths", call: "anagrams(\"ab\", \"abb\")", value: "False" },
    { name: "empty words", call: "anagrams(\"\", \"\")", value: "True" },
  ] },
{ id: "s3-p1", title: "Anagrams with one frequency vector", lvl: 2, lesson: "l16", src: "Seminar 3 · proposed 1", doc: "s3", p: 7,
  task: [
    "Write a function `anagrams(s, t)` that checks whether two strings of small English letters are anagrams, using a **single** list of 26 counters and no dictionary, no set and no sorting. It returns `True` or `False`.",
  ],
  starter: String.raw`def anagrams(s, t):
    fv = [0] * 26
    # your code
`,
  solution: String.raw`def anagrams(s, t):
    fv = [0] * 26
    for c in s:
        fv[ord(c) - ord("a")] += 1
    for c in t:
        fv[ord(c) - ord("a")] -= 1
    return fv == [0] * 26
`,
  hints: [
    "`ord(c) - ord(\"a\")` is 0 for `a`, 1 for `b`, ..., 25 for `z`.",
    "Let one word add and the other one subtract.",
  ],
  explain: [
    "A letter used equally often in both words ends at 0. If the lengths differ, the sum of the counters is not 0, so some counter is not 0 either. No separate length test is needed.",
    "Cost: O(n) even in the worst case, because indexing a list never has collisions.",
  ],
  tests: [
    { name: "example", call: "anagrams(\"teacher\", \"cheater\")", value: "True" },
    { name: "other counts", call: "anagrams(\"aaab\", \"abbb\")", value: "False" },
    { name: "different lengths", call: "anagrams(\"abc\", \"ab\")", value: "False" },
    { name: "last letter of the alphabet", call: "anagrams(\"zaz\", \"zza\")", value: "True" },
  ] },
{ id: "s3-p2", title: "The permutation between two anagrams", lvl: 3, lesson: "l16", src: "Seminar 3 · proposed 2", doc: "s3", p: 7,
  task: [
    "Write a function `permutations(s, t)` for two strings of small letters. If they are not anagrams, it returns `None`. Otherwise it returns a tuple `(p, q)` of two dictionaries, with positions counted from 1:",
    "- `p[i]` is the position in `t` where the i-th letter of `s` goes;",
    "- `q[j]` is the position in `s` where the j-th letter of `t` goes, so `q` is the reverse of `p`.",
    "If a letter appears several times, take each time the **leftmost position not used yet**.",
    "For `teacher` and `cheater`: `p = {1: 5, 2: 3, 3: 4, 4: 1, 5: 2, 6: 6, 7: 7}`.",
  ],
  starter: String.raw`def permutations(s, t):
    # your code
    pass
`,
  solution: String.raw`def permutations(s, t):
    if sorted(s) != sorted(t):
        return None
    p = {}
    q = {}
    for i in range(len(s)):
        j = t.find(s[i])
        t = t[:j] + " " + t[j+1:]
        p[i + 1] = j + 1
        q[j + 1] = i + 1
    return p, q
`,
  hints: [
    "Check first that the words are anagrams. After that, `find` always succeeds.",
    "If you delete the used letter from `t`, the letters after it move and the positions are wrong. Put a space in its place.",
    "When you know that i goes to j, you know one pair of `p` and one of `q`.",
  ],
  explain: [
    "`find` gives the leftmost position of the letter, and the space marks it as used without moving the others.",
    "Each step costs O(n) for `find` and for the slices, so the total is O(n²).",
    "Faster: build a dictionary letter -> list of its positions in `t`, then take the positions in order. That is O(n) on average.",
  ],
  tests: [
    { name: "example", call: "permutations('teacher', 'cheater')", value: "({1: 5, 2: 3, 3: 4, 4: 1, 5: 2, 6: 6, 7: 7}, {5: 1, 3: 2, 4: 3, 1: 4, 2: 5, 6: 6, 7: 7})" },
    { name: "not anagrams", call: "permutations(\"ab\", \"aa\")", value: "None" },
    { name: "equal letters", call: "permutations(\"aba\", \"baa\")", value: "({1: 2, 2: 1, 3: 3}, {2: 1, 1: 2, 3: 3})" },
    { name: "one letter", call: "permutations(\"x\", \"x\")", value: "({1: 1}, {1: 1})" },
  ] },
{ id: "s3-p3", title: "Words grouped by length", lvl: 2, lesson: "l16", src: "Seminar 3 · proposed 3", doc: "s3", p: 7,
  task: [
    "The file `example.txt` contains a text on several lines. The words are separated by spaces and the punctuation marks `, . : ; ? !`.",
    "Write in `word_groups.txt` the distinct words (in small letters), grouped by length, the longest first, one group per line:",
    "    Length 5: pears, plums",
    "In a group the words are in alphabetical order.",
  ],
  files: { "example.txt": String.raw`Ann has many pears, red apples
and more ripe plums!!!
` },
  starter: String.raw`f = open("example.txt")
text = f.read().lower()
f.close()
# your code
`,
  solution: String.raw`f = open("example.txt")
text = f.read().lower()
f.close()
for c in ",.:;?!":
    text = text.replace(c, " ")

groups = {}
for word in text.split():
    n = len(word)
    if n not in groups:
        groups[n] = set()
    groups[n].add(word)

g = open("word_groups.txt", "w")
for n in sorted(groups, reverse=True):
    g.write(f"Length {n}: " + ", ".join(sorted(groups[n])) + "\n")
g.close()
`,
  hints: [
    "The key is the length of the word. The value is a set of words.",
    "`sorted(groups, reverse=True)` gives the lengths in descending order.",
  ],
  explain: [
    "The same plan as in problem 3 of the seminar, with a simpler key: clean the text, group, sort, write.",
    "A set as value removes the repeated words.",
  ],
  tests: [
    { name: "example", files: { "example.txt": String.raw`Ann has many pears, red apples
and more ripe plums!!!
` }, outFiles: { "word_groups.txt": String.raw`Length 6: apples
Length 5: pears, plums
Length 4: many, more, ripe
Length 3: and, ann, has, red
` } },
    { name: "repeated words", files: { "example.txt": String.raw`da, Da! nu
` }, outFiles: { "word_groups.txt": "Length 2: da, nu" } },
    { name: "lengths of two digits", files: { "example.txt": String.raw`programming is
fun
` }, outFiles: { "word_groups.txt": String.raw`Length 11: programming
Length 3: fun
Length 2: is
` } },
  ] },
{ id: "s3-p4", title: "Largest and smallest number from all the digits", lvl: 2, lesson: "l16", src: "Seminar 3 · proposed 4", doc: "s3", p: 7,
  task: [
    "The file `numbers.txt` contains natural numbers separated by spaces, on several lines. Using **all** the digits of all the numbers, print the smallest and the largest number that can be formed:",
    "    Min: 100000011122222233345779999",
    "    Max: 999977543332222221111000000",
    "The smallest number must not begin with 0. There is at least one nonzero digit in the file.",
  ],
  files: { "numbers.txt": String.raw`215 13 1009
2377
1024 9099 2020 23
` },
  starter: String.raw`f = open("numbers.txt")
text = f.read()
f.close()
# your code
`,
  solution: String.raw`f = open("numbers.txt")
text = f.read()
f.close()

freq = [0] * 10
for c in text:
    if c.isdigit():
        freq[int(c)] += 1

largest = ""
for digit in range(9, -1, -1):
    largest += str(digit) * freq[digit]

first = 1
while freq[first] == 0:
    first += 1
freq[first] -= 1
smallest = str(first)
for digit in range(10):
    smallest += str(digit) * freq[digit]

print("Min:", smallest)
print("Max:", largest)
`,
  hints: [
    "For the maximum, write the digits in descending order.",
    "For the minimum, the first digit is the smallest **nonzero** one. After it come the rest in ascending order, zeros included.",
    "`str(d) * k` repeats a digit k times.",
  ],
  explain: [
    "Only the count of each digit matters, so ten counters are enough. The program is O(n) for n digits.",
    "The seminar asks for several ways. With a sorted list, O(n log n): `s = sorted(digits)`, the maximum is `\"\".join(reversed(s))`, and for the minimum you move the first nonzero digit to the front. With a dictionary digit -> count, the code is the same as here.",
  ],
  tests: [
    { name: "example", files: { "numbers.txt": String.raw`215 13 1009
2377
1024 9099 2020 23
` }, stdout: String.raw`Min: 100000011122222233345779999
Max: 999977543332222221111000000` },
    { name: "one number", files: { "numbers.txt": String.raw`100
` }, stdout: String.raw`Min: 100
Max: 100` },
    { name: "no zeros", files: { "numbers.txt": String.raw`3 21
3
` }, stdout: String.raw`Min: 1233
Max: 3321` },
  ] },
{ id: "lab6-3", title: "Groups of rhyming words", lvl: 2, lesson: "l16", src: "Lab 6 · problem 3", doc: "lab6", p: 2,
  task: [
    "Two words p-rhyme if they have the same last p letters. Read from the keyboard the number `p` (first line) and the name of a text file (second line). The file has words separated by spaces, on several lines.",
    "Write in the file `rime.txt` the groups of words that p-rhyme, one group per line, the words separated by spaces. A word that appears several times is written once.",
    "- Larger groups come first. For the same size, the group whose first word appears earlier in the file comes first.",
    "- In a group the words are in **reverse** alphabetical order.",
    "- A word shorter than p has itself as ending.",
  ],
  files: { "words.txt": String.raw`ana dana
mere pere prune
bune
banana si gutui amare are
` },
  stdin: "2\nwords.txt\n",
  starter: String.raw`p = int(input())
name = input()
# your code
`,
  solution: String.raw`p = int(input())
name = input()

groups = {}
f = open(name)
for word in f.read().split():
    ending = word[-p:]
    if ending not in groups:
        groups[ending] = set()
    groups[ending].add(word)
f.close()

g = open("rime.txt", "w")
for words in sorted(groups.values(), key=len, reverse=True):
    g.write(" ".join(sorted(words, reverse=True)) + "\n")
g.close()
`,
  hints: [
    "`word[-p:]` gives the last p letters, or the whole word if it is shorter.",
    "Group in a dictionary ending -> set of words.",
    "The groups are already in the order of their first word, because a dictionary keeps the insertion order and sorting is stable, even with `reverse=True`.",
  ],
  explain: [
    "After the grouping you need only the values. `key=len` sorts them by size.",
    "`reverse=True` does not break the stability: equal elements stay in their original order.",
    "The official solution breaks ties by the ending instead. The statement does not say, and for the example both give the same file.",
  ],
  tests: [
    { name: "example", stdin: String.raw`2
words.txt
`, files: { "words.txt": String.raw`ana dana
mere pere prune
bune
banana si gutui amare are
` }, outFiles: { "rime.txt": String.raw`pere mere are amare
dana banana ana
prune bune
si
gutui
` } },
    { name: "one letter", stdin: String.raw`1
w.in
`, files: { "w.in": String.raw`ion ana dan
ana maria
` }, outFiles: { "rime.txt": String.raw`ion dan
maria ana
` } },
    { name: "p larger than the words", stdin: String.raw`5
a.txt
`, files: { "a.txt": String.raw`da nu da
` }, outFiles: { "rime.txt": String.raw`da
nu
` } },
  ] },
{ id: "lab6-4", title: "Groups of words with the same letters", lvl: 2, lesson: "l16", src: "Lab 6 · problem 4", doc: "lab6", p: 2,
  task: [
    "Read from the keyboard the name of a text file with words separated by spaces, on several lines. Find the groups of distinct words that use the same **set** of letters, not necessarily the same number of times.",
    "Write in `litere.txt` the groups with at least two words, one per line, the words separated by spaces.",
    "- In a group, the words are sorted by length and, for equal lengths, alphabetically.",
    "- The groups are in descending order of the number of distinct letters. For equal numbers, the group whose first word appears earlier in the file comes first.",
  ],
  files: { "words.txt": String.raw`apar mare
si amara rapa para
par isi rama
` },
  stdin: "words.txt\n",
  starter: String.raw`name = input()
# your code
`,
  solution: String.raw`name = input()
groups = {}
f = open(name)
for word in f.read().split():
    letters = "".join(sorted(set(word)))
    if letters not in groups:
        groups[letters] = set()
    groups[letters].add(word)
f.close()

g = open("litere.txt", "w")
for letters in sorted(groups, key=len, reverse=True):
    words = groups[letters]
    if len(words) >= 2:
        g.write(" ".join(sorted(words, key=lambda w: (len(w), w))) + "\n")
g.close()
`,
  hints: [
    "A good key: the distinct letters of the word, sorted and joined in a string.",
    "Skip the groups with one word when you write.",
    "Two criteria in a group: `(len(w), w)`.",
  ],
  explain: [
    "`\"apar\"`, `\"rapa\"`, `\"para\"` and `\"par\"` all have the key `\"apr\"`. The length of the key is the number of distinct letters, so `key=len` sorts the groups.",
    "Using `sorted(word)` without `set` would group anagrams instead, which is a different problem.",
  ],
  tests: [
    { name: "example", stdin: String.raw`words.txt
`, files: { "words.txt": String.raw`apar mare
si amara rapa para
par isi rama
` }, outFiles: { "litere.txt": String.raw`par apar para rapa
rama amara
si isi
` } },
    { name: "longer letter sets first", stdin: String.raw`x.in
`, files: { "x.in": String.raw`on no
list still
` }, outFiles: { "litere.txt": String.raw`list still
no on
` } },
    { name: "a repeated word is not a group", stdin: String.raw`x.in
`, files: { "x.in": String.raw`ana ana
na mere
` }, outFiles: { "litere.txt": "na ana" } },
  ] },
{ id: "lab6-5a", title: "Word frequencies in several files", lvl: 1, lesson: "l16", src: "Lab 6 · problem 5a", doc: "lab6", p: 3,
  task: [
    "Write a function `frequencies(*names)` that receives any number of file names and returns a dictionary with the words that appear in at least one file and the **total** number of occurrences of each. In the files, the words are separated by spaces, on several lines.",
  ],
  files: { "cuvinte1.in": String.raw`a fost
a fost
odata ca in povesti
o data ca in povesti
in povesti
`, "cuvinte2.in": String.raw`a fost
a fost
altadata ca in basme
alta data ca in basme
nu in povesti
` },
  starter: String.raw`def frequencies(*names):
    d = {}
    # your code
    return d
`,
  solution: String.raw`def frequencies(*names):
    d = {}
    for name in names:
        f = open(name)
        for word in f.read().split():
            d[word] = d.get(word, 0) + 1
        f.close()
    return d
`,
  hints: [
    "`names` is a tuple of file names. Loop over it.",
    "`f.read().split()` gives all the words of a file, whatever the lines.",
    "Use one dictionary for all the files, created before the loop.",
  ],
  explain: [
    "`split()` without an argument separates at spaces and at ends of lines, so there is no need to go line by line.",
    "The cost is O(n) on average, n being the total number of words.",
  ],
  tests: [
    { name: "both files", files: { "cuvinte1.in": String.raw`a fost
a fost
odata ca in povesti
o data ca in povesti
in povesti
`, "cuvinte2.in": String.raw`a fost
a fost
altadata ca in basme
alta data ca in basme
nu in povesti
` }, call: "frequencies('cuvinte1.in', 'cuvinte2.in')", value: "{'a': 4, 'fost': 4, 'odata': 1, 'ca': 4, 'in': 6, 'povesti': 4, 'o': 1, 'data': 2, 'altadata': 1, 'basme': 2, 'alta': 1, 'nu': 1}" },
    { name: "one file", files: { "cuvinte1.in": String.raw`a fost
a fost
odata ca in povesti
o data ca in povesti
in povesti
`, "cuvinte2.in": String.raw`a fost
a fost
altadata ca in basme
alta data ca in basme
nu in povesti
` }, call: "frequencies('cuvinte1.in')", value: "{'a': 2, 'fost': 2, 'odata': 1, 'ca': 2, 'in': 3, 'povesti': 3, 'o': 1, 'data': 1}" },
    { name: "no file", call: "frequencies()", value: "{}" },
  ] },
{ id: "lab6-5b", title: "All the words, sorted", lvl: 1, lesson: "l16", src: "Lab 6 · problem 5b", doc: "lab6", p: 3,
  task: [
    "Print the distinct words that appear in at least one of the files `cuvinte1.in` and `cuvinte2.in`, in alphabetical order, on one line, separated by spaces.",
    "The function of part a) is given.",
  ],
  files: { "cuvinte1.in": String.raw`a fost
a fost
odata ca in povesti
o data ca in povesti
in povesti
`, "cuvinte2.in": String.raw`a fost
a fost
altadata ca in basme
alta data ca in basme
nu in povesti
` },
  starter: String.raw`def frequencies(*names):
    d = {}
    for name in names:
        f = open(name)
        for word in f.read().split():
            d[word] = d.get(word, 0) + 1
        f.close()
    return d

# your code
`,
  solution: String.raw`def frequencies(*names):
    d = {}
    for name in names:
        f = open(name)
        for word in f.read().split():
            d[word] = d.get(word, 0) + 1
        f.close()
    return d

print(*sorted(frequencies("cuvinte1.in", "cuvinte2.in")))
`,
  hints: [
    "The words are the keys of the dictionary.",
    "`sorted(d)` sorts the keys. The star prints a list without brackets and commas.",
  ],
  explain: [
    "Going through a dictionary means going through its keys, so `sorted(d)` is enough. `print(*list)` separates the elements by one space.",
  ],
  tests: [
    { name: "example", files: { "cuvinte1.in": String.raw`a fost
a fost
odata ca in povesti
o data ca in povesti
in povesti
`, "cuvinte2.in": String.raw`a fost
a fost
altadata ca in basme
alta data ca in basme
nu in povesti
` }, stdout: "a alta altadata basme ca data fost in nu o odata povesti" },
    { name: "words in one file only", files: { "cuvinte1.in": String.raw`z b
`, "cuvinte2.in": String.raw`a z
` }, stdout: "a b z" },
    { name: "an empty file", files: { "cuvinte1.in": "", "cuvinte2.in": String.raw`da nu da
` }, stdout: "da nu" },
  ] },
{ id: "lab6-5c", title: "Pairs sorted by frequency", lvl: 1, lesson: "l16", src: "Lab 6 · problem 5c", doc: "lab6", p: 3,
  task: [
    "Write a function `by_frequency(name)` that returns the list of pairs `(word, frequency)` for the words of the file, in **descending** order of the frequency. Words with the same frequency stay in the order in which they first appear in the file.",
  ],
  files: { "cuvinte1.in": String.raw`a fost
a fost
odata ca in povesti
o data ca in povesti
in povesti
` },
  starter: String.raw`def by_frequency(name):
    # your code
    pass
`,
  solution: String.raw`def by_frequency(name):
    d = {}
    f = open(name)
    for word in f.read().split():
        d[word] = d.get(word, 0) + 1
    f.close()
    return sorted(d.items(), key=lambda p: -p[1])
`,
  hints: [
    "`d.items()` gives the pairs.",
    "In the key, `p` is a pair and `p[1]` its frequency.",
    "You do not need a second criterion: the sort is stable.",
  ],
  explain: [
    "The dictionary keeps the words in the order of their first appearance, and a stable sort does not change the order of equal keys. That is exactly the tie rule of the example.",
    "The official solution uses `(-x[1], x[0])`, which sorts ties alphabetically and gives another list than the one in the statement.",
  ],
  tests: [
    { name: "example", files: { "cuvinte1.in": String.raw`a fost
a fost
odata ca in povesti
o data ca in povesti
in povesti
` }, call: "by_frequency('cuvinte1.in')", value: "[('in', 3), ('povesti', 3), ('a', 2), ('fost', 2), ('ca', 2), ('odata', 1), ('o', 1), ('data', 1)]" },
    { name: "all equal", files: { "x.in": String.raw`z a m
` }, call: "by_frequency('x.in')", value: "[('z', 1), ('a', 1), ('m', 1)]" },
    { name: "empty file", files: { "x.in": "" }, call: "by_frequency('x.in')", value: "[]" },
  ] },
{ id: "lab6-5d", title: "The most frequent word", lvl: 2, lesson: "l16", src: "Lab 6 · problem 5d", doc: "lab6", p: 3,
  task: [
    "Write a function `most_frequent(name)` that returns the word that appears most often in the file. If several words have the largest frequency, return the alphabetically smallest one. The file has at least one word.",
  ],
  files: { "cuvinte2.in": String.raw`a fost
a fost
altadata ca in basme
alta data ca in basme
nu in povesti
` },
  starter: String.raw`def most_frequent(name):
    # your code
    pass
`,
  solution: String.raw`def most_frequent(name):
    d = {}
    f = open(name)
    for word in f.read().split():
        d[word] = d.get(word, 0) + 1
    f.close()
    top = max(d.values())
    return min(word for word in d if d[word] == top)
`,
  hints: [
    "First find the largest frequency with `max(d.values())`.",
    "Then, among the words with that frequency, take the smallest.",
  ],
  explain: [
    "Two passes over the dictionary, no sorting: O(n).",
    "In one line: `min(d, key=lambda w: (-d[w], w))`. The smallest key has the largest frequency and, for a tie, the smallest word.",
    "`max(d, key=d.get)` alone is not enough, since for a tie it returns the word inserted first.",
  ],
  tests: [
    { name: "example", files: { "cuvinte2.in": String.raw`a fost
a fost
altadata ca in basme
alta data ca in basme
nu in povesti
` }, call: "most_frequent('cuvinte2.in')", value: "'in'" },
    { name: "tie", files: { "x.in": String.raw`pere mere
mere pere are
` }, call: "most_frequent('x.in')", value: "'mere'" },
    { name: "one word", files: { "x.in": String.raw`da
` }, call: "most_frequent('x.in')", value: "'da'" },
  ] },
{ id: "lab6-5e", title: "Cosine distance of two documents", lvl: 2, lesson: "l16", src: "Lab 6 · problem 5e", doc: "lab6", p: 3,
  task: [
    "Let v1(w) and v2(w) be the frequencies of the word w in two files. The cosine distance of the files is the sum of all the products v1(w) · v2(w), divided by the product of √(sum of v1(w)²) and √(sum of v2(w)²).",
    "Write a function `cosine(name1, name2)` that returns this value rounded to two decimals. Both files have at least one word. The function of part a) is given.",
  ],
  files: { "cuvinte1.in": String.raw`a fost
a fost
odata ca in povesti
o data ca in povesti
in povesti
`, "cuvinte2.in": String.raw`a fost
a fost
altadata ca in basme
alta data ca in basme
nu in povesti
` },
  starter: String.raw`def frequencies(*names):
    d = {}
    for name in names:
        f = open(name)
        for word in f.read().split():
            d[word] = d.get(word, 0) + 1
        f.close()
    return d

def cosine(name1, name2):
    # your code
    pass
`,
  solution: String.raw`def frequencies(*names):
    d = {}
    for name in names:
        f = open(name)
        for word in f.read().split():
            d[word] = d.get(word, 0) + 1
        f.close()
    return d

def cosine(name1, name2):
    v1 = frequencies(name1)
    v2 = frequencies(name2)
    top = 0
    for word in v1:
        top += v1[word] * v2.get(word, 0)
    s1 = sum(x * x for x in v1.values())
    s2 = sum(x * x for x in v2.values())
    return round(top / (s1 ** 0.5 * s2 ** 0.5), 2)
`,
  hints: [
    "Make one dictionary for each file.",
    "A word that is missing from a file has frequency 0 there: `v2.get(word, 0)`.",
    "`x ** 0.5` is the square root.",
  ],
  explain: [
    "A word that is in one file only contributes 0 to the sum of products, so it is enough to go through one dictionary.",
    "The result is between 0 (no common word) and 1 (same words in the same proportions). It measures how **similar** the files are, although the lab calls it a distance.",
  ],
  tests: [
    { name: "example", files: { "cuvinte1.in": String.raw`a fost
a fost
odata ca in povesti
o data ca in povesti
in povesti
`, "cuvinte2.in": String.raw`a fost
a fost
altadata ca in basme
alta data ca in basme
nu in povesti
` }, call: "cosine('cuvinte1.in', 'cuvinte2.in')", value: "0.79" },
    { name: "a file with itself", files: { "cuvinte1.in": String.raw`a fost
a fost
odata ca in povesti
o data ca in povesti
in povesti
`, "cuvinte2.in": String.raw`a fost
a fost
altadata ca in basme
alta data ca in basme
nu in povesti
` }, call: "cosine('cuvinte1.in', 'cuvinte1.in')", value: "1.0" },
    { name: "nothing in common", files: { a: String.raw`da da
`, b: String.raw`nu
` }, call: "cosine('a', 'b')", value: "0.0" },
    { name: "half in common", files: { a: String.raw`x y
`, b: String.raw`x
` }, call: "cosine('a', 'b')", value: "0.71" },
  ] },
{ id: "lab6-6", title: "E-mail accounts and temporary passwords", lvl: 2, lesson: "l16", src: "Lab 6 · problem 6", doc: "lab6", p: 4,
  task: [
    "Each line of the file `date.in` has the last name and the first name of a student, separated by a space.",
    "Write in `date.out`, for each student, a line of the form `firstname.lastname@s.unibuc.ro,password`, with the address in small letters.",
    "The password is random: one capital letter, then 3 small letters, then 4 digits, for example `Wadf2133`. Make it in a function `password()` that returns it.",
  ],
  files: { "date.in": String.raw`Bobocea Andrei
Marinescu Ciprian
Vasile Dragos
` },
  starter: String.raw`import random
import string

def password():
    # your code
    pass

# your code
`,
  solution: String.raw`import random
import string

def password():
    p = random.choice(string.ascii_uppercase)
    p += "".join(random.choices(string.ascii_lowercase, k=3))
    p += "".join(random.choices(string.digits, k=4))
    return p

f = open("date.in")
g = open("date.out", "w")
for line in f:
    last, first = line.split()
    email = f"{first}.{last}@s.unibuc.ro".lower()
    g.write(email + "," + password() + "\n")
f.close()
g.close()
`,
  hints: [
    "`random.choice(s)` returns one character of `s`; `random.choices(s, k=3)` returns a list of 3.",
    "`string.ascii_uppercase`, `string.ascii_lowercase` and `string.digits` are ready-made strings.",
    "`last, first = line.split()` also removes the end of the line.",
  ],
  explain: [
    "`\"\".join(...)` turns the list given by `choices` into a string.",
    "The lab's example takes \"3 lowercase letters\" from `string.ascii_letters`, which also has capital letters. The right constant is `string.ascii_lowercase`.",
    "The tests cannot know your passwords, so they check only their form.",
  ],
  tests: [
    { name: "example", files: { "date.in": String.raw`Bobocea Andrei
Marinescu Ciprian
Vasile Dragos
` }, check: String.raw`import re
L = files.get('date.out', '').split('\n')
L = [x for x in L if x]
assert len(L) == 3, 'date.out must have 3 lines'
for x, m in zip(L, ['andrei.bobocea', 'ciprian.marinescu', 'dragos.vasile']):
    a, b = x.split(',')
    assert a == m + '@s.unibuc.ro', 'wrong address: ' + a
    assert re.fullmatch('[A-Z][a-z]{3}[0-9]{4}', b), 'wrong form of the password: ' + b` },
    { name: "form of 200 passwords", files: { "date.in": String.raw`Bobocea Andrei
Marinescu Ciprian
Vasile Dragos
` }, check: String.raw`import re
for _ in range(200):
    p = password()
    assert isinstance(p, str) and re.fullmatch('[A-Z][a-z]{3}[0-9]{4}', p), 'wrong form: ' + repr(p)` },
    { name: "passwords are random", files: { "date.in": String.raw`Bobocea Andrei
Marinescu Ciprian
Vasile Dragos
` }, check: "assert len({password() for _ in range(50)}) > 40, 'the passwords repeat'" },
  ] },
{ id: "lab6-2a", title: "Students: read the file into a dictionary", lvl: 1, lesson: "l17", src: "Lab 6 · problem 2a", doc: "lab6", p: 1,
  task: [
    "Each line of the file `elevi.in` has the data of one student, separated by spaces: cnp (personal number), last name, first name, grades. The program will often ask \"given the cnp, what are the name and the grades?\".",
    "Write a function `read_students(name)` that reads the file and returns a dictionary cnp -> dictionary with the keys `\"last\"`, `\"first\"` and `\"grades\"`. The cnp is kept as a string, the grades are a list of integers.",
  ],
  files: { "elevi.in": String.raw`2501910000034 Ionescu Ion 10 8 7 8
2402900000041 Marinica Maria 9 10 8 8 8
1412900000041 Petrescu Petrica 8 10 4 7
` },
  starter: String.raw`def read_students(name):
    d = {}
    # your code
    return d

print(read_students("elevi.in"))
`,
  solution: String.raw`def read_students(name):
    d = {}
    f = open(name)
    for line in f:
        w = line.split()
        if w:
            d[w[0]] = {"last": w[1], "first": w[2], "grades": [int(x) for x in w[3:]]}
    f.close()
    return d

print(read_students("elevi.in"))
`,
  hints: [
    "After `split()`, position 0 is the cnp, 1 and 2 are the names, and the grades are the slice from 3 on.",
    "`if w` skips an empty line.",
  ],
  explain: [
    "The question starts from the cnp, so the cnp is the key: the answer then costs O(1) on average.",
    "The inner dictionary makes the later parts easy to read: `d[cnp][\"grades\"]`. A list `[last, first, grades]` works as well, but then you must remember what each position means.",
  ],
  tests: [
    { name: "example", files: { "elevi.in": String.raw`2501910000034 Ionescu Ion 10 8 7 8
2402900000041 Marinica Maria 9 10 8 8 8
1412900000041 Petrescu Petrica 8 10 4 7
` }, call: "read_students('elevi.in')", value: "{'2501910000034': {'last': 'Ionescu', 'first': 'Ion', 'grades': [10, 8, 7, 8]}, '2402900000041': {'last': 'Marinica', 'first': 'Maria', 'grades': [9, 10, 8, 8, 8]}, '1412900000041': {'last': 'Petrescu', 'first': 'Petrica', 'grades': [8, 10, 4, 7]}}" },
    { name: "a student without grades", files: { "elevi.in": String.raw`1 A B
` }, call: "read_students('elevi.in')", value: "{'1': {'last': 'A', 'first': 'B', 'grades': []}}" },
    { name: "an empty line at the end", files: { "elevi.in": String.raw`05 A B 9

` }, call: "read_students('elevi.in')", value: "{'05': {'last': 'A', 'first': 'B', 'grades': [9]}}" },
  ] },
{ id: "lab6-2b", title: "Students: add a point to the first grade", lvl: 1, lesson: "l17", src: "Lab 6 · problem 2b", doc: "lab6", p: 1,
  task: [
    "The dictionary `d` has the form of part a): cnp -> `{\"last\": ..., \"first\": ..., \"grades\": [...]}`.",
    "Write a function `add_point(cnp, d)` that increases by 1 the first grade of the student and returns the new grade. If the cnp does not exist, it returns `None`. Every student has at least one grade.",
  ],
  starter: String.raw`def add_point(cnp, d):
    # your code
    pass

d = {"25": {"last": "Ionescu", "first": "Ion", "grades": [9, 8]}}
print(add_point("25", d), d)
`,
  solution: String.raw`def add_point(cnp, d):
    if cnp not in d:
        return None
    d[cnp]["grades"][0] += 1
    return d[cnp]["grades"][0]

d = {"25": {"last": "Ionescu", "first": "Ion", "grades": [9, 8]}}
print(add_point("25", d), d)
`,
  hints: [
    "Test first whether the key exists.",
    "`d[cnp][\"grades\"]` is a list, so `[0]` is the first grade.",
  ],
  explain: [
    "The function changes the list inside the dictionary, so the caller sees the new grade. Nothing has to be copied or put back.",
    "As in the lab, the grade can become 11. If you want a limit, write `min(10, ...)`.",
  ],
  tests: [
    { name: "existing student", call: "(lambda d: (add_point('1', d), d))({'1': {'last': 'A', 'first': 'B', 'grades': [7, 5]}})", value: "(8, {'1': {'last': 'A', 'first': 'B', 'grades': [8, 5]}})" },
    { name: "missing cnp", call: "add_point('2', {'1': {'last': 'A', 'first': 'B', 'grades': [7, 5]}})", value: "None" },
    { name: "twice", check: String.raw`e = {'1': {'last': 'A', 'first': 'B', 'grades': [4]}}
add_point('1', e)
assert add_point('1', e) == 6, 'after two calls the grade must be 6'` },
  ] },
{ id: "lab6-2c", title: "Students: add a list of grades", lvl: 1, lesson: "l17", src: "Lab 6 · problem 2c", doc: "lab6", p: 2,
  task: [
    "Write a function `add_grades(cnp, grades, d)` that adds the grades of the list `grades` at the end of the student's grades and returns the student's list after the change. If the cnp does not exist, it returns `None`. The list `grades` itself must not change.",
  ],
  starter: String.raw`def add_grades(cnp, grades, d):
    # your code
    pass

d = {"25": {"last": "Ionescu", "first": "Ion", "grades": [9, 8]}}
print(add_grades("25", [10, 8], d))
`,
  solution: String.raw`def add_grades(cnp, grades, d):
    if cnp not in d:
        return None
    d[cnp]["grades"].extend(grades)
    return d[cnp]["grades"]

d = {"25": {"last": "Ionescu", "first": "Ion", "grades": [9, 8]}}
print(add_grades("25", [10, 8], d))
`,
  hints: [
    "Which list method adds all the elements of another list?",
  ],
  explain: [
    "`extend` adds the elements one by one. `append` would add the whole list as a single element: `[9, 8, [10, 8]]`.",
    "`extend` returns `None`, so the list has to be returned on a separate line.",
  ],
  tests: [
    { name: "example", call: "(lambda d: (add_grades('1', [10, 8], d), d['1']['grades']))({'1': {'last': 'A', 'first': 'B', 'grades': [7]}})", value: "([7, 10, 8], [7, 10, 8])" },
    { name: "missing cnp", call: "add_grades('9', [10], {})", value: "None" },
    { name: "nothing to add", call: "add_grades('1', [], {'1': {'last': 'A', 'first': 'B', 'grades': [7]}})", value: "[7]" },
    { name: "the received list does not change", check: String.raw`L = [10, 8]
add_grades('1', L, {'1': {'last': 'A', 'first': 'B', 'grades': [7]}})
assert L == [10, 8], 'the parameter grades was changed'` },
  ] },
{ id: "lab6-2d", title: "Students: delete a student", lvl: 1, lesson: "l17", src: "Lab 6 · problem 2d", doc: "lab6", p: 2,
  task: [
    "Write a function `delete_student(cnp, d)` that deletes the student with this cnp from the dictionary `d`. If the cnp does not exist, nothing changes and there is no error. The function returns nothing.",
  ],
  starter: String.raw`def delete_student(cnp, d):
    # your code
    pass
`,
  solution: String.raw`def delete_student(cnp, d):
    d.pop(cnp, None)
`,
  hints: [
    "`del d[cnp]` raises an error for a missing key. Either test first, or use a method that accepts a default.",
  ],
  explain: [
    "`pop(key, None)` deletes the key if it exists and does nothing otherwise. The longer form is `if cnp in d: del d[cnp]`.",
  ],
  tests: [
    { name: "existing", check: String.raw`e = {'1': {'grades': [7]}, '2': {'grades': [9]}}
delete_student('1', e)
assert e == {'2': {'grades': [9]}}, 'student 1 must disappear'` },
    { name: "missing", check: String.raw`e = {'1': {'grades': [7]}}
delete_student('5', e)
assert e == {'1': {'grades': [7]}}, 'nothing should change'` },
    { name: "the last student", check: String.raw`e = {'1': {'grades': [7]}}
delete_student('1', e)
assert e == {}, 'the dictionary must be empty'` },
  ] },
{ id: "lab6-2e", title: "Students: sorted by average, written to a file", lvl: 2, lesson: "l17", src: "Lab 6 · problem 2e", doc: "lab6", p: 2,
  task: [
    "Write a function `ranking(d, name)`. From the dictionary `d` of part a) it builds a list of lists `[last name, first name, grades]`, sorted in **descending** order of the average and, for equal averages, alphabetically by last name. It writes each element of the list on its own line in the file `name`, as `print` would show it, and returns the list.",
    "Every student has at least one grade.",
  ],
  starter: String.raw`def ranking(d, name):
    # your code
    pass
`,
  solution: String.raw`def ranking(d, name):
    L = []
    for s in d.values():
        L.append([s["last"], s["first"], s["grades"]])
    L.sort(key=lambda s: (-sum(s[2]) / len(s[2]), s[0]))
    g = open(name, "w")
    for s in L:
        g.write(str(s) + "\n")
    g.close()
    return L
`,
  hints: [
    "`d.values()` gives the inner dictionaries. The cnp is not needed here.",
    "In the key, the average is `sum(s[2]) / len(s[2])`. How do you make it descending?",
    "`str(s)` gives the text that `print(s)` would show.",
  ],
  explain: [
    "The key has two parts: minus the average, then the last name. The minus reverses only the first criterion.",
    "`print(s, file=g)` is a shorter way to write a line in a file.",
  ],
  tests: [
    { name: "example", call: "ranking({'1': {'last': 'Ionescu', 'first': 'Ion', 'grades': [10, 8, 7, 8]}, '2': {'last': 'Marinica', 'first': 'Maria', 'grades': [9, 10, 8, 8, 8]}, '3': {'last': 'Petrescu', 'first': 'Petrica', 'grades': [8, 10, 4, 7]}}, 'elevi.out')", value: "[['Marinica', 'Maria', [9, 10, 8, 8, 8]], ['Ionescu', 'Ion', [10, 8, 7, 8]], ['Petrescu', 'Petrica', [8, 10, 4, 7]]]" },
    { name: "equal averages", call: "ranking({'1': {'last': 'Pop', 'first': 'A', 'grades': [9]}, '2': {'last': 'Dinu', 'first': 'B', 'grades': [8, 10]}}, 'x')", value: "[['Dinu', 'B', [8, 10]], ['Pop', 'A', [9]]]" },
    { name: "the file", check: String.raw`ranking({'1': {'last': 'Pop', 'first': 'A', 'grades': [5]}, '2': {'last': 'Dinu', 'first': 'B', 'grades': [8, 10]}}, 'elevi.out')
t = open('elevi.out').read().split('\n')
assert t[:2] == ["['Dinu', 'B', [8, 10]]", "['Pop', 'A', [5]]"], 'wrong content of elevi.out: ' + repr(t)` },
  ] },
{ id: "lab6-2f", title: "Students: random codes", lvl: 2, lesson: "l17", src: "Lab 6 · problem 2f", doc: "lab6", p: 2,
  task: [
    "Write a function `make_codes(d)` that adds to each student of the dictionary (cnp -> inner dictionary) a new key `\"code\"` with a random string of 6 characters: 3 letters followed by 3 digits. The function returns nothing.",
  ],
  starter: String.raw`import random
import string

def make_codes(d):
    # your code
    pass
`,
  solution: String.raw`import random
import string

def make_codes(d):
    for s in d.values():
        letters = random.choices(string.ascii_letters, k=3)
        digits = random.choices(string.digits, k=3)
        s["code"] = "".join(letters + digits)
`,
  hints: [
    "`random.choices(string.digits, k=3)` gives a list of 3 characters.",
    "Loop over `d.values()`. Each value is a dictionary, and you may add a key to it.",
  ],
  explain: [
    "You are not allowed to add keys to `d` while looping over it, but here the loop goes over `d` and the new key goes into the **inner** dictionaries. This is fine.",
    "This part shows why a tuple would be a bad choice for the student's data in part a): you could not add anything to it.",
    "The lab does not ask for distinct codes. To get them, keep a set of the used codes and repeat the draw while the code is already in it.",
  ],
  tests: [
    { name: "form of the code", check: String.raw`import re
e = {str(i): {'last': 'A', 'first': 'B', 'grades': [7]} for i in range(30)}
make_codes(e)
for s in e.values():
    assert 'code' in s, 'a student has no code'
    assert re.fullmatch('[A-Za-z]{3}[0-9]{3}', s['code']), 'wrong form: ' + repr(s['code'])` },
    { name: "the other data stays", check: String.raw`e = {'1': {'last': 'A', 'first': 'B', 'grades': [7]}}
make_codes(e)
assert e['1']['last'] == 'A' and e['1']['grades'] == [7] and len(e['1']) == 4, 'only the key code must be added'` },
    { name: "codes are random", check: String.raw`e = {str(i): {} for i in range(30)}
make_codes(e)
assert len({s['code'] for s in e.values()}) > 20, 'the codes repeat'` },
    { name: "no students", check: String.raw`e = {}
make_codes(e)
assert e == {}` },
  ] },
{ id: "lab7-4a", title: "Cinema: store the schedule", lvl: 2, lesson: "l17", src: "Lab 7 · problem 4a", doc: "lab7", p: 2,
  task: [
    "Each line of the file `cinema.in` has the form `cinema % movie % times`. The names can have several words; the times are of the form `hh:mm`, separated by a space. A pair cinema, movie appears on one line only.",
    "Write a function `read_program(name)` that returns the data as a dictionary cinema -> dictionary movie -> list of times (strings, in the order of the file).",
  ],
  files: { "cinema.in": String.raw`Cinema 1 % Minionii 2 % 12:30 18:30
Cinema 3 % Elfii cofetari % 10:30 12:30
Cinema 2 % Minionii 2 % 15:00 18:30 20:30
Cinema 1 % Elfii cofetari % 10:00 12:30
Cinema 2 % Gasca Animalutelor % 15:00 18:30 20:00
Cinema 4 % Minionii 2 % 16:00 18:30 20:30
Cinema 1 % Buna dimineata % 09:30
` },
  starter: String.raw`def read_program(name):
    p = {}
    # your code
    return p
`,
  solution: String.raw`def read_program(name):
    p = {}
    f = open(name)
    for line in f:
        cinema, movie, times = line.strip().split(" % ")
        if cinema not in p:
            p[cinema] = {}
        p[cinema][movie] = times.split()
    f.close()
    return p
`,
  hints: [
    "Split the line at `\" % \"`, with the spaces, so that the names stay clean.",
    "If the cinema is new, give it an empty dictionary first.",
  ],
  explain: [
    "Parts b) and c) ask \"at cinema c, movie f, which times?\". With two levels of dictionaries, `p[c][f]` answers at once.",
    "`p.setdefault(cinema, {})[movie] = times.split()` replaces the `if`.",
    "This was a real lab-test problem; this part was worth 2.5 points out of 5.",
  ],
  tests: [
    { name: "example", files: { "cinema.in": String.raw`Cinema 1 % Minionii 2 % 12:30 18:30
Cinema 3 % Elfii cofetari % 10:30 12:30
Cinema 2 % Minionii 2 % 15:00 18:30 20:30
Cinema 1 % Elfii cofetari % 10:00 12:30
Cinema 2 % Gasca Animalutelor % 15:00 18:30 20:00
Cinema 4 % Minionii 2 % 16:00 18:30 20:30
Cinema 1 % Buna dimineata % 09:30
` }, call: "read_program('cinema.in')", value: "{'Cinema 1': {'Minionii 2': ['12:30', '18:30'], 'Elfii cofetari': ['10:00', '12:30'], 'Buna dimineata': ['09:30']}, 'Cinema 3': {'Elfii cofetari': ['10:30', '12:30']}, 'Cinema 2': {'Minionii 2': ['15:00', '18:30', '20:30'], 'Gasca Animalutelor': ['15:00', '18:30', '20:00']}, 'Cinema 4': {'Minionii 2': ['16:00', '18:30', '20:30']}}" },
    { name: "one line", files: { "c.in": String.raw`Rex % Dune 2 % 21:00
` }, call: "read_program('c.in')", value: "{'Rex': {'Dune 2': ['21:00']}}" },
    { name: "no end of line at the end", files: { "c.in": String.raw`A % X % 10:00
A % Y % 11:00 12:00` }, call: "read_program('c.in')", value: "{'A': {'X': ['10:00'], 'Y': ['11:00', '12:00']}}" },
  ] },
{ id: "lab7-4b", title: "Cinema: delete screenings", lvl: 2, lesson: "l17", src: "Lab 7 · problem 4b", doc: "lab7", p: 2,
  task: [
    "Write a function `sterge_ore(p, cinema, film, ore)`. The structure `p` is the one from part a) and `ore` is a **set** of times. The function deletes from the schedule of the cinema the screenings of the movie at these times and returns the list of the movies still scheduled at that cinema, in the order of the structure. A movie with no times left is deleted from the cinema. If the cinema has no such movie, nothing changes.",
    "Then read from the keyboard, on three lines, a movie `f`, a cinema `c` and a time `o`. Call the function for them, print the returned list, then print the structure. The cinema `c` exists in the file.",
  ],
  files: { "cinema.in": String.raw`Cinema 1 % Minionii 2 % 12:30 18:30
Cinema 2 % Minionii 2 % 15:00 18:30
Cinema 1 % Buna dimineata % 09:30
` },
  stdin: "Buna dimineata\nCinema 1\n09:30\n",
  starter: String.raw`def read_program(name):
    p = {}
    f = open(name)
    for line in f:
        cinema, movie, times = line.strip().split(" % ")
        if cinema not in p:
            p[cinema] = {}
        p[cinema][movie] = times.split()
    f.close()
    return p

def sterge_ore(p, cinema, film, ore):
    # your code
    pass

p = read_program("cinema.in")
# your code
`,
  solution: String.raw`def read_program(name):
    p = {}
    f = open(name)
    for line in f:
        cinema, movie, times = line.strip().split(" % ")
        if cinema not in p:
            p[cinema] = {}
        p[cinema][movie] = times.split()
    f.close()
    return p

def sterge_ore(p, cinema, film, ore):
    movies = p[cinema]
    if film in movies:
        movies[film] = [t for t in movies[film] if t not in ore]
        if not movies[film]:
            del movies[film]
    return list(movies)

p = read_program("cinema.in")
f = input()
c = input()
o = input()
print(sterge_ore(p, c, f, {o}))
print(p)
`,
  hints: [
    "Keep the times that are **not** in `ore`, with a comprehension.",
    "After that, if the list is empty, delete the movie: `del p[cinema][film]`.",
    "The function wants a set, so for one time write `{o}`. Note that `set(o)` would split the string into characters.",
  ],
  explain: [
    "`movies` is another name for the inner dictionary, not a copy, so the changes are visible in `p`.",
    "`list(movies)` gives the keys, that is, the names of the movies.",
    "Deleting in the loop `for t in movies[film]: ... remove(t)` would skip elements. Building the list again avoids this.",
  ],
  tests: [
    { name: "the movie disappears", files: { "cinema.in": String.raw`Cinema 1 % Minionii 2 % 12:30 18:30
Cinema 2 % Minionii 2 % 15:00 18:30
Cinema 1 % Buna dimineata % 09:30
` }, stdin: String.raw`Buna dimineata
Cinema 1
09:30
`, stdout: String.raw`['Minionii 2']
{'Cinema 1': {'Minionii 2': ['12:30', '18:30']}, 'Cinema 2': {'Minionii 2': ['15:00', '18:30']}}` },
    { name: "one time deleted", files: { "cinema.in": String.raw`Cinema 1 % Minionii 2 % 12:30 18:30
Cinema 2 % Minionii 2 % 15:00 18:30
Cinema 1 % Buna dimineata % 09:30
` }, stdin: String.raw`Minionii 2
Cinema 2
18:30
`, stdout: String.raw`['Minionii 2']
{'Cinema 1': {'Minionii 2': ['12:30', '18:30'], 'Buna dimineata': ['09:30']}, 'Cinema 2': {'Minionii 2': ['15:00']}}` },
    { name: "movie not at this cinema", files: { "cinema.in": String.raw`Cinema 1 % Minionii 2 % 12:30 18:30
Cinema 2 % Minionii 2 % 15:00 18:30
Cinema 1 % Buna dimineata % 09:30
` }, stdin: String.raw`Buna dimineata
Cinema 2
09:30
`, stdout: String.raw`['Minionii 2']
{'Cinema 1': {'Minionii 2': ['12:30', '18:30'], 'Buna dimineata': ['09:30']}, 'Cinema 2': {'Minionii 2': ['15:00', '18:30']}}` },
    { name: "several times at once", files: { "cinema.in": String.raw`Cinema 1 % Minionii 2 % 12:30 18:30
Cinema 2 % Minionii 2 % 15:00 18:30
Cinema 1 % Buna dimineata % 09:30
` }, stdin: String.raw`x
Cinema 1
00:00
`, call: "sterge_ore({'A': {'X': ['10:00', '12:00', '14:00'], 'Y': ['10:00']}}, 'A', 'X', {'10:00', '12:00', '14:00', '20:00'})", value: "['Y']" },
  ] },
{ id: "lab7-4c", title: "Cinema: movies between two times", lvl: 3, lesson: "l17", src: "Lab 7 · problem 4c", doc: "lab7", p: 3,
  task: [
    "Write a function `cinema_film(p, *cinemas, ora_minima, ora_maxima)`. It receives the structure of part a), any number of cinema names (all of them exist) and two times `hh:mm`.",
    "It returns a list of tuples `(movie, cinema, times)` for the movies that start at one of these cinemas between the two times, both included. `times` is the ascending list of those times. A movie with no such time is left out.",
    "The list is sorted alphabetically by movie, then in descending order of the number of times. For a further tie, keep the order in which the cinemas were given.",
  ],
  files: { "cinema.in": String.raw`Cinema 1 % Minionii 2 % 12:30 18:30
Cinema 3 % Elfii cofetari % 10:30 12:30
Cinema 2 % Minionii 2 % 15:00 18:30 20:30
Cinema 1 % Elfii cofetari % 10:00 12:30
Cinema 2 % Gasca Animalutelor % 15:00 18:30 20:00
Cinema 4 % Minionii 2 % 16:00 18:30 20:30
Cinema 1 % Buna dimineata % 09:30
` },
  starter: String.raw`def read_program(name):
    p = {}
    f = open(name)
    for line in f:
        cinema, movie, times = line.strip().split(" % ")
        if cinema not in p:
            p[cinema] = {}
        p[cinema][movie] = times.split()
    f.close()
    return p

def cinema_film(p, *cinemas, ora_minima, ora_maxima):
    # your code
    pass
`,
  solution: String.raw`def read_program(name):
    p = {}
    f = open(name)
    for line in f:
        cinema, movie, times = line.strip().split(" % ")
        if cinema not in p:
            p[cinema] = {}
        p[cinema][movie] = times.split()
    f.close()
    return p

def cinema_film(p, *cinemas, ora_minima, ora_maxima):
    result = []
    for cinema in cinemas:
        for movie in p[cinema]:
            times = [t for t in p[cinema][movie] if ora_minima <= t <= ora_maxima]
            if times:
                result.append((movie, cinema, sorted(times)))
    result.sort(key=lambda t: (t[0], -len(t[2])))
    return result
`,
  hints: [
    "Times with two digits for the hour can be compared directly as strings.",
    "Two nested loops: over the received cinemas, then over the movies of that cinema.",
    "The sort key follows the statement: the movie, then minus the number of times.",
  ],
  explain: [
    "The two limits come after `*cinemas`, so the call must name them: `cinema_film(p, \"Cinema 1\", \"Cinema 2\", ora_minima=\"14:00\", ora_maxima=\"22:00\")`.",
    "The last tie rule needs no code: the sort is stable.",
    "Only the cinemas asked for are visited. This is what the choice of the structure in part a) brings.",
  ],
  tests: [
    { name: "example", files: { "cinema.in": String.raw`Cinema 1 % Minionii 2 % 12:30 18:30
Cinema 3 % Elfii cofetari % 10:30 12:30
Cinema 2 % Minionii 2 % 15:00 18:30 20:30
Cinema 1 % Elfii cofetari % 10:00 12:30
Cinema 2 % Gasca Animalutelor % 15:00 18:30 20:00
Cinema 4 % Minionii 2 % 16:00 18:30 20:30
Cinema 1 % Buna dimineata % 09:30
` }, call: "cinema_film(read_program('cinema.in'), 'Cinema 1', 'Cinema 2', ora_minima='14:00', ora_maxima='22:00')", value: "[('Gasca Animalutelor', 'Cinema 2', ['15:00', '18:30', '20:00']), ('Minionii 2', 'Cinema 2', ['15:00', '18:30', '20:30']), ('Minionii 2', 'Cinema 1', ['18:30'])]" },
    { name: "nothing in the interval", files: { "cinema.in": String.raw`Cinema 1 % Minionii 2 % 12:30 18:30
Cinema 3 % Elfii cofetari % 10:30 12:30
Cinema 2 % Minionii 2 % 15:00 18:30 20:30
Cinema 1 % Elfii cofetari % 10:00 12:30
Cinema 2 % Gasca Animalutelor % 15:00 18:30 20:00
Cinema 4 % Minionii 2 % 16:00 18:30 20:30
Cinema 1 % Buna dimineata % 09:30
` }, call: "cinema_film(read_program('cinema.in'), 'Cinema 3', ora_minima='20:00', ora_maxima='23:00')", value: "[]" },
    { name: "limits included, times sorted", call: "cinema_film({'A': {'X': ['20:00', '09:00', '12:00']}}, 'A', ora_minima='09:00', ora_maxima='12:00')", value: "[('X', 'A', ['09:00', '12:00'])]" },
    { name: "tie", call: "cinema_film({'A': {'X': ['10:00']}, 'B': {'X': ['11:00']}}, 'B', 'A', ora_minima='00:00', ora_maxima='23:59')", value: "[('X', 'B', ['11:00']), ('X', 'A', ['10:00'])]" },
  ] },
{ id: "n17-1", title: "Orders: add up repeated lines", lvl: 1, lesson: "l17",
  task: [
    "Each line of a file has the form `customer, product, quantity`, for example `Ana Pop, milk, 2`. The same customer can order the same product on several lines.",
    "Write a function `read_orders(name)` that returns a dictionary customer -> dictionary product -> **total** quantity.",
  ],
  files: { "orders.in": String.raw`Ana Pop, milk, 2
Dan Ionescu, bread, 1
Ana Pop, bread, 3
Ana Pop, milk, 5
` },
  starter: String.raw`def read_orders(name):
    d = {}
    # your code
    return d
`,
  solution: String.raw`def read_orders(name):
    d = {}
    f = open(name)
    for line in f:
        customer, product, q = line.strip().split(", ")
        if customer not in d:
            d[customer] = {}
        d[customer][product] = d[customer].get(product, 0) + int(q)
    f.close()
    return d
`,
  hints: [
    "Two levels of names: a dictionary of dictionaries.",
    "On the inner level you add up, so use the counting pattern with `get`, adding the quantity instead of 1.",
  ],
  explain: [
    "The outer level is the grouping pattern (create an empty dictionary for a new customer). The inner level is the counting pattern.",
    "A plain `d[customer][product] = int(q)` would keep only the last line of a repeated pair.",
  ],
  tests: [
    { name: "example", files: { "orders.in": String.raw`Ana Pop, milk, 2
Dan Ionescu, bread, 1
Ana Pop, bread, 3
Ana Pop, milk, 5
` }, call: "read_orders('orders.in')", value: "{'Ana Pop': {'milk': 7, 'bread': 3}, 'Dan Ionescu': {'bread': 1}}" },
    { name: "one line", files: { o: String.raw`X, y z, 10
` }, call: "read_orders('o')", value: "{'X': {'y z': 10}}" },
    { name: "empty file", files: { o: "" }, call: "read_orders('o')", value: "{}" },
  ] },
{ id: "n17-2", title: "Sections in a file", lvl: 2, lesson: "l17",
  task: [
    "A file has several sections. A section starts with a line `Class <name>`. Each next line, up to the next section, is a student of that class, in the form `name : grades`, with the grades separated by spaces. Names can have several words.",
    "Write a function `read_classes(name)` that returns a dictionary class -> dictionary student -> list of grades (integers).",
  ],
  files: { "school.in": String.raw`Class 9 A
Ana Pop : 10 9
Dan : 7
Class 9 B
Ion Ion : 8 8 10
` },
  starter: String.raw`def read_classes(name):
    d = {}
    # your code
    return d
`,
  solution: String.raw`def read_classes(name):
    d = {}
    f = open(name)
    for line in f:
        line = line.strip()
        if line.startswith("Class "):
            current = line[6:]
            d[current] = {}
        elif line:
            student, grades = line.split(" : ")
            d[current][student] = [int(x) for x in grades.split()]
    f.close()
    return d
`,
  hints: [
    "Keep the current class in a variable. A line that starts with `Class ` changes it.",
    "`line[6:]` is the text after `Class `.",
  ],
  explain: [
    "A line with a student does not say which class it belongs to, so the program must remember the last header it saw. The lab-test model (Smurf teams) has the same form.",
    "Testing `\" : \" in line` instead of `startswith` works too. It is even safer if a student could be called \"Class\".",
  ],
  tests: [
    { name: "example", files: { "school.in": String.raw`Class 9 A
Ana Pop : 10 9
Dan : 7
Class 9 B
Ion Ion : 8 8 10
` }, call: "read_classes('school.in')", value: "{'9 A': {'Ana Pop': [10, 9], 'Dan': [7]}, '9 B': {'Ion Ion': [8, 8, 10]}}" },
    { name: "a class without students", files: { s: String.raw`Class X
Class Y
Ana : 5
` }, call: "read_classes('s')", value: "{'X': {}, 'Y': {'Ana': [5]}}" },
    { name: "one section", files: { s: String.raw`Class 12
A B C : 1 2 3` }, call: "read_classes('s')", value: "{'12': {'A B C': [1, 2, 3]}}" },
  ] },
{ id: "n17-3", title: "Remove a product everywhere", lvl: 2, lesson: "l17",
  task: [
    "The dictionary `d` has the form customer -> dictionary product -> quantity.",
    "Write a function `remove_product(d, product)` that deletes the product from all the customers. A customer left with no products is deleted too. The function returns the alphabetically sorted list of the customers that were deleted.",
  ],
  starter: String.raw`def remove_product(d, product):
    # your code
    pass
`,
  solution: String.raw`def remove_product(d, product):
    gone = []
    for customer in list(d):
        d[customer].pop(product, None)
        if not d[customer]:
            del d[customer]
            gone.append(customer)
    return sorted(gone)
`,
  hints: [
    "You may not delete keys of `d` while looping over `d`. Loop over a copy of the keys: `list(d)`.",
    "`pop(product, None)` does not complain when the product is missing.",
  ],
  explain: [
    "`list(d)` makes a separate list of the keys before the loop starts, so deleting from `d` is safe. With `for customer in d` you would get `RuntimeError: dictionary changed size during iteration`.",
  ],
  tests: [
    { name: "example", call: "(lambda d: (remove_product(d, 'milk'), d))({'Ana': {'milk': 2}, 'Dan': {'milk': 1, 'bread': 4}, 'Ada': {'milk': 9}})", value: "(['Ada', 'Ana'], {'Dan': {'bread': 4}})" },
    { name: "product not found", call: "(lambda d: (remove_product(d, 'tea'), d))({'Ana': {'milk': 2}})", value: "([], {'Ana': {'milk': 2}})" },
    { name: "everybody disappears", call: "(lambda d: (remove_product(d, 'x'), d))({'B': {'x': 1}, 'A': {'x': 1}})", value: "(['A', 'B'], {})" },
  ] },
{ id: "n18-1", title: "Minimum, maximum and average", lvl: 1, lesson: "l18",
  task: [
    "Write a function `statistics(*nums)` that receives any number of numbers and returns a tuple `(minimum, maximum, average)`. If it receives no number, it returns `None`.",
  ],
  starter: String.raw`def statistics(*nums):
    # your code
    pass
`,
  solution: String.raw`def statistics(*nums):
    if not nums:
        return None
    return min(nums), max(nums), sum(nums) / len(nums)
`,
  hints: [
    "Inside the function, `nums` is a tuple. `min`, `max` and `sum` work on it.",
    "An empty tuple counts as false in an `if`.",
  ],
  explain: [
    "`return a, b, c` packs three values in one tuple. The caller can write `low, high, avg = statistics(3, 5, 10)`.",
    "Without the test, `min(())` raises `ValueError` when nothing is given.",
  ],
  tests: [
    { name: "example", call: "statistics(3, 5, 10)", value: "(3, 10, 6)" },
    { name: "one number", call: "statistics(4)", value: "(4, 4, 4)" },
    { name: "nothing", call: "statistics()", value: "None" },
    { name: "an unpacked list", call: "statistics(*[1, 2])", value: "(1, 2, 1.5)" },
  ] },
{ id: "n18-2", title: "The default list that remembers", lvl: 2, lesson: "l18",
  task: [
    "The function below should return the list `L` with `x` added at the end, or a **new** list `[x]` when `L` is not given. It has a bug: `add_item(1)` and then `add_item(2)` gives `[1, 2]` instead of `[2]`.",
    "Repair it. When a list is given, the function must still add to that list.",
  ],
  starter: String.raw`def add_item(x, L=[]):
    L.append(x)
    return L

print(add_item(1))
print(add_item(2))
`,
  solution: String.raw`def add_item(x, L=None):
    if L is None:
        L = []
    L.append(x)
    return L

print(add_item(1))
print(add_item(2))
`,
  hints: [
    "When is the default list created: at each call, or once, at `def`?",
    "Use `None` as default and create the list inside the function.",
  ],
  explain: [
    "The default value is computed once, when Python reads the `def`. All the calls without `L` then share the same list, which keeps growing.",
    "Test with `L is None`, not with `if not L`. An empty list given by the caller is also \"false\", and the function would then fill a new list instead of the caller's.",
  ],
  tests: [
    { name: "printed lines", stdout: String.raw`[1]
[2]` },
    { name: "a given list grows", check: String.raw`A = [5]
assert add_item(6, A) == [5, 6]
assert A == [5, 6], 'the given list must change'` },
    { name: "a given empty list", check: String.raw`A = []
add_item(6, A)
assert A == [6], 'an empty list given by the caller must be used'` },
    { name: "three calls", call: "(add_item(1), add_item(2), add_item(3))", value: "([1], [2], [3])" },
  ] },
{ id: "n18-3", title: "Delete values from the caller's list", lvl: 2, lesson: "l18",
  task: [
    "Write a function `remove_values(L, *values)` that deletes from the list `L` all the elements equal to one of the received values and returns how many elements it deleted. The list of the **caller** must change.",
  ],
  starter: String.raw`def remove_values(L, *values):
    # your code
    pass
`,
  solution: String.raw`def remove_values(L, *values):
    before = len(L)
    L[:] = [x for x in L if x not in values]
    return before - len(L)
`,
  hints: [
    "`L = [...]` inside the function creates a new list and the caller sees nothing.",
    "`L[:] = [...]` replaces the content of the same list.",
  ],
  explain: [
    "The slice assignment `L[:] = ...` puts new content in the old list object, so the caller's name still leads to it.",
    "The lab test often says \"modifies the list\". Then this line is what you need.",
    "Calling `L.remove(x)` in a loop over `L` skips elements, and each call is O(n).",
  ],
  tests: [
    { name: "example", call: "(lambda L: (remove_values(L, 0, 5), L))([0, 1, 5, 5, 2, 0])", value: "(4, [1, 2])" },
    { name: "nothing to delete", call: "(lambda L: (remove_values(L, 9), L))([1, 2])", value: "(0, [1, 2])" },
    { name: "no values given", call: "(lambda L: (remove_values(L), L))([1, 2])", value: "(0, [1, 2])" },
    { name: "everything disappears", call: "(lambda L: (remove_values(L, 7), L))([7, 7, 7])", value: "(3, [])" },
  ] },
{ id: "lab7-1a", title: "Read a list inside a function", lvl: 1, lesson: "l18", src: "Lab 7 · problem 1a", doc: "lab7", p: 1,
  task: [
    "Write a function `read_list()` with no parameters. It reads from the keyboard the number of elements n, then n integers, **one per line**, and returns the list. Then print the list returned by the function.",
  ],
  stdin: "3\n10\n-4\n7\n",
  starter: String.raw`def read_list():
    # your code
    pass

print(read_list())
`,
  solution: String.raw`def read_list():
    n = int(input())
    L = []
    for i in range(n):
        L.append(int(input()))
    return L

print(read_list())
`,
  hints: [
    "The function calls `input()` itself: once for n, then n times.",
    "Do not forget `return`.",
  ],
  explain: [
    "The parentheses are empty because all the data comes from the keyboard. The result leaves the function through `return`.",
    "Short form: `return [int(input()) for i in range(n)]`.",
  ],
  tests: [
    { name: "three numbers", stdin: String.raw`3
10
-4
7
`, stdout: "[10, -4, 7]" },
    { name: "empty list", stdin: String.raw`0
`, stdout: "[]" },
    { name: "one number", stdin: String.raw`1
5
`, stdout: "[5]" },
  ] },
{ id: "lab7-1b", title: "First element greater than x", lvl: 2, lesson: "l18", src: "Lab 7 · problem 1b", doc: "lab7", p: 1,
  task: [
    "Write a function `first_greater(s, x, i=None, j=None)` that returns the position **in s** of the first element greater than `x` among the elements of `s[i:j]`, or `-1` if there is none. If `i` or `j` is not given, it behaves as in a slice.",
    "`first_greater([1, 5, 2, 8], 4)` is `1`, `first_greater([1, 5, 2, 8], 4, 2)` is `3`, `first_greater([1, 5, 2, 8], 4, j=1)` is `-1`.",
  ],
  starter: String.raw`def first_greater(s, x, i=None, j=None):
    # your code
    pass
`,
  solution: String.raw`def first_greater(s, x, i=None, j=None):
    if i is None:
        i = 0
    if j is None:
        j = len(s)
    if i < 0:
        i = max(0, i + len(s))
    if j < 0:
        j += len(s)
    for k in range(i, min(j, len(s))):
        if s[k] > x:
            return k
    return -1
`,
  hints: [
    "Give the missing limits their usual values: 0 and `len(s)`.",
    "Slices also accept a j larger than the length, and negative limits, which count from the end.",
    "Loop over the positions, not over a copy of the slice.",
  ],
  explain: [
    "The answer must be a position in `s`, so the loop goes over the positions of `s`.",
    "`None` is a good default here because `len(s)` cannot be written in the header: `s` is not known there.",
    "The official solution returns `i + k` without treating a negative `i`, so there the result can be a negative number.",
    "Shorter: `for k in range(*slice(i, j).indices(len(s)))` lets Python compute the limits.",
  ],
  tests: [
    { name: "whole list", call: "first_greater([1, 5, 2, 8], 4)", value: "1" },
    { name: "from i", call: "first_greater([1, 5, 2, 8], 4, 2)", value: "3" },
    { name: "only j", call: "first_greater([1, 5, 2, 8], 4, j=1)", value: "-1" },
    { name: "j too large", call: "first_greater([1, 5, 2, 8], 7, 0, 100)", value: "3" },
    { name: "negative limits", call: "first_greater([9, 1, 9, 9], 5, -3, -1)", value: "2" },
    { name: "words", call: "first_greater([\"ana\", \"dan\", \"bob\"], \"bob\")", value: "1" },
  ] },
{ id: "lab7-1c", title: "Strictly decreasing?", lvl: 2, lesson: "l18", src: "Lab 7 · problem 1c", doc: "lab7", p: 1,
  task: [
    "Using useful calls of `first_greater` from part b), write a function `strictly_decreasing(s)` that returns `True` if each element is greater than the next one.",
    "Then read one line with integers and one line with words, separated by spaces, and print for each line `Yes` if it is strictly decreasing and `No` otherwise.",
  ],
  stdin: "9 5 1\npear apple fig\n",
  starter: String.raw`def first_greater(s, x, i=None, j=None):
    if i is None:
        i = 0
    if j is None:
        j = len(s)
    for k in range(i, j):
        if s[k] > x:
            return k
    return -1

def strictly_decreasing(s):
    # your code
    pass

# your code
`,
  solution: String.raw`def first_greater(s, x, i=None, j=None):
    if i is None:
        i = 0
    if j is None:
        j = len(s)
    for k in range(i, j):
        if s[k] > x:
            return k
    return -1

def strictly_decreasing(s):
    for k in range(len(s) - 1):
        if first_greater(s, s[k + 1], k, k + 1) == -1:
            return False
    return True

numbers = [int(x) for x in input().split()]
words = input().split()
print("Yes" if strictly_decreasing(numbers) else "No")
print("Yes" if strictly_decreasing(words) else "No")
`,
  hints: [
    "\"s[k] is greater than s[k+1]\" can be asked with a call that looks at one position only.",
    "The call `first_greater(s, s[k+1], k, k+1)` looks only at position k.",
    "The same function works for words, since `>` compares strings too.",
  ],
  explain: [
    "The call returns k if `s[k] > s[k+1]` and -1 otherwise. Equal neighbours also give -1, so \"strictly\" is respected. The total cost is O(n).",
    "Searching the whole rest of the list for an element greater than `s[k]` is also possible, but it is O(n²) and does not notice equal neighbours.",
  ],
  tests: [
    { name: "example", stdin: String.raw`9 5 1
pear apple fig
`, stdout: String.raw`Yes
No` },
    { name: "equal neighbours", stdin: String.raw`9 5 5
c b a
`, stdout: String.raw`No
Yes` },
    { name: "one element", stdin: String.raw`4
ana
`, stdout: String.raw`Yes
Yes` },
    { name: "increasing at the end", stdin: String.raw`5 4 6
b b
`, stdout: String.raw`No
No` },
  ] },
{ id: "lab7-2a", title: "Join the largest digits", lvl: 1, lesson: "l18", src: "Lab 7 · problem 2a", doc: "lab7", p: 1,
  task: [
    "Write a function `max_digits(*nums)` that receives at least one nonzero natural number and returns the **number** formed by joining the largest digit of each one.",
    "For 4251, 73, 8 and 133 the result is `5783`.",
  ],
  starter: String.raw`def max_digits(*nums):
    # your code
    pass
`,
  solution: String.raw`def max_digits(*nums):
    s = ""
    for n in nums:
        s += max(str(n))
    return int(s)
`,
  hints: [
    "`max` works on a string too: `max(\"4251\")` is `\"5\"`.",
    "Join the characters in a string and turn it into a number at the end.",
  ],
  explain: [
    "The digits compare in the right order as characters, so `max(str(n))` is the largest digit.",
    "Without strings: keep `r = r * 10 + largest`, with the largest digit found by `% 10` and `// 10`.",
  ],
  tests: [
    { name: "example", call: "max_digits(4251, 73, 8, 133)", value: "5783" },
    { name: "one number", call: "max_digits(907)", value: "9" },
    { name: "binary numbers", call: "max_digits(1001, 11, 100)", value: "111" },
  ] },
{ id: "lab7-2b", title: "Can they be binary numbers?", lvl: 2, lesson: "l18", src: "Lab 7 · problem 2b", doc: "lab7", p: 1,
  task: [
    "Using useful calls of `max_digits` from part a), write a function `all_binary(a, b, c)` that returns `True` if the three nonzero natural numbers can be read as numbers in base 2 (only the digits 0 and 1), and `False` otherwise. Do not look at the digits in any other way.",
  ],
  starter: String.raw`def max_digits(*nums):
    s = ""
    for n in nums:
        s += max(str(n))
    return int(s)

def all_binary(a, b, c):
    # your code
    pass
`,
  solution: String.raw`def max_digits(*nums):
    s = ""
    for n in nums:
        s += max(str(n))
    return int(s)

def all_binary(a, b, c):
    return max_digits(max_digits(a, b, c)) == 1
`,
  hints: [
    "A nonzero number is binary exactly when its largest digit is 1.",
    "What does `max_digits(a, b, c)` look like when all three are binary?",
    "Can you call the function on its own result?",
  ],
  explain: [
    "For three binary numbers the first call gives 111. In general the largest digit of that result is the largest digit of all three numbers, and it must be 1.",
    "`max_digits(a, b, c) == 111` is just as good, since a nonzero number has at least one nonzero digit.",
  ],
  tests: [
    { name: "example yes", call: "all_binary(1001, 11, 100)", value: "True" },
    { name: "example no", call: "all_binary(1001, 17, 100)", value: "False" },
    { name: "digit 2 in the last", call: "all_binary(1, 1, 2)", value: "False" },
    { name: "smallest", call: "all_binary(1, 1, 1)", value: "True" },
  ] },
{ id: "lab7-3", title: "Search a word in several files", lvl: 2, lesson: "l18", src: "Lab 7 · problem 3", doc: "lab7", p: 1,
  task: [
    "Write a function `search_word(word, out_name, *in_names)`. For each input file it writes one line in the file `out_name`: the name of the file, then the numbers of the lines on which the word appears (counted from 1), separated by spaces. If the word is not in the file, the line is `<file name> does not contain the word`.",
    "Capital and small letters are the same. Only **whole words** count: the words are separated by anything that is not a letter. A line number is written once, even if the word is twice on that line.",
  ],
  files: { "garden.txt": String.raw`Flower of spring
no rose, no tulip
The flower-bed is red.
FLOWER! flower!
`, "field.txt": String.raw`sunflowers everywhere
grass
` },
  starter: String.raw`def search_word(word, out_name, *in_names):
    # your code
    pass

search_word("flower", "rez.txt", "garden.txt", "field.txt")
`,
  solution: String.raw`def search_word(word, out_name, *in_names):
    word = word.lower()
    g = open(out_name, "w")
    for name in in_names:
        found = []
        f = open(name)
        number = 0
        for line in f:
            number += 1
            clean = ""
            for c in line.lower():
                clean += c if c.isalpha() else " "
            if word in clean.split():
                found.append(str(number))
        f.close()
        if found:
            g.write(name + " " + " ".join(found) + "\n")
        else:
            g.write(name + " does not contain the word\n")
    g.close()

search_word("flower", "rez.txt", "garden.txt", "field.txt")
`,
  hints: [
    "Loop over the names; inside, loop over the lines and count them. `enumerate(f, 1)` counts for you.",
    "Replace every character that is not a letter with a space, then `split()` gives clean words.",
    "`word in list_of_words` finds whole words. `word in line` would also accept `sunflowers`.",
  ],
  explain: [
    "`*in_names` collects all the names after the first two arguments.",
    "The numbers are kept as strings, so that `join` can put them together.",
    "The output file is opened once, before the loop. If you open it with `\"w\"` inside the loop, each file erases the result of the one before.",
  ],
  tests: [
    { name: "example", files: { "garden.txt": String.raw`Flower of spring
no rose, no tulip
The flower-bed is red.
FLOWER! flower!
`, "field.txt": String.raw`sunflowers everywhere
grass
` }, outFiles: { "rez.txt": String.raw`garden.txt 1 3 4
field.txt does not contain the word
` } },
    { name: "one file, another word", files: { "garden.txt": String.raw`Flower of spring
no rose, no tulip
The flower-bed is red.
FLOWER! flower!
`, "field.txt": String.raw`sunflowers everywhere
grass
`, "a.txt": String.raw`x
Rose rose

rose.
` }, check: String.raw`search_word('ROSE', 'o.txt', 'a.txt')
assert open('o.txt').read().strip() == 'a.txt 2 4', 'got ' + repr(open('o.txt').read())` },
    { name: "three files", files: { "garden.txt": String.raw`Flower of spring
no rose, no tulip
The flower-bed is red.
FLOWER! flower!
`, "field.txt": String.raw`sunflowers everywhere
grass
`, a: String.raw`da
`, b: String.raw`nu
`, c: String.raw`nu,da
` }, check: String.raw`search_word('da', 'o.txt', 'a', 'b', 'c')
assert open('o.txt').read().strip() == 'a 1\nb does not contain the word\nc 1', 'got ' + repr(open('o.txt').read())` },
  ] },
{ id: "lab7-5d", title: "How many numbers have at least c digits?", lvl: 1, lesson: "l18", src: "Lab 7 · modules", doc: "lab7", p: 3,
  task: [
    "Write a function `count_long(c, *nums)` that returns how many of the natural numbers received have at least `c` digits. Use the function `digit_count`, which is given.",
    "For c = 2 and the numbers 15, 19, 178, 2856 the result is `4`.",
  ],
  starter: String.raw`def digit_count(n):
    if n < 10:
        return 1
    return 1 + digit_count(n // 10)

def count_long(c, *nums):
    # your code
    pass
`,
  solution: String.raw`def digit_count(n):
    if n < 10:
        return 1
    return 1 + digit_count(n // 10)

def count_long(c, *nums):
    k = 0
    for n in nums:
        if digit_count(n) >= c:
            k += 1
    return k
`,
  hints: [
    "c is the first parameter, so it takes the first argument. The rest go to `nums`.",
  ],
  explain: [
    "The lab puts the recursive functions in a file `algoritmi_elementari.py` and imports them: `from algoritmi_elementari import digit_count`. The rest of the program is the same.",
    "If the header were `count_long(*nums, c)`, the call would have to name it: `count_long(15, 19, c=2)`.",
  ],
  tests: [
    { name: "example", call: "count_long(2, 15, 19, 178, 2856)", value: "4" },
    { name: "three digits", call: "count_long(3, 15, 19, 178, 2856)", value: "2" },
    { name: "no numbers", call: "count_long(1)", value: "0" },
    { name: "zero has one digit", call: "count_long(1, 0, 5)", value: "2" },
  ] },
{ id: "s4-1a", title: "The triangular matrix", lvl: 2, lesson: "l18", src: "Seminar 4 · problem 1a", doc: "s4", p: 1,
  task: [
    "Write a function `matrix(n)`, n ≥ 1, that returns a triangular matrix as a list of n lists, the i-th list having i elements:",
    "- the first column is 1, 2, ..., n;",
    "- the last row is n, n-1, ..., 2, 1;",
    "- each other element is the sum of its neighbours to the west, south and south-west.",
    "For n = 4 the result is `[[1], [2, 15], [3, 10, 15], [4, 3, 2, 1]]`.",
  ],
  starter: String.raw`def matrix(n):
    # your code
    pass
`,
  solution: String.raw`def matrix(n):
    M = [[i] + [0] * (i - 1) for i in range(1, n)]
    M.append(list(range(n, 0, -1)))
    for i in range(n - 2, 0, -1):
        for j in range(1, i + 1):
            M[i][j] = M[i][j-1] + M[i+1][j-1] + M[i+1][j]
    return M
`,
  hints: [
    "Build the rows first: the first element, then zeros. The last row is known completely.",
    "An element needs the row **below** it. In which order must the rows be filled?",
    "West is `M[i][j-1]`, south `M[i+1][j]`, south-west `M[i+1][j-1]`.",
  ],
  explain: [
    "The rows are filled from the one before last up to the second, each from left to right, so the three neighbours are always ready.",
    "There are n(n+1)/2 elements, so the cost is O(n²).",
  ],
  tests: [
    { name: "n = 4", call: "matrix(4)", value: "[[1], [2, 15], [3, 10, 15], [4, 3, 2, 1]]" },
    { name: "n = 1", call: "matrix(1)", value: "[[1]]" },
    { name: "n = 2", call: "matrix(2)", value: "[[1], [2, 1]]" },
    { name: "n = 3", call: "matrix(3)", value: "[[1], [2, 7], [3, 2, 1]]" },
  ] },
{ id: "s4-1b", title: "Print a triangular matrix aligned", lvl: 2, lesson: "l18", src: "Seminar 4 · problem 1b", doc: "s4", p: 1,
  task: [
    "Write a function `display(M)` that prints a triangular matrix (list of lists of natural numbers), one row per line. Every number is aligned to the right on the width of the longest number in the matrix, and the numbers are separated by one space.",
  ],
  starter: String.raw`def display(M):
    # your code
    pass

display([[1], [2, 15], [3, 10, 15], [4, 3, 2, 1]])
`,
  solution: String.raw`def display(M):
    width = len(str(max(max(row) for row in M)))
    for row in M:
        print(*[str(x).rjust(width) for x in row])

display([[1], [2, 15], [3, 10, 15], [4, 3, 2, 1]])
`,
  hints: [
    "The longest number is the largest one, because all are natural.",
    "`str(x).rjust(w)` adds spaces on the left up to w characters.",
  ],
  explain: [
    "The width is computed once, from the maximum of the matrix. This answers the question in the seminar: only one number is turned into a string, not one for each row.",
    "With an f-string: `f\"{x:{width}}\"`. Numbers are aligned to the right by default.",
  ],
  tests: [
    { name: "example", stdout: String.raw` 1
 2 15
 3 10 15
 4  3  2  1` },
    { name: "one digit", check: String.raw`import io, contextlib
b = io.StringIO()
with contextlib.redirect_stdout(b):
    display([[1], [2, 1]])
L = [x.rstrip() for x in b.getvalue().split('\n') if x.strip()]
assert L == ['1', '2 1'], 'got ' + repr(L)` },
    { name: "three digits", check: String.raw`import io, contextlib
b = io.StringIO()
with contextlib.redirect_stdout(b):
    display([[7], [100, 25]])
L = [x.rstrip() for x in b.getvalue().split('\n') if x.strip()]
assert L == ['  7', '100  25'], 'got ' + repr(L)` },
  ] },
{ id: "s4-p1", title: "The square matrix of sums", lvl: 2, lesson: "l18", src: "Seminar 4 · proposed 1", doc: "s4", p: 7,
  task: [
    "Write a function `square(n)`, n ≥ 1, that returns a matrix with n rows and n columns (a list of lists), in which the last row and the last column contain only 1, and each other element is the sum of its neighbours to the east and to the south.",
  ],
  starter: String.raw`def square(n):
    # your code
    pass
`,
  solution: String.raw`def square(n):
    M = [[1] * n for i in range(n)]
    for i in range(n - 2, -1, -1):
        for j in range(n - 2, -1, -1):
            M[i][j] = M[i][j+1] + M[i+1][j]
    return M
`,
  hints: [
    "Start with a matrix full of 1. The last row and column are then ready.",
    "Fill from the bottom right corner towards the top left one.",
  ],
  explain: [
    "Both neighbours, east and south, are computed before the element, because i and j go down.",
    "`[[1] * n] * n` would be a mistake: all the rows would be the same list.",
    "In the seminar's figure for n = 4 the element in the top left corner is 10. By the rule it is 10 + 10 = 20.",
  ],
  tests: [
    { name: "n = 4", call: "square(4)", value: "[[20, 10, 4, 1], [10, 6, 3, 1], [4, 3, 2, 1], [1, 1, 1, 1]]" },
    { name: "n = 1", call: "square(1)", value: "[[1]]" },
    { name: "n = 2", call: "square(2)", value: "[[2, 1], [1, 1]]" },
  ] },
{ id: "s4-2a", title: "The lists that contain x", lvl: 1, lesson: "l18", src: "Seminar 4 · problem 2 (function)", doc: "s4", p: 2,
  task: [
    "Write a function `search(x, *lists)` that returns a list with those of the received lists that contain the value `x`, in the order received.",
  ],
  starter: String.raw`def search(x, *lists):
    # your code
    pass
`,
  solution: String.raw`def search(x, *lists):
    res = []
    for L in lists:
        if x in L:
            res.append(L)
    return res
`,
  hints: [
    "`lists` is a tuple whose elements are lists.",
  ],
  explain: [
    "`x` comes before the star, so it takes the first argument.",
    "As a comprehension: `return [L for L in lists if x in L]`.",
  ],
  tests: [
    { name: "example", call: "search(7, [5, 1, 7, 3, 7], [2, 3], [-3, 7, 1])", value: "[[5, 1, 7, 3, 7], [-3, 7, 1]]" },
    { name: "nowhere", call: "search(9, [1], [2, 3])", value: "[]" },
    { name: "no lists", call: "search(1)", value: "[]" },
  ] },
{ id: "s4-3a", title: "Students: add the final status", lvl: 2, lesson: "l18", src: "Seminar 4 · problem 3a", doc: "s4", p: 3,
  task: [
    "A student is a tuple `(name, group, credits)`, where `credits` is a tuple with the credits obtained at the exams. A student has **passed** if no value is 0 and the sum is at least `minc`.",
    "Write a function `academic_status(ls, minc)` that changes the list `ls`: each tuple gets a fourth element, `True` if the student passed and `False` if not. The function returns nothing.",
  ],
  starter: String.raw`def academic_status(ls, minc):
    # your code
    pass
`,
  solution: String.raw`def academic_status(ls, minc):
    for i in range(len(ls)):
        credits = ls[i][2]
        passed = 0 not in credits and sum(credits) >= minc
        ls[i] += (passed,)
`,
  hints: [
    "Tuples cannot be changed. Build a longer tuple and put it back at the same position.",
    "A tuple with one element needs a comma: `(passed,)`.",
    "With `for s in ls: s += ...` the list does not change. Why?",
  ],
  explain: [
    "`ls[i] += (passed,)` means `ls[i] = ls[i] + (passed,)`: a new tuple takes the place of the old one in the list.",
    "In a loop `for s in ls`, the name `s` would get the new tuple and the list would keep the old one. The seminar shows this wrong version.",
  ],
  tests: [
    { name: "example", call: "(lambda L: (academic_status(L, 15), L)[1])([('Popescu Ion', 135, (5, 7, 3, 0, 4)), ('Popa Anca', 131, (5, 7, 3)), ('Ionescu Clara', 131, (5, 5, 3))])", value: "[('Popescu Ion', 135, (5, 7, 3, 0, 4), False), ('Popa Anca', 131, (5, 7, 3), True), ('Ionescu Clara', 131, (5, 5, 3), False)]" },
    { name: "exactly the minimum", call: "(lambda L: (academic_status(L, 10), L)[1])([('A', 1, (5, 5))])", value: "[('A', 1, (5, 5), True)]" },
    { name: "empty list", call: "(lambda L: (academic_status(L, 10), L)[1])([])", value: "[]" },
  ] },
{ id: "s4-p3a", title: "Books: cheaper if older than 2000", lvl: 2, lesson: "l18", src: "Seminar 4 · proposed 3a", doc: "s4", p: 8,
  task: [
    "A book is a tuple `(title, authors, year, price)`, where `authors` is a list of strings. Write a function `reduce_prices(books)` that reduces by 20% the price of the books published before the year 2000, in the list received. The new prices are rounded to two decimals. The function returns nothing.",
  ],
  starter: String.raw`def reduce_prices(books):
    # your code
    pass
`,
  solution: String.raw`def reduce_prices(books):
    for i in range(len(books)):
        title, authors, year, price = books[i]
        if year < 2000:
            books[i] = (title, authors, year, round(price * 0.8, 2))
`,
  hints: [
    "Reduced by 20% means 80% of the price: multiply by 0.8.",
    "The books are tuples, so build a new one and put it back at position i.",
  ],
  explain: [
    "Unpacking gives names to the four parts, which is clearer than `books[i][3]`.",
    "If the books were lists, `book[3] = ...` inside `for book in books` would be enough, since the list object itself changes.",
  ],
  tests: [
    { name: "one old, one new", call: "(lambda L: (reduce_prices(L), L)[1])([('Ion', ['Liviu Rebreanu'], 1920, 50), ('New', ['A B', 'C D'], 2010, 50)])", value: "[('Ion', ['Liviu Rebreanu'], 1920, 40.0), ('New', ['A B', 'C D'], 2010, 50)]" },
    { name: "the year 2000 is not reduced", call: "(lambda L: (reduce_prices(L), L)[1])([('X', ['A B'], 2000, 10), ('Y', ['A B'], 1999, 19.99)])", value: "[('X', ['A B'], 2000, 10), ('Y', ['A B'], 1999, 15.99)]" },
    { name: "no books", call: "(lambda L: (reduce_prices(L), L)[1])([])", value: "[]" },
  ] },
{ id: "s4-p4a", title: "Strings of length n (function)", lvl: 1, lesson: "l18", src: "Seminar 4 · proposed 4 (function)", doc: "s4", p: 8,
  task: [
    "Write a function `of_length(n, *strings)` that returns the list of the received strings that have length `n`, in the order received.",
  ],
  starter: String.raw`def of_length(n, *strings):
    # your code
    pass
`,
  solution: String.raw`def of_length(n, *strings):
    res = []
    for s in strings:
        if len(s) == n:
            res.append(s)
    return res
`,
  hints: [
    "The same shape as \"the lists that contain x\".",
  ],
  explain: [
    "With a comprehension: `return [s for s in strings if len(s) == n]`.",
  ],
  tests: [
    { name: "example", call: "of_length(3, \"ana\", \"are\", \"mere\", \"si\", \"pere\")", value: "[\"ana\", \"are\"]" },
    { name: "none", call: "of_length(9, \"ana\")", value: "[]" },
    { name: "no strings", call: "of_length(1)", value: "[]" },
  ] },
{ id: "lab6-1a", title: "Sort numbers as if they were strings", lvl: 1, lesson: "l19", src: "Lab 6 · problem 1a", doc: "lab6", p: 1,
  task: [
    "Write a function `solve(v)` that returns the list of natural numbers `v` sorted as the numbers would be sorted if they were strings. Use a lambda.",
    "For `[11, 45, 20, 810, 179, 81, 1000]` the result is `[1000, 11, 179, 20, 45, 81, 810]`.",
  ],
  starter: String.raw`def solve(v):
    # your code
    pass

print(solve([11, 45, 20, 810, 179, 81, 1000]))
`,
  solution: String.raw`def solve(v):
    return sorted(v, key=lambda x: str(x))

print(solve([11, 45, 20, 810, 179, 81, 1000]))
`,
  hints: [
    "The key of a number is its text.",
  ],
  explain: [
    "Strings are compared character by character, so `\"1000\" < \"11\"` because `\"0\" < \"1\"` at the second position.",
    "`key=str` is enough: `str` is already a function with one parameter.",
  ],
  tests: [
    { name: "example", call: "solve([11, 45, 20, 810, 179, 81, 1000])", value: "[1000, 11, 179, 20, 45, 81, 810]" },
    { name: "a prefix comes first", call: "solve([100, 10, 1])", value: "[1, 10, 100]" },
    { name: "empty", call: "solve([])", value: "[]" },
  ] },
{ id: "lab6-1b", title: "Compare from the last digit", lvl: 1, lesson: "l19", src: "Lab 6 · problem 1b", doc: "lab6", p: 1,
  task: [
    "Write a function `solve(v)` that returns the list of natural numbers `v` sorted by the last digit, then by the one before it, and so on, as if the numbers were strings written backwards.",
  ],
  starter: String.raw`def solve(v):
    # your code
    pass

print(solve([11, 45, 20, 810, 179, 81, 1000]))
`,
  solution: String.raw`def solve(v):
    return sorted(v, key=lambda x: str(x)[::-1])

print(solve([11, 45, 20, 810, 179, 81, 1000]))
`,
  hints: [
    "`s[::-1]` is the string `s` reversed.",
  ],
  explain: [
    "The keys are `\"11\"`, `\"54\"`, `\"02\"`, `\"018\"`, `\"971\"`, `\"18\"`, `\"0001\"`. They must stay strings: `int(\"0001\")` would lose the zeros.",
  ],
  tests: [
    { name: "example", call: "solve([11, 45, 20, 810, 179, 81, 1000])", value: "[1000, 810, 20, 11, 81, 45, 179]" },
    { name: "last digits differ", call: "solve([19, 28, 37])", value: "[37, 28, 19]" },
    { name: "the shorter first", call: "solve([21, 1, 321])", value: "[1, 21, 321]" },
  ] },
{ id: "lab6-1c", title: "Longest numbers first", lvl: 1, lesson: "l19", src: "Lab 6 · problem 1c", doc: "lab6", p: 1,
  task: [
    "Write a function `solve(v)` that returns the list of natural numbers `v` sorted in **descending** order of the number of digits. Numbers with the same number of digits keep their order from `v`.",
  ],
  starter: String.raw`def solve(v):
    # your code
    pass

print(solve([11, 45, 20, 810, 179, 81, 1000]))
`,
  solution: String.raw`def solve(v):
    return sorted(v, key=lambda x: len(str(x)), reverse=True)

print(solve([11, 45, 20, 810, 179, 81, 1000]))
`,
  hints: [
    "The number of digits is the length of the text.",
    "Either `reverse=True` or a minus in the key.",
  ],
  explain: [
    "`reverse=True` keeps equal elements in their original order, so it gives the same result as `key=lambda x: -len(str(x))`.",
  ],
  tests: [
    { name: "example", call: "solve([11, 45, 20, 810, 179, 81, 1000])", value: "[1000, 810, 179, 11, 45, 20, 81]" },
    { name: "ties keep their order", call: "solve([3, 1, 2])", value: "[3, 1, 2]" },
    { name: "two lengths", call: "solve([5, 10, 4, 99])", value: "[10, 99, 5, 4]" },
  ] },
{ id: "lab6-1d", title: "Sort by the number of distinct digits", lvl: 1, lesson: "l19", src: "Lab 6 · problem 1d", doc: "lab6", p: 1,
  task: [
    "Write a function `solve(v)` that returns the list of natural numbers `v` sorted in ascending order of the number of **distinct** digits. For equal numbers, the order from `v` is kept.",
  ],
  starter: String.raw`def solve(v):
    # your code
    pass

print(solve([11, 45, 20, 810, 179, 81, 1000]))
`,
  solution: String.raw`def solve(v):
    return sorted(v, key=lambda x: len(set(str(x))))

print(solve([11, 45, 20, 810, 179, 81, 1000]))
`,
  hints: [
    "Which collection drops duplicates?",
  ],
  explain: [
    "`set(\"1000\")` has two elements, `\"1\"` and `\"0\"`. The key is the size of the set.",
  ],
  tests: [
    { name: "example", call: "solve([11, 45, 20, 810, 179, 81, 1000])", value: "[11, 45, 20, 81, 1000, 810, 179]" },
    { name: "large but simple", call: "solve([12, 7777777, 123])", value: "[7777777, 12, 123]" },
    { name: "one element", call: "solve([0])", value: "[0]" },
  ] },
{ id: "lab6-1e", title: "By length, then descending by value", lvl: 1, lesson: "l19", src: "Lab 6 · problem 1e", doc: "lab6", p: 1,
  task: [
    "Write a function `solve(v)` that returns the list of natural numbers `v` sorted in ascending order of the number of digits and, for the same number of digits, in **descending** order of the value.",
  ],
  starter: String.raw`def solve(v):
    # your code
    pass

print(solve([11, 45, 20, 810, 179, 81, 1000]))
`,
  solution: String.raw`def solve(v):
    return sorted(v, key=lambda x: (len(str(x)), -x))

print(solve([11, 45, 20, 810, 179, 81, 1000]))
`,
  hints: [
    "Two criteria: the key is a tuple.",
    "`reverse=True` would turn both criteria around. How do you reverse only one?",
  ],
  explain: [
    "Tuples are compared from left to right: first the length, then `-x`. A larger x has a smaller `-x`, so it comes first.",
  ],
  tests: [
    { name: "example", call: "solve([11, 45, 20, 810, 179, 81, 1000])", value: "[81, 45, 20, 11, 810, 179, 1000]" },
    { name: "one length", call: "solve([1, 2, 3])", value: "[3, 2, 1]" },
    { name: "mixed", call: "solve([100, 9, 10, 5, 99])", value: "[9, 5, 99, 10, 100]" },
  ] },
{ id: "lab6-1f", title: "Odd ascending, then even descending", lvl: 2, lesson: "l19", src: "Lab 6 · problem 1f", doc: "lab6", p: 1,
  task: [
    "Write a function `solve(v)` that returns the list of natural numbers `v` with the odd numbers first, in ascending order, followed by the even numbers in descending order. Use a single call of `sorted`.",
  ],
  starter: String.raw`def solve(v):
    # your code
    pass

print(solve([5, 2, 9, 8, 3, 10, 7, 4]))
`,
  solution: String.raw`def solve(v):
    return sorted(v, key=lambda x: (0, x) if x % 2 == 1 else (1, -x))

print(solve([5, 2, 9, 8, 3, 10, 7, 4]))
`,
  hints: [
    "The first part of the key says which group comes first: 0 for odd, 1 for even.",
    "The second part is `x` in one group and `-x` in the other.",
  ],
  explain: [
    "All the keys that begin with 0 come before those that begin with 1. Inside a group the second part decides.",
    "Two sorted lists joined with `+` also work, but the key with cases is the idea to learn.",
  ],
  tests: [
    { name: "example", call: "solve([5, 2, 9, 8, 3, 10, 7, 4])", value: "[3, 5, 7, 9, 10, 8, 4, 2]" },
    { name: "the list of the lab", call: "solve([11, 45, 20, 810, 179, 81, 1000])", value: "[11, 45, 81, 179, 1000, 810, 20]" },
    { name: "only even", call: "solve([2, 0, 4])", value: "[4, 2, 0]" },
  ] },
{ id: "lab6-1g", title: "Words sorted by length", lvl: 1, lesson: "l19", src: "Lab 6 · problem 1g", doc: "lab6", p: 1,
  task: [
    "Read a sentence with words separated by spaces. Print a new sentence made of its words with at least 2 letters, in descending order of length, separated by one space. Words of equal length keep their order.",
  ],
  stdin: "ana has 3 good apples and a pear\n",
  starter: String.raw`sentence = input()
# your code
`,
  solution: String.raw`sentence = input()
words = [w for w in sentence.split() if len(w) >= 2]
words.sort(key=len, reverse=True)
print(" ".join(words))
`,
  hints: [
    "First keep the words you need, then sort them.",
    "`key=len` compares the lengths.",
  ],
  explain: [
    "`len` has one parameter and returns a number, so it can be the key directly, without a lambda.",
  ],
  tests: [
    { name: "example", stdin: String.raw`ana has 3 good apples and a pear
`, stdout: "apples good pear ana has and" },
    { name: "all of the same length", stdin: String.raw`da nu ei
`, stdout: "da nu ei" },
    { name: "one long word", stdin: String.raw`a programming b
`, stdout: "programming" },
  ] },
{ id: "lab6-1h", title: "By the sum of the digits", lvl: 2, lesson: "l19", src: "Lab 6 · problem 1h", doc: "lab6", p: 1,
  task: [
    "Read a line with natural numbers separated by spaces. Print the list of these numbers sorted in ascending order of the sum of their digits and, for equal sums, in descending order of the value.",
    "For `11 45 20 810 179 81 1000` print `[1000, 20, 11, 810, 81, 45, 179]`.",
  ],
  stdin: "11 45 20 810 179 81 1000\n",
  starter: String.raw`v = [int(x) for x in input().split()]
# your code
`,
  solution: String.raw`def digit_sum(n):
    return sum(int(c) for c in str(n))

v = [int(x) for x in input().split()]
print(sorted(v, key=lambda x: (digit_sum(x), -x)))
`,
  hints: [
    "Write a small function for the sum of the digits.",
    "The key is the pair (sum, minus value).",
  ],
  explain: [
    "A lambda can call your own functions, which keeps the key readable.",
  ],
  tests: [
    { name: "example", stdin: String.raw`11 45 20 810 179 81 1000
`, stdout: "[1000, 20, 11, 810, 81, 45, 179]" },
    { name: "equal sums", stdin: String.raw`3 12 21 30
`, stdout: "[30, 21, 12, 3]" },
    { name: "one number", stdin: String.raw`7
`, stdout: "[7]" },
  ] },
{ id: "s4-3b", title: "Students: four sorting criteria", lvl: 2, lesson: "l19", src: "Seminar 4 · problem 3b", doc: "s4", p: 3,
  task: [
    "A student is a tuple `(name, group, credits, passed)`, where `credits` is a tuple of numbers and `passed` is `True` or `False`.",
    "Write four key functions, each with one parameter (a student), to be used as `L.sort(key=criterion_1)` and so on:",
    "- `criterion_1`: ascending by group, then alphabetically by name;",
    "- `criterion_2`: first the students who passed, then the others; in each category alphabetically;",
    "- `criterion_3`: descending by the sum of the credits, then ascending by group, then alphabetically;",
    "- `criterion_4`: ascending by group; in a group first those who passed; then descending by the sum of the credits; then alphabetically.",
  ],
  starter: String.raw`def criterion_1(t):
    pass

def criterion_2(t):
    pass

def criterion_3(t):
    pass

def criterion_4(t):
    pass
`,
  solution: String.raw`def criterion_1(t):
    return t[1], t[0]

def criterion_2(t):
    return not t[3], t[0]

def criterion_3(t):
    return -sum(t[2]), t[1], t[0]

def criterion_4(t):
    return t[1], not t[3], -sum(t[2]), t[0]
`,
  hints: [
    "Return a tuple with the criteria in the order of the sentence.",
    "`False` is smaller than `True`. What must the key be so that `True` comes first?",
  ],
  explain: [
    "`not t[3]` is `False` (0) for those who passed, so they come first. The seminar writes `-t[3]`, which gives -1 and 0 and has the same effect.",
    "Only numbers can take a minus sign. The names are always ascending here, so this is not a problem.",
  ],
  tests: [
    { name: "criterion 1", call: "[(t[0], t[1]) for t in sorted([('Popescu Ion', 135, (5, 7, 3, 0, 4), False), ('Popa Anca', 131, (5, 7, 3), True), ('Mihai Ana', 135, (7, 3, 3, 2, 4), True), ('Mihai Ana', 132, (7, 0, 3, 0), False), ('Ionescu Clara', 131, (5, 5, 3), False), ('Bobescu Iulia', 135, (5, 5, 5, 3, 3), True)], key=criterion_1)]", value: "[('Ionescu Clara', 131), ('Popa Anca', 131), ('Mihai Ana', 132), ('Bobescu Iulia', 135), ('Mihai Ana', 135), ('Popescu Ion', 135)]" },
    { name: "criterion 2", call: "[(t[0], t[1]) for t in sorted([('Popescu Ion', 135, (5, 7, 3, 0, 4), False), ('Popa Anca', 131, (5, 7, 3), True), ('Mihai Ana', 135, (7, 3, 3, 2, 4), True), ('Mihai Ana', 132, (7, 0, 3, 0), False), ('Ionescu Clara', 131, (5, 5, 3), False), ('Bobescu Iulia', 135, (5, 5, 5, 3, 3), True)], key=criterion_2)]", value: "[('Bobescu Iulia', 135), ('Mihai Ana', 135), ('Popa Anca', 131), ('Ionescu Clara', 131), ('Mihai Ana', 132), ('Popescu Ion', 135)]" },
    { name: "criterion 3", call: "[(t[0], t[1]) for t in sorted([('Popescu Ion', 135, (5, 7, 3, 0, 4), False), ('Popa Anca', 131, (5, 7, 3), True), ('Mihai Ana', 135, (7, 3, 3, 2, 4), True), ('Mihai Ana', 132, (7, 0, 3, 0), False), ('Ionescu Clara', 131, (5, 5, 3), False), ('Bobescu Iulia', 135, (5, 5, 5, 3, 3), True)], key=criterion_3)]", value: "[('Bobescu Iulia', 135), ('Mihai Ana', 135), ('Popescu Ion', 135), ('Popa Anca', 131), ('Ionescu Clara', 131), ('Mihai Ana', 132)]" },
    { name: "criterion 4", call: "[(t[0], t[1]) for t in sorted([('Popescu Ion', 135, (5, 7, 3, 0, 4), False), ('Popa Anca', 131, (5, 7, 3), True), ('Mihai Ana', 135, (7, 3, 3, 2, 4), True), ('Mihai Ana', 132, (7, 0, 3, 0), False), ('Ionescu Clara', 131, (5, 5, 3), False), ('Bobescu Iulia', 135, (5, 5, 5, 3, 3), True)], key=criterion_4)]", value: "[('Popa Anca', 131), ('Ionescu Clara', 131), ('Mihai Ana', 132), ('Bobescu Iulia', 135), ('Mihai Ana', 135), ('Popescu Ion', 135)]" },
  ] },
{ id: "s4-4a", title: "A generic counting function", lvl: 1, lesson: "l19", src: "Seminar 4 · problem 4a", doc: "s4", p: 5,
  task: [
    "Write a function `count(collection, prop)` that returns how many elements of the collection have a property. The property is given as a function `prop` with one parameter, which returns `True` or `False`. The collection can be a list, a tuple, a string or a set.",
  ],
  starter: String.raw`def count(collection, prop):
    # your code
    pass

print(count([1, 2, 4], lambda x: x % 2 == 0))
`,
  solution: String.raw`def count(collection, prop):
    k = 0
    for x in collection:
        if prop(x):
            k += 1
    return k

print(count([1, 2, 4], lambda x: x % 2 == 0))
`,
  hints: [
    "`prop` is a function, so you can call it: `prop(x)`.",
    "Use `for x in collection`, not indexes. A set has none.",
  ],
  explain: [
    "The function does not know what it counts. The caller decides, by passing another function (a callback).",
    "In one line: `return sum(1 for x in collection if prop(x))`.",
  ],
  tests: [
    { name: "even numbers", call: "count([15, 21, 700, 132, -8, 19, -10, 1, 10, 5, 133], lambda x: x % 2 == 0)", value: "5" },
    { name: "in a string", call: "count(\"banana\", lambda c: c == \"a\")", value: "3" },
    { name: "in a set", call: "count({1, 5, 9}, lambda x: x > 4)", value: "2" },
    { name: "empty", call: "count([], lambda x: True)", value: "0" },
  ] },
{ id: "s4-4b", title: "Properties for the counter", lvl: 2, lesson: "l19", src: "Seminar 4 · problem 4b", doc: "s4", p: 5,
  task: [
    "Write the functions that `count` needs for the following cases:",
    "- `is_even(x)`: the integer x is even;",
    "- `is_vowel(c)`: the character c is a vowel (`aeiou`, small or capital);",
    "- `equal_parts(p)`: the pair p has equal components;",
    "- `has_length(k)`: **returns a function** with one parameter that tells whether a string has length k;",
    "- `gcd_equals(y, t)`: **returns a function** with one parameter x that tells whether gcd(x, y) = t.",
  ],
  starter: String.raw`def count(collection, prop):
    return sum(1 for x in collection if prop(x))

def is_even(x):
    pass

def is_vowel(c):
    pass

def equal_parts(p):
    pass

def has_length(k):
    pass

def gcd_equals(y, t):
    pass
`,
  solution: String.raw`import math

def count(collection, prop):
    return sum(1 for x in collection if prop(x))

def is_even(x):
    return x % 2 == 0

def is_vowel(c):
    return c in "aeiouAEIOU"

def equal_parts(p):
    return p[0] == p[1]

def has_length(k):
    def check(s):
        return len(s) == k
    return check

def gcd_equals(y, t):
    return lambda x: math.gcd(x, y) == t
`,
  hints: [
    "`count` calls the property with one argument. The value k must therefore be given earlier.",
    "Inside `has_length`, define a function `check(s)` that uses k, and return it without parentheses.",
  ],
  explain: [
    "The call `count(words, has_length(3))` first runs `has_length(3)`, which returns a function that remembers k = 3. This function then receives each word.",
    "A `def` inside and a lambda do the same thing; the solution shows one of each.",
  ],
  tests: [
    { name: "even", call: "count([15, 700, -8, 0, 7], is_even)", value: "3" },
    { name: "vowels", call: "count(\"Exemplification\", is_vowel)", value: "7" },
    { name: "pairs", call: "count([(i, j) for i in range(1, 6) for j in range(1, 6)], equal_parts)", value: "5" },
    { name: "length 3", call: "count(\"Ann has more apples and pears than plums and pears\".split(), has_length(3))", value: "4" },
    { name: "gcd", call: "count([10, 142, 24, 17, 18, 100, 13, 15], gcd_equals(4, 2))", value: "3" },
  ] },
{ id: "s4-p2a", title: "A generic function for positions", lvl: 1, lesson: "l19", src: "Seminar 4 · proposed 2a", doc: "s4", p: 8,
  task: [
    "Write a function `positions(collection, prop)` that returns the list of the positions (from 0) at which the collection has elements with the property `prop`, a function with one parameter that returns `True` or `False`.",
  ],
  starter: String.raw`def positions(collection, prop):
    # your code
    pass
`,
  solution: String.raw`def positions(collection, prop):
    res = []
    for i, x in enumerate(collection):
        if prop(x):
            res.append(i)
    return res
`,
  hints: [
    "`enumerate` gives pairs (position, element).",
  ],
  explain: [
    "`enumerate` works on any iterable, also on those without indexes. As a comprehension: `[i for i, x in enumerate(collection) if prop(x)]`.",
  ],
  tests: [
    { name: "list", call: "positions([3, 0, 5, 0], lambda x: x == 0)", value: "[1, 3]" },
    { name: "string", call: "positions(\"banana\", lambda c: c == \"a\")", value: "[1, 3, 5]" },
    { name: "none", call: "positions((1, 2), lambda x: x > 9)", value: "[]" },
  ] },
{ id: "s4-p2b", title: "Properties for the positions", lvl: 2, lesson: "l19", src: "Seminar 4 · proposed 2b", doc: "s4", p: 8,
  task: [
    "Write the functions that `positions` needs for the following cases:",
    "- `is_positive(x)`: the integer x is strictly positive;",
    "- `is_punctuation(c)`: the character c is one of `. , ; : ! ?`;",
    "- `anagram_of(s)`: returns a function that tells whether a word is an anagram of s;",
    "- `digits_and_sum(n, s)`: returns a function that tells whether a natural number has exactly n digits and the sum of its digits equal to s.",
  ],
  starter: String.raw`def positions(collection, prop):
    return [i for i, x in enumerate(collection) if prop(x)]

def is_positive(x):
    pass

def is_punctuation(c):
    pass

def anagram_of(s):
    pass

def digits_and_sum(n, s):
    pass
`,
  solution: String.raw`def positions(collection, prop):
    return [i for i, x in enumerate(collection) if prop(x)]

def is_positive(x):
    return x > 0

def is_punctuation(c):
    return c in ".,;:!?"

def anagram_of(s):
    letters = sorted(s)
    return lambda w: sorted(w) == letters

def digits_and_sum(n, s):
    def check(x):
        digits = [int(c) for c in str(x)]
        return len(digits) == n and sum(digits) == s
    return check
`,
  hints: [
    "The last two need extra values, so they must return a function.",
    "Two words are anagrams when their sorted letters are equal.",
  ],
  explain: [
    "In `anagram_of` the letters of s are sorted once, before the inner function is created, and not again for each word.",
    "By the usual definition with \"a different order\", a word would not be an anagram of itself. Here, as in the function of seminar 3, equal words count as anagrams.",
  ],
  tests: [
    { name: "positive", call: "positions((3, -1, 0, 8), is_positive)", value: "[0, 3]" },
    { name: "punctuation", call: "positions(\"Ana, are: mere!\", is_punctuation)", value: "[3, 8, 14]" },
    { name: "anagrams", call: "positions([\"eat\", \"tea\", \"ten\", \"ate\"], anagram_of(\"tea\"))", value: "[0, 1, 3]" },
    { name: "digits", call: "positions([12, 21, 3, 111, 30, 40], digits_and_sum(2, 3))", value: "[0, 1, 4]" },
  ] },
{ id: "s4-p3b", title: "Books: three sorting criteria", lvl: 3, lesson: "l19", src: "Seminar 4 · proposed 3b", doc: "s4", p: 8,
  task: [
    "A book is a tuple `(title, authors, year, price)`. `authors` is a list of strings of the form `\"FirstName LastName\"`. Write three key functions for sorting a list of books:",
    "- `key_year`: descending by year, then alphabetically by title;",
    "- `key_authors`: ascending by the number of authors, then descending by price;",
    "- `key_first_author`: alphabetically by the last name of the first author, then by the first name of the first author, then by title, then ascending by year.",
  ],
  starter: String.raw`def key_year(b):
    pass

def key_authors(b):
    pass

def key_first_author(b):
    pass
`,
  solution: String.raw`def key_year(b):
    return -b[2], b[0]

def key_authors(b):
    return len(b[1]), -b[3]

def key_first_author(b):
    first, last = b[1][0].split()
    return last, first, b[0], b[2]
`,
  hints: [
    "Numbers that must be descending get a minus sign.",
    "`b[1][0]` is the first author. `split()` separates the two names.",
  ],
  explain: [
    "The third key needs a small computation before the tuple, so a named function is clearer than a lambda.",
  ],
  tests: [
    { name: "by year", call: "[b[0] for b in sorted([('C', ['Ion Pop'], 1999, 10), ('B', ['Ana Pop', 'Dan Ene'], 2005, 30), ('A', ['Dan Ene'], 1999, 20), ('D', ['Ana Pop'], 2001, 20)], key=key_year)]", value: "['B', 'D', 'A', 'C']" },
    { name: "by number of authors", call: "[b[0] for b in sorted([('C', ['Ion Pop'], 1999, 10), ('B', ['Ana Pop', 'Dan Ene'], 2005, 30), ('A', ['Dan Ene'], 1999, 20), ('D', ['Ana Pop'], 2001, 25)], key=key_authors)]", value: "['D', 'A', 'C', 'B']" },
    { name: "by the first author", call: "[b[0] for b in sorted([('C', ['Ion Pop'], 1999, 10), ('B', ['Ana Pop', 'Dan Ene'], 2005, 30), ('A', ['Dan Ene'], 1999, 20), ('D', ['Ana Pop'], 2001, 25)], key=key_first_author)]", value: "['A', 'B', 'D', 'C']" },
    { name: "same author and title", call: "[b[2] for b in sorted([('X', ['A B'], 2010, 1), ('X', ['A B'], 2001, 1)], key=key_first_author)]", value: "[2001, 2010]" },
  ] },
{ id: "n19-1", title: "The k most frequent words", lvl: 2, lesson: "l19",
  task: [
    "Write a function `top_words(text, k)` that returns a list with the k most frequent words of the text, as pairs `(word, frequency)`, in descending order of frequency and, for equal frequencies, alphabetically. Words are separated by spaces. If the text has fewer than k distinct words, return all of them.",
  ],
  starter: String.raw`def top_words(text, k):
    # your code
    pass
`,
  solution: String.raw`def top_words(text, k):
    d = {}
    for w in text.split():
        d[w] = d.get(w, 0) + 1
    pairs = sorted(d.items(), key=lambda p: (-p[1], p[0]))
    return pairs[:k]
`,
  hints: [
    "Count with a dictionary, sort `d.items()`, cut with a slice.",
    "In the key, `p[1]` is the frequency and `p[0]` the word.",
  ],
  explain: [
    "Counting, then sorting the pairs by `(-value, key)`, is a combination worth knowing by heart.",
    "The slice `[:k]` gives no error when there are fewer than k elements.",
  ],
  tests: [
    { name: "example", call: "top_words(\"b a c a b a d\", 2)", value: "[(\"a\", 3), (\"b\", 2)]" },
    { name: "ties alphabetical", call: "top_words(\"pere mere are\", 2)", value: "[(\"are\", 1), (\"mere\", 1)]" },
    { name: "k too large", call: "top_words(\"da da\", 5)", value: "[(\"da\", 2)]" },
    { name: "empty text", call: "top_words(\"\", 3)", value: "[]" },
  ] },
{ id: "n19-2", title: "Names descending, grades ascending", lvl: 3, lesson: "l19",
  task: [
    "Write a function `order(L)` that receives a list of pairs `(name, grade)` and returns a new list sorted **ascending by grade** and, for equal grades, **descending by name** (from Z to A). The names are strings, so `-name` does not exist.",
  ],
  starter: String.raw`def order(L):
    # your code
    pass
`,
  solution: String.raw`def order(L):
    by_name = sorted(L, key=lambda p: p[0], reverse=True)
    return sorted(by_name, key=lambda p: p[1])
`,
  hints: [
    "A stable sort keeps the earlier order for equal keys.",
    "Sort twice: first by the **less** important criterion.",
  ],
  explain: [
    "After the first sort the names go from Z to A. The second sort arranges by grade and, being stable, leaves equal grades in the order Z to A.",
    "Another way is one sort with everything reversed: `sorted(L, key=lambda p: (-p[1], p[0]), reverse=True)`. The minus on the grade cancels the reversal.",
  ],
  tests: [
    { name: "example", call: "order([(\"Ana\", 9), (\"Dan\", 7), (\"Zoe\", 9), (\"Mia\", 9)])", value: "[(\"Dan\", 7), (\"Zoe\", 9), (\"Mia\", 9), (\"Ana\", 9)]" },
    { name: "all grades equal", call: "order([(\"a\", 1), (\"c\", 1), (\"b\", 1)])", value: "[(\"c\", 1), (\"b\", 1), (\"a\", 1)]" },
    { name: "empty", call: "order([])", value: "[]" },
  ] },
{ id: "lab7-5a", title: "Number of digits, recursively", lvl: 1, lesson: "l20", src: "Lab 7 · modules a", doc: "lab7", p: 3,
  task: [
    "Write a **recursive** function `digit_count(n)` that returns the number of digits of the natural number n. Do not turn n into a string. Note that 0 has one digit.",
  ],
  starter: String.raw`def digit_count(n):
    # your code
    pass
`,
  solution: String.raw`def digit_count(n):
    if n < 10:
        return 1
    return 1 + digit_count(n // 10)
`,
  hints: [
    "Which numbers have an answer without any computation?",
    "n has one digit more than `n // 10`.",
  ],
  explain: [
    "Each call removes a digit, so there are as many calls as digits: O(log n).",
    "With the stopping condition `n == 0: return 0` the function would give 0 for n = 0, which is wrong.",
  ],
  tests: [
    { name: "four digits", call: "digit_count(2856)", value: "4" },
    { name: "zero", call: "digit_count(0)", value: "1" },
    { name: "10", call: "digit_count(10)", value: "2" },
    { name: "is recursive", check: String.raw`assert 'digit_count' in digit_count.__code__.co_names, 'the function must call itself'
assert digit_count(9) == 1` },
  ] },
{ id: "lab7-5b", title: "Reverse of a number, recursively", lvl: 2, lesson: "l20", src: "Lab 7 · modules b", doc: "lab7", p: 3,
  task: [
    "Write a **recursive** function `reverse_number(n)` that returns the number with the digits of the natural number n in reverse order. Zeros that end up in front disappear: the reverse of 120 is 21. Do not turn n into a string.",
  ],
  starter: String.raw`def reverse_number(n):
    # your code
    pass
`,
  solution: String.raw`def reverse_number(n, done=0):
    if n == 0:
        return done
    return reverse_number(n // 10, done * 10 + n % 10)
`,
  hints: [
    "With a loop you would write `r = r * 10 + n % 10` and `n = n // 10`. Which variables change?",
    "Give the partial result as a second parameter with the default value 0.",
  ],
  explain: [
    "The parameter `done` holds the reverse of the digits already removed. For 123 the calls are (123, 0), (12, 3), (1, 32), (0, 321).",
    "The official solution has no second parameter. It puts the last digit in front: `n % 10 * 10 ** digit_count(n // 10) + reverse_number(n // 10)`.",
  ],
  tests: [
    { name: "example", call: "reverse_number(1203)", value: "3021" },
    { name: "zeros at the end", call: "reverse_number(120)", value: "21" },
    { name: "one digit", call: "reverse_number(7)", value: "7" },
    { name: "zero", call: "reverse_number(0)", value: "0" },
    { name: "is recursive", check: "assert 'reverse_number' in reverse_number.__code__.co_names, 'the function must call itself'" },
  ] },
{ id: "lab7-5c", title: "Greatest common divisor, recursively", lvl: 1, lesson: "l20", src: "Lab 7 · modules c", doc: "lab7", p: 3,
  task: [
    "Write a **recursive** function `gcd(a, b)` that returns the greatest common divisor of two natural numbers, not both 0, with Euclid's algorithm.",
  ],
  starter: String.raw`def gcd(a, b):
    # your code
    pass
`,
  solution: String.raw`def gcd(a, b):
    if b == 0:
        return a
    return gcd(b, a % b)
`,
  hints: [
    "gcd(a, 0) = a.",
    "gcd(a, b) = gcd(b, a % b).",
  ],
  explain: [
    "`a % b` is always smaller than b, so the second parameter goes down to 0 and the recursion ends. The number of calls is O(log min(a, b)).",
  ],
  tests: [
    { name: "example", call: "gcd(84, 36)", value: "12" },
    { name: "a smaller than b", call: "gcd(18, 120)", value: "6" },
    { name: "one of them is 0", call: "gcd(0, 5)", value: "5" },
    { name: "no common divisor", call: "gcd(17, 4)", value: "1" },
    { name: "is recursive", check: "assert 'gcd' in gcd.__code__.co_names, 'the function must call itself'" },
  ] },
{ id: "n20-1", title: "Write a number in base 2", lvl: 1, lesson: "l20",
  task: [
    "Write a **recursive** function `binary(n)` that returns the string with the representation of the natural number n in base 2. Do not use `bin` or `format`. `binary(6)` is `\"110\"`, `binary(0)` is `\"0\"`.",
  ],
  starter: String.raw`def binary(n):
    # your code
    pass
`,
  solution: String.raw`def binary(n):
    if n < 2:
        return str(n)
    return binary(n // 2) + str(n % 2)
`,
  hints: [
    "The last binary digit is `n % 2`. What do the digits before it represent?",
    "Which values of n are answered directly?",
  ],
  explain: [
    "The digits before the last one are the representation of `n // 2`. The remainders come out in the right order because the last one is added **after** the recursive call.",
    "There are O(log n) calls.",
  ],
  tests: [
    { name: "six", call: "binary(6)", value: "\"110\"" },
    { name: "zero", call: "binary(0)", value: "\"0\"" },
    { name: "one", call: "binary(1)", value: "\"1\"" },
    { name: "1000", call: "binary(1000)", value: "\"1111101000\"" },
    { name: "is recursive", check: "assert 'binary' in binary.__code__.co_names, 'the function must call itself'" },
  ] },
{ id: "n20-2", title: "Fast power", lvl: 2, lesson: "l20",
  task: [
    "Write a **recursive** function `power(a, n)` that returns a to the power n, n natural, with O(log n) multiplications. Do not use `**` or `pow`.",
    "Use: aⁿ = (aⁿᐟ²)² for even n, and aⁿ = a · aⁿ⁻¹ for odd n.",
  ],
  starter: String.raw`def power(a, n):
    # your code
    pass
`,
  solution: String.raw`def power(a, n):
    if n == 0:
        return 1
    if n % 2 == 1:
        return a * power(a, n - 1)
    half = power(a, n // 2)
    return half * half
`,
  hints: [
    "Compute the half **once** and keep it in a variable.",
    "If you write `power(a, n // 2) * power(a, n // 2)`, how many calls are there?",
  ],
  explain: [
    "At least every second call halves n, so there are O(log n) calls. For n = 5000 only about 20.",
    "With two recursive calls instead of the variable `half`, the recurrence is T(n) = 2T(n/2) + 1, which is O(n): nothing is gained. This is a favourite exam question.",
  ],
  tests: [
    { name: "example", call: "power(2, 10)", value: "1024" },
    { name: "exponent 0", call: "power(7, 0)", value: "1" },
    { name: "odd exponent", call: "power(3, 5)", value: "243" },
    { name: "large exponent", call: "power(1, 10**9)", value: "1" },
    { name: "exact result", check: "assert power(3, 5000) == 3 ** 5000, 'wrong value for 3 to the power 5000'" },
  ] },
{ id: "n20-3", title: "Flatten a nested list", lvl: 3, lesson: "l20",
  task: [
    "A list can contain integers and other lists, which can contain lists again, at any depth. Write a function `flatten(L)` that returns a simple list with all the integers, in the same order.",
    "`flatten([1, [2, [3, 4]], [], 5])` is `[1, 2, 3, 4, 5]`.",
  ],
  starter: String.raw`def flatten(L):
    # your code
    pass
`,
  solution: String.raw`def flatten(L):
    res = []
    for x in L:
        if type(x) == list:
            res.extend(flatten(x))
        else:
            res.append(x)
    return res
`,
  hints: [
    "Go through the elements. A number is easy. What can you do with an element that is a list?",
    "The function already knows how to flatten a smaller list.",
    "`type(x) == list` tells whether x is a list.",
  ],
  explain: [
    "The recursion follows the structure of the data: one call for each inner list. The stopping condition is hidden: a list with no inner lists makes no more calls.",
    "`isinstance(x, list)` is the more general form of the test.",
  ],
  tests: [
    { name: "example", call: "flatten([1, [2, [3, 4]], [], 5])", value: "[1, 2, 3, 4, 5]" },
    { name: "already simple", call: "flatten([3, 1])", value: "[3, 1]" },
    { name: "only brackets", call: "flatten([[[]], []])", value: "[]" },
    { name: "deep", call: "flatten([[[[[7]]]], 8])", value: "[7, 8]" },
  ] },
{ id: "n20-4", title: "From 4 to n", lvl: 3, lesson: "l20",
  task: [
    "Any nonzero natural number can be obtained from 4 with these operations: divide by 2 (when the number is even), write a 4 at the end, write a 0 at the end (lecture 7, page 23).",
    "Write a **recursive** function `path(n)` that returns the list of the numbers from 4 to n. Go backwards from n: if the last digit is 0 or 4, remove it; otherwise double the number. Stop at 4.",
    "`path(101)` is `[4, 40, 404, 202, 101]`.",
  ],
  starter: String.raw`def path(n):
    # your code
    pass
`,
  solution: String.raw`def path(n):
    if n == 4:
        return [4]
    if n % 10 == 0 or n % 10 == 4:
        return path(n // 10) + [n]
    return path(2 * n) + [n]
`,
  hints: [
    "The stopping condition is n = 4.",
    "The path to n is the path to the previous number, with n added at the end.",
  ],
  explain: [
    "The recursion goes from n back to 4, but n is added after the call returns, so the list comes out in the order from 4 to n. The lecture does the same with a `print` after the self-call.",
  ],
  tests: [
    { name: "example", call: "path(101)", value: "[4, 40, 404, 202, 101]" },
    { name: "already there", call: "path(4)", value: "[4]" },
    { name: "n = 1", call: "path(1)", value: "[4, 2, 1]" },
    { name: "n = 133", call: "path(133)", value: "[4, 2, 24, 12, 6, 64, 32, 16, 8, 84, 42, 424, 212, 106, 1064, 532, 266, 133]" },
  ] },
{ id: "s4-2b", title: "The lists that contain x (generator)", lvl: 2, lesson: "l21", src: "Seminar 4 · problem 2 (generator)", doc: "s4", p: 2,
  task: [
    "Write a **generator** `search(x, *lists)` that gives, one by one, the received lists that contain the value `x`.",
    "Then, for the lists `[5, 1, 7, 3, 7]`, `[2, 3]`, `[-3, 7, 1]` and a value x read from the keyboard, print each list found on its own line, or `The value is not found in any list!` if there is none. Use the generator, without turning it into a list.",
  ],
  stdin: "7\n",
  starter: String.raw`def search(x, *lists):
    # your code
    yield

x = int(input())
# your code
`,
  solution: String.raw`def search(x, *lists):
    for L in lists:
        if x in L:
            yield L

x = int(input())
r = search(x, [5, 1, 7, 3, 7], [2, 3], [-3, 7, 1])
L = next(r, None)
if L is None:
    print("The value is not found in any list!")
while L is not None:
    print(L)
    L = next(r, None)
`,
  hints: [
    "Where the function would `append`, the generator uses `yield`.",
    "A generator has no length. Ask for the first value with `next(r, None)`.",
  ],
  explain: [
    "`next(r, None)` takes one value out, so that value must be printed before asking for the next one.",
    "Another way: a variable `found = False`, a normal `for` over the generator that sets it to `True`, and a test at the end.",
  ],
  tests: [
    { name: "x = 7", stdin: String.raw`7
`, stdout: String.raw`[5, 1, 7, 3, 7]
[-3, 7, 1]` },
    { name: "x = 9", stdin: String.raw`9
`, stdout: "The value is not found in any list!" },
    { name: "it is a generator", stdin: String.raw`2
`, check: String.raw`import types
g = search(1, [1], [2], [1, 2])
assert isinstance(g, types.GeneratorType), 'use yield, not return'
assert list(g) == [[1], [1, 2]]` },
  ] },
{ id: "s4-p4b", title: "Strings of length n (generator)", lvl: 1, lesson: "l21", src: "Seminar 4 · proposed 4 (generator)", doc: "s4", p: 8,
  task: [
    "Write a **generator** `of_length(n, *strings)` that gives, one by one, the received strings of length `n`, in the order received.",
  ],
  starter: String.raw`def of_length(n, *strings):
    # your code
    yield
`,
  solution: String.raw`def of_length(n, *strings):
    for s in strings:
        if len(s) == n:
            yield s
`,
  hints: [
    "No result list and no `return`.",
  ],
  explain: [
    "Compare with the function version: `res.append(s)` became `yield s`, and the lines with `res = []` and `return res` disappeared.",
  ],
  tests: [
    { name: "example", call: "list(of_length(3, 'ana', 'are', 'mere', 'si'))", value: "['ana', 'are']" },
    { name: "none", call: "list(of_length(9, 'ana'))", value: "[]" },
    { name: "it is a generator", check: String.raw`import types
g = of_length(1, 'a', 'bb', 'c')
assert isinstance(g, types.GeneratorType), 'use yield'
assert next(g) == 'a' and next(g) == 'c' and next(g, None) is None` },
  ] },
{ id: "n21-1", title: "Fibonacci numbers up to a limit", lvl: 1, lesson: "l21",
  task: [
    "Write a **generator** `fibonacci(limit)` that gives the Fibonacci numbers 0, 1, 1, 2, 3, 5, ... that are at most `limit`, a natural number.",
  ],
  starter: String.raw`def fibonacci(limit):
    # your code
    yield
`,
  solution: String.raw`def fibonacci(limit):
    a, b = 0, 1
    while a <= limit:
        yield a
        a, b = b, a + b
`,
  hints: [
    "Keep two neighbouring terms, `a` and `b`.",
    "Give `a`, then move one step: `a, b = b, a + b`.",
  ],
  explain: [
    "The generator ends when the `while` ends. No `return` is needed.",
    "Only two numbers are in memory, however many terms are given.",
  ],
  tests: [
    { name: "up to 20", call: "list(fibonacci(20))", value: "[0, 1, 1, 2, 3, 5, 8, 13]" },
    { name: "the limit is included", call: "list(fibonacci(5))", value: "[0, 1, 1, 2, 3, 5]" },
    { name: "limit 0", call: "list(fibonacci(0))", value: "[0]" },
    { name: "it is a generator", check: String.raw`import types
assert isinstance(fibonacci(3), types.GeneratorType), 'use yield'` },
  ] },
{ id: "n21-2", title: "All the prime numbers", lvl: 2, lesson: "l21",
  task: [
    "Write an **infinite** generator `primes()` that gives the prime numbers 2, 3, 5, 7, ... without end.",
    "Then read a natural number n ≥ 1 and print the first n prime numbers on one line, separated by spaces.",
  ],
  stdin: "5\n",
  starter: String.raw`def primes():
    # your code
    yield

n = int(input())
# your code
`,
  solution: String.raw`def is_prime(x):
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True

def primes():
    x = 2
    while True:
        if is_prime(x):
            yield x
        x += 1

n = int(input())
g = primes()
print(*[next(g) for i in range(n)])
`,
  hints: [
    "`while True` is fine inside a generator, because it pauses at each `yield`.",
    "To get n values, call `next(g)` n times on the **same** generator object.",
  ],
  explain: [
    "Do not write `next(primes())` in the loop: each call of `primes()` makes a new generator, which starts again from 2.",
    "`list(primes())` would never end. The one who uses an infinite generator must decide when to stop.",
  ],
  tests: [
    { name: "first five", stdin: String.raw`5
`, stdout: "2 3 5 7 11" },
    { name: "first one", stdin: String.raw`1
`, stdout: "2" },
    { name: "the 100th", stdin: String.raw`1
`, check: String.raw`g = primes()
for i in range(100):
    p = next(g)
assert p == 541, 'the 100th prime is 541, got ' + str(p)` },
  ] },
{ id: "n21-3", title: "Cut a list into pieces", lvl: 2, lesson: "l21",
  task: [
    "Write a **generator** `pieces(L, k)`, k ≥ 1, that gives the list L in consecutive pieces of k elements. The last piece can be shorter.",
    "For `[1, 2, 3, 4, 5]` and k = 2 it gives `[1, 2]`, `[3, 4]`, `[5]`.",
  ],
  starter: String.raw`def pieces(L, k):
    # your code
    yield
`,
  solution: String.raw`def pieces(L, k):
    for i in range(0, len(L), k):
        yield L[i:i + k]
`,
  hints: [
    "Where does each piece begin? At 0, k, 2k, ...",
    "A slice that goes beyond the end is cut, without an error.",
  ],
  explain: [
    "The same slices build the matrix in problem 1a of the lab-test model: n numbers, side k, `[v[i:i + k] for i in range(0, n, k)]`.",
  ],
  tests: [
    { name: "example", call: "list(pieces([1, 2, 3, 4, 5], 2))", value: "[[1, 2], [3, 4], [5]]" },
    { name: "exact pieces", call: "list(pieces([1, 2, 3, 4], 2))", value: "[[1, 2], [3, 4]]" },
    { name: "k larger than the list", call: "list(pieces([1], 5))", value: "[[1]]" },
    { name: "empty list", call: "list(pieces([], 3))", value: "[]" },
    { name: "it is a generator", check: String.raw`import types
assert isinstance(pieces([1], 1), types.GeneratorType), 'use yield'` },
  ] },
]);
