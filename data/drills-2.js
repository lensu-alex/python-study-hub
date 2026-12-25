window.PY_DRILLS = (window.PY_DRILLS || []).concat([
  { id: "d-l09-1", lvl: 1, lesson: "l09", topic: "the \\n stays",
    code: String.raw`with open("a.txt") as f:
    s = f.readline()
    t = f.readline()
print(len(s), len(t))
print([s + t])
`,
    files: {"a.txt": "ab\ncde\n"},
    out: "3 4\n['ab\\ncde\\n']",
    why: [
      "Each line comes with its `\\n`, which counts as one character.",
      "Inside a list, a string is shown with quotes and with `\\n` visible."
    ] },
  { id: "d-l09-2", lvl: 1, lesson: "l09", topic: "reading twice",
    code: String.raw`with open("a.txt") as f:
    a = f.read()
    b = f.read()
print(len(a), len(b), b == "")
`,
    files: {"a.txt": "xyz\n"},
    out: "4 0 True",
    why: [
      "After the first `read` the position is at the end of the file, so the second one finds nothing."
    ] },
  { id: "d-l09-3", lvl: 1, lesson: "l09", topic: "write adds nothing",
    code: String.raw`with open("o.txt", "w") as f:
    for x in [1, 2, 3]:
        f.write(str(x))
    f.write("\n")
    f.write("end")
with open("o.txt") as f:
    print(f.readlines())
`,
    out: "['123\\n', 'end']",
    why: [
      "`write` puts no space and no new line. The three digits are glued together, and only the explicit `\\n` ends the line."
    ] },
  { id: "d-l09-4", lvl: 2, lesson: "l09", topic: "w and a",
    code: String.raw`with open("o.txt", "w") as f:
    f.write("one")
with open("o.txt", "a") as f:
    f.write("two")
with open("o.txt", "w") as f:
    f.write("three")
with open("o.txt", "a") as f:
    f.write("four")
with open("o.txt") as f:
    print(f.read())
`,
    out: "threefour",
    why: [
      "The second `\"w\"` deletes `onetwo`. After it, `\"a\"` continues on the same line."
    ] },
  { id: "d-l09-5", lvl: 2, lesson: "l09", topic: "split() and split(\" \")",
    code: String.raw`with open("a.txt") as f:
    s = f.readline()
print(s.split())
print(s.split(" "))
`,
    files: {"a.txt": "1  2 3\n"},
    out: "['1', '2', '3']\n['1', '', '2', '3\\n']",
    why: [
      "`split()` cuts at any group of whitespace. `split(\" \")` cuts at each single space: two spaces have an empty string between them, and the `\\n` stays on the last piece."
    ] },
  { id: "d-l09-6", lvl: 2, lesson: "l09", topic: "readline, then for",
    code: String.raw`with open("a.txt") as f:
    n = int(f.readline())
    for line in f:
        x = [int(v) for v in line.split()]
        print(sum(x) * n)
`,
    files: {"a.txt": "2\n1 2\n10\n"},
    out: "6\n20",
    why: [
      "`readline` takes the first line. The loop continues from the current position, so it sees only the other two."
    ] },
  { id: "d-l10-1", lvl: 1, lesson: "l10", topic: "where try stops",
    code: String.raw`try:
    print("a")
    x = int("b")
    print("c")
except ValueError:
    print("d")
print("e")
`,
    out: "a\nd\ne",
    why: [
      "Python leaves the `try` block at the line that fails, so `c` is never printed. After `except` the program goes on."
    ] },
  { id: "d-l10-2", lvl: 1, lesson: "l10", topic: "the wrong except",
    code: String.raw`L = [1, 2]
try:
    print(L[2])
except ValueError:
    print("caught")
print("end")
`,
    out: "IndexError",
    why: [
      "A missing position raises IndexError. `except ValueError` does not match, so the program stops and `end` is not printed."
    ] },
  { id: "d-l10-3", lvl: 2, lesson: "l10", topic: "else and finally",
    code: String.raw`def f(t):
    try:
        x = 10 // t
    except ZeroDivisionError:
        print("zero")
    else:
        print(x)
    finally:
        print("bye")

f(3)
f(0)
`,
    out: "3\nbye\nzero\nbye",
    why: [
      "`else` runs only without an exception. `finally` runs in both cases."
    ] },
  { id: "d-l10-4", lvl: 2, lesson: "l10", topic: "try inside or outside the loop",
    code: String.raw`total = 0
try:
    for t in ["1", "2", "x", "4"]:
        total += int(t)
except ValueError:
    print("bad")
print(total)
`,
    out: "bad\n3",
    why: [
      "The `try` is around the whole loop, so the first bad value ends the loop and the 4 is not added. Put the `try` inside the loop to skip only the bad value."
    ] },
  { id: "d-l10-5", lvl: 2, lesson: "l10", topic: "raise",
    code: String.raw`def half(n):
    if n % 2 == 1:
        raise ValueError("odd")
    return n // 2

try:
    print(half(8))
    print(half(5))
    print(half(2))
except ValueError as e:
    print("error:", e)
`,
    out: "4\nerror: odd",
    why: [
      "`raise` leaves the function, then the `try` block. The third call never happens."
    ] },
  { id: "d-l11-1", lvl: 1, lesson: "l11", topic: "append and extend",
    code: String.raw`L = [1, 2]
L.append([3, 4])
L.extend([5, 6])
L += "ab"
print(L, len(L))
`,
    out: "[1, 2, [3, 4], 5, 6, 'a', 'b'] 7",
    why: [
      "`append` adds one element, whatever it is. `extend` and `+=` add the elements one by one, and a string is a sequence of characters."
    ] },
  { id: "d-l11-2", lvl: 1, lesson: "l11", topic: "methods that return None",
    code: String.raw`L = [3, 1, 2]
M = sorted(L)
N = L.sort()
print(M, N, L)
`,
    out: "[1, 2, 3] None [1, 2, 3]",
    why: [
      "`sorted` returns a new list. `sort` changes L and returns None."
    ] },
  { id: "d-l11-3", lvl: 2, lesson: "l11", topic: "remove and pop",
    code: String.raw`L = [2, 0, 1, 2]
L.remove(2)
print(L)
x = L.pop(2)
print(x, L)
L.remove(2)
`,
    out: "[0, 1, 2]\n2 [0, 1]\nValueError",
    why: [
      "`remove(2)` deletes the first value 2, `pop(2)` deletes the position 2. After that there is no 2 left, and the last `remove` raises ValueError."
    ] },
  { id: "d-l11-4", lvl: 2, lesson: "l11", topic: "slice assignment",
    code: String.raw`L = [0, 1, 2, 3, 4, 5]
L[1:4] = [9]
print(L)
L[1:1] = [7, 8]
print(L)
L[2] = []
print(L)
`,
    out: "[0, 9, 4, 5]\n[0, 7, 8, 9, 4, 5]\n[0, 7, [], 9, 4, 5]",
    why: [
      "A slice is replaced by the elements of the new list. A single position receives the whole object, so `L[2] = []` puts an empty list there and deletes nothing."
    ] },
  { id: "d-l11-5", lvl: 2, lesson: "l11", topic: "comparing lists",
    code: String.raw`print([1, 2, 3] < [1, 3])
print([2] > [1, 100, 100])
print([1, 2] < [1, 2, 0])
print([1, "a"] == [1, 2])
print([1, "a"] < [1, 2])
`,
    out: "True\nTrue\nTrue\nFalse\nTypeError",
    why: [
      "The first difference decides, and a list that is the beginning of another one is smaller.",
      "`==` between a string and a number is False, but `<` between them is a TypeError."
    ] },
  { id: "d-l12-1", lvl: 1, lesson: "l12", topic: "filter and choice",
    code: String.raw`L = [3, -1, 0, -5]
print([x for x in L if x > 0])
print([x if x > 0 else -x for x in L])
`,
    out: "[3]\n[3, 1, 0, 5]",
    why: [
      "The test after `for` leaves elements out. The choice before `for` gives one value for each element."
    ] },
  { id: "d-l12-2", lvl: 1, lesson: "l12", topic: "position or value",
    code: String.raw`L = [5, 6, 7, 8]
print([x for x in L if x % 2 == 0])
print([L[i] for i in range(len(L)) if i % 2 == 0])
print([i for i in range(len(L)) if L[i] % 2 == 0])
`,
    out: "[6, 8]\n[5, 7]\n[1, 3]",
    why: [
      "Even values, values at even positions, positions of even values. Read carefully what stands before `for` and what is in the test."
    ] },
  { id: "d-l12-3", lvl: 2, lesson: "l12", topic: "two for parts",
    code: String.raw`print([10 * i + j for i in [1, 2] for j in [3, 4]])
print([[10 * i + j for i in [1, 2]] for j in [3, 4]])
`,
    out: "[13, 14, 23, 24]\n[[13, 23], [14, 24]]",
    why: [
      "In the first line the first `for` is the outer loop, and the result is flat.",
      "In the second line the comprehension inside makes a list for each j, so j is the outer loop."
    ] },
  { id: "d-l12-4", lvl: 2, lesson: "l12", topic: "all of nothing",
    code: String.raw`L = [1, 2, 3, 4, 9]
print([x for x in L if all(x % d != 0 for d in range(2, x))])
print([x for x in L if any(x % d == 0 for d in range(2, x))])
`,
    out: "[1, 2, 3]\n[4, 9]",
    why: [
      "For x = 1 and x = 2 the range is empty. `all` of nothing is True, so 1 passes although it is not prime. A test for primes needs `x > 1` as well."
    ] },
  { id: "d-l12-5", lvl: 2, lesson: "l12", topic: "split characters",
    code: String.raw`s = "a1b22"
print([c for c in s if c.isdigit()])
print(sum([int(c) for c in s if c.isdigit()]))
print([c * 2 for c in s if c in "ab"])
`,
    out: "['1', '2', '2']\n5\n['aa', 'bb']",
    why: [
      "Walking through a string gives characters, never whole numbers: 22 becomes two separate digits."
    ] },
  { id: "d-l13-1", lvl: 1, lesson: "l13", topic: "two names, one list",
    code: String.raw`A = [1, 2]
B = A
C = A[:]
A.append(3)
print(B, C)
print(B is A, C is A)
`,
    out: "[1, 2, 3] [1, 2]\nTrue False",
    why: [
      "`B = A` copies the reference. `A[:]` makes a new list, which does not see the later change."
    ] },
  { id: "d-l13-2", lvl: 1, lesson: "l13", topic: "the matrix trap",
    code: String.raw`M = [[0] * 2] * 3
M[0][0] = 5
M[2][1] = 7
print(M)
`,
    out: "[[5, 7], [5, 7], [5, 7]]",
    why: [
      "There is only one row, seen three times. Both changes are made in it."
    ] },
  { id: "d-l13-3", lvl: 2, lesson: "l13", topic: "replace a row or change it",
    code: String.raw`M = [[0] * 2] * 2
M[0] = [1, 1]
M[1][0] = 9
print(M)
`,
    out: "[[1, 1], [9, 0]]",
    why: [
      "`M[0] = [1, 1]` puts a new list at position 0. From then on the two rows are different lists, so the 9 appears once."
    ] },
  { id: "d-l13-4", lvl: 2, lesson: "l13", topic: "shallow copy",
    code: String.raw`import copy
A = [1, [2, 3]]
B = A.copy()
C = copy.deepcopy(A)
A[0] = 0
A[1][0] = 0
print(B)
print(C)
`,
    out: "[1, [0, 3]]\n[1, [2, 3]]",
    why: [
      "B has its own outer list, but it shares the inner one. C shares nothing."
    ] },
  { id: "d-l13-5", lvl: 2, lesson: "l13", topic: "delete while walking",
    code: String.raw`L = [1, 2, 4, 6, 7]
for x in L:
    if x % 2 == 0:
        L.remove(x)
print(L)
`,
    out: "[1, 4, 7]",
    why: [
      "After 2 is removed, 4 moves to its place and the loop goes on to the next position, where 6 is. So 4 is never checked."
    ] },
  { id: "d-l13-6", lvl: 3, lesson: "l13", topic: "change in place or a new name",
    code: String.raw`def f(L):
    L.append(1)
    L = [5]
    L.append(2)

def g(L):
    L[:] = [5]

A = [0]
f(A)
print(A)
g(A)
print(A)
`,
    out: "[0, 1]\n[5]",
    why: [
      "In f, the first `append` changes the list of the caller. Then `L = [5]` moves the local name to a new list, and A does not see the rest.",
      "In g, `L[:] = ...` replaces the content of the same list."
    ] },
  { id: "d-l14-1", lvl: 1, lesson: "l14", topic: "the comma",
    code: String.raw`a = (4)
b = (4,)
print(type(a) == int, type(b) == tuple)
print(b * 2, a * 2)
`,
    out: "True True\n(4, 4) 8",
    why: [
      "Brackets alone do not make a tuple. The comma does."
    ] },
  { id: "d-l14-2", lvl: 1, lesson: "l14", topic: "star",
    code: String.raw`a, *b, c = "exam"
print(a, b, c)
x, *y = [1]
print(x, y)
`,
    out: "e ['x', 'a'] m\n1 []",
    why: [
      "Any sequence can be unpacked. The variable with the star is always a list, even an empty one."
    ] },
  { id: "d-l14-3", lvl: 2, lesson: "l14", topic: "swap and order",
    code: String.raw`a, b, c = 1, 2, 3
a, b, c = c, a, b
print(a, b, c)
L = [5, 6]
L[0], L[1] = L[1], L[0]
print(L)
`,
    out: "3 1 2\n[6, 5]",
    why: [
      "The right side is computed completely with the old values, then the variables get their new ones."
    ] },
  { id: "d-l14-4", lvl: 2, lesson: "l14", topic: "zip and enumerate",
    code: String.raw`A = ["x", "y", "z"]
B = [10, 20]
for i, (a, b) in enumerate(zip(A, B), 1):
    print(i, a, b)
print(list(zip(B, B[1:])))
`,
    out: "1 x 10\n2 y 20\n[(10, 20)]",
    why: [
      "`zip` stops at the shorter list, so z is left out. `enumerate(..., 1)` counts from 1, and each step gives (number, pair)."
    ] },
  { id: "d-l14-5", lvl: 3, lesson: "l14", topic: "a tuple with a list inside",
    code: String.raw`t = (1, [2])
u = t
t[1].append(3)
print(u)
t += (4,)
print(u, len(t))
t[0] = 9
`,
    out: "(1, [2, 3])\n(1, [2, 3]) 3\nTypeError",
    why: [
      "The list inside can change, and u sees it. `t += (4,)` makes a new tuple for t only. Assigning to a position of a tuple is not allowed."
    ] },
  { id: "d-l14-6", lvl: 2, lesson: "l14", topic: "sorting tuples",
    code: String.raw`P = [("b", 2), ("a", 2), ("c", 1)]
print(sorted(P))
print(sorted(P, key=lambda p: p[1]))
print(sorted(P, key=lambda p: (-p[1], p[0])))
`,
    out: "[('a', 2), ('b', 2), ('c', 1)]\n[('c', 1), ('b', 2), ('a', 2)]\n[('a', 2), ('b', 2), ('c', 1)]",
    why: [
      "Without a key, the first elements decide. With the key p[1], equal elements keep their old order (b before a), because the sort is stable."
    ] },
  { id: "d-l22-1", lvl: 1, lesson: "l22", topic: "translate",
    code: String.raw`t = str.maketrans("ab", "ba", "!")
print("abba!".translate(t))
print("abba!".replace("a", "b").replace("b", "a"))
`,
    out: "baab\naaaa!",
    why: [
      "`translate` looks only at the original character, so a and b change places. The second `replace` also changes the letters made by the first one."
    ] },
  { id: "d-l22-2", lvl: 2, lesson: "l22", topic: "findall and groups",
    code: String.raw`import re
s = "a1 b22 c333"
print(re.findall(r"\d+", s))
print(re.findall(r"[a-z]\d+", s))
print(re.findall(r"([a-z])(\d+)", s))
`,
    out: "['1', '22', '333']\n['a1', 'b22', 'c333']\n[('a', '1'), ('b', '22'), ('c', '333')]",
    why: [
      "Without groups you get the whole match. With several groups you get tuples with the parts."
    ] },
  { id: "d-l22-3", lvl: 2, lesson: "l22", topic: "match or search",
    code: String.raw`import re
print(re.search(r"\d", "ab7c8").group())
print(re.match(r"\d", "ab7c8"))
print(re.match(r"\d", "ab7c8").group())
`,
    out: "7\nNone\nAttributeError",
    why: [
      "`search` finds the first digit anywhere. `match` looks only at the start, finds nothing and returns None, and None has no `group`."
    ] },
  { id: "d-l22-4", lvl: 2, lesson: "l22", topic: "greedy",
    code: String.raw`import re
s = "<b>x</b><b>y</b>"
print(re.findall(r"<b>.*</b>", s))
print(re.findall(r"<b>(.*?)</b>", s))
`,
    out: "['<b>x</b><b>y</b>']\n['x', 'y']",
    why: [
      "`.*` takes as much as it can, up to the last `</b>`. `.*?` stops at the first one, and the group keeps only what is between the tags."
    ] },
  { id: "d-l22-5", lvl: 2, lesson: "l22", topic: "difference of dates",
    code: String.raw`from datetime import datetime, timedelta
a = datetime(2024, 2, 28, 22, 0)
b = a + timedelta(hours=3)
print(b.strftime("%d.%m.%Y %H:%M"))
c = datetime(2024, 3, 1, 21, 0)
print((c - a).days, c > a)
`,
    out: "29.02.2024 01:00\n1 True",
    why: [
      "2024 is a leap year, so after 28 February comes 29 February.",
      "From a to c there are 1 day and 23 hours, and `.days` counts only the whole days."
    ] }
]);
