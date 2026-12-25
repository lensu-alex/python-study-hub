window.PA_TITLES = Object.assign(window.PA_TITLES || {}, {
  c4: {"1": "What a text file is, and open()", "2": "Opening modes and their exceptions", "3": "read(), readline() and for line in f", "4": "readlines() and numbers from a file", "5": "Summing line by line, and write()", "6": "writelines(), close() and with", "7": "A complete example with r, w and a"},
  c5: {"1": "What a list is, and comprehensions", "2": "Indices and slices", "3": "del, operators, comparing lists", "4": "Built-in functions for lists", "5": "count, append, extend", "6": "insert and index", "7": "remove, pop, clear", "8": "reverse, sort, and building a list", "9": "Which way of building a list is fast", "10": "Four ways to read a list", "11": "Reading and printing a matrix", "12": "The trap [[0] * n] * m", "13": "Assignment is not a copy, copy() is shallow", "14": "deepcopy, and the first tuples", "15": "Tuples: comprehension, indices, \"changing\" one", "16": "Slices and operators for tuples", "17": "Built-in functions for tuples", "18": "Sorting a tuple, count and index", "19": "Ways to build a tuple", "20": "Results, and copying a tuple", "21": "Packing and unpacking", "22": "Unpacking lists, strings and matrices"},
  lab4: {"1": "Comprehensions and list operations", "2": "Arrays: sieve, frequencies, merging"},
  lab5: {"1": "Matrices and files, part 1", "2": "Matrices and files, part 2"},
  lab8: {"1": "translate and the idea of a pattern", "2": "Regex functions, log.txt, first look at datetime", "3": "Dates, durations, reservations"}
});
window.PA_NOTES = Object.assign(window.PA_NOTES || {}, {
  c4: {
    1: [
        "A variable disappears when the program ends. A file stays on the disk. That is what the page calls **data persistence**.",
        "A text file is one long row of characters. The \"lines\" exist only because some characters mean \"new line\". Windows writes two of them (`\\r\\n`), Linux and macOS one (`\\n`).",
        "- When you read, Python turns all these variants into a single `\\n`. You never have to think about it.",
        "`open` connects two levels: the **path** (where the file is on the disk) and an **object** in your program (what you call methods on).",
        "    f = open(\"data.txt\")          # same folder as the program",
        "    g = open(\"results/out.txt\", \"w\")",
        "- The mode in square brackets is optional. Without it, the file is opened for reading.",
        "! Keep the program and its input files in the same folder. Then the name of the file is enough, as in the lab test."
      ],
    2: [
        "Four modes to remember: `\"r\"` read, `\"w\"` write from zero, `\"x\"` write only if the file is new, `\"a\"` add at the end.",
        "- Missing file: `\"r\"` raises FileNotFoundError, the other three create it.",
        "- Existing file: `\"w\"` **empties** it at once, `\"x\"` raises FileExistsError, `\"a\"` keeps it and continues after the last character.",
        "- Wrong folder: FileNotFoundError in every mode. Python creates files, but it does not create folders.",
        "! `open(\"input.txt\", \"w\")` by mistake destroys your input file, even if you write nothing.",
        "A small problem in the second example: in `\"C:\\Test Python\\exemplu.txt\"` the backslash starts an escape sequence. `\\T` and `\\e` do not exist, so it still works, but new Python versions give a warning, and a folder called `\\new` would contain a new line. Write `\"C:/Test Python/exemplu.txt\"` or a raw string `r\"C:\\Test Python\\exemplu.txt\"`."
      ],
    3: [
        "Everything that comes from a file is a **string**, also when it looks like a number.",
        "- `read()`: the whole file in one string, with all its `\\n` characters.",
        "- `readline()`: the next line, with its `\\n`. At the end of the file it gives `\"\"`.",
        "- `for line in f`: the same lines, without calling anything. This is the form to use by default.",
        "The empty line in the example is read as `\"\\n\"`, which is not the empty string. That is why `while s != \"\"` does not stop there.",
        "`print(s, end=\"\")` is used because s already ends with a new line. A normal `print(s)` would leave an empty line after each one.",
        "    with open(\"exemplu.txt\") as f:",
        "        for line in f:",
        "            print(len(line.strip()))",
        "! The file object remembers its position. After `read()` you are at the end, and a second `read()` returns `\"\"`."
      ],
    4: [
        "`readlines()` gives a list with all the lines, each one with its `\\n` (the last one may not have it).",
        "For numbers, the recipe is always the same: read text, `split()`, `int`.",
        "    numbers = [int(x) for x in f.read().split()]",
        "This one line works for the whole file because `split()` treats new lines like spaces.",
        "- Solution 1 keeps the whole file in memory, solution 2 only one line, but it still collects all the numbers in a list.",
        "- `numere.extend([...])` adds the numbers one by one. `append` would add the whole list as one element.",
        "! Mistake on the page: the conversion is made with `int`, not \"with the str method\". `str` goes the other way, from number to text."
      ],
    5: [
        "Solution 3 needs only a running total, not a list of all numbers. (It uses `readlines()`, which loads all lines anyway. `for linie in f` would be the one that saves memory.)",
        "The page explains why `split()` must be called without a parameter, but the reason given is not correct: `int(\"8\\n\")` works, because `int` ignores whitespace at the ends. The real problem is the **empty strings**:",
        "    \"1  2\".split(\" \")      # ['1', '', '2']",
        "    \"\\n\".split(\" \")        # ['\\n']",
        "- `int(\"\")` and `int(\"\\n\")` raise ValueError, so two spaces in a row or an empty line break `split(\" \")`.",
        "`write(s)` accepts only a string and writes exactly that string. In the example the three words come out glued together.",
        "! `f.write(12)` is a TypeError. Use `f.write(str(12) + \"\\n\")` or `f.write(f\"{x}\\n\")`."
      ],
    6: [
        "`writelines(L)` writes all the strings of a list, but in spite of its name it adds **no** new lines.",
        "- To put one word per line: `f.write(\"\\n\".join(words))`. The page calls `writelines` with the joined string. That works too, only because a string is a sequence of characters.",
        "**Closing** matters because of the *buffer*: Python collects the text in memory and writes it to the disk in larger pieces. If the file is not closed, the last piece may be lost.",
        "    with open(\"out.txt\", \"w\") as f:",
        "        f.write(\"safe\\n\")",
        "    # here the file is closed, whatever happened inside",
        "! Use `with` every time. It closes the file also when an error appears in the block. It does not handle the error: for that you still need `try`.",
        "The page says that a file is closed when its variable receives another file. In the usual Python this happens, but do not rely on it."
      ],
    7: [
        "The first program writes random numbers with ` + ` between them. Notice the shape of the loop: n - 1 numbers with a `+` after them, then the last number without one.",
        "- Shorter, with `join`: `f.write(\" + \".join([str(x) for x in numbers]))`.",
        "The second program reads the line, cuts it at `\"+\"` and adds. `int(\" 300 \")` works, so the spaces around the numbers do not matter.",
        "Then the same file is opened with `\"a\"`, and ` = 1555` lands at the end of the same line, because the file has no `\\n` at the end.",
        "! With `\"w\"` in place of `\"a\"`, only ` = 1555` would be left in the file.",
        "If you run the second program twice, the line is `12 + 300 = 312`, and `int(\"300 = 312\")` raises ValueError. The program expects a file without a result."
      ]
  },
  c5: {
    1: [
        "A **list** is an ordered, changeable (mutable) sequence. Its elements can be of any type, also other lists.",
        "The page shows the three shapes of a comprehension. Read them slowly, because Subject 1b of the exam is exactly this:",
        "- `[x + 1 for x in range(10)]`: transform every element",
        "- `[x**2 for x in range(10) if x % 2 == 0]`: **filter**, the `if` is after `for`, some elements are left out",
        "- `[x**2 if x % 2 == 0 else -x**2 for x in range(10)]`: **choose**, the `if ... else` is before `for`, no element is left out",
        "`-x**2` means `-(x**2)`, because `**` is stronger than the minus sign.",
        "The last example keeps the elements of L1 that are also in L2. It keeps duplicates and the order of L1, so the result is `[3, 5, 3]`.",
        "! `x in L2` walks through L2, so this example costs O(n · m). With a set in place of L2 it would be about O(n)."
      ],
    2: [
        "The first lines give two recipes to know by heart: a list of integers from one line, and the sum of the digits of a number read as text.",
        "    L = [int(x) for x in input(\"Values: \").split()]",
        "    s = sum([int(c) for c in input(\"x = \")])",
        "Slices work as for strings. The new thing is the slice **on the left** of `=`: it replaces that part of the list.",
        "- `L[1:6] = [-2, -3, -4]`: five elements go out, three come in, the list becomes shorter.",
        "- `L[1:1] = [2, 3]`: nothing goes out, so this is an insertion.",
        "- `L[1:3] = []`: a deletion.",
        "`L[-9:4]` mixes the two kinds of indices. First turn the negative one into a positive one: -9 + 10 = 1, so it is `L[1:4]`.",
        "! `L[1] = []` is not a deletion. It puts an empty list at position 1. Only a **slice** can be deleted like this."
      ],
    3: [
        "`del L[2]` removes one position, `del L[1:5]` four of them. Everything after them moves to the left.",
        "`+` makes a new list, `+=` extends the old one. The difference is visible when two names point to the same list:",
        "    A = [1]; B = A",
        "    A += [2]        # B is [1, 2] too",
        "    A = A + [3]     # A is a new list now, B stays [1, 2]",
        "Comparison goes element by element, until the first difference. `[1, 2, 3, 100] <= [1, 2, 4]` is True because 3 < 4. The 100 is never looked at.",
        "- If one list is the beginning of the other, the shorter one is smaller.",
        "! `==` between a number and a string is simply False. `<` between them is a TypeError, but only if the comparison gets that far."
      ],
    4: [
        "These functions do not change the list: `len`, `min`, `max`, `sum`, `sorted`, `list`.",
        "- `min` and `max` on a list of lists compare the inner lists as on the previous page: `[2, 1, 2]` is the minimum because the first elements are equal (2) and then 1 < 10.",
        "- `sum` works only for numbers. For strings use `\"\".join(L)`.",
        "- `sorted(L)` always returns a **list**, also for a string or a tuple: `sorted(\"cab\")` is `['a', 'b', 'c']`.",
        "    L = [3, 1, 2]",
        "    print(sorted(L, reverse=True), L)    # [3, 2, 1] [3, 1, 2]",
        "! `min([])` and `max([])` raise ValueError. `sum([])` is 0."
      ],
    5: [
        "Methods are called on the list: `L.append(x)`. Most of them **change** the list and return None.",
        "- `append(x)` adds exactly one element, `extend(seq)` adds each element of the sequence.",
        "- A string is a sequence of characters, so `extend(\"test\")` adds four elements. This is a favourite trap.",
        "- In `extend([10, 20, 30, [40, 50]])` only the outer level is opened. `[40, 50]` stays a list.",
        "    L = [1, 2]",
        "    print(len(L + [[3, 4]]), len(L + [3, 4]))    # 3 4",
        "! `L = L.append(5)` makes L equal to None. Write only `L.append(5)`."
      ],
    6: [
        "`insert(p, x)` puts x **before** the element at position p, so x gets position p. A position that is too large means \"at the end\", with no error.",
        "`index(x)` gives the first position of x, or ValueError. The page shows both ways to protect yourself: test with `in`, or catch the exception.",
        "- With `in` the list is searched twice, with `try` once. That is why the page calls the second one more efficient. Both are O(n).",
        "A second argument tells where to start the search. You need it for \"the second zero\":",
        "    L = [5, 0, 7, 0]",
        "    i = L.index(0)            # 1",
        "    j = L.index(0, i + 1)     # 3",
        "! `insert(0, x)` moves all the elements one place to the right: O(n). `append` is O(1)."
      ],
    7: [
        "Two ways to delete, and they are easy to mix up:",
        "- `remove(x)`: by **value**, only the first appearance, returns nothing, ValueError if x is missing",
        "- `pop(p)`: by **position**, returns the deleted element, IndexError if p does not exist",
        "`pop()` without an argument takes the last element, in O(1). `append` and `pop()` together make a **stack**.",
        "    L = [2, 1, 0]",
        "    L.remove(1)     # [2, 0]",
        "    L.pop(1)        # returns 0, L is [2]",
        "! The page says that `clear()` is the same as `L = []`. It is not quite so. `L.clear()` empties the list for everybody who has a reference to it. `L = []` only makes this one name point to a new list."
      ],
    8: [
        "`L.reverse()` and `L.sort()` work **in place** and return None. Their partners `L[::-1]` and `sorted(L)` return a new list.",
        "- `sort(reverse=True)` sorts in descending order. `sort(key=f)` sorts by `f(x)`: `words.sort(key=len)`.",
        "- All the elements must be comparable with each other: `[3, \"a\"].sort()` is a TypeError.",
        "- The sort is stable and costs O(n log n).",
        "The second half starts an experiment: several ways to build a list of 500 000 elements, measured with `time.time()`. The results are on the next page.",
        "    start = time.time()",
        "    # ... the code to measure ...",
        "    print(time.time() - start)",
        "! `print(L.sort())` prints None."
      ],
    9: [
        "Four ways need about 0.03 to 0.05 seconds. The fifth, `lista = lista + [x]`, needs 859 seconds, more than 14 minutes.",
        "Why? `lista + [x]` makes a **new** list and copies everything into it, at each step. The copies have 1, 2, 3, ..., n elements, in all about n²/2: O(n²).",
        "- `append` and `+=` add to the list that already exists. n steps cost O(n) in all.",
        "! This is a typical hidden cost for the complexity questions: `L + [x]`, `L[1:]` and `s = s + c` look like one step, but each one copies up to n elements."
      ],
    10: [
        "a) n first, then one number per line. b) Numbers until a 0 appears. c) n, then a list of zeros filled by position. d) All the numbers on one line, the most common one.",
        "- For b), the loop `while True` with `break` is the natural form, because you know only after reading that it was the last one.",
        "- Do not mix them up: `int(input())` for one number on a line, `input().split()` for several.",
        "- In c) `[0] * n` is safe because the elements are numbers.",
        "    L = [int(x) for x in input().split()]",
        "! `L = []` and then `L[0] = 5` is an IndexError. A position must exist before you assign to it. Use `append`, or create the list with its full length first."
      ],
    11: [
        "A matrix is a list of rows: `T[i]` is a row, `T[i][j]` is an element. `len(T)` is the number of rows, `len(T[0])` the number of columns.",
        "Version a) builds a new `linie` for each row and appends it. The line `linie = []` must stand **inside** the outer loop. If it stood before it, all the rows would be the same list.",
        "Version b) makes the zeros first, with two comprehensions, and then fills them in.",
        "In tests a whole row is on one line, so you need the short form:",
        "    T = [[int(x) for x in input().split()] for _ in range(m)]",
        "    for row in T:",
        "        print(*row)",
        "! `print(T)` shows brackets and commas. If the statement asks for \"without brackets or commas\", print row by row with `print(*row)`."
      ],
    12: [
        "The most important page of this lecture. `[[0] * n] * m` builds **one** row and repeats the reference to it m times. The change `T[1][3] = 7` appears in all the rows.",
        "    T = [[0] * 5 for _ in range(3)]     # right: three different rows",
        "- `[0] * 5` alone is fine: the elements are numbers, and `T[i] = 7` replaces an element, it does not change the number 0 itself.",
        "- You can check with `is`: in the wrong version `T[0] is T[1]` is True.",
        "Version c) reads rows until an empty line. The rows may have different lengths, so walk with `for j in range(len(T[i]))`.",
        "! Expect this in \"what does it print\" questions, and avoid it in Dynamic Programming, where you create tables all the time."
      ],
    13: [
        "`B = A` copies only the reference (the arrow). One list, two names: a change through one name is seen through the other.",
        "`A.copy()` makes a new list. `A[:]` and `list(A)` do the same.",
        "The last example shows the limit. `A[2] = 100` changes only A. `A[3][1] = -100` changes the inner list, and both A and B have an arrow to that same inner list.",
        "    A = [1, 2, 100, [4, -100, 6]]",
        "    B = [1, 2, 3, [4, -100, 6]]",
        "! Draw the arrows. A **shallow** copy copies one level. A list of numbers or strings needs no more. A matrix does."
      ],
    14: [
        "`copy.deepcopy(A)` copies all the levels, so A and B have nothing in common any more. It is slow, because it has to look inside every element. For a matrix of numbers `[row[:] for row in A]` does the same job faster.",
        "A **tuple** is a sequence that cannot be changed. The comma makes the tuple, not the brackets:",
        "- `(1,)` is a tuple with one element, `(1)` is the number 1",
        "- `t = 123, \"Popescu Ion\", 9.50` is a tuple with three elements",
        "    print(type((1)), type((1,)))    # int, tuple",
        "! `tuple(x)` needs a sequence: `tuple(\"ab\")` is `('a', 'b')`, but `tuple(5)` is a TypeError."
      ],
    15: [
        "`tuple(x + 1 for x in range(10))` builds a tuple. With brackets alone, `(x + 1 for x in range(10))`, you get a **generator**, an object that produces its values one by one later.",
        "Three small mistakes on the page:",
        "- the comments show the results with `[ ]`, but a tuple prints with `( )`",
        "- the second example assigns to `L` and then prints `t`, so it would show the old tuple",
        "- the heading says \"list comprehensions\", but these are generator expressions given to `tuple`",
        "Indices and slices are the same as for lists. Assignment is not allowed: `T[3] = 400` is a TypeError.",
        "To \"change\" position p you build a new tuple: `T[:p] + (new,) + T[p+1:]`. The old one stays as it was.",
        "! In `(new,)` the comma is needed. Without it, a tuple + a number is a TypeError."
      ],
    16: [
        "Everything on this page works as for lists, with one difference: the result is a new tuple and nothing is changed in place.",
        "`T += (4, 5)` seems to change T, but it makes a new tuple and moves the name T to it. The proof:",
        "    T = (1, 2, 3); U = T",
        "    T += (4, 5)",
        "    print(U)      # (1, 2, 3)",
        "With lists, U would show the new elements too.",
        "! Comparing tuples from left to right is what makes sorting by several criteria possible: `(-90, \"Ana\") < (-90, \"Eva\") < (-85, \"Tom\")`."
      ],
    17: [
        "`len`, `min`, `max`, `sum` and `sorted` work exactly as for lists.",
        "- For strings, `min` and `max` use the alphabetical order (by character codes): `\"constanta\" < \"exemplu\" < \"rest\" < \"test\"`. Capitals come before all small letters.",
        "- `sorted(T)` returns a **list**, because it has to build something it can rearrange.",
        "In the last example T is in fact a list (square brackets), but a tuple gives the same TypeError: 20 and \"101\" cannot be compared.",
        "    print(max((\"Zoe\", \"ana\")))     # ana, because \"Z\" < \"a\"",
        "! To find the longest word, use `max(T, key=len)`. Plain `max` gives the last one alphabetically."
      ],
    18: [
        "Tuples have only two methods: `count(x)` and `index(x)`. All the others would change the tuple.",
        "To get a sorted tuple: `T = tuple(sorted(T))`. The name T now points to a new tuple.",
        "`index` raises ValueError if the value is missing, as for lists, so test with `in` or use `try`.",
        "    T = (5, 7, 5)",
        "    print(T.count(5), T.index(7))    # 2 1",
        "! Asked \"what is the difference between list and tuple\"? Mutable or not. From that follow the rest: fewer methods, less memory, and a tuple of immutable values can be a dictionary key."
      ],
    19: [
        "The same experiment as for lists, with four versions: from a generator expression, from a list, with `+=`, with `+`.",
        "Guess the results before you turn the page. Remember that a tuple cannot grow. So what must `tuplu += (x,)` do at each step?",
        "    tuplu = tuple([x for x in range(5)])",
        "    print(tuplu)      # (0, 1, 2, 3, 4)",
        "- `500_000` is the number 500000. The underscore only makes it easier to read."
      ],
    20: [
        "For lists `+=` was fast. For tuples it takes about 15 minutes, just like `+`: every step copies the whole tuple, O(n²) in all.",
        "! To build a tuple step by step, collect in a **list** with `append` and call `tuple(...)` once at the end.",
        "Copying: `b = a` is safe as long as the tuple holds only immutable values (numbers, strings, tuples), because nobody can change them.",
        "If it contains a list, that list can be changed through any of the names. The tuple still holds the same arrow. Only the list behind it is different.",
        "    a = (1, [2, 3])",
        "    a[1].append(4)      # allowed: a is (1, [2, 3, 4])",
        "    # a[1] = []         # TypeError: the arrow cannot be moved",
        "For an independent copy in this case, use `copy.deepcopy(a)`."
      ],
    21: [
        "**Packing**: several values on the right, one name on the left. **Unpacking**: one sequence on the right, several names on the left.",
        "The two together give the swap `a, b = b, a` and functions that return more results.",
        "The numbers must match, or you get ValueError. With a star, one variable takes all that is left, always as a **list**, possibly an empty one:",
        "    first, *rest = [7]",
        "    print(first, rest)      # 7 []",
        "- Only one star is allowed on the left side, otherwise Python could not know how to share the values.",
        "! `grupa, *nume, medie = t` is a very handy way to read a record with a name made of several words."
      ],
    22: [
        "The comments under the first example were copied from the page before. The program really prints Group = 132 and Average = 10.",
        "In a call, `*` hands over the elements as separate arguments: `print(*[1, 2, 3])` is `print(1, 2, 3)`.",
        "- `print(*matrice, sep=\"\\n\")` prints each row on its own line, but still with brackets, because each argument is a list.",
        "- `for linie in matrice: print(*linie)` prints only the numbers. This is the form the lab test wants.",
        "    print(*[1, 2, 3], sep=\" + \")     # 1 + 2 + 3",
        "! `print(*L)` cannot replace `join` inside `f.write(...)`. For a file use `print(*L, file=f)` or `f.write(\" \".join(map(str, L)) + \"\\n\")`."
      ]
  },
  lab4: {
    1: [
        "Problems 1 to 10 are exercises for Subject 1b. Before you write one, ask three questions: what do I walk through, what do I put in the result, which condition?",
        "- Condition on the value: `[x for x in L if ...]` (6). On the position: `range(1, len(L), 2)` or `enumerate` (7, 8).",
        "- Every element gives something, but not the same thing: `A if test else B` in front (3, 5).",
        "- For 9 stop at `len(L) - 1`. For 10 think `s[i:] + s[:i]`.",
        "Problems 11 to 17 change a list. \"Without auxiliary lists\" means **in place**: `del`, `insert`, assignment to a slice.",
        "! In 14, 16 and 17 the list changes while you walk through it. Use `while` with your own index, or go from the end to the start.",
        "In 15 do not add k numbers for each window. Move the window: add the new element, subtract the old one.",
        "All these problems are in the exercises of this site, with tests."
      ],
    2: [
        "These are classics that come back later in the course.",
        "- 18, the sieve: cross out the multiples of each prime p, starting from p · p. Almost linear.",
        "- 19, a **frequency array**: position x counts how many times x appears. Good for small natural numbers.",
        "- 20, two indices moving through two sorted lists. This is the merge step of Merge Sort: O(m + n).",
        "- 21, Pascal: each row is made from the one before it. `f\"{x:>3}\"` aligns to the right on 3 characters.",
        "For 22 to 26 only links are given. Short statements: count the elements equal to max - min (22), fewest merges of neighbours that give a palindrome (23), can two lists be reordered to have equal ratios (24), longest increasing run (25), next permutation (26).",
        "! In the example of 21 the first column has spaces in front too. The official solution removes them with `lstrip()`, so its output is not the one in the statement."
      ]
  },
  lab5: {
    1: [
        "Two habits to practise on this page: read a file line by line, and read a matrix with a double comprehension.",
        "    m, n = [int(x) for x in input().split()]",
        "    a = [[int(x) for x in input().split()] for _ in range(m)]",
        "- 2: cut at `\"=\"`, then at `\"*\"`. The grade in the example is 6: five right answers plus the free point.",
        "- 4: `a.insert(k, [0] * n)` puts the row after the first k rows, which is what \"between rows k and k+1\" means.",
        "- 5: make the list of products, then `products.count(max(products))`.",
        "- 6: take `k % n` first, because k may be larger than n. Then glue two slices.",
        "! When you copy a file, write the lines exactly as they were read. They already have their `\\n`, so do not add another one."
      ],
    2: [
        "- 7: the transposed matrix has n rows and m columns: `[[a[i][j] for i in range(m)] for j in range(n)]`.",
        "- 8: two `for` parts in one comprehension walk through all the elements.",
        "- 9: leaving out the largest element gives the smallest sum: `sum(row) - max(row)`.",
        "- 10: rows with an odd position are printed as `row[::-1]`.",
        "- 11: start in the top right corner, and each step removes a row or a column. O(m + n).",
        "- 13: `a.sort(key=sum)`.",
        "- 16: transpose, then reverse each row.",
        "The links without a statement: count the rows with all elements equal (12), rows in ascending order of their sums (13), an n × n matrix with the last digits of the Fibonacci numbers (14), the values that repeat in the south zone of a matrix (15).",
        "! Learn the conditions for the zones: main diagonal i = j, secondary diagonal i + j = n - 1."
      ]
  },
  lab8: {
    1: [
        "`maketrans` builds the table, `translate` applies it:",
        "    t = str.maketrans(\"ab\", \"xy\", \"!\")     # a -> x, b -> y, ! disappears",
        "    print(\"ab!ba\".translate(t))            # xyyx",
        "- Example 4 needs the version with a dictionary, because one digit becomes several letters. The page lists 1 to 4, but 0 is smaller than 5 as well.",
        "A **regular expression** describes the shape of a text. Simple characters stand for themselves, **metacharacters** have a job. To find a metacharacter as a character, put a backslash before it: `\\.`",
        "The pattern `\\d{2}\\.\\d{2}\\.\\d{4}` says: 2 digits, a point, 2 digits, a point, 4 digits.",
        "! Write patterns as raw strings: `r\"\\d+\"`."
      ],
    2: [
        "The pattern for a date also accepts 99.99.9999. Use the expression to **find**, then check the values in Python.",
        "- `findall`: list of all matches. `search`: first match anywhere. `match`: only at the start. `sub`: replace. `split`: cut.",
        "- \"Only if preceded by a certain string\": put that string in a group and write it back with `\\1`, or use a lookbehind `(?<=...)`.",
        "- \"Numbers followed by lei\": `re.findall(r\"(\\d+) lei\", s)` returns only the numbers.",
        "For `log.txt`: the lines of users have an e-mail in round brackets, the automatic ones do not. A dictionary name -> list of moments gives the output file directly.",
        "! `search` and `match` return None when nothing fits. Always test the result before `.group(1)`."
      ],
    3: [
        "From text to date: `datetime.strptime(text, format)`. From date to text: `d.strftime(format)`. Codes: `%d %m %Y %H %M`, where `%M` means minutes.",
        "    start = datetime.strptime(\"20-11-2024 18:00\", \"%d-%m-%Y %H:%M\")",
        "    end = start + timedelta(minutes=120)",
        "Two reservations overlap when each one starts before the other one ends: `s1 < e2 and s2 < e1`.",
        "The examples on this page have mistakes:",
        "- if there are 33 days until 20-12-2024 and 18 until 05-12-2024, then today is 17-11-2024 and there are 45 days until 01-01-2025, not 47. The conference of 25-11-2024 would still be ahead.",
        "- Maria (20/11) and Ion (19/11) do not overlap, their reservations are on different days.",
        "! A program with `datetime.now()` gives another answer every day. To test it, use a fixed moment: `now = datetime(2024, 11, 19, 12, 0)`."
      ]
  }
});
