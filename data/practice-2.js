window.PA_PRACTICE = (window.PA_PRACTICE || []).concat([
  { id: "w-comp-1", set: "exam", ch: "comp", lvl: 2, doc: "c5", p: 1, like: "January 2025, 1b",
    topic: "digits and prefixes",
    q: "`lista_numere` is a list of natural numbers greater than 0. Replace the dots in\n```\nprefix_5 = [...]\n```\nwith a list comprehension, so that `prefix_5` contains all the numbers of `lista_numere` that are not multiples of 5 and have no prefix that is a multiple of 5. The prefixes of a number appear when you remove digits from its end: the prefixes of 123 are 12 and 1.\nFor `lista_numere = [800, 246, 153, 12]` the result is `[246, 12]`.",
    hints: ["The number and its prefixes are `x // 10**i` for i = 0, 1, ..., number of digits - 1.", "All of them must pass a test. Which function says \"all\"?"],
    a: "Walk through the numbers and keep x itself, so the frame is `[x for x in lista_numere if ...]`.\nThe number and all its prefixes are x // 1, x // 10, x // 100, ... There are len(str(x)) of them, and none may be divisible by 5. `all(...)` puts this loop into the condition.\nShorter: a number is a multiple of 5 exactly when its last digit is 0 or 5. The last digits of the prefixes are all the digits of x, so it is enough that x has no digit 0 and no digit 5:\n```\nprefix_5 = [x for x in lista_numere if \"0\" not in str(x) and \"5\" not in str(x)]\n```\nBoth answers are right. If you choose the short one, write the reason in one sentence.",
    ans: "`prefix_5 = [x for x in lista_numere if all(x // 10**i % 5 != 0 for i in range(len(str(x))))]`",
    run: { code: String.raw`lista_numere = [800, 246, 153, 12]
prefix_5 = [x for x in lista_numere if all(x // 10**i % 5 != 0 for i in range(len(str(x))))]
print(prefix_5)
assert prefix_5 == [246, 12]
` } },
  { id: "w-comp-2", set: "exam", ch: "comp", lvl: 1, doc: "c5", p: 11,
    topic: "diagonal of a matrix",
    q: "`M` is a square matrix stored as a list of lists. Replace the dots in `squares = [...]` with a list comprehension, so that `squares` contains the squares of the elements on the main diagonal, from top to bottom.\nFor `M = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]` the result is `[1, 25, 81]`.",
    hints: ["On the main diagonal the row and the column are equal."],
    a: "One loop over the positions is enough, because each row has one element on the diagonal: M[i][i].\nWith two loops and `if i == j` the result is the same, but n² pairs are checked and not n.",
    ans: "`squares = [M[i][i] ** 2 for i in range(len(M))]`",
    run: { code: String.raw`M = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
squares = [M[i][i] ** 2 for i in range(len(M))]
print(squares)
assert squares == [1, 25, 81]
` } },
  { id: "w-comp-3", set: "exam", ch: "comp", lvl: 2, doc: "c5", p: 11,
    topic: "secondary diagonal",
    q: "`M` is a square matrix with n rows. Replace the dots in `even = [...]` so that `even` contains the even elements of the secondary diagonal (from the top right corner to the bottom left one).\nFor `M = [[1, 2, 4], [3, 5, 6], [8, 9, 7]]` the result is `[4, 8]`.",
    hints: ["For row i the column is n - 1 - i.", "The value is needed twice: in the result and in the test."],
    a: "On the secondary diagonal row + column = n - 1. The element is M[i][n - 1 - i], and the test for even stands after `for`.\nM[i][-1 - i] is the same element, with a negative index.",
    ans: "`even = [M[i][len(M) - 1 - i] for i in range(len(M)) if M[i][len(M) - 1 - i] % 2 == 0]`",
    run: { code: String.raw`M = [[1, 2, 4], [3, 5, 6], [8, 9, 7]]
even = [M[i][len(M) - 1 - i] for i in range(len(M)) if M[i][len(M) - 1 - i] % 2 == 0]
print(even)
assert even == [4, 8]
` } },
  { id: "w-comp-4", set: "exam", ch: "comp", lvl: 1, doc: "c5", p: 1,
    topic: "filter on value and position",
    q: "`L` is a list of integers. Replace the dots in `R = [...]` so that `R` contains the elements that are larger than the element just before them.\nFor `L = [3, 5, 4, 4, 9]` the result is `[5, 9]`.",
    hints: ["You need two neighbours at the same time, so walk through positions.", "Which position is the first one that has an element before it?"],
    a: "The condition is about neighbours, so go through the positions 1, ..., len(L) - 1 and compare L[i] with L[i - 1].\nIf you start from 0, `L[-1]` is not an error: it is the last element, and the result is silently wrong.",
    ans: "`R = [L[i] for i in range(1, len(L)) if L[i] > L[i - 1]]`",
    run: { code: String.raw`L = [3, 5, 4, 4, 9]
R = [L[i] for i in range(1, len(L)) if L[i] > L[i - 1]]
print(R)
assert R == [5, 9]
` } },
  { id: "w-comp-5", set: "exam", ch: "comp", lvl: 1, doc: "c5", p: 1,
    topic: "choose with if else",
    q: "`L` is a list of integers. Replace the dots in `R = [...]` so that `R` has the same length as `L`, with every negative element replaced by 0.\nFor `L = [4, -2, 0, -7, 5]` the result is `[4, 0, 0, 0, 5]`.",
    hints: ["Does every element give something? Then the test cannot be a filter."],
    a: "Every element gives a value, so the choice `A if test else B` stands before `for`.\nA test after `for` would leave the negative elements out and the list would be shorter. Another way: `[max(x, 0) for x in L]`.",
    ans: "`R = [x if x >= 0 else 0 for x in L]`",
    run: { code: String.raw`L = [4, -2, 0, -7, 5]
R = [x if x >= 0 else 0 for x in L]
print(R)
assert R == [4, 0, 0, 0, 5]
` } },
  { id: "w-comp-6", set: "exam", ch: "comp", lvl: 2, doc: "c5", p: 1,
    topic: "palindromes",
    q: "`cuvinte` is a list of non-empty words. Replace the dots in `pal = [...]` so that `pal` contains the lengths of the words that are palindromes (they read the same in both directions).\nFor `cuvinte = [\"ana\", \"masina\", \"rotor\", \"a\"]` the result is `[3, 5, 1]`.",
    hints: ["The reversed word is `w[::-1]`.", "What goes into the result is not the word itself."],
    a: "Walk through the words, keep the ones with w == w[::-1], and put len(w) in the result. The expression before `for` may be different from what you test.",
    ans: "`pal = [len(w) for w in cuvinte if w == w[::-1]]`",
    run: { code: String.raw`cuvinte = ["ana", "masina", "rotor", "a"]
pal = [len(w) for w in cuvinte if w == w[::-1]]
print(pal)
assert pal == [3, 5, 1]
` } },
  { id: "w-comp-7", set: "exam", ch: "comp", lvl: 2, doc: "c5", p: 1,
    topic: "digits of a number",
    q: "`numere` is a list of natural numbers greater than 0. Replace the dots in `R = [...]` so that `R` contains the numbers that are divisible by the sum of their digits.\nFor `numere = [12, 13, 21, 100, 25]` the result is `[12, 21, 100]`.",
    hints: ["The sum of the digits: go through the characters of `str(x)`."],
    a: "The sum of the digits is `sum(int(c) for c in str(x))`. For x > 0 it is at least 1, so there is no division by zero.\nThe variable c lives only inside `sum(...)`, so it does not disturb x.",
    ans: "`R = [x for x in numere if x % sum(int(c) for c in str(x)) == 0]`",
    run: { code: String.raw`numere = [12, 13, 21, 100, 25]
R = [x for x in numere if x % sum(int(c) for c in str(x)) == 0]
print(R)
assert R == [12, 21, 100]
` } },
  { id: "w-comp-8", set: "exam", ch: "comp", lvl: 2, doc: "c5", p: 1,
    topic: "prime numbers",
    q: "Replace the dots in `prime = [...]` so that `prime` contains all the prime numbers from 2 to n, in ascending order (n is a natural number, n ≥ 2). Then give the complexity of your solution.\nFor `n = 20` the result is `[2, 3, 5, 7, 11, 13, 17, 19]`.",
    hints: ["x is prime if **all** the numbers from 2 to x - 1 leave a remainder different from 0.", "It is enough to try the divisors d with d · d ≤ x."],
    a: "For each x the condition has a loop inside, written with `all`. For x = 2 the range is empty, and `all` of nothing is True, which is right.\nIn this form there are up to x divisions for x, so O(n²) in the worst case. If you stop at the square root, `range(2, int(x ** 0.5) + 1)`, it is O(n · √n).",
    ans: "`prime = [x for x in range(2, n + 1) if all(x % d != 0 for d in range(2, x))]`",
    run: { code: String.raw`n = 20
prime = [x for x in range(2, n + 1) if all(x % d != 0 for d in range(2, x))]
print(prime)
assert prime == [2, 3, 5, 7, 11, 13, 17, 19]
assert prime == [x for x in range(2, n + 1) if all(x % d != 0 for d in range(2, int(x ** 0.5) + 1))]
` } },
  { id: "w-comp-9", set: "exam", ch: "comp", lvl: 2, doc: "c5", p: 1,
    topic: "two loops",
    q: "A and B are lists of integers. Replace the dots in `P = [...]` so that `P` contains all the tuples (a, b) with a from A, b from B and an even sum a + b, in the order of A and then of B.\nFor `A = [1, 2]` and `B = [3, 4, 6]` the result is `[(1, 3), (2, 4), (2, 6)]`.",
    hints: ["Two `for` parts, one after the other.", "The tuple before `for` needs its brackets."],
    a: "The first `for` is the outer loop, the second one the inner loop, so the pairs come in the order of A and then of B.\nWithout brackets, `[a, b for ...]` is a syntax error.",
    ans: "`P = [(a, b) for a in A for b in B if (a + b) % 2 == 0]`",
    run: { code: String.raw`A, B = [1, 2], [3, 4, 6]
P = [(a, b) for a in A for b in B if (a + b) % 2 == 0]
print(P)
assert P == [(1, 3), (2, 4), (2, 6)]
` } },
  { id: "w-comp-10", set: "exam", ch: "comp", lvl: 2, doc: "c5", p: 11,
    topic: "flatten a matrix",
    q: "`M` is a matrix of integers (a list of lists). Replace the dots in `R = [...]` so that `R` is a simple list with the elements of M that are the maximum of their row, row by row.\nFor `M = [[1, 7, 7], [4, 2, 3]]` the result is `[7, 7, 4]`.",
    hints: ["First `for row in M`, then `for x in row`, then the test."],
    a: "The order of the `for` parts is the order of nested loops. `row` is known when the test runs, so `max(row)` can be used.\nEqual maxima are all kept, which is why 7 appears twice. `[max(row) for row in M]` would give `[7, 4]`.",
    ans: "`R = [x for row in M for x in row if x == max(row)]`",
    run: { code: String.raw`M = [[1, 7, 7], [4, 2, 3]]
R = [x for row in M for x in row if x == max(row)]
print(R)
assert R == [7, 7, 4]
` } },
  { id: "w-comp-11", set: "exam", ch: "comp", lvl: 3, doc: "c5", p: 11,
    topic: "comprehension inside a comprehension",
    q: "`M` is a matrix with m ≥ 1 rows and n ≥ 1 columns. Replace the dots in `S = [...]` so that `S` contains the list of the sums of the columns.\nFor `M = [[1, 2, 3], [4, 5, 6]]` the result is `[5, 7, 9]`.",
    hints: ["The result has one element for each **column**.", "For a fixed column j add M[i][j] over all the rows."],
    a: "The outer part walks through the columns, j from 0 to len(M[0]) - 1. For each j the sum of `row[j]` over the rows is one element of the result.\nWith zip: `[sum(col) for col in zip(*M)]`.",
    ans: "`S = [sum(row[j] for row in M) for j in range(len(M[0]))]`",
    run: { code: String.raw`M = [[1, 2, 3], [4, 5, 6]]
S = [sum(row[j] for row in M) for j in range(len(M[0]))]
print(S)
assert S == [5, 7, 9] == [sum(col) for col in zip(*M)]
` } },
  { id: "w-comp-12", set: "exam", ch: "comp", lvl: 3, doc: "c5", p: 11,
    topic: "build a matrix",
    q: "Replace the dots in `T = [...]` with a list comprehension that builds the matrix with n rows and n columns in which the element at row i, column j (from 0) is 1 below the main diagonal, 0 on it, and 2 above it.\nFor `n = 3` the result is `[[0, 2, 2], [1, 0, 2], [1, 1, 0]]`.",
    hints: ["A row is a list, so you need a comprehension inside a comprehension.", "`A if test else (B if test2 else C)` chooses among three values."],
    a: "Inside: one row, with j from 0 to n - 1. Outside: i from 0 to n - 1. Below the diagonal means i > j.\nTwo choices one after the other give three cases. The inner brackets `[...]` must stay: without them you would get one flat list.",
    ans: "`T = [[1 if i > j else 0 if i == j else 2 for j in range(n)] for i in range(n)]`",
    run: { code: String.raw`n = 3
T = [[1 if i > j else 0 if i == j else 2 for j in range(n)] for i in range(n)]
print(T)
assert T == [[0, 2, 2], [1, 0, 2], [1, 1, 0]]
` } },
  { id: "w-comp-13", set: "exam", ch: "comp", lvl: 2, doc: "c5", p: 1,
    topic: "substrings",
    q: "`s` is a string and k a natural number, 1 ≤ k ≤ len(s). Replace the dots in `R = [...]` so that `R` contains all the substrings of s of length k (consecutive characters) that start with a vowel (a, e, i, o, u), from left to right.\nFor `s = \"examen\"` and `k = 3` the result is `[\"exa\", \"ame\"]`.",
    hints: ["Where can a substring of length k start? The last possible place is len(s) - k."],
    a: "The substring that starts at i is s[i:i + k], with i from 0 to len(s) - k, so the range ends at len(s) - k + 1.\nIf you let i go to the end of s, slices do not crash. They become shorter, and `\"en\"` would get into the result.",
    ans: "`R = [s[i:i + k] for i in range(len(s) - k + 1) if s[i] in \"aeiou\"]`",
    run: { code: String.raw`s, k = "examen", 3
R = [s[i:i + k] for i in range(len(s) - k + 1) if s[i] in "aeiou"]
print(R)
assert R == ["exa", "ame"]
` } },
  { id: "w-comp-14", set: "exam", ch: "comp", lvl: 2, doc: "c5", p: 1,
    topic: "keys of a dictionary",
    q: "`D` is a dictionary whose keys are natural numbers and whose values are lists. Replace the dots in `R = [...]` so that `R` contains, in ascending order, the keys that have a list with at least 3 elements.\nFor `D = {8158558: [8, 1, 5], 1011: [1, 0], 234: [2, 3, 4]}` the result is `[234, 8158558]`.",
    hints: ["`for k in D` walks through the keys.", "For the ascending order, walk through the keys in sorted order."],
    a: "`sorted(D)` is the sorted list of the keys, and a comprehension keeps the order of what it walks through.\nThe statement asks for `[...]` only, so the sorting has to go inside. `sorted([k for ...])` would also give the right list, but it is not of the form `[...]`.",
    ans: "`R = [k for k in sorted(D) if len(D[k]) >= 3]`",
    run: { code: String.raw`D = {8158558: [8, 1, 5], 1011: [1, 0], 234: [2, 3, 4]}
R = [k for k in sorted(D) if len(D[k]) >= 3]
print(R)
assert R == [234, 8158558]
` } },
  { id: "w-comp-15", set: "exam", ch: "comp", lvl: 3, doc: "c5", p: 1,
    topic: "anagrams in a list",
    q: "`cuvinte` is a list of different words and `s` is a word. Replace the dots in `R = [...]` so that `R` contains the positions of the words that are anagrams of s (the same letters, each one the same number of times).\nFor `cuvinte = [\"arc\", \"car\", \"rac\", \"cara\"]` and `s = \"car\"` the result is `[0, 1, 2]`.",
    hints: ["You need positions and words: `enumerate`.", "How can you compare two words without looking at the order of the letters?"],
    a: "Two words are anagrams exactly when their sorted letters are equal. `sorted(w)` gives a list of characters and lists can be compared with ==.\n`set(w) == set(s)` would be wrong: it accepts \"cara\", because a set forgets how many times a letter appears.",
    ans: "`R = [i for i, w in enumerate(cuvinte) if sorted(w) == sorted(s)]`",
    run: { code: String.raw`cuvinte, s = ["arc", "car", "rac", "cara"], "car"
R = [i for i, w in enumerate(cuvinte) if sorted(w) == sorted(s)]
print(R)
assert R == [0, 1, 2]
` } },
  { id: "w-comp-16", set: "exam", ch: "comp", lvl: 3, doc: "c5", p: 1,
    topic: "values that appear once",
    q: "`L` is a list of integers. Replace the dots in `R = [...]` so that `R` contains the values that appear exactly once in L, in the order of L. What is the complexity?\nFor `L = [4, 1, 4, 7, 1, 9]` the result is `[7, 9]`.",
    hints: ["A list method counts for you."],
    a: "`L.count(x)` walks through the whole list for each x, so the cost is n · n = O(n²).\nTo get O(n) on average, count first with a dictionary and then test `d[x] == 1`. In the comprehension itself nothing can be stored, so the dictionary must be made before.",
    ans: "`R = [x for x in L if L.count(x) == 1]`, with complexity O(n²)",
    run: { code: String.raw`L = [4, 1, 4, 7, 1, 9]
R = [x for x in L if L.count(x) == 1]
print(R)
assert R == [7, 9]
` } },
  { id: "w-comp-17", set: "exam", ch: "comp", lvl: 3, doc: "c5", p: 1,
    topic: "first appearances",
    q: "`L` is a list. Replace the dots in `R = [...]` so that `R` contains the elements of L without duplicates, each one at its first appearance.\nFor `L = [3, 1, 3, 2, 1]` the result is `[3, 1, 2]`.",
    hints: ["A comprehension cannot look at its own result. What can you look at?", "L[i] is a first appearance if it is not among L[0], ..., L[i - 1]."],
    a: "The part of the list before position i is L[:i]. If L[i] is not in it, this is its first appearance.\nEach step copies and searches up to i elements, so the cost is O(n²). `list(set(L))` has no duplicates either, but it may lose the order.\nEquivalent: `[x for i, x in enumerate(L) if L.index(x) == i]`.",
    ans: "`R = [L[i] for i in range(len(L)) if L[i] not in L[:i]]`",
    run: { code: String.raw`L = [3, 1, 3, 2, 1]
R = [L[i] for i in range(len(L)) if L[i] not in L[:i]]
print(R)
assert R == [3, 1, 2] == [x for i, x in enumerate(L) if L.index(x) == i]
` } },
  { id: "w-comp-18", set: "exam", ch: "comp", lvl: 2, doc: "c5", p: 21,
    topic: "tuples",
    q: "`studenti` is a list of tuples (name, grades), where grades is a non-empty list of integers. Replace the dots in `R = [...]` so that `R` contains the tuples (name, mean of the grades) for the students with all grades at least 5.\nFor `studenti = [(\"Ana\", [9, 10]), (\"Dan\", [4, 10]), (\"Eva\", [5, 6])]` the result is `[(\"Ana\", 9.5), (\"Eva\", 5.5)]`.",
    hints: ["Unpack each tuple in the `for`: `for nume, note in studenti`.", "\"All at least 5\" is the same as \"the smallest one is at least 5\"."],
    a: "Unpacking gives names to the two parts, and the expression builds a new tuple. `min(note) >= 5` is shorter than `all(x >= 5 for x in note)`, and both are right.\nDan has a mean of 7, but one grade below 5, so he is left out.",
    ans: "`R = [(nume, sum(note) / len(note)) for nume, note in studenti if min(note) >= 5]`",
    run: { code: String.raw`studenti = [("Ana", [9, 10]), ("Dan", [4, 10]), ("Eva", [5, 6])]
R = [(nume, sum(note) / len(note)) for nume, note in studenti if min(note) >= 5]
print(R)
assert R == [("Ana", 9.5), ("Eva", 5.5)]
` } },
  { id: "w-comp-19", set: "exam", ch: "comp", lvl: 3, doc: "c5", p: 1,
    topic: "suffixes",
    q: "`lista_numere` is a list of natural numbers greater than 0, with no digit equal to 0. Replace the dots in `R = [...]` so that `R` contains the numbers that are multiples of 3 and have no suffix that is a multiple of 3. The suffixes of a number appear when you remove digits from its start: the suffixes of 1234 are 234, 34 and 4.\nFor `lista_numere = [126, 114, 225, 9, 25]` the result is `[114, 225, 9]`.",
    hints: ["Work with the text: the suffixes are `str(x)[1:]`, `str(x)[2:]`, ...", "How many suffixes has a number with one digit?"],
    a: "The suffixes are int(str(x)[i:]) for i from 1 to the number of digits - 1. All of them must leave a remainder different from 0, so use `all(...)`. The number itself has a separate test.\n126 is out because of its suffix 6. For 9 there is no suffix, the range is empty, and `all` of nothing is True, so 9 stays. 25 is not a multiple of 3.\nWith numbers only, the suffixes are x % 10, x % 100, ..., so x % 10**i with the same i.",
    ans: "`R = [x for x in lista_numere if x % 3 == 0 and all(int(str(x)[i:]) % 3 != 0 for i in range(1, len(str(x))))]`",
    run: { code: String.raw`lista_numere = [126, 114, 225, 9, 25]
R = [x for x in lista_numere if x % 3 == 0 and all(int(str(x)[i:]) % 3 != 0 for i in range(1, len(str(x))))]
print(R)
assert R == [114, 225, 9]
assert R == [x for x in lista_numere if x % 3 == 0 and all(x % 10**i % 3 != 0 for i in range(1, len(str(x))))]
` } },
  { id: "w-comp-20", set: "exam", ch: "comp", lvl: 1, doc: "c5", p: 1,
    topic: "find the mistake",
    q: "A student wants the list of the squares of the odd numbers of L and writes:\n```\nR = [x ** 2 if x % 2 == 1 for x in L]\n```\nWhat happens? Write the correct version, and also the version that keeps the length of L and puts 0 in place of the even numbers.",
    hints: ["Where does a filter stand? Where does a choice stand?"],
    a: "This is a SyntaxError. In front of `for`, an `if` must have an `else`, because it is an expression that always gives a value.\nTo leave elements out, the test goes to the end. To give a value for every element, use `if ... else` in front.",
    ans: "It is a SyntaxError. Filter: `R = [x ** 2 for x in L if x % 2 == 1]`. Same length: `R = [x ** 2 if x % 2 == 1 else 0 for x in L]`",
    run: { code: String.raw`L = [1, 2, 3, 4]
print([x ** 2 for x in L if x % 2 == 1])
print([x ** 2 if x % 2 == 1 else 0 for x in L])
try:
    compile("R = [x ** 2 if x % 2 == 1 for x in L]", "test", "exec")
except SyntaxError:
    print("SyntaxError")
` } },
  { id: "w-comp-21", set: "exam", ch: "comp", lvl: 2, doc: "c5", p: 2,
    topic: "rotations",
    q: "`s` is a string with at least one character. Replace the dots in `R = [...]` so that `R` contains the circular permutations of s that start with the same letter as s, beginning with s itself.\nFor `s = \"abac\"` the result is `[\"abac\", \"acab\"]`.",
    hints: ["All the circular permutations are `s[i:] + s[:i]`.", "The permutation number i starts with the letter s[i]."],
    a: "The permutation that starts at position i is made of s[i:] followed by s[:i]. Its first letter is s[i], so the condition is s[i] == s[0].",
    ans: "`R = [s[i:] + s[:i] for i in range(len(s)) if s[i] == s[0]]`",
    run: { code: String.raw`s = "abac"
R = [s[i:] + s[:i] for i in range(len(s)) if s[i] == s[0]]
print(R)
assert R == ["abac", "acab"]
` } }
]);
