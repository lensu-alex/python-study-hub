window.PY_EX = (window.PY_EX || []).concat([
  { id: "lab4-1", title: "Words that start with a vowel", lvl: 1, lesson: "l12", src: "Lab 4 · problem 1", doc: "lab4", p: 1,
    task: [
      "Write a function `vowel_words(sentence)` that returns the list of the words of the sentence that start with a vowel (a, e, i, o, u, small or capital), in their order.",
      "Words are separated by one or more spaces. Use a list comprehension.",
      "    vowel_words(\"  Ana   has two  apples \")   ->   ['Ana', 'apples']"
    ],
    starter: String.raw`def vowel_words(sentence):
    # your code
    return []

print(vowel_words("  Ana   has two  apples "))
`,
    solution: String.raw`def vowel_words(sentence):
    return [w for w in sentence.split() if w[0] in "aeiouAEIOU"]

print(vowel_words("  Ana   has two  apples "))
`,
    hints: ["`split()` with nothing in the brackets handles any number of spaces.", "The filter goes at the end of the comprehension: `[w for w in ... if ...]`."],
    explain: [
      "`split()` never produces empty words, so `w[0]` always exists. With `split(\" \")` two spaces in a row would give an empty string and `w[0]` would crash with IndexError.",
      "Cost: O(n), where n is the length of the sentence."
    ],
    tests: [
      { name: "example", call: "vowel_words(\"  Ana   has two  apples \")", value: "['Ana', 'apples']" },
      { name: "no vowel", call: "vowel_words(\"two pears\")", value: "[]" },
      { name: "empty sentence", call: "vowel_words(\"   \")", value: "[]" },
      { name: "capitals and repeats", call: "vowel_words(\"Under an old Elm, under it\")", value: "['Under', 'an', 'old', 'Elm,', 'under', 'it']" }
    ] },
  { id: "lab4-2", title: "Caesar cipher", lvl: 2, lesson: "l12", src: "Lab 4 · problem 2", doc: "lab4", p: 1,
    task: [
      "In the Caesar cipher every letter moves k places forward in the alphabet, and after z comes a again.",
      "Write `caesar(text, k)` that returns the encrypted text. Small letters stay small, capitals stay capital, and every other character stays as it is. `k` can also be negative or larger than 26.",
      "    caesar(\"Abc-XYZ 123!\", 3)   ->   'Def-ABC 123!'"
    ],
    starter: String.raw`def caesar(text, k):
    # your code
    return text

print(caesar("Abc-XYZ 123!", 3))
`,
    solution: String.raw`def shift(c, k):
    if "a" <= c <= "z":
        return chr((ord(c) - ord("a") + k) % 26 + ord("a"))
    if "A" <= c <= "Z":
        return chr((ord(c) - ord("A") + k) % 26 + ord("A"))
    return c

def caesar(text, k):
    return "".join([shift(c, k) for c in text])

print(caesar("Abc-XYZ 123!", 3))
`,
    hints: ["Write a small function that shifts one character, then use it in a comprehension.", "`ord(c) - ord(\"a\")` is the place of the letter, from 0 to 25. Add k, take `% 26`, then go back with `chr`.", "Join the list of characters with `\"\".join(...)`."],
    explain: [
      "`% 26` does the wrap-around. In Python the remainder is never negative when we divide by a positive number, so a negative k works too: `(0 - 3) % 26` is 23, the place of x.",
      "Decrypting is `caesar(text, -k)`."
    ],
    tests: [
      { name: "example", call: "caesar(\"Abc-XYZ 123!\", 3)", value: "'Def-ABC 123!'" },
      { name: "decrypt", call: "caesar(\"Def-ABC 123!\", -3)", value: "'Abc-XYZ 123!'" },
      { name: "large k", call: "caesar(\"az\", 27)", value: "'ba'" },
      { name: "empty", call: "caesar(\"\", 5)", value: "''" }
    ] },
  { id: "lab4-3", title: "Bird language", lvl: 1, lesson: "l12", src: "Lab 4 · problem 3", doc: "lab4", p: 1,
    task: [
      "Children in Romania play with a \"bird language\": after each vowel you add the letter p and the vowel once more.",
      "Write `bird(text)` that returns the translated text. The repeated vowel is always small, even after a capital.",
      "    bird(\"Ana are mere.\")   ->   'Apanapa aparepe meperepe.'"
    ],
    starter: String.raw`def bird(text):
    # your code
    return text

print(bird("Ana are mere."))
`,
    solution: String.raw`def bird(text):
    return "".join([c + "p" + c.lower() if c in "aeiouAEIOU" else c for c in text])

print(bird("Ana are mere."))
`,
    hints: ["Every character gives something: a vowel gives 3 characters, another one gives itself. That is an `A if test else B` at the front of the comprehension."],
    explain: [
      "The choice stands before `for`, because every character must stay in the text. A test after `for` would throw the consonants away.",
      "Cost: O(n)."
    ],
    tests: [
      { name: "example", call: "bird(\"Ana are mere.\")", value: "'Apanapa aparepe meperepe.'" },
      { name: "no vowels", call: "bird(\"brr!\")", value: "'brr!'" },
      { name: "capitals", call: "bird(\"OU\")", value: "'OpoUpu'" },
      { name: "empty", call: "bird(\"\")", value: "''" }
    ] },
  { id: "lab4-4", title: "The letters from a to z", lvl: 1, lesson: "l12", src: "Lab 4 · problem 4", doc: "lab4", p: 1,
    task: [
      "Write `letters()` that returns the list of the small letters `['a', 'b', ..., 'z']`. Use `ord`, `chr` and a comprehension, do not type the alphabet."
    ],
    starter: String.raw`def letters():
    # your code
    return []

print(letters())
`,
    solution: String.raw`def letters():
    return [chr(code) for code in range(ord("a"), ord("z") + 1)]

print(letters())
`,
    hints: ["`ord(\"a\")` is 97 and `ord(\"z\")` is 122. The end of `range` is not included."],
    explain: [
      "The codes of the letters are consecutive numbers, so a range from `ord(\"a\")` to `ord(\"z\") + 1` covers them all. Without the `+ 1` the z is lost."
    ],
    tests: [
      { name: "all letters", call: "\"\".join(letters())", value: "'abcdefghijklmnopqrstuvwxyz'" },
      { name: "it is a list of 26", call: "len(letters())", value: "26" },
      { name: "type and ends", check: "L = letters(); assert type(L) is list and L[0] == 'a' and L[-1] == 'z', 'a list from a to z'" }
    ] },
  { id: "lab4-5", title: "1, -2, 3, -4, ...", lvl: 1, lesson: "l12", src: "Lab 4 · problem 5", doc: "lab4", p: 1,
    task: [
      "Write `signs(n)` that returns the list `[1, -2, 3, -4, ...]` up to n, with the right sign on n.",
      "    signs(5)   ->   [1, -2, 3, -4, 5]"
    ],
    starter: String.raw`def signs(n):
    # your code
    return []

print(signs(5))
`,
    solution: String.raw`def signs(n):
    return [i if i % 2 == 1 else -i for i in range(1, n + 1)]

print(signs(5))
`,
    hints: ["Odd numbers keep their sign, even numbers change it."],
    explain: [
      "Every i from 1 to n gives one value, so the choice stands before `for`.",
      "A variant with a formula: `[i * (-1) ** (i + 1) for i in range(1, n + 1)]`."
    ],
    tests: [
      { name: "example", call: "signs(5)", value: "[1, -2, 3, -4, 5]" },
      { name: "even n", call: "signs(8)", value: "[1, -2, 3, -4, 5, -6, 7, -8]" },
      { name: "n = 1", call: "signs(1)", value: "[1]" },
      { name: "n = 0", call: "signs(0)", value: "[]" }
    ] },
  { id: "lab4-6", title: "Odd values", lvl: 1, lesson: "l12", src: "Lab 4 · problem 6", doc: "lab4", p: 1,
    task: [
      "Write `odd_values(L)` that returns the list of the odd numbers in `L`, in their order. The numbers are integers and may be negative."
    ],
    starter: String.raw`def odd_values(L):
    # your code
    return []

print(odd_values([2, 3, 4, 5, 6, 7]))
`,
    solution: String.raw`def odd_values(L):
    return [x for x in L if x % 2 != 0]

print(odd_values([2, 3, 4, 5, 6, 7]))
`,
    hints: ["A filter: `[x for x in L if ...]`."],
    explain: [
      "In Python `-3 % 2` is 1, so `x % 2 == 1` is right for negative numbers too. In C it would be -1, and that is why `!= 0` is the safe habit."
    ],
    tests: [
      { name: "example", call: "odd_values([2, 3, 4, 5, 6, 7])", value: "[3, 5, 7]" },
      { name: "negative", call: "odd_values([-3, -2, 0, 1])", value: "[-3, 1]" },
      { name: "none", call: "odd_values([2, 4])", value: "[]" }
    ] },
  { id: "lab4-7", title: "Elements at odd positions", lvl: 1, lesson: "l12", src: "Lab 4 · problem 7", doc: "lab4", p: 1,
    task: [
      "Write `at_odd_positions(L)` that returns the elements found at the odd positions 1, 3, 5, ... (positions start at 0)."
    ],
    starter: String.raw`def at_odd_positions(L):
    # your code
    return []

print(at_odd_positions([10, 11, 12, 13, 14, 15]))
`,
    solution: String.raw`def at_odd_positions(L):
    return [L[i] for i in range(1, len(L), 2)]

print(at_odd_positions([10, 11, 12, 13, 14, 15]))
`,
    hints: ["Go through the positions 1, 3, 5, ... with `range(1, len(L), 2)`."],
    explain: [
      "Compare with the previous problem: there the test was about the value, here it is about the position.",
      "The shortest form is a slice: `L[1::2]`."
    ],
    tests: [
      { name: "example", call: "at_odd_positions([10, 11, 12, 13, 14, 15])", value: "[11, 13, 15]" },
      { name: "odd length", call: "at_odd_positions([1, 2, 3])", value: "[2]" },
      { name: "one element", call: "at_odd_positions([7])", value: "[]" }
    ] },
  { id: "lab4-8", title: "Same parity as the position", lvl: 2, lesson: "l12", src: "Lab 4 · problem 8", doc: "lab4", p: 1,
    task: [
      "Write `same_parity(L)` that returns the elements that have the same parity as their position (positions start at 0).",
      "    same_parity([2, 4, 1, 7, 5, 1, 8, 10])   ->   [2, 7, 1, 8]"
    ],
    starter: String.raw`def same_parity(L):
    # your code
    return []

print(same_parity([2, 4, 1, 7, 5, 1, 8, 10]))
`,
    solution: String.raw`def same_parity(L):
    return [x for i, x in enumerate(L) if i % 2 == x % 2]

print(same_parity([2, 4, 1, 7, 5, 1, 8, 10]))
`,
    hints: ["You need the position and the value at the same time: `enumerate(L)`."],
    explain: [
      "`enumerate(L)` gives the pairs (0, L[0]), (1, L[1]), ... and `for i, x in ...` unpacks each pair.",
      "Without enumerate: `[L[i] for i in range(len(L)) if i % 2 == L[i] % 2]`."
    ],
    tests: [
      { name: "example", call: "same_parity([2, 4, 1, 7, 5, 1, 8, 10])", value: "[2, 7, 1, 8]" },
      { name: "all", call: "same_parity([0, 1, 2, 3])", value: "[0, 1, 2, 3]" },
      { name: "none", call: "same_parity([1, 2, 3])", value: "[]" },
      { name: "empty", call: "same_parity([])", value: "[]" }
    ] },
  { id: "lab4-9", title: "Pairs of neighbours", lvl: 1, lesson: "l14", src: "Lab 4 · problem 9", doc: "lab4", p: 1,
    task: [
      "Write `neighbours(L)` that returns the list of the tuples made of elements at neighbouring positions.",
      "    neighbours([1, 2, 3, 4])   ->   [(1, 2), (2, 3), (3, 4)]"
    ],
    starter: String.raw`def neighbours(L):
    # your code
    return []

print(neighbours([1, 2, 3, 4]))
`,
    solution: String.raw`def neighbours(L):
    return [(L[i], L[i + 1]) for i in range(len(L) - 1)]

print(neighbours([1, 2, 3, 4]))
`,
    hints: ["A list with n elements has n - 1 neighbouring pairs, so i stops before the last position.", "The tuple in a comprehension needs its brackets: `[(a, b) for ...]`."],
    explain: [
      "`range(len(L) - 1)` keeps `L[i + 1]` inside the list. For an empty list it is `range(-1)`, which is empty, so nothing breaks.",
      "The same with zip: `list(zip(L, L[1:]))` pairs the list with itself moved by one place."
    ],
    tests: [
      { name: "example", call: "neighbours([1, 2, 3, 4])", value: "[(1, 2), (2, 3), (3, 4)]" },
      { name: "one element", call: "neighbours([5])", value: "[]" },
      { name: "empty", call: "neighbours([])", value: "[]" },
      { name: "strings", call: "neighbours([\"a\", \"b\", \"c\"])", value: "[('a', 'b'), ('b', 'c')]" }
    ] },
  { id: "lab4-10", title: "Circular permutations of a string", lvl: 1, lesson: "l12", src: "Lab 4 · problem 10", doc: "lab4", p: 1,
    task: [
      "Write `rotations(s)` that returns the list of all circular permutations of `s`: the first letter moves to the end, again and again, starting with `s` itself.",
      "    rotations(\"abcde\")   ->   ['abcde', 'bcdea', 'cdeab', 'deabc', 'eabcd']"
    ],
    starter: String.raw`def rotations(s):
    # your code
    return []

print(rotations("abcde"))
`,
    solution: String.raw`def rotations(s):
    return [s[i:] + s[:i] for i in range(len(s))]

print(rotations("abcde"))
`,
    hints: ["After i steps the text is \"everything from i on\" followed by \"the first i letters\"."],
    explain: [
      "`s[i:] + s[:i]` cuts the string at i and swaps the two parts. There are n rotations of length n, so the cost is O(n²)."
    ],
    tests: [
      { name: "example", call: "rotations(\"abcde\")", value: "['abcde', 'bcdea', 'cdeab', 'deabc', 'eabcd']" },
      { name: "one letter", call: "rotations(\"x\")", value: "['x']" },
      { name: "equal letters", call: "rotations(\"aa\")", value: "['aa', 'aa']" },
      { name: "empty", call: "rotations(\"\")", value: "[]" }
    ] },
  { id: "lab4-11", title: "Replace the even positions", lvl: 1, lesson: "l11", src: "Lab 4 · problem 11", doc: "lab4", p: 1,
    task: [
      "Write `replace_even(L1, L2)` for two lists of the same length. It changes `L1` in place: the elements at the positions 0, 2, 4, ... are replaced by the ones at the same positions in `L2`. Use a slice. The function returns nothing.",
      "    L1 = [10, 11, 12, 13], L2 = [1, 2, 3, 4]   ->   L1 becomes [1, 11, 3, 13]"
    ],
    starter: String.raw`def replace_even(L1, L2):
    # your code
    pass

a = [10, 11, 12, 13]
replace_even(a, [1, 2, 3, 4])
print(a)
`,
    solution: String.raw`def replace_even(L1, L2):
    L1[::2] = L2[::2]

a = [10, 11, 12, 13]
replace_even(a, [1, 2, 3, 4])
print(a)
`,
    hints: ["`L[::2]` is every second element, starting with position 0. A slice can also stand on the left of `=`."],
    explain: [
      "A slice with a step on the left side must receive exactly as many values as it covers, otherwise Python raises ValueError. Here both lists have the same length, so the numbers match.",
      "The change is made inside the list the caller has. `L1 = ...` would only move the local name to a new list."
    ],
    tests: [
      { name: "example", check: "a = [10, 11, 12, 13]; replace_even(a, [1, 2, 3, 4]); assert a == [1, 11, 3, 13], 'a must become [1, 11, 3, 13]'" },
      { name: "odd length", check: "a = [1, 2, 3]; replace_even(a, [7, 8, 9]); assert a == [7, 2, 9], 'a must become [7, 2, 9]'" },
      { name: "empty lists", check: "a = []; replace_even(a, []); assert a == [], 'an empty list stays empty'" },
      { name: "L2 is not changed", check: "a = [1, 2]; b = [3, 4]; replace_even(a, b); assert b == [3, 4] and a == [3, 2], 'only L1 changes'" }
    ] },
  { id: "lab4-12", title: "Delete the first k elements, four ways", lvl: 2, lesson: "l11", src: "Lab 4 · problem 12", doc: "lab4", p: 1,
    task: [
      "Write four functions that get rid of the first k elements of a list (`k` ≥ 0, and it may be larger than the length: then the list becomes empty).",
      "- `drop_new(L, k)` returns a new list and leaves `L` as it was",
      "- `drop_del(L, k)` changes `L` in place with `del`",
      "- `drop_slice(L, k)` changes `L` in place by assigning to a slice",
      "- `drop_pop(L, k)` changes `L` in place with `pop`"
    ],
    starter: String.raw`def drop_new(L, k):
    return L

def drop_del(L, k):
    pass

def drop_slice(L, k):
    pass

def drop_pop(L, k):
    pass
`,
    solution: String.raw`def drop_new(L, k):
    return L[k:]

def drop_del(L, k):
    del L[:k]

def drop_slice(L, k):
    L[:k] = []

def drop_pop(L, k):
    for _ in range(min(k, len(L))):
        L.pop(0)
`,
    hints: ["The first k elements are `L[:k]`, the rest is `L[k:]`.", "`pop(0)` removes the first element. On an empty list it raises IndexError, so do it at most `len(L)` times."],
    explain: [
      "Slices do not mind a k that is too large, but `pop` does. That is why the last version needs `min(k, len(L))`.",
      "Cost: the first three are O(n). `pop(0)` moves all the remaining elements one place to the left, so k pops cost O(k · n). It is the slow way."
    ],
    tests: [
      { name: "new list", check: "a = [1, 2, 3, 4, 5]; b = drop_new(a, 2); assert b == [3, 4, 5] and a == [1, 2, 3, 4, 5], 'drop_new returns [3, 4, 5] and leaves the list alone'" },
      { name: "del", check: "a = [1, 2, 3, 4, 5]; drop_del(a, 2); assert a == [3, 4, 5], 'drop_del must leave [3, 4, 5]'" },
      { name: "slice", check: "a = [1, 2, 3, 4, 5]; drop_slice(a, 2); assert a == [3, 4, 5], 'drop_slice must leave [3, 4, 5]'" },
      { name: "pop", check: "a = [1, 2, 3, 4, 5]; drop_pop(a, 2); assert a == [3, 4, 5], 'drop_pop must leave [3, 4, 5]'" },
      { name: "k = 0 and k too large", check: "for f in (drop_del, drop_slice, drop_pop): a = [1, 2]; f(a, 0); b = [1, 2]; f(b, 9); assert a == [1, 2] and b == [], f.__name__ + ' with k = 0 or k = 9'" }
    ] },
  { id: "lab4-13", title: "Cut between the first two zeros", lvl: 2, lesson: "l11", src: "Lab 4 · problem 13", doc: "lab4", p: 1,
    task: [
      "Write `cut_zeros(L)` that deletes from `L`, in place, everything from the first zero to the second zero, both zeros included. With fewer than two zeros the list stays as it is. The function returns nothing.",
      "    [5, 0, 7, 8, 0, 9, 0]   ->   [5, 9, 0]"
    ],
    starter: String.raw`def cut_zeros(L):
    # your code
    pass

a = [5, 0, 7, 8, 0, 9, 0]
cut_zeros(a)
print(a)
`,
    solution: String.raw`def cut_zeros(L):
    if L.count(0) >= 2:
        i = L.index(0)
        j = L.index(0, i + 1)
        del L[i:j + 1]

a = [5, 0, 7, 8, 0, 9, 0]
cut_zeros(a)
print(a)
`,
    hints: ["`L.index(0)` is the position of the first zero. `L.index(0, start)` searches from `start` on.", "`del L[i:j + 1]` deletes the positions i, ..., j."],
    explain: [
      "The second search starts at `i + 1`, right after the first zero. If it started at i it would find the same zero again.",
      "`index` raises ValueError when the value is missing, so we count first. A `try ... except ValueError` around the searches works as well."
    ],
    tests: [
      { name: "example", check: "a = [5, 0, 7, 8, 0, 9, 0]; cut_zeros(a); assert a == [5, 9, 0], 'the list must become [5, 9, 0]'" },
      { name: "one zero", check: "a = [1, 0, 2]; cut_zeros(a); assert a == [1, 0, 2], 'one zero: nothing changes'" },
      { name: "zeros side by side", check: "a = [0, 0, 3]; cut_zeros(a); assert a == [3], 'the list must become [3]'" },
      { name: "no zero", check: "a = [4]; cut_zeros(a); assert a == [4], 'no zero: nothing changes'" }
    ] },
  { id: "lab4-14", title: "Delete all zeros", lvl: 2, lesson: "l13", src: "Lab 4 · problem 14", doc: "lab4", p: 1,
    task: [
      "Write `remove_zeros(L)` that deletes all the zeros from `L`, in place, and returns nothing.",
      "    [0, 1, 0, 0, 2, 0]   ->   [1, 2]"
    ],
    starter: String.raw`def remove_zeros(L):
    # your code
    pass

a = [0, 1, 0, 0, 2, 0]
remove_zeros(a)
print(a)
`,
    solution: String.raw`def remove_zeros(L):
    L[:] = [x for x in L if x != 0]

a = [0, 1, 0, 0, 2, 0]
remove_zeros(a)
print(a)
`,
    hints: ["Do not remove from a list while a `for x in L` loop walks over it: elements get skipped.", "Build the list of the elements you keep, then put it back into the same list with `L[:] = ...`."],
    explain: [
      "`L[:] = ...` replaces the content of the existing list, so the caller sees the change. `L = ...` would not do that.",
      "Cost O(n). The loop `while 0 in L: L.remove(0)` is also right, but each step searches from the start: O(n²).",
      "A third way without a second list: go backwards, `for i in range(len(L) - 1, -1, -1): if L[i] == 0: del L[i]`."
    ],
    tests: [
      { name: "example", check: "a = [0, 1, 0, 0, 2, 0]; remove_zeros(a); assert a == [1, 2], 'the list must become [1, 2]'" },
      { name: "only zeros", check: "a = [0, 0, 0]; remove_zeros(a); assert a == [], 'the list must become []'" },
      { name: "no zeros", check: "a = [3, 4]; remove_zeros(a); assert a == [3, 4], 'nothing to delete'" }
    ] },
  { id: "lab4-15", title: "Remove the window with the smallest sum", lvl: 3, lesson: "l11", src: "Lab 4 · problem 15", doc: "lab4", p: 1,
    task: [
      "Write `remove_min_window(L, k)` that deletes from `L`, in place, the k consecutive elements with the smallest sum. If several groups have the same smallest sum, delete the leftmost one. Do not build other lists. You know that 1 ≤ k ≤ len(L).",
      "    L = [5, 2, 1, 3, 4, 1, 1, 10], k = 3   ->   [5, 4, 1, 1, 10]"
    ],
    starter: String.raw`def remove_min_window(L, k):
    # your code
    pass

a = [5, 2, 1, 3, 4, 1, 1, 10]
remove_min_window(a, 3)
print(a)
`,
    solution: String.raw`def remove_min_window(L, k):
    s = 0
    for i in range(k):
        s += L[i]
    best, start = s, 0
    for i in range(1, len(L) - k + 1):
        s += L[i + k - 1] - L[i - 1]    # one element enters, one leaves
        if s < best:
            best, start = s, i
    del L[start:start + k]

a = [5, 2, 1, 3, 4, 1, 1, 10]
remove_min_window(a, 3)
print(a)
`,
    hints: ["There are len(L) - k + 1 groups. Keep the smallest sum and the place where it starts.", "When the group moves one step to the right, one element enters and one leaves. You do not need to add everything again."],
    explain: [
      "This is the **sliding window**: the new sum comes from the old one in O(1), so the whole search is O(n). Adding k elements for each group would cost O(n · k), and `sum(L[i:i+k])` also builds a small helper list each time.",
      "The strict `<` keeps the leftmost group when sums are equal."
    ],
    tests: [
      { name: "example", check: "a = [5, 2, 1, 3, 4, 1, 1, 10]; remove_min_window(a, 3); assert a == [5, 4, 1, 1, 10], 'the list must become [5, 4, 1, 1, 10]'" },
      { name: "whole list", check: "a = [1, 2]; remove_min_window(a, 2); assert a == [], 'the list must become []'" },
      { name: "k = 1", check: "a = [3, 1, 2, 1]; remove_min_window(a, 1); assert a == [3, 2, 1], 'the first 1 goes away'" },
      { name: "window at the end", check: "a = [9, 9, 1, 0]; remove_min_window(a, 2); assert a == [9, 9], 'the list must become [9, 9]'" }
    ] },
  { id: "lab4-16", title: "Remove duplicates from a sorted list", lvl: 2, lesson: "l11", src: "Lab 4 · problem 16", doc: "lab4", p: 1,
    task: [
      "One line of input holds natural numbers in ascending order, separated by spaces. Print the numbers without duplicates, on one line, separated by one space."
    ],
    stdin: "1 1 2 2 2 3 4 4 5\n",
    starter: String.raw`L = [int(x) for x in input().split()]
# your code
print(*L)
`,
    solution: String.raw`L = [int(x) for x in input().split()]
i = len(L) - 1
while i > 0:
    if L[i] == L[i - 1]:
        del L[i]
    i -= 1
print(*L)
`,
    hints: ["In a sorted list, equal values are neighbours. Compare each element with the one before it.", "If you delete while you go, go from the end to the start: the positions you still have to visit do not move."],
    explain: [
      "Going backwards is safe because `del L[i]` only moves the elements after i, and those were already checked.",
      "Each `del` may move O(n) elements, so the worst case is O(n²). In O(n): build a new list and append x only if it differs from the last one kept, `if not R or R[-1] != x: R.append(x)`."
    ],
    tests: [
      { name: "example", stdin: "1 1 2 2 2 3 4 4 5\n", stdout: "1 2 3 4 5" },
      { name: "all equal", stdin: "7 7 7 7\n", stdout: "7" },
      { name: "no duplicates", stdin: "0 10 20\n", stdout: "0 10 20" },
      { name: "one number", stdin: "3\n", stdout: "3" }
    ] },
  { id: "lab4-17", title: "A zero after each negative number", lvl: 2, lesson: "l13", src: "Lab 4 · problem 17", doc: "lab4", p: 1,
    task: [
      "Write `insert_zeros(L)` that inserts a 0 after each negative element of the list of real numbers `L`, in place, without another list. The function returns nothing.",
      "    [1.5, -2, 3, -4.5]   ->   [1.5, -2, 0, 3, -4.5, 0]"
    ],
    starter: String.raw`def insert_zeros(L):
    # your code
    pass

a = [1.5, -2, 3, -4.5]
insert_zeros(a)
print(a)
`,
    solution: String.raw`def insert_zeros(L):
    i = 0
    while i < len(L):
        if L[i] < 0:
            L.insert(i + 1, 0)
            i += 1              # jump over the new 0
        i += 1

a = [1.5, -2, 3, -4.5]
insert_zeros(a)
print(a)
`,
    hints: ["The list grows while you walk, so use `while i < len(L)`: the length is checked again at every step.", "`L.insert(p, x)` puts x before position p."],
    explain: [
      "With `for i in range(len(L))` the number of steps is fixed at the start, and the elements pushed past the old end are never checked. The `while` sees the new length.",
      "Another safe way is to go from the last position to the first: insertions then only move elements that are already done."
    ],
    tests: [
      { name: "example", check: "a = [1.5, -2, 3, -4.5]; insert_zeros(a); assert a == [1.5, -2, 0, 3, -4.5, 0], 'the list must become [1.5, -2, 0, 3, -4.5, 0]'" },
      { name: "negatives side by side", check: "a = [-1, -2, -3]; insert_zeros(a); assert a == [-1, 0, -2, 0, -3, 0], 'a zero after each of them'" },
      { name: "no negatives", check: "a = [0, 2]; insert_zeros(a); assert a == [0, 2], 'nothing changes'" },
      { name: "empty", check: "a = []; insert_zeros(a); assert a == [], 'an empty list stays empty'" }
    ] },
  { id: "lab4-18", title: "The sieve of Eratosthenes", lvl: 2, lesson: "l11", src: "Lab 4 · problem 18", doc: "lab4", p: 2,
    task: [
      "Write `primes(n)` that returns the list of the prime numbers less than or equal to n, using the sieve: start with \"all are prime\", then cross out the multiples of each prime.",
      "    primes(20)   ->   [2, 3, 5, 7, 11, 13, 17, 19]"
    ],
    starter: String.raw`def primes(n):
    # your code
    return []

print(primes(20))
`,
    solution: String.raw`def primes(n):
    is_prime = [True] * (n + 1)
    p = 2
    while p * p <= n:
        if is_prime[p]:
            for m in range(p * p, n + 1, p):
                is_prime[m] = False
        p += 1
    return [i for i in range(2, n + 1) if is_prime[i]]

print(primes(20))
`,
    hints: ["Keep a list `is_prime` with n + 1 places, so that `is_prime[i]` is about the number i.", "The multiples of p are `range(p * p, n + 1, p)`. The smaller multiples were crossed out by smaller primes."],
    explain: [
      "It is enough to go while p · p ≤ n: a number m ≤ n that is not prime has a divisor of at most √m, and that prime crossed it out.",
      "`[True] * (n + 1)` is safe here because True cannot change. The trap of `*` appears only when the repeated element is a list.",
      "Cost: O(n log log n), almost linear. Memory: O(n)."
    ],
    tests: [
      { name: "example", call: "primes(20)", value: "[2, 3, 5, 7, 11, 13, 17, 19]" },
      { name: "n is prime", call: "primes(2)", value: "[2]" },
      { name: "no primes", call: "primes(1)", value: "[]" },
      { name: "square of a prime", call: "primes(25)[-1]", value: "23" },
      { name: "many", call: "len(primes(10000))", value: "1229" }
    ] },
  { id: "lab4-19", title: "Pairs of socks", lvl: 2, lesson: "l11", src: "Lab 4 · problem 19", doc: "lab4", p: 2,
    task: [
      "You have a list `v` with fewer than 100 natural numbers of at most two digits. Two equal elements form a pair, and each element can be used in one pair only.",
      "Write `count_pairs(v)` that returns the largest number of pairs. Use a frequency array (a list where position x holds how many times x appears).",
      "    count_pairs([10, 10, 5, 5, 5, 99])   ->   2"
    ],
    starter: String.raw`def count_pairs(v):
    # your code
    return 0

print(count_pairs([10, 10, 5, 5, 5, 99]))
`,
    solution: String.raw`def count_pairs(v):
    freq = [0] * 100
    for x in v:
        freq[x] += 1
    return sum([f // 2 for f in freq])

print(count_pairs([10, 10, 5, 5, 5, 99]))
`,
    hints: ["The values go from 0 to 99, so the array needs 100 places.", "A value that appears f times gives `f // 2` pairs."],
    explain: [
      "One pass counts, one pass over the 100 places adds. Cost O(n + 100). Calling `v.count(x)` for each x would be O(n²).",
      "A frequency array works when the values are small natural numbers. For other values you use a dictionary (lecture 6)."
    ],
    tests: [
      { name: "example", call: "count_pairs([10, 10, 5, 5, 5, 99])", value: "2" },
      { name: "no pairs", call: "count_pairs([1, 2, 3])", value: "0" },
      { name: "all equal", call: "count_pairs([0, 0, 0, 0, 0])", value: "2" },
      { name: "largest value", call: "count_pairs([99, 99])", value: "1" },
      { name: "empty", call: "count_pairs([])", value: "0" }
    ] },
  { id: "lab4-20", title: "Union and intersection of two sorted sets", lvl: 3, lesson: "l11", src: "Lab 4 · problem 20", doc: "lab4", p: 2,
    task: [
      "Two sets are given as lists in strictly ascending order. Write `union_intersection(a, b)` that returns a tuple with two sorted lists: the union and the intersection.",
      "Do it efficiently, in one walk through both lists, without `set` and without sorting.",
      "    union_intersection([1, 2, 4, 6], [2, 3, 6])   ->   ([1, 2, 3, 4, 6], [2, 6])"
    ],
    starter: String.raw`def union_intersection(a, b):
    # your code
    return [], []

print(union_intersection([1, 2, 4, 6], [2, 3, 6]))
`,
    solution: String.raw`def union_intersection(a, b):
    union, common = [], []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] == b[j]:
            union.append(a[i])
            common.append(a[i])
            i += 1
            j += 1
        elif a[i] < b[j]:
            union.append(a[i])
            i += 1
        else:
            union.append(b[j])
            j += 1
    union.extend(a[i:])
    union.extend(b[j:])
    return union, common

print(union_intersection([1, 2, 4, 6], [2, 3, 6]))
`,
    hints: ["Keep one index in each list and compare the two current elements. The smaller one goes to the union.", "When one list ends, what is left of the other one goes to the union."],
    explain: [
      "This is the **merge** step you meet again in Merge Sort. Each step moves at least one index, so the cost is O(len(a) + len(b)).",
      "Testing `x in b` for every x of a would cost O(len(a) · len(b))."
    ],
    tests: [
      { name: "example", call: "union_intersection([1, 2, 4, 6], [2, 3, 6])", value: "([1, 2, 3, 4, 6], [2, 6])" },
      { name: "nothing in common", call: "union_intersection([1, 3], [2, 4, 5])", value: "([1, 2, 3, 4, 5], [])" },
      { name: "one is empty", call: "union_intersection([], [1, 2])", value: "([1, 2], [])" },
      { name: "the same set", call: "union_intersection([5, 8], [5, 8])", value: "([5, 8], [5, 8])" }
    ] },
  { id: "lab4-21", title: "Pascal's triangle", lvl: 2, lesson: "l13", src: "Lab 4 · problem 21", doc: "lab4", p: 2,
    task: [
      "Read a natural number n and print the first n rows of Pascal's triangle. A row starts and ends with 1, and every other number is the sum of the two numbers above it.",
      "If c is the number of digits of the largest number printed, write every number on c + 1 characters, aligned to the right, with nothing else between them. For n = 6:",
      "      1",
      "      1  1",
      "      1  2  1",
      "      1  3  3  1",
      "      1  4  6  4  1",
      "      1  5 10 10  5  1",
      "(In the lines above, the first number of each row has 2 spaces before it.)"
    ],
    stdin: "6\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
rows = [[1]]
for i in range(1, n):
    prev = rows[-1]
    middle = [prev[j] + prev[j + 1] for j in range(len(prev) - 1)]
    rows.append([1] + middle + [1])

width = len(str(max(rows[-1]))) + 1
for row in rows:
    print("".join([f"{x:>{width}}" for x in row]))
`,
    hints: ["The next row is `[1] + sums of neighbours + [1]`.", "The largest number is in the last row. Its number of digits is `len(str(...))`.", "`f\"{x:>{width}}\"` writes x aligned to the right on `width` characters."],
    explain: [
      "Row i is built from row i - 1 only. The numbers printed are 1 + 2 + ... + n, so the cost is O(n²).",
      "The official solution calls `lstrip()` on each row. That removes the spaces in front and no longer matches the statement, so it is left out here."
    ],
    tests: [
      { name: "n = 6", stdin: "6\n", stdout: "  1\n  1  1\n  1  2  1\n  1  3  3  1\n  1  4  6  4  1\n  1  5 10 10  5  1" },
      { name: "n = 3", stdin: "3\n", stdout: " 1\n 1 1\n 1 2 1" },
      { name: "n = 5", stdin: "5\n", stdout: " 1\n 1 1\n 1 2 1\n 1 3 3 1\n 1 4 6 4 1" }
    ] },
  { id: "lab4-22", title: "Count the difference", lvl: 1, lesson: "l11", src: "Lab 4 · problem 22", doc: "lab4", p: 2,
    task: [
      "(pbinfo, numarare6) Read n, then n natural numbers on the next line. Print how many of them are equal to the difference between the largest and the smallest number. Use `max`, `min` and `count`."
    ],
    stdin: "5\n2 7 5 5 3\n",
    starter: String.raw`n = int(input())
v = [int(x) for x in input().split()]
# your code
`,
    solution: String.raw`n = int(input())
v = [int(x) for x in input().split()]
print(v.count(max(v) - min(v)))
`,
    hints: ["Compute `max(v) - min(v)` once, then count it."],
    explain: [
      "For 2 7 5 5 3 the difference is 7 - 2 = 5 and it appears twice.",
      "`max`, `min` and `count` each walk through the list once: O(n) in all."
    ],
    tests: [
      { name: "example", stdin: "5\n2 7 5 5 3\n", stdout: "2" },
      { name: "all equal", stdin: "3\n4 4 4\n", stdout: "0" },
      { name: "zeros", stdin: "4\n0 0 0 0\n", stdout: "4" },
      { name: "smallest is 0", stdin: "3\n0 9 9\n", stdout: "2" }
    ] },
  { id: "lab4-23", title: "Merge until it is a palindrome", lvl: 3, lesson: "l11", src: "Lab 4 · problem 23", doc: "lab4", p: 2,
    task: [
      "(pbinfo, minpal) A list is a palindrome if it reads the same in both directions. In one operation you replace two neighbouring elements by their sum.",
      "Read n, then n natural numbers greater than 0. Print the smallest number of operations that turns the list into a palindrome.",
      "For 1 4 5 1 the answer is 1: add 4 and 5 and you get 1 9 1."
    ],
    stdin: "4\n1 4 5 1\n",
    starter: String.raw`n = int(input())
v = [int(x) for x in input().split()]
# your code
`,
    solution: String.raw`n = int(input())
v = [int(x) for x in input().split()]

i, j = 0, n - 1
operations = 0
while i < j:
    if v[i] == v[j]:
        i += 1
        j -= 1
    elif v[i] < v[j]:
        v[i + 1] += v[i]      # merge the left end with its neighbour
        i += 1
        operations += 1
    else:
        v[j - 1] += v[j]      # merge the right end with its neighbour
        j -= 1
        operations += 1
print(operations)
`,
    hints: ["Look at the two ends. If they are equal, both are settled and you move inwards.", "If they are different, the smaller end has to grow, and it can only grow by merging with its neighbour."],
    explain: [
      "Two different ends can never stay as they are. The numbers are positive, so a merge only makes an end larger, and the smaller end has to be merged in every solution. The greedy step is forced, so the number of operations is the smallest possible.",
      "Each step brings i and j closer, so the cost is O(n)."
    ],
    tests: [
      { name: "example", stdin: "4\n1 4 5 1\n", stdout: "1" },
      { name: "already a palindrome", stdin: "3\n2 5 2\n", stdout: "0" },
      { name: "everything into one", stdin: "4\n1 2 3 7\n", stdout: "3" },
      { name: "one number", stdin: "1\n8\n", stdout: "0" },
      { name: "everything, longer", stdin: "5\n11 14 15 99 3\n", stdout: "4" }
    ] },
  { id: "lab4-24", title: "Proportional lists", lvl: 2, lesson: "l11", src: "Lab 4 · problem 24", doc: "lab4", p: 2,
    task: [
      "(pbinfo, proportionale) Read n, then two lines with n natural numbers greater than 0 each. Print `DA` if you can reorder the numbers so that all the ratios a[i] / b[i] are equal, and `NU` otherwise.",
      "For 2 6 4 and 9 3 6 the answer is DA: 2/3 = 4/6 = 6/9."
    ],
    stdin: "3\n2 6 4\n9 3 6\n",
    starter: String.raw`n = int(input())
a = [int(x) for x in input().split()]
b = [int(x) for x in input().split()]
# your code
`,
    solution: String.raw`n = int(input())
a = [int(x) for x in input().split()]
b = [int(x) for x in input().split()]
a.sort()
b.sort()
ok = True
for i in range(n):
    if a[i] * b[0] != a[0] * b[i]:
        ok = False
        break
print("DA" if ok else "NU")
`,
    hints: ["If the ratio is the same everywhere, the smallest a goes with the smallest b, the next with the next. So sort both.", "Compare fractions without dividing: a/b = c/d exactly when a · d = c · b."],
    explain: [
      "Multiplying instead of dividing keeps everything in integers. With `/` two equal ratios can differ in the last decimal, because floats are rounded.",
      "Cost: O(n log n), from the sorting."
    ],
    tests: [
      { name: "example", stdin: "3\n2 6 4\n9 3 6\n", stdout: "DA" },
      { name: "not proportional", stdin: "3\n1 2 3\n1 2 4\n", stdout: "NU" },
      { name: "one pair", stdin: "1\n5\n7\n", stdout: "DA" },
      { name: "only the last is wrong", stdin: "4\n1 1 1 2\n3 3 3 3\n", stdout: "NU" }
    ] },
  { id: "lab4-25", title: "The longest increasing run", lvl: 2, lesson: "l11", src: "Lab 4 · problem 25", doc: "lab4", p: 2,
    task: [
      "(LeetCode 674) Write `longest_run(nums)` that returns the length of the longest sequence of **consecutive** elements that is strictly increasing. The list has at least one element.",
      "    longest_run([1, 3, 5, 4, 7])   ->   3"
    ],
    starter: String.raw`def longest_run(nums):
    # your code
    return 0

print(longest_run([1, 3, 5, 4, 7]))
`,
    solution: String.raw`def longest_run(nums):
    best = current = 1
    for i in range(1, len(nums)):
        if nums[i] > nums[i - 1]:
            current += 1
        else:
            current = 1
        best = max(best, current)
    return best

print(longest_run([1, 3, 5, 4, 7]))
`,
    hints: ["Keep the length of the run that ends at the current element. It grows by 1 or starts again from 1."],
    explain: [
      "One pass, two numbers: O(n) time, O(1) extra memory. The start value 1 is right because a single element is already a run."
    ],
    tests: [
      { name: "example", call: "longest_run([1, 3, 5, 4, 7])", value: "3" },
      { name: "equal elements", call: "longest_run([2, 2, 2])", value: "1" },
      { name: "run at the end", call: "longest_run([5, 1, 2, 3, 4])", value: "4" },
      { name: "one element", call: "longest_run([9])", value: "1" }
    ] },
  { id: "lab4-26", title: "The next permutation", lvl: 3, lesson: "l11", src: "Lab 4 · problem 26", doc: "lab4", p: 2,
    task: [
      "(LeetCode 31) Write `next_permutation(nums)` that changes `nums`, in place, into the next arrangement in lexicographic (dictionary) order. After the last arrangement comes the first one, sorted ascending. The function returns nothing.",
      "    [1, 2, 3]  ->  [1, 3, 2]          [1, 3, 2]  ->  [2, 1, 3]          [3, 2, 1]  ->  [1, 2, 3]"
    ],
    starter: String.raw`def next_permutation(nums):
    # your code
    pass

a = [1, 3, 2]
next_permutation(a)
print(a)
`,
    solution: String.raw`def next_permutation(nums):
    # 1. the last position i with nums[i] < nums[i + 1]
    i = len(nums) - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    # 2. swap it with the last element that is larger
    if i >= 0:
        j = len(nums) - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]
    # 3. reverse everything after i
    nums[i + 1:] = nums[i + 1:][::-1]

a = [1, 3, 2]
next_permutation(a)
print(a)
`,
    hints: ["Take 1 3 5 4 2. The end 5 4 2 is descending, so it cannot get larger. The number just before it, 3, must grow.", "Swap 3 with the smallest larger number after it (4), which gives 1 4 5 3 2. Then make the end as small as possible: 1 4 2 3 5."],
    explain: [
      "After the swap the end is still descending, so reversing it sorts it. No sort is needed and the cost is O(n).",
      "If the whole list is descending, i ends at -1, and step 3 reverses the whole list: exactly the first arrangement."
    ],
    tests: [
      { name: "middle", check: "a = [1, 3, 5, 4, 2]; next_permutation(a); assert a == [1, 4, 2, 3, 5], 'must become [1, 4, 2, 3, 5]'" },
      { name: "last one", check: "a = [3, 2, 1]; next_permutation(a); assert a == [1, 2, 3], 'must become [1, 2, 3]'" },
      { name: "equal elements", check: "a = [1, 1, 5]; next_permutation(a); assert a == [1, 5, 1], 'must become [1, 5, 1]'" },
      { name: "one element", check: "a = [1]; next_permutation(a); assert a == [1], 'stays [1]'" },
      { name: "all of them in order", check: "from itertools import permutations; P = [list(p) for p in permutations([1, 2, 3, 4])]; a = P[0][:]; ok = True;\nfor p in P[1:]:\n next_permutation(a)\n ok = ok and a == p\nassert ok, 'must visit the 24 permutations of 1 2 3 4 in order'" }
    ] },
  { id: "lab5-1", title: "Copy a file in four ways", lvl: 1, lesson: "l09", src: "Lab 5 · problem 1", doc: "lab5", p: 1,
    task: [
      "Copy the text file `input.txt` four times, each time with another way of reading:",
      "- `out_read.txt` with `read()`",
      "- `out_readline.txt` with `readline()`",
      "- `out_readlines.txt` with `readlines()`",
      "- `out_for.txt` with `for line in f`"
    ],
    files: {"input.txt": "Ana has apples.\n\nTom has pears.\n"},
    starter: String.raw`with open("input.txt") as f:
    text = f.read()
with open("out_read.txt", "w") as g:
    g.write(text)

# now the other three
`,
    solution: String.raw`with open("input.txt") as f, open("out_read.txt", "w") as g:
    g.write(f.read())

with open("input.txt") as f, open("out_readline.txt", "w") as g:
    line = f.readline()
    while line != "":
        g.write(line)
        line = f.readline()

with open("input.txt") as f, open("out_readlines.txt", "w") as g:
    g.writelines(f.readlines())

with open("input.txt") as f, open("out_for.txt", "w") as g:
    for line in f:
        g.write(line)
`,
    hints: ["The lines you read still have their `\\n` at the end, so you write them back exactly as they are.", "`readline()` gives an empty string only at the end of the file. An empty line is `\"\\n\"`."],
    explain: [
      "All four give the same copy. `read` and `readlines` hold the whole file in memory, the other two only one line at a time.",
      "`while line:` means the same as `while line != \"\":`, because only the empty string counts as False."
    ],
    tests: [
      { name: "with an empty line", files: {"input.txt": "Ana has apples.\n\nTom has pears.\n"}, outFiles: {"out_read.txt": "Ana has apples.\n\nTom has pears.", "out_readline.txt": "Ana has apples.\n\nTom has pears.", "out_readlines.txt": "Ana has apples.\n\nTom has pears.", "out_for.txt": "Ana has apples.\n\nTom has pears."} },
      { name: "one line", files: {"input.txt": "hello\n"}, outFiles: {"out_read.txt": "hello", "out_readline.txt": "hello", "out_readlines.txt": "hello", "out_for.txt": "hello"} },
      { name: "empty file", check: "assert all(files.get(n) == '' for n in ('out_read.txt', 'out_readline.txt', 'out_readlines.txt', 'out_for.txt')), 'four empty files'", files: {"input.txt": ""} }
    ] },
  { id: "lab5-2", title: "Grade a maths test", lvl: 2, lesson: "l09", src: "Lab 5 · problem 2", doc: "lab5", p: 1,
    task: [
      "The file `test.in` holds a maths test of a pupil: one multiplication on each line, for example `3*4=11`. Write the file `test.out`:",
      "- after a right calculation write ` Corect`",
      "- after a wrong one write ` Gresit` and the right result",
      "- on the last line write `Nota` and the grade: 1 point to start with, plus 1 for each right calculation",
      "For the two lines `3*4=11` and `2*10=20` the output file is:",
      "    3*4=11 Gresit 12",
      "    2*10=20 Corect",
      "    Nota 2"
    ],
    files: {"test.in": "3*4=11\n2*10=20\n5*5=24\n7*4=28\n2*6=12\n10*10=100\n3*9=27\n6*7=33\n0*9=1\n"},
    starter: String.raw`with open("test.in") as f, open("test.out", "w") as g:
    for line in f:
        line = line.strip()
        # your code
`,
    solution: String.raw`with open("test.in") as f, open("test.out", "w") as g:
    grade = 1
    for line in f:
        line = line.strip()
        if line == "":
            continue
        left, answer = line.split("=")
        a, b = left.split("*")
        result = int(a) * int(b)
        if int(answer) == result:
            g.write(line + " Corect\n")
            grade += 1
        else:
            g.write(f"{line} Gresit {result}\n")
    g.write(f"Nota {grade}\n")
`,
    hints: ["Cut the line at `=`, then the left part at `*`.", "Remove the `\\n` with `strip()` before you add something after the line."],
    explain: [
      "The two splits take the line apart into three texts, and `int` turns them into numbers. Comparing texts would be risky: `\"012\"` and `\"12\"` are different strings.",
      "Without `strip()` the word `Corect` would land on the next line, because the line read from the file ends with `\\n`."
    ],
    tests: [
      { name: "example from the lab", files: {"test.in": "3*4=11\n2*10=20\n5*5=24\n7*4=28\n2*6=12\n10*10=100\n3*9=27\n6*7=33\n0*9=1\n"}, outFiles: {"test.out": "3*4=11 Gresit 12\n2*10=20 Corect\n5*5=24 Gresit 25\n7*4=28 Corect\n2*6=12 Corect\n10*10=100 Corect\n3*9=27 Corect\n6*7=33 Gresit 42\n0*9=1 Gresit 0\nNota 6"} },
      { name: "all right", files: {"test.in": "1*1=1\n2*2=4\n"}, outFiles: {"test.out": "1*1=1 Corect\n2*2=4 Corect\nNota 3"} },
      { name: "all wrong", files: {"test.in": "9*9=80\n"}, outFiles: {"test.out": "9*9=80 Gresit 81\nNota 1"} }
    ] },
  { id: "lab5-3", title: "The maximum of each row", lvl: 1, lesson: "l13", src: "Lab 5 · problem 3", doc: "lab5", p: 1,
    task: [
      "The first line of input holds m and n. Then come m lines with n integers each: the rows of a matrix. Print the list of the maximum of each row."
    ],
    stdin: "2 3\n1 7 3\n-5 -2 -9\n",
    starter: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
# your code
`,
    solution: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
print([max(row) for row in a])
`,
    hints: ["A matrix is a list of rows, so `for row in a` gives one row at a time."],
    explain: [
      "The second line is worth knowing by heart: it reads a matrix with a comprehension inside a comprehension. The inner one makes a row, the outer one repeats it m times."
    ],
    tests: [
      { name: "example", stdin: "2 3\n1 7 3\n-5 -2 -9\n", stdout: "[7, -2]" },
      { name: "one row", stdin: "1 4\n4 4 4 4\n", stdout: "[4]" },
      { name: "one column", stdin: "3 1\n3\n1\n2\n", stdout: "[3, 1, 2]" }
    ] },
  { id: "lab5-4", title: "Insert a row of zeros", lvl: 1, lesson: "l13", src: "Lab 5 · problem 4", doc: "lab5", p: 1,
    task: [
      "Read m and n, then the m rows of a matrix, then a natural number k (0 ≤ k ≤ m). Insert a row of n zeros between row k and row k + 1 (rows are counted from 1, so k = 0 means before the first row). Print the matrix, one row per line, with a space between numbers."
    ],
    stdin: "3 2\n1 2\n3 4\n5 6\n1\n",
    starter: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
k = int(input())
# your code
for row in a:
    print(*row)
`,
    solution: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
k = int(input())
a.insert(k, [0] * n)
for row in a:
    print(*row)
`,
    hints: ["Row k counted from 1 has position k - 1. The new row must get position k."],
    explain: [
      "`insert(k, x)` puts x before the element with position k, so exactly k rows stay before it.",
      "`[0] * n` is one list of numbers used once, so the famous trap does not apply here."
    ],
    tests: [
      { name: "example", stdin: "3 2\n1 2\n3 4\n5 6\n1\n", stdout: "1 2\n0 0\n3 4\n5 6" },
      { name: "at the start", stdin: "1 3\n7 8 9\n0\n", stdout: "0 0 0\n7 8 9" },
      { name: "at the end", stdin: "2 1\n5\n6\n2\n", stdout: "5\n6\n0" }
    ] },
  { id: "lab5-5", title: "Rows with the maximum product", lvl: 2, lesson: "l13", src: "Lab 5 · problem 5", doc: "lab5", p: 1,
    task: [
      "A matrix with m rows and n columns holds only the values 0, 1 and 2. Read m and n, then the rows. Print how many rows have the largest product of their elements."
    ],
    stdin: "4 3\n1 2 0\n2 2 1\n1 1 1\n2 1 2\n",
    starter: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
# your code
`,
    solution: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
products = []
for row in a:
    p = 1
    for x in row:
        p *= x
    products.append(p)
print(products.count(max(products)))
`,
    hints: ["First make the list of the products, then count the maximum in it."],
    explain: [
      "A product starts from 1, not from 0.",
      "With a comprehension: `products = [0 if 0 in row else 2 ** row.count(2) for row in a]`. The ones do not matter, and k twos give 2 to the power k."
    ],
    tests: [
      { name: "example", stdin: "4 3\n1 2 0\n2 2 1\n1 1 1\n2 1 2\n", stdout: "2" },
      { name: "all products are 0", stdin: "2 2\n0 1\n2 0\n", stdout: "2" },
      { name: "one maximum", stdin: "3 2\n1 1\n1 2\n0 2\n", stdout: "1" }
    ] },
  { id: "lab5-6", title: "Rotate the rows to the right", lvl: 2, lesson: "l13", src: "Lab 5 · problem 6", doc: "lab5", p: 1,
    task: [
      "Read m and n, then the rows of a matrix, then a natural number k. Rotate each row k places to the right, in a circle: what falls off at the end comes back at the start. k may be larger than n. Print the matrix."
    ],
    stdin: "2 4\n1 2 3 4\n5 6 7 8\n1\n",
    starter: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
k = int(input())
# your code
for row in a:
    print(*row)
`,
    solution: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
k = int(input())
k %= n
a = [row[n - k:] + row[:n - k] for row in a]
for row in a:
    print(*row)
`,
    hints: ["Rotating n times changes nothing, so only `k % n` matters.", "The last k elements come first, then the rest."],
    explain: [
      "The cut is at position n - k. Written like this it also works for k = 0: `row[n:]` is empty and `row[:n]` is the whole row.",
      "You will often see `row[-k:] + row[:-k]`. For k = 0 it is right too, by luck: `row[-0:]` is the whole row and `row[:-0]` is empty."
    ],
    tests: [
      { name: "example", stdin: "2 4\n1 2 3 4\n5 6 7 8\n1\n", stdout: "4 1 2 3\n8 5 6 7" },
      { name: "k larger than n", stdin: "1 3\n1 2 3\n5\n", stdout: "2 3 1" },
      { name: "k multiple of n", stdin: "2 2\n1 2\n3 4\n4\n", stdout: "1 2\n3 4" },
      { name: "k = 0", stdin: "1 2\n7 8\n0\n", stdout: "7 8" }
    ] },
  { id: "lab5-7a", title: "The transposed matrix", lvl: 1, lesson: "l13", src: "Lab 5 · problem 7a", doc: "lab5", p: 2,
    task: [
      "In the transposed matrix, the rows of the old matrix become columns. Read m and n, then the m rows. Build the transposed matrix in memory and print it."
    ],
    stdin: "2 3\n1 2 3\n4 5 6\n",
    starter: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
# your code
`,
    solution: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
t = [[a[i][j] for i in range(m)] for j in range(n)]
for row in t:
    print(*row)
`,
    hints: ["The new matrix has n rows. Row j of the new matrix is column j of the old one."],
    explain: [
      "Read the comprehension from outside to inside: \"for each column j, make the list of the elements a[i][j]\".",
      "The short form is `[list(col) for col in zip(*a)]`: zip receives all the rows and gives the columns, as tuples."
    ],
    tests: [
      { name: "example", stdin: "2 3\n1 2 3\n4 5 6\n", stdout: "1 4\n2 5\n3 6" },
      { name: "one row", stdin: "1 3\n7 8 9\n", stdout: "7\n8\n9" },
      { name: "square", stdin: "2 2\n1 2\n3 4\n", stdout: "1 3\n2 4" }
    ] },
  { id: "lab5-7b", title: "Transpose from file to file", lvl: 2, lesson: "l09", src: "Lab 5 · problem 7b", doc: "lab5", p: 2,
    task: [
      "The file `matrice.in` holds a matrix, one row per line, without its dimensions. Write the transposed matrix to `matrice.out`, one row per line, with a space between numbers."
    ],
    files: {"matrice.in": "1 2 3\n4 5 6\n"},
    starter: String.raw`with open("matrice.in") as f:
    a = []   # read the rows

# transpose and write to matrice.out
`,
    solution: String.raw`with open("matrice.in") as f:
    a = [[int(x) for x in line.split()] for line in f if line.strip() != ""]

m, n = len(a), len(a[0])
t = [[a[i][j] for i in range(m)] for j in range(n)]

with open("matrice.out", "w") as g:
    for row in t:
        g.write(" ".join([str(x) for x in row]) + "\n")
`,
    hints: ["Without dimensions, read until the file ends: `for line in f`. The number of rows is then `len(a)`.", "`join` needs strings, so turn the numbers into text first."],
    explain: [
      "The test `line.strip() != \"\"` skips an empty line at the end of the file. Without it, `a` would get an empty row `[]` and `a[i][j]` would raise IndexError.",
      "If the first line holds m and n, read it first: `m, n = [int(x) for x in f.readline().split()]`, then continue with the same file."
    ],
    tests: [
      { name: "example", files: {"matrice.in": "1 2 3\n4 5 6\n"}, outFiles: {"matrice.out": "1 4\n2 5\n3 6"} },
      { name: "empty line at the end", files: {"matrice.in": "1 2\n3 4\n\n"}, outFiles: {"matrice.out": "1 3\n2 4"} },
      { name: "one column", files: {"matrice.in": "5\n-6\n"}, outFiles: {"matrice.out": "5 -6"} }
    ] },
  { id: "lab5-8", title: "How many even values", lvl: 1, lesson: "l12", src: "Lab 5 · problem 8", doc: "lab5", p: 2,
    task: [
      "Read m and n, then the rows of a matrix with integers. Print how many of its values are even."
    ],
    stdin: "2 3\n1 2 3\n4 6 5\n",
    starter: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
# your code
`,
    solution: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
print(len([x for row in a for x in row if x % 2 == 0]))
`,
    hints: ["A comprehension can have two `for` parts. They are written in the same order as in nested loops: first the rows, then the elements."],
    explain: [
      "`[x for row in a for x in row if ...]` makes one flat list with the even values, and `len` counts them.",
      "Without a helper list: `sum(1 for row in a for x in row if x % 2 == 0)`. The pbinfo problem linked in the lab asks for the sum of the even values, `sum(x for ...)`."
    ],
    tests: [
      { name: "example", stdin: "2 3\n1 2 3\n4 6 5\n", stdout: "3" },
      { name: "none", stdin: "1 2\n1 3\n", stdout: "0" },
      { name: "zero and negatives", stdin: "2 2\n0 -2\n-3 7\n", stdout: "2" }
    ] },
  { id: "lab5-9", title: "The smallest sum without one element", lvl: 2, lesson: "l13", src: "Lab 5 · problem 9", doc: "lab5", p: 2,
    task: [
      "Read m and n (n ≥ 2), then the rows of a matrix. For each row, find the smallest value you can get by adding all its elements except one. Print the results on one line, separated by spaces."
    ],
    stdin: "2 3\n1 7 3\n4 4 4\n",
    starter: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
# your code
`,
    solution: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
print(*[sum(row) - max(row) for row in a])
`,
    hints: ["Which element should you leave out so that the rest is as small as possible?"],
    explain: [
      "Leaving out x gives sum - x. That is smallest when x is the largest element, also when the numbers are negative."
    ],
    tests: [
      { name: "example", stdin: "2 3\n1 7 3\n4 4 4\n", stdout: "4 8" },
      { name: "negative numbers", stdin: "1 3\n-1 -5 -3\n", stdout: "-8" },
      { name: "two columns", stdin: "3 2\n1 2\n9 0\n5 5\n", stdout: "1 0 5" }
    ] },
  { id: "lab5-10", title: "Print in a snake", lvl: 1, lesson: "l13", src: "Lab 5 · problem 10", doc: "lab5", p: 2,
    task: [
      "Read m and n, then the rows of a matrix. Print the first row from left to right, the second one from right to left, the third one from left to right, and so on."
    ],
    stdin: "3 3\n1 2 3\n4 5 6\n7 8 9\n",
    starter: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
# your code
`,
    solution: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
for i in range(m):
    if i % 2 == 0:
        print(*a[i])
    else:
        print(*a[i][::-1])
`,
    hints: ["The second row has position 1, the fourth one position 3. `row[::-1]` is the reversed row."],
    explain: [
      "`a[i][::-1]` is a new list, so the matrix itself does not change. `a[i].reverse()` would change the matrix, and it returns None, so `print(*a[i].reverse())` crashes."
    ],
    tests: [
      { name: "example", stdin: "3 3\n1 2 3\n4 5 6\n7 8 9\n", stdout: "1 2 3\n6 5 4\n7 8 9" },
      { name: "one row", stdin: "1 2\n1 2\n", stdout: "1 2" },
      { name: "four rows", stdin: "4 2\n1 2\n3 4\n5 6\n7 8\n", stdout: "1 2\n4 3\n5 6\n8 7" }
    ] },
  { id: "lab5-11", title: "Negative numbers in a sorted matrix", lvl: 2, lesson: "l13", src: "Lab 5 · problem 11", doc: "lab5", p: 2,
    task: [
      "(LeetCode 1351) In the matrix `grid` every row and every column is sorted in descending order (equal values are allowed). Write `count_negatives(grid)` that returns how many numbers are negative. Try to do it without looking at every element."
    ],
    starter: String.raw`def count_negatives(grid):
    # your code
    return 0

print(count_negatives([[4, 3, -1], [2, -1, -2], [-1, -3, -4]]))
`,
    solution: String.raw`def count_negatives(grid):
    m, n = len(grid), len(grid[0])
    count = 0
    i, j = 0, n - 1                 # top right corner
    while i < m and j >= 0:
        if grid[i][j] < 0:
            count += m - i          # everything below is negative too
            j -= 1
        else:
            i += 1
    return count

print(count_negatives([[4, 3, -1], [2, -1, -2], [-1, -3, -4]]))
`,
    hints: ["Start in the top right corner. If that number is negative, what do you know about the numbers below it?"],
    explain: [
      "A negative number settles its whole column from there down, so you move left. A number ≥ 0 settles its row (everything to its left is larger), so you move down. At most m + n steps: O(m + n) instead of O(m · n)."
    ],
    tests: [
      { name: "example", call: "count_negatives([[4, 3, -1], [2, -1, -2], [-1, -3, -4]])", value: "6" },
      { name: "none", call: "count_negatives([[3, 2], [1, 0]])", value: "0" },
      { name: "all", call: "count_negatives([[-1, -1], [-1, -2], [-5, -6]])", value: "6" },
      { name: "zeros are not negative", call: "count_negatives([[0, 0, -1], [0, -3, -3]])", value: "3" }
    ] },
  { id: "lab5-12", title: "Rows with equal elements", lvl: 1, lesson: "l13", src: "Lab 5 · problem 12", doc: "lab5", p: 2,
    task: [
      "(pbinfo, cntlinii) Read m and n, then the rows of a matrix. Print how many rows have all their elements equal."
    ],
    stdin: "3 3\n2 2 2\n1 2 1\n5 5 5\n",
    starter: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
# your code
`,
    solution: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
print(len([row for row in a if min(row) == max(row)]))
`,
    hints: ["If all the elements are equal, the smallest one equals the largest one."],
    explain: [
      "Two other tests you may meet: `row.count(row[0]) == n`, and `len(set(row)) == 1` (a set keeps each value once, lecture 6). All cost O(n) per row."
    ],
    tests: [
      { name: "example", stdin: "3 3\n2 2 2\n1 2 1\n5 5 5\n", stdout: "2" },
      { name: "none", stdin: "2 2\n1 2\n2 1\n", stdout: "0" },
      { name: "one column", stdin: "3 1\n1\n2\n3\n", stdout: "3" }
    ] },
  { id: "lab5-13", title: "Sort the rows by their sum", lvl: 2, lesson: "l13", src: "Lab 5 · problem 13", doc: "lab5", p: 2,
    task: [
      "(pbinfo, ordlin) Read m and n, then the rows of a matrix. Print the matrix with the rows in ascending order of their sums. Rows with equal sums keep their order from the input. Use `sort`."
    ],
    stdin: "3 2\n5 5\n1 2\n4 0\n",
    starter: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
# your code
for row in a:
    print(*row)
`,
    solution: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
a.sort(key=sum)
for row in a:
    print(*row)
`,
    hints: ["`sort(key=f)` compares `f(x)` instead of x. Which function gives the sum of a row?"],
    explain: [
      "`key=sum` without brackets after `sum`: you hand over the function itself, and sort calls it for each row.",
      "Plain `a.sort()` compares the rows lexicographically (first elements first), and that is a different order.",
      "Sorting in Python is **stable**: equal keys keep their old order, exactly as the problem asks."
    ],
    tests: [
      { name: "example", stdin: "3 2\n5 5\n1 2\n4 0\n", stdout: "1 2\n4 0\n5 5" },
      { name: "equal sums keep their order", stdin: "3 2\n3 1\n0 0\n1 3\n", stdout: "0 0\n3 1\n1 3" },
      { name: "negative numbers", stdin: "2 2\n0 0\n5 -9\n", stdout: "5 -9\n0 0" }
    ] },
  { id: "lab5-14", title: "A matrix of Fibonacci digits", lvl: 2, lesson: "l13", src: "Lab 5 · problem 14", doc: "lab5", p: 2,
    task: [
      "(pbinfo, genmat16) Read n. Build an n × n matrix that holds, row by row, the last digits of the first n · n Fibonacci numbers (1, 1, 2, 3, 5, 8, 13, ...). Print it."
    ],
    stdin: "3\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
f = [1, 1]
while len(f) < n * n:
    f.append((f[-1] + f[-2]) % 10)

for i in range(n):
    print(*f[i * n:(i + 1) * n])
`,
    hints: ["Make one long list with n · n digits first, then cut it into rows with slices.", "The last digit of a sum depends only on the last digits of the numbers."],
    explain: [
      "Row i is the slice from i · n to (i + 1) · n. Cutting a long list into rows like this is a useful trick (the lab test uses it to read a square matrix).",
      "Keeping only the last digit avoids very large numbers."
    ],
    tests: [
      { name: "n = 3", stdin: "3\n", stdout: "1 1 2\n3 5 8\n3 1 4" },
      { name: "n = 1", stdin: "1\n", stdout: "1" },
      { name: "n = 4", stdin: "4\n", stdout: "1 1 2 3\n5 8 3 1\n4 5 9 4\n3 7 0 7" }
    ] },
  { id: "lab5-15", title: "The south zone", lvl: 2, lesson: "l13", src: "Lab 5 · problem 15", doc: "lab5", p: 2,
    task: [
      "(pbinfo, zona1) Read n, then the n rows of a square matrix. The two diagonals cut the matrix into four zones. Look only at the south zone: the elements strictly below both diagonals.",
      "Print, in ascending order, on one line, the values that appear at least twice in this zone. Print each value once. If there are none, print an empty line."
    ],
    stdin: "5\n1 1 1 1 1\n1 1 1 1 1\n1 1 1 1 1\n1 7 3 7 1\n1 3 9 7 1\n",
    starter: String.raw`n = int(input())
a = [[int(x) for x in input().split()] for _ in range(n)]
# your code
`,
    solution: String.raw`n = int(input())
a = [[int(x) for x in input().split()] for _ in range(n)]
zone = [a[i][j] for i in range(n) for j in range(n) if i > j and i + j > n - 1]
result = []
for x in zone:
    if zone.count(x) >= 2 and x not in result:
        result.append(x)
print(*sorted(result))
`,
    hints: ["With positions from 0: below the main diagonal means i > j, below the secondary diagonal means i + j > n - 1.", "Collect the zone in a list with one comprehension, then work with that list."],
    explain: [
      "On the main diagonal i = j, and on the secondary one i + j = n - 1. From these two you get all four zones by changing the signs.",
      "In the example the zone has four elements: 3 at (3, 2), and 3, 9, 7 at (4, 1), (4, 2), (4, 3). Only 3 appears twice.",
      "Counting with a dictionary (lecture 6) is faster than `count` inside a loop."
    ],
    tests: [
      { name: "example", stdin: "5\n1 1 1 1 1\n1 1 1 1 1\n1 1 1 1 1\n1 7 3 7 1\n1 3 9 7 1\n", stdout: "3" },
      { name: "two values, sorted", stdin: "6\n0 0 0 0 0 0\n0 0 0 0 0 0\n0 0 0 0 0 0\n0 0 0 0 0 0\n0 0 9 4 0 0\n0 4 9 9 5 0\n", stdout: "4 9" },
      { name: "nothing repeats", stdin: "3\n1 1 1\n1 1 1\n1 5 1\n", stdout: "" }
    ] },
  { id: "lab5-16", title: "Rotate an image", lvl: 3, lesson: "l13", src: "Lab 5 · problem 16", doc: "lab5", p: 2,
    task: [
      "(LeetCode 48) Write `rotate(matrix)` that turns a square matrix 90 degrees clockwise, in place, without a second matrix. The function returns nothing.",
      "    [[1, 2, 3], [4, 5, 6], [7, 8, 9]]   ->   [[7, 4, 1], [8, 5, 2], [9, 6, 3]]"
    ],
    starter: String.raw`def rotate(matrix):
    # your code
    pass

a = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
rotate(a)
print(a)
`,
    solution: String.raw`def rotate(matrix):
    n = len(matrix)
    # 1. transpose in place: swap each pair once
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    # 2. reverse each row
    for row in matrix:
        row.reverse()

a = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
rotate(a)
print(a)
`,
    hints: ["Two easy steps: transpose the matrix, then reverse every row.", "When you transpose in place, j must start from i + 1. Otherwise each pair is swapped twice and nothing changes."],
    explain: [
      "The element (i, j) goes to (j, i) and then to (j, n - 1 - i), and that is its place after a clockwise turn.",
      "O(n²) time and no extra matrix. For a turn to the left, reverse the rows first and then transpose."
    ],
    tests: [
      { name: "3 x 3", check: "a = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]; rotate(a); assert a == [[7, 4, 1], [8, 5, 2], [9, 6, 3]], 'must become [[7, 4, 1], [8, 5, 2], [9, 6, 3]]'" },
      { name: "2 x 2", check: "a = [[1, 2], [3, 4]]; rotate(a); assert a == [[3, 1], [4, 2]], 'must become [[3, 1], [4, 2]]'" },
      { name: "1 x 1", check: "a = [[5]]; rotate(a); assert a == [[5]], 'stays [[5]]'" },
      { name: "four turns", check: "a = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]; b = [r[:] for r in a]; rotate(a); assert a != b, 'one turn must change it'; rotate(a); rotate(a); rotate(a); assert a == b, 'four turns give the same matrix'" }
    ] },
  { id: "lab5-17", title: "Who won at tic-tac-toe", lvl: 3, lesson: "l13", src: "Lab 5 · problem 17", doc: "lab5", p: 2,
    task: [
      "(LeetCode 1275) Players A and B play on a 3 × 3 board, and A starts. `moves` is the list of the moves in order, each one a list `[row, column]`. The moves are valid and the game stops when somebody wins.",
      "Write `winner(moves)` that returns `\"A\"` or `\"B\"` if that player has a full row, column or diagonal, `\"Draw\"` if the board is full and nobody won, and `\"Pending\"` if the game is not over."
    ],
    starter: String.raw`def winner(moves):
    # your code
    return "Pending"

print(winner([[0, 0], [2, 0], [1, 1], [2, 1], [2, 2]]))
`,
    solution: String.raw`def winner(moves):
    board = [[""] * 3 for _ in range(3)]
    for k in range(len(moves)):
        r, c = moves[k]
        board[r][c] = "A" if k % 2 == 0 else "B"

    lines = [row for row in board]
    lines += [[board[i][j] for i in range(3)] for j in range(3)]
    lines.append([board[i][i] for i in range(3)])
    lines.append([board[i][2 - i] for i in range(3)])

    for p in "AB":
        if [p] * 3 in lines:
            return p
    if len(moves) == 9:
        return "Draw"
    return "Pending"

print(winner([[0, 0], [2, 0], [1, 1], [2, 1], [2, 2]]))
`,
    hints: ["Put the moves on a board. Moves with an even position belong to A.", "Make one list with the 8 lines that can win: 3 rows, 3 columns, 2 diagonals."],
    explain: [
      "`[p] * 3 in lines` compares whole lists, so it asks \"is there a line with three marks of player p?\".",
      "The board is built with a comprehension. With `[[\"\"] * 3] * 3` one mark would appear in all three rows.",
      "The official solution keeps +1 and -1 sums for each row, column and diagonal. It is faster on large boards, but harder to read."
    ],
    tests: [
      { name: "A wins on the diagonal", call: "winner([[0, 0], [2, 0], [1, 1], [2, 1], [2, 2]])", value: "'A'" },
      { name: "B wins on the other diagonal", call: "winner([[0, 0], [1, 1], [0, 1], [0, 2], [1, 0], [2, 0]])", value: "'B'" },
      { name: "draw", call: "winner([[0, 0], [1, 1], [2, 0], [1, 0], [1, 2], [2, 1], [0, 1], [0, 2], [2, 2]])", value: "'Draw'" },
      { name: "not over", call: "winner([[0, 0], [1, 1]])", value: "'Pending'" },
      { name: "column", call: "winner([[0, 2], [0, 0], [1, 2], [1, 1], [2, 2]])", value: "'A'" }
    ] },
  { id: "lab5-18", title: "Is this board possible?", lvl: 3, lesson: "l13", src: "Lab 5 · problem 18 (extra)", doc: "lab5", p: 2,
    task: [
      "(LeetCode 794) A tic-tac-toe board is a list of 3 strings of length 3, made of `\"X\"`, `\"O\"` and spaces. X moves first, the players take turns, and the game stops when somebody wins.",
      "Write `valid_board(board)` that returns `True` if this board can appear in a real game, and `False` otherwise."
    ],
    starter: String.raw`def valid_board(board):
    # your code
    return True

print(valid_board(["XOX", " X ", "   "]))
`,
    solution: String.raw`def wins(board, p):
    lines = list(board)
    lines += ["".join([board[i][j] for i in range(3)]) for j in range(3)]
    lines.append("".join([board[i][i] for i in range(3)]))
    lines.append("".join([board[i][2 - i] for i in range(3)]))
    return p * 3 in lines

def valid_board(board):
    text = "".join(board)
    x, o = text.count("X"), text.count("O")
    if x != o and x != o + 1:
        return False
    if wins(board, "X") and x != o + 1:
        return False
    if wins(board, "O") and x != o:
        return False
    return True

print(valid_board(["XOX", " X ", "   "]))
`,
    hints: ["How many X can there be compared with O, when X starts and they take turns?", "If X has won, X made the last move. What does that say about the two counts? And if O has won?"],
    explain: [
      "Three conditions are enough: the counts fit (equal, or one X more), a winning X just moved (one X more), a winning O just moved (equal).",
      "Both cannot win on a valid board: the last two conditions would ask for two different counts."
    ],
    tests: [
      { name: "wrong counts", call: "valid_board([\"O  \", \"   \", \"   \"])", value: "False" },
      { name: "too many X", call: "valid_board([\"XOX\", \" X \", \"   \"])", value: "False" },
      { name: "fine", call: "valid_board([\"XOX\", \"O O\", \"XOX\"])", value: "True" },
      { name: "both win", call: "valid_board([\"XXX\", \"   \", \"OOO\"])", value: "False" },
      { name: "empty board", call: "valid_board([\"   \", \"   \", \"   \"])", value: "True" },
      { name: "O moved after X won", call: "valid_board([\"XXX\", \"OO \", \"O  \"])", value: "False" }
    ] },
  { id: "lab5-19", title: "Keep the skyline", lvl: 2, lesson: "l13", src: "Lab 5 · problem 19 (extra)", doc: "lab5", p: 2,
    task: [
      "(LeetCode 807) `grid[i][j]` is the height of the building at row i, column j of an n × n city. Seen from the side, each row shows only its tallest building. Seen from the front, each column shows only its tallest one.",
      "Write `max_increase(grid)` that returns the largest total height you can add to the buildings without changing any of these views."
    ],
    starter: String.raw`def max_increase(grid):
    # your code
    return 0

print(max_increase([[3, 0, 8, 4], [2, 4, 5, 7], [9, 2, 6, 3], [0, 3, 1, 0]]))
`,
    solution: String.raw`def max_increase(grid):
    n = len(grid)
    row_max = [max(row) for row in grid]
    col_max = [max([grid[i][j] for i in range(n)]) for j in range(n)]
    total = 0
    for i in range(n):
        for j in range(n):
            total += min(row_max[i], col_max[j]) - grid[i][j]
    return total

print(max_increase([[3, 0, 8, 4], [2, 4, 5, 7], [9, 2, 6, 3], [0, 3, 1, 0]]))
`,
    hints: ["A building may grow up to the maximum of its row, but also only up to the maximum of its column."],
    explain: [
      "The limit of a building is the smaller of the two maxima. Buildings do not disturb each other, so each one can reach its limit. Computing the maxima before the loops keeps the cost at O(n²)."
    ],
    tests: [
      { name: "example", call: "max_increase([[3, 0, 8, 4], [2, 4, 5, 7], [9, 2, 6, 3], [0, 3, 1, 0]])", value: "35" },
      { name: "flat city", call: "max_increase([[0, 0], [0, 0]])", value: "0" },
      { name: "2 x 2", call: "max_increase([[1, 2], [3, 0]])", value: "3" },
      { name: "one building", call: "max_increase([[7]])", value: "0" }
    ] },
  { id: "lab8-1", title: "Separators become spaces", lvl: 1, lesson: "l22", src: "Lab 8 · translate 1", doc: "lab8", p: 1,
    task: [
      "Read one line of text. Replace each of the separators `,` `.` `;` `:` by a space and print the result. Use `translate`."
    ],
    stdin: "one,two;three:four.\n",
    starter: String.raw`text = input()
# your code
`,
    solution: String.raw`text = input()
table = str.maketrans(",.;:", "    ")
print(text.translate(table))
`,
    hints: ["`str.maketrans(x, y)` needs two strings of the same length: character number i of x becomes character number i of y. Here y is made of 4 spaces."],
    explain: [
      "One `translate` replaces all four characters in a single pass. Four calls of `replace` do the same job in four passes.",
      "After this, `split()` gives the words."
    ],
    tests: [
      { name: "example", stdin: "one,two;three:four.\n", stdout: "one two three four" },
      { name: "two in a row", stdin: "a, b;;c\n", stdout: "a  b  c" },
      { name: "nothing to replace", stdin: "hello world!\n", stdout: "hello world!" }
    ] },
  { id: "lab8-2", title: "Vowels move one letter", lvl: 1, lesson: "l22", src: "Lab 8 · translate 2", doc: "lab8", p: 1,
    task: [
      "Read a word made of small letters. Replace every vowel by the next letter of the alphabet (a becomes b, e becomes f, i becomes j, o becomes p, u becomes v) and print the word."
    ],
    stdin: "hello\n",
    starter: String.raw`word = input()
# your code
`,
    solution: String.raw`word = input()
print(word.translate(str.maketrans("aeiou", "bfjpv")))
`,
    hints: ["Write the vowels in one string and their new letters in another one, in the same order."],
    explain: [
      "Each character is replaced once, looking only at the original text. With chained `replace` calls an earlier result can be changed again by a later call. Here it would still work, but for \"swap a and b\" it fails and `maketrans(\"ab\", \"ba\")` does not."
    ],
    tests: [
      { name: "example", stdin: "hello\n", stdout: "hfllp" },
      { name: "all vowels", stdin: "aeiou\n", stdout: "bfjpv" },
      { name: "no vowels", stdin: "rhythm\n", stdout: "rhythm" }
    ] },
  { id: "lab8-3", title: "Replace and delete at once", lvl: 1, lesson: "l22", src: "Lab 8 · translate 3", doc: "lab8", p: 1,
    task: [
      "Read a text made of small letters, spaces and the marks comma, period and colon. Replace each vowel by the next letter of the alphabet, as before, and delete the three marks. Print the result."
    ],
    stdin: "note: one, two.\n",
    starter: String.raw`text = input()
# your code
`,
    solution: String.raw`text = input()
table = str.maketrans("aeiou", "bfjpv", ",.:")
print(text.translate(table))
`,
    hints: ["`maketrans` accepts a third string: the characters to delete."],
    explain: [
      "The third string has no length rule, it is only a list of characters that disappear."
    ],
    tests: [
      { name: "example", stdin: "note: one, two.\n", stdout: "nptf pnf twp" },
      { name: "only marks at the end", stdin: "hello:.\n", stdout: "hfllp" },
      { name: "nothing to do", stdin: "my rhythm\n", stdout: "my rhythm" }
    ] },
  { id: "lab8-4", title: "Digits become words", lvl: 1, lesson: "l22", src: "Lab 8 · translate 4", doc: "lab8", p: 1,
    task: [
      "Read a sentence. Replace each digit smaller than 5 by its name: 0 zero, 1 one, 2 two, 3 three, 4 four. The other digits stay. Print the result."
    ],
    stdin: "2 cats and 19 dogs\n",
    starter: String.raw`text = input()
# your code
`,
    solution: String.raw`text = input()
table = str.maketrans({"0": "zero", "1": "one", "2": "two", "3": "three", "4": "four"})
print(text.translate(table))
`,
    hints: ["A digit becomes several letters, so the version with two strings cannot do it. Give `maketrans` a dictionary: `{\"1\": \"one\", ...}`."],
    explain: [
      "With a dictionary, one character can become a text of any length (or disappear, with the value `None` or `\"\"`).",
      "`translate` works character by character, so 19 becomes `one9`. The lab text lists only 1 to 4, but 0 is smaller than 5 as well."
    ],
    tests: [
      { name: "example", stdin: "2 cats and 19 dogs\n", stdout: "two cats and one9 dogs" },
      { name: "zero", stdin: "0 + 5 = 5\n", stdout: "zero + 5 = 5" },
      { name: "digits together", stdin: "1234\n", stdout: "onetwothreefour" }
    ] },
  { id: "lab8-5", title: "Split by anything that is not a letter or digit", lvl: 2, lesson: "l22", src: "Lab 8 · regex: split", doc: "lab8", p: 2,
    task: [
      "Write `split_words(text)` that returns the list of the pieces made of English letters and digits. Every other character, or group of characters, is a separator. The result has no empty strings.",
      "    split_words(\"Hi, there!! 2 cats -- ok?\")   ->   ['Hi', 'there', '2', 'cats', 'ok']"
    ],
    starter: String.raw`import re

def split_words(text):
    # your code
    return []

print(split_words("Hi, there!! 2 cats -- ok?"))
`,
    solution: String.raw`import re

def split_words(text):
    parts = re.split(r"[^a-zA-Z0-9]+", text)
    return [p for p in parts if p != ""]

print(split_words("Hi, there!! 2 cats -- ok?"))
`,
    hints: ["`[^...]` means \"any character except these\". A `+` after it takes a whole group as one separator.", "If the text starts or ends with a separator, `re.split` gives an empty string there."],
    explain: [
      "The other direction is even shorter: describe what you want to keep, `re.findall(r\"[a-zA-Z0-9]+\", text)`. It never gives empty strings."
    ],
    tests: [
      { name: "example", call: "split_words(\"Hi, there!! 2 cats -- ok?\")", value: "['Hi', 'there', '2', 'cats', 'ok']" },
      { name: "separator at both ends", call: "split_words(\"...a_b...\")", value: "['a', 'b']" },
      { name: "nothing", call: "split_words(\"?!\")", value: "[]" }
    ] },
  { id: "lab8-6", title: "Replace a word only after another word", lvl: 3, lesson: "l22", src: "Lab 8 · regex: sub", doc: "lab8", p: 2,
    task: [
      "Write `replace_after(text, before, old, new)` that replaces the word `old` by `new`, but only where it comes right after the word `before` and one space. All three are words made of letters. Whole words only.",
      "    replace_after(\"red car, blue car\", \"red\", \"car\", \"bike\")   ->   'red bike, blue car'"
    ],
    starter: String.raw`import re

def replace_after(text, before, old, new):
    # your code
    return text

print(replace_after("red car, blue car", "red", "car", "bike"))
`,
    solution: String.raw`import re

def replace_after(text, before, old, new):
    pattern = r"\b(" + before + r" )" + old + r"\b"
    return re.sub(pattern, r"\1" + new, text)

print(replace_after("red car, blue car", "red", "car", "bike"))
`,
    hints: ["Put \"before and the space\" in a group with round brackets. In the replacement, `\\1` writes back what the first group matched.", "`\\b` marks the edge of a word, so `car` does not match inside `carpet`."],
    explain: [
      "The pattern matches `red car` as a whole, so `red ` must be written back. That is the job of `\\1`.",
      "The other way is a lookbehind: `(?<=red )car` matches only `car`, on the condition that `red ` stands before it."
    ],
    tests: [
      { name: "example", call: "replace_after(\"red car, blue car\", \"red\", \"car\", \"bike\")", value: "'red bike, blue car'" },
      { name: "whole words", call: "replace_after(\"red carpet, bored car, red car\", \"red\", \"car\", \"bike\")", value: "'red carpet, bored car, red bike'" },
      { name: "several", call: "replace_after(\"a b a b b\", \"a\", \"b\", \"x\")", value: "'a x a x b'" },
      { name: "none", call: "replace_after(\"nothing here\", \"a\", \"b\", \"c\")", value: "'nothing here'" }
    ] },
  { id: "lab8-7", title: "All the numbers in a text", lvl: 2, lesson: "l22", src: "Lab 8 · regex: numbers", doc: "lab8", p: 2,
    task: [
      "Write `numbers(text)` that returns the list of all numbers in the text, as strings, in their order. A number may have a minus sign right in front of it and a decimal part after a point.",
      "    numbers(\"From -5 to 3.75 in 10 steps.\")   ->   ['-5', '3.75', '10']"
    ],
    starter: String.raw`import re

def numbers(text):
    # your code
    return []

print(numbers("From -5 to 3.75 in 10 steps."))
`,
    solution: String.raw`import re

def numbers(text):
    return re.findall(r"-?\d+(?:\.\d+)?", text)

print(numbers("From -5 to 3.75 in 10 steps."))
`,
    hints: ["`-?` is an optional minus, `\\d+` one or more digits, `\\.` a real point.", "The decimal part is optional as a whole. Group it with `(?: ... )?`, not with plain brackets."],
    explain: [
      "With ordinary brackets `(\\.\\d+)?`, `findall` would return only what the group matched: `['', '.75', '']`. The form `(?:...)` groups without capturing.",
      "The point must be escaped, because a plain `.` means \"any character\"."
    ],
    tests: [
      { name: "example", call: "numbers(\"From -5 to 3.75 in 10 steps.\")", value: "['-5', '3.75', '10']" },
      { name: "end of sentence", call: "numbers(\"I have 7. You have 12.\")", value: "['7', '12']" },
      { name: "no numbers", call: "numbers(\"none\")", value: "[]" },
      { name: "inside words", call: "numbers(\"room B12, floor 3\")", value: "['12', '3']" }
    ] },
  { id: "lab8-8", title: "All the IP addresses in a text", lvl: 2, lesson: "l22", src: "Lab 8 · regex: IP addresses", doc: "lab8", p: 2,
    task: [
      "An IPv4 address is made of four numbers from 0 to 255 joined by points, for example `192.168.1.10`. Write `ips(text)` that returns the list of the valid addresses in the text, in their order."
    ],
    starter: String.raw`import re

def ips(text):
    # your code
    return []

print(ips("From 192.168.1.10 to 8.8.8.8, not 300.1.1.1"))
`,
    solution: String.raw`import re

def ips(text):
    result = []
    for ip in re.findall(r"\d+\.\d+\.\d+\.\d+", text):
        if all(int(part) <= 255 for part in ip.split(".")):
            result.append(ip)
    return result

print(ips("From 192.168.1.10 to 8.8.8.8, not 300.1.1.1"))
`,
    hints: ["Let the regular expression find the shape, four numbers with points between them. Check the limit 255 in Python."],
    explain: [
      "The lab gives the same advice for dates: use the expression to **extract**, then validate the values separately. A pattern for \"0 to 255\" exists, but it is long and easy to get wrong."
    ],
    tests: [
      { name: "example", call: "ips(\"From 192.168.1.10 to 8.8.8.8, not 300.1.1.1\")", value: "['192.168.1.10', '8.8.8.8']" },
      { name: "limits", call: "ips(\"0.0.0.0 255.255.255.255 255.255.255.256\")", value: "['0.0.0.0', '255.255.255.255']" },
      { name: "other numbers", call: "ips(\"version 3.14.1 costs 10.5\")", value: "[]" }
    ] },
  { id: "lab8-9", title: "Attributes of an HTML tag", lvl: 2, lesson: "l22", src: "Lab 8 · regex: HTML attributes", doc: "lab8", p: 2,
    task: [
      "An HTML tag may have attributes written as `name=\"value\"`, for example `<a href=\"x.html\" class=\"big\">`. Names are made of letters, digits and `-`. Values stand between double quotes and may be empty.",
      "Write `attributes(tag)` that returns the list of the tuples `(name, value)`, in their order."
    ],
    starter: String.raw`import re

def attributes(tag):
    # your code
    return []

print(attributes('<a href="x.html" class="big">'))
`,
    solution: String.raw`import re

def attributes(tag):
    return re.findall(r'([a-zA-Z0-9-]+)="([^"]*)"', tag)

print(attributes('<a href="x.html" class="big">'))
`,
    hints: ["With two groups in the pattern, `findall` returns a list of tuples.", "The value is \"any characters except a double quote\": `[^\"]*`."],
    explain: [
      "`\".*\"` would be wrong: `*` is **greedy** and takes as much as it can, so it would run from the first quote to the last one in the tag. `[^\"]*` stops at the first quote. `\".*?\"` works as well."
    ],
    tests: [
      { name: "example", call: "attributes('<a href=\"x.html\" class=\"big\">')", value: "[('href', 'x.html'), ('class', 'big')]" },
      { name: "no attributes", call: "attributes('<p>')", value: "[]" },
      { name: "empty value and dash", call: "attributes('<img alt=\"\" data-id=\"7\">')", value: "[('alt', ''), ('data-id', '7')]" },
      { name: "spaces in the value", call: "attributes('<p class=\"a b\" id=\"c\">')", value: "[('class', 'a b'), ('id', 'c')]" }
    ] },
  { id: "lab8-10", title: "Domain names", lvl: 3, lesson: "l22", src: "Lab 8 · regex: domains", doc: "lab8", p: 2,
    task: [
      "Write `domains(text)` that finds the domain names in a text, such as `google.com` or `cs.unibuc.ro`. A domain is made of two or more pieces joined by points. The pieces have letters, digits and `-`, and the last piece has only letters, at least two.",
      "Leave out a `www.` at the start. Return the list of the different domains, in alphabetical order. The text has no e-mail addresses or file names."
    ],
    starter: String.raw`import re

def domains(text):
    # your code
    return []

print(domains("See https://www.google.com/search and openai.org."))
`,
    solution: String.raw`import re

def domains(text):
    result = []
    for d in re.findall(r"(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}", text):
        if d.startswith("www."):
            d = d[4:]
        if d not in result:
            result.append(d)
    return sorted(result)

print(domains("See https://www.google.com/search and openai.org."))
`,
    hints: ["\"A piece followed by a point\", one or more times, then the last piece: `(?:piece\\.)+last`.", "Clean up `www.` and the duplicates in Python, after the search."],
    explain: [
      "The group is repeated with `+`, and it must be a `(?:...)` group so that `findall` returns the whole match.",
      "The point at the end of the sentence is not taken, because after it there must be at least two letters."
    ],
    tests: [
      { name: "example", call: "domains(\"See https://www.google.com/search and openai.org.\")", value: "['google.com', 'openai.org']" },
      { name: "duplicates and subdomain", call: "domains(\"cs.unibuc.ro, unibuc.ro, www.unibuc.ro\")", value: "['cs.unibuc.ro', 'unibuc.ro']" },
      { name: "numbers are not domains", call: "domains(\"pi is 3.14 and that is all.\")", value: "[]" }
    ] },
  { id: "lab8-11a", title: "Count the actions of the users", lvl: 2, lesson: "l22", src: "Lab 8 · log.txt, part a", doc: "lab8", p: 2,
    task: [
      "Each line of `log.txt` is an action in a computer system. If a user did it, the line starts with the name and the e-mail in round brackets. If the system did it alone, there is no e-mail:",
      "    John Doe (john.doe@test.com) [16.11.2024, 10:20 AM]: ran a program",
      "    Automation Task [16.11.2024, 01:20 PM]: backing up database",
      "Print how many actions were done by users."
    ],
    files: {"log.txt": "John Doe (john.doe@test.com) [16.11.2024, 10:20 AM]: ran a program on the system\nJohn Doe (john.doe@test.com) [16.11.2024, 12:20 PM]: started a new process\nAutomation Task [16.11.2024, 01:20 PM]: backing up database\nTim Doe (tim.doe@test.com) [17.11.2024, 09:32 AM]: logged into the system\n"},
    starter: String.raw`import re
# your code
`,
    solution: String.raw`import re

count = 0
with open("log.txt") as f:
    for line in f:
        if re.match(r"[^(\[]+ \([^)]+@[^)]+\) \[", line):
            count += 1
print(count)
`,
    hints: ["Look for an e-mail in round brackets just before the square bracket. A `(` in a pattern must be written `\\(`."],
    explain: [
      "`re.match` checks from the start of the line, so an address that appears later, in the description of the action, does not count.",
      "The simpler `re.search(r\"\\(.+@.+\\)\", line)` is enough for the example in the lab, but the last test shows where it goes wrong."
    ],
    tests: [
      { name: "example", stdout: "3", files: {"log.txt": "John Doe (john.doe@test.com) [16.11.2024, 10:20 AM]: ran a program on the system\nJohn Doe (john.doe@test.com) [16.11.2024, 12:20 PM]: started a new process\nAutomation Task [16.11.2024, 01:20 PM]: backing up database\nTim Doe (tim.doe@test.com) [17.11.2024, 09:32 AM]: logged into the system\n"} },
      { name: "only automatic", stdout: "0", files: {"log.txt": "Automation Task [16.11.2024, 01:20 PM]: backing up database\n"} },
      { name: "e-mail in the description", stdout: "1", files: {"log.txt": "Mailer [16.11.2024, 01:20 PM]: sent a report (to ana@test.com)\nAna Pop (ana@test.com) [16.11.2024, 02:00 PM]: read it\n"} }
    ] },
  { id: "lab8-11b", title: "When did each user work", lvl: 3, lesson: "l22", src: "Lab 8 · log.txt, part b", doc: "lab8", p: 2,
    task: [
      "With the same file `log.txt`, write `output_logs.txt`: one line for each user, in the order in which they first appear, with all the moments of their actions, separated by `; `. Leave out the automatic actions.",
      "    John Doe: 16.11.2024, 10:20 AM; 16.11.2024, 12:20 PM",
      "    Tim Doe: 17.11.2024, 09:32 AM"
    ],
    files: {"log.txt": "John Doe (john.doe@test.com) [16.11.2024, 10:20 AM]: ran a program on the system\nJohn Doe (john.doe@test.com) [16.11.2024, 12:20 PM]: started a new process\nAutomation Task [16.11.2024, 01:20 PM]: backing up database\nTim Doe (tim.doe@test.com) [17.11.2024, 09:32 AM]: logged into the system\n"},
    starter: String.raw`import re
# your code
`,
    solution: String.raw`import re

moments = {}
with open("log.txt") as f:
    for line in f:
        m = re.match(r"([^(\[]+) \([^)]+@[^)]+\) \[([^\]]+)\]", line)
        if m:
            name = m.group(1)
            if name not in moments:
                moments[name] = []
            moments[name].append(m.group(2))

with open("output_logs.txt", "w") as g:
    for name in moments:
        g.write(name + ": " + "; ".join(moments[name]) + "\n")
`,
    hints: ["Put round brackets (groups) around the two parts you need, then read them with `m.group(1)` and `m.group(2)`.", "A dictionary from the name to the list of moments keeps everything together. It remembers the order in which the keys were added."],
    explain: [
      "`re.match` returns `None` when the line does not fit, and `if m:` skips such lines.",
      "`join` puts the separator only between the moments, so there is no `; ` at the end of the line."
    ],
    tests: [
      { name: "example", files: {"log.txt": "John Doe (john.doe@test.com) [16.11.2024, 10:20 AM]: ran a program on the system\nJohn Doe (john.doe@test.com) [16.11.2024, 12:20 PM]: started a new process\nAutomation Task [16.11.2024, 01:20 PM]: backing up database\nTim Doe (tim.doe@test.com) [17.11.2024, 09:32 AM]: logged into the system\n"}, outFiles: {"output_logs.txt": "John Doe: 16.11.2024, 10:20 AM; 16.11.2024, 12:20 PM\nTim Doe: 17.11.2024, 09:32 AM"} },
      { name: "mixed order", files: {"log.txt": "B (b@x.ro) [1]: x\nA (a@x.ro) [2]: y\nB (b@x.ro) [3]: z\n"}, outFiles: {"output_logs.txt": "B: 1; 3\nA: 2"} },
      { name: "no users", files: {"log.txt": "Task [1]: x\n"}, outFiles: {"output_logs.txt": ""} }
    ] },
  { id: "lab8-12", title: "Days until each event", lvl: 2, lesson: "l22", src: "Lab 8 · datetime 1", doc: "lab8", p: 3,
    task: [
      "Each line of `input_event.txt` has the form `name, DD-MM-YYYY HH:MM`. Read the current moment from the keyboard, in the same form `DD-MM-YYYY HH:MM` (the lab uses the real clock, but then the answer changes every day). Write `raport_event.txt` with one line per event:",
      "- `name - DD/MM/YYYY HH:MM - Days until the event: N` if the event is now or later, where N is the number of whole days left",
      "- `name - DD/MM/YYYY HH:MM - Past event` if it is over"
    ],
    files: {"input_event.txt": "Anniversary, 20-12-2024 18:00\nConcert, 05-12-2024 20:00\nExam session, 01-01-2025 09:00\nConference, 25-10-2024 10:30\n"},
    stdin: "17-11-2024 08:00\n",
    starter: String.raw`from datetime import datetime

now = datetime.strptime(input(), "%d-%m-%Y %H:%M")
# your code
`,
    solution: String.raw`from datetime import datetime

now = datetime.strptime(input(), "%d-%m-%Y %H:%M")

with open("input_event.txt") as f, open("raport_event.txt", "w") as g:
    for line in f:
        if line.strip() == "":
            continue
        name, moment = line.strip().split(", ")
        event = datetime.strptime(moment, "%d-%m-%Y %H:%M")
        shown = event.strftime("%d/%m/%Y %H:%M")
        if event < now:
            message = "Past event"
        else:
            message = f"Days until the event: {(event - now).days}"
        g.write(f"{name} - {shown} - {message}\n")
`,
    hints: ["`strptime` turns a text into a datetime (p for parse), `strftime` turns a datetime into a text (f for format).", "The difference of two datetimes is a `timedelta`, and its field `.days` is the number of whole days."],
    explain: [
      "In the real program you write `now = datetime.now()`.",
      "The example in the lab is not consistent. If there are 33 days until 20-12-2024 and 18 until 05-12-2024, then \"now\" is 17-11-2024, and there are 45 days until 01-01-2025, not 47. The conference on 25-11-2024 would not be over either."
    ],
    tests: [
      { name: "example", stdin: "17-11-2024 08:00\n", files: {"input_event.txt": "Anniversary, 20-12-2024 18:00\nConcert, 05-12-2024 20:00\nExam session, 01-01-2025 09:00\nConference, 25-10-2024 10:30\n"}, outFiles: {"raport_event.txt": "Anniversary - 20/12/2024 18:00 - Days until the event: 33\nConcert - 05/12/2024 20:00 - Days until the event: 18\nExam session - 01/01/2025 09:00 - Days until the event: 45\nConference - 25/10/2024 10:30 - Past event"} },
      { name: "less than a day", stdin: "01-03-2024 10:00\n", files: {"input_event.txt": "Lab, 01-03-2024 12:00\nLecture, 01-03-2024 08:00\n"}, outFiles: {"raport_event.txt": "Lab - 01/03/2024 12:00 - Days until the event: 0\nLecture - 01/03/2024 08:00 - Past event"} },
      { name: "leap year", stdin: "28-02-2024 00:00\n", files: {"input_event.txt": "Spring, 01-03-2024 00:00\n"}, outFiles: {"raport_event.txt": "Spring - 01/03/2024 00:00 - Days until the event: 2"} }
    ] },
  { id: "lab8-13", title: "Seconds between two moments", lvl: 2, lesson: "l22", src: "Lab 8 · datetime 2", doc: "lab8", p: 3,
    task: [
      "(HackerRank, Time Delta) The first line holds the number of tests T. Each test has two lines with moments written like `Sun 10 May 2015 13:54:36 -0700`. The last part is the time zone (hours and minutes away from UTC). For each test, print the number of seconds between the two moments, as a positive integer."
    ],
    stdin: "1\nSun 10 May 2015 13:54:36 -0700\nSun 10 May 2015 13:54:36 -0000\n",
    starter: String.raw`from datetime import datetime

t = int(input())
# your code
`,
    solution: String.raw`from datetime import datetime

FORMAT = "%a %d %b %Y %H:%M:%S %z"
t = int(input())
for _ in range(t):
    a = datetime.strptime(input(), FORMAT)
    b = datetime.strptime(input(), FORMAT)
    print(int(abs((a - b).total_seconds())))
`,
    hints: ["`%a` is the short name of the day, `%b` the short name of the month, `%z` the time zone.", "`(a - b).total_seconds()` gives the whole difference as a float."],
    explain: [
      "Do not use `.seconds`: it is only the part left after the whole days are taken out. `total_seconds()` is the full difference.",
      "When both datetimes have a time zone, the subtraction takes it into account by itself."
    ],
    tests: [
      { name: "only the zone differs", stdin: "1\nSun 10 May 2015 13:54:36 -0700\nSun 10 May 2015 13:54:36 -0000\n", stdout: "25200" },
      { name: "two tests", stdin: "2\nSun 10 May 2015 13:54:36 -0700\nSun 10 May 2015 13:54:36 -0000\nSat 02 May 2015 19:54:36 +0530\nFri 01 May 2015 13:54:36 -0000\n", stdout: "25200\n88200" },
      { name: "same moment", stdin: "1\nMon 01 Jan 2024 00:00:00 +0200\nSun 31 Dec 2023 22:00:00 +0000\n", stdout: "0" }
    ] },
  { id: "lab8-14a", title: "Restaurant reservations: the status", lvl: 2, lesson: "l22", src: "Lab 8 · datetime 3, status", doc: "lab8", p: 3,
    task: [
      "Each line of `rezervari.txt` is a reservation: `name, DD-MM-YYYY, HH:MM, duration in minutes`. Read the current moment from the keyboard (`DD-MM-YYYY HH:MM`). For each reservation print",
      "    name - DD/MM/YYYY HH:MM - HH:MM - message",
      "where the second time is the end of the reservation. The message is `Upcoming event` before the start, `Past event` from the end on, and `Event in progress` in between (the start included)."
    ],
    files: {"rezervari.txt": "Maria Popescu, 20-11-2024, 18:00, 120\nIon Ionescu, 19-11-2024, 20:30, 90\nAna Georgescu, 20-11-2024, 12:00, 60\nAlex Marin, 18-11-2024, 21:00, 150\n"},
    stdin: "19-11-2024 21:00\n",
    starter: String.raw`from datetime import datetime, timedelta

now = datetime.strptime(input(), "%d-%m-%Y %H:%M")
# your code
`,
    solution: String.raw`from datetime import datetime, timedelta

now = datetime.strptime(input(), "%d-%m-%Y %H:%M")

with open("rezervari.txt") as f:
    for line in f:
        if line.strip() == "":
            continue
        name, day, hour, minutes = line.strip().split(", ")
        start = datetime.strptime(day + " " + hour, "%d-%m-%Y %H:%M")
        end = start + timedelta(minutes=int(minutes))
        if now < start:
            message = "Upcoming event"
        elif now < end:
            message = "Event in progress"
        else:
            message = "Past event"
        print(f"{name} - {start.strftime('%d/%m/%Y %H:%M')} - {end.strftime('%H:%M')} - {message}")
`,
    hints: ["Join the date and the hour in one text before `strptime`.", "A datetime plus a `timedelta` is a new datetime: `start + timedelta(minutes=90)`."],
    explain: [
      "Datetimes can be compared with `<`, like numbers: earlier is smaller.",
      "The order of the tests matters. After `now < start` fails, we know that the reservation has begun, so `now < end` means \"in progress\"."
    ],
    tests: [
      { name: "example", stdin: "19-11-2024 21:00\n", stdout: "Maria Popescu - 20/11/2024 18:00 - 20:00 - Upcoming event\nIon Ionescu - 19/11/2024 20:30 - 22:00 - Event in progress\nAna Georgescu - 20/11/2024 12:00 - 13:00 - Upcoming event\nAlex Marin - 18/11/2024 21:00 - 23:30 - Past event", files: {"rezervari.txt": "Maria Popescu, 20-11-2024, 18:00, 120\nIon Ionescu, 19-11-2024, 20:30, 90\nAna Georgescu, 20-11-2024, 12:00, 60\nAlex Marin, 18-11-2024, 21:00, 150\n"} },
      { name: "exactly at the start and at the end", stdin: "01-01-2025 12:00\n", stdout: "A - 01/01/2025 12:00 - 12:30 - Event in progress\nB - 01/01/2025 11:00 - 12:00 - Past event", files: {"rezervari.txt": "A, 01-01-2025, 12:00, 30\nB, 01-01-2025, 11:00, 60\n"} },
      { name: "past midnight", stdin: "02-01-2025 00:30\n", stdout: "C - 01/01/2025 23:30 - 01:00 - Event in progress", files: {"rezervari.txt": "C, 01-01-2025, 23:30, 90\n"} }
    ] },
  { id: "lab8-14b", title: "Restaurant reservations: the overlaps", lvl: 3, lesson: "l22", src: "Lab 8 · datetime 3, overlaps", doc: "lab8", p: 3,
    task: [
      "With the same file `rezervari.txt`, write `raport_rezervari.txt`. For each reservation, in the order of the file, write the name, and if other reservations take place partly at the same time, ` - Overlaps with: ` and their names, in the order of the file, separated by `, `. If one ends exactly when another one starts, they do not overlap.",
      "    Maria - Overlaps with: Elena",
      "    Ana"
    ],
    files: {"rezervari.txt": "Maria Popescu, 20-11-2024, 18:00, 120\nIon Ionescu, 19-11-2024, 20:30, 90\nElena Dumitru, 20-11-2024, 19:00, 60\n"},
    starter: String.raw`from datetime import datetime, timedelta
# your code
`,
    solution: String.raw`from datetime import datetime, timedelta

reservations = []
with open("rezervari.txt") as f:
    for line in f:
        if line.strip() == "":
            continue
        name, day, hour, minutes = line.strip().split(", ")
        start = datetime.strptime(day + " " + hour, "%d-%m-%Y %H:%M")
        reservations.append((name, start, start + timedelta(minutes=int(minutes))))

with open("raport_rezervari.txt", "w") as g:
    for i, (name, start, end) in enumerate(reservations):
        others = []
        for j, (name2, start2, end2) in enumerate(reservations):
            if i != j and start < end2 and start2 < end:
                others.append(name2)
        if others:
            name += " - Overlaps with: " + ", ".join(others)
        g.write(name + "\n")
`,
    hints: ["Read all the reservations into a list of tuples (name, start, end) first.", "Two intervals overlap exactly when each one starts before the other one ends."],
    explain: [
      "Compare positions (`i != j`), not names: the same person may have two reservations.",
      "The example in the lab says that Maria (20/11, 18:00) overlaps with Ion (19/11, 20:30). They are on different days, so that line of the example is wrong. Even without the dates, 18:00-20:00 and 20:30-22:00 have no common moment.",
      "All pairs are compared: O(n²)."
    ],
    tests: [
      { name: "one overlap", files: {"rezervari.txt": "Maria Popescu, 20-11-2024, 18:00, 120\nIon Ionescu, 19-11-2024, 20:30, 90\nElena Dumitru, 20-11-2024, 19:00, 60\n"}, outFiles: {"raport_rezervari.txt": "Maria Popescu - Overlaps with: Elena Dumitru\nIon Ionescu\nElena Dumitru - Overlaps with: Maria Popescu"} },
      { name: "data from the lab", files: {"rezervari.txt": "Maria Popescu, 20-11-2024, 18:00, 120\nIon Ionescu, 19-11-2024, 20:30, 90\nAna Georgescu, 20-11-2024, 12:00, 60\nAlex Marin, 18-11-2024, 21:00, 150\n"}, outFiles: {"raport_rezervari.txt": "Maria Popescu\nIon Ionescu\nAna Georgescu\nAlex Marin"} },
      { name: "touching, inside, midnight", files: {"rezervari.txt": "A, 01-01-2025, 10:00, 60\nB, 01-01-2025, 11:00, 60\nC, 01-01-2025, 10:30, 10\nD, 01-01-2025, 23:00, 120\nE, 02-01-2025, 00:30, 10\n"}, outFiles: {"raport_rezervari.txt": "A - Overlaps with: C\nB\nC - Overlaps with: A\nD - Overlaps with: E\nE - Overlaps with: D"} }
    ] },
  { id: "lab8-15", title: "Where is the first date?", lvl: 2, lesson: "l22", src: "Lab 8 · regex problem 1", doc: "lab8", p: 2,
    task: [
      "Problem 1 of the lab asks you to find out what `search`, `match`, `group`, `start` and `end` do. Here is a way to use most of them.",
      "Write `first_date(text)`: it looks for the first date of the form `dd.mm.yyyy` and returns the tuple `(day, month, year, start, end)`, all integers, where `text[start:end]` is the date. If there is no date, it returns `None`.",
      "    first_date(\"Exam on 25.01.2027, room 5\")   ->   (25, 1, 2027, 8, 18)"
    ],
    starter: String.raw`import re

def first_date(text):
    # your code
    return None

print(first_date("Exam on 25.01.2027, room 5"))
`,
    solution: String.raw`import re

def first_date(text):
    m = re.search(r"(\d{2})\.(\d{2})\.(\d{4})", text)
    if m is None:
        return None
    return int(m.group(1)), int(m.group(2)), int(m.group(3)), m.start(), m.end()

print(first_date("Exam on 25.01.2027, room 5"))
`,
    hints: ["`re.search` looks anywhere in the text, `re.match` only at its beginning.", "Put a group around the day, the month and the year."],
    explain: [
      "`m.group(0)` is the whole match, `m.group(1)` the first pair of brackets. `m.end()` is the position after the last character, as in slices.",
      "Always test for `None` first: `None.group(1)` raises AttributeError. This is the most common mistake with `re`."
    ],
    tests: [
      { name: "example", call: "first_date(\"Exam on 25.01.2027, room 5\")", value: "(25, 1, 2027, 8, 18)" },
      { name: "at the start", call: "first_date(\"01.02.2003\")", value: "(1, 2, 2003, 0, 10)" },
      { name: "no date", call: "first_date(\"tomorrow, 1.2.03\")", value: "None" },
      { name: "only the first", call: "first_date(\"a 10.10.2010 b 11.11.2011\")", value: "(10, 10, 2010, 2, 12)" }
    ] },
  { id: "lab8-16", title: "Words that start with a", lvl: 1, lesson: "l22", src: "Lab 8 · regex: findall", doc: "lab8", p: 2,
    task: [
      "Write `a_words(text)` that returns the list of the words that start with the letter a or A. A word is a group of English letters."
    ],
    starter: String.raw`import re

def a_words(text):
    # your code
    return []

print(a_words("Ana ate a banana and an apple."))
`,
    solution: String.raw`import re

def a_words(text):
    return re.findall(r"\b[aA][a-zA-Z]*", text)

print(a_words("Ana ate a banana and an apple."))
`,
    hints: ["`\\b` is the edge of a word. Without it you would also find `anana` in `banana`."],
    explain: [
      "`[aA]` is one character, `[a-zA-Z]*` is zero or more letters, so the word `a` alone fits too.",
      "Write patterns as raw strings, `r\"...\"`. In a normal string `\"\\b\"` is the backspace character and the pattern finds nothing."
    ],
    tests: [
      { name: "example", call: "a_words(\"Ana ate a banana and an apple.\")", value: "['Ana', 'ate', 'a', 'and', 'an', 'apple']" },
      { name: "none", call: "a_words(\"banana\")", value: "[]" },
      { name: "marks around", call: "a_words(\"(Alex),art!\")", value: "['Alex', 'art']" }
    ] },
  { id: "lab8-17", title: "Binary strings", lvl: 2, lesson: "l22", src: "Lab 8 · regex: findall", doc: "lab8", p: 2,
    task: [
      "Write `binary(text, k)` that returns the list of the words of the text made only of the digits 0 and 1 and with a length of at least k.",
      "    binary(\"101 12 0011 1 x01\", 3)   ->   ['101', '0011']"
    ],
    starter: String.raw`import re

def binary(text, k):
    # your code
    return []

print(binary("101 12 0011 1 x01", 3))
`,
    solution: String.raw`import re

def binary(text, k):
    return [b for b in re.findall(r"\b[01]+\b", text) if len(b) >= k]

print(binary("101 12 0011 1 x01", 3))
`,
    hints: ["Ask for a word edge on both sides, otherwise you find the 1 of 12."],
    explain: [
      "The repetition can also be written in the pattern: `{3,}` means \"three or more\", so for k = 3 you have `r\"\\b[01]{3,}\\b\"`."
    ],
    tests: [
      { name: "example", call: "binary(\"101 12 0011 1 x01\", 3)", value: "['101', '0011']" },
      { name: "k = 1", call: "binary(\"101 12 0011 1 x01\", 1)", value: "['101', '0011', '1']" },
      { name: "longer numbers", call: "binary(\"1012 0110, 111.\", 3)", value: "['0110', '111']" },
      { name: "none", call: "binary(\"no digits\", 1)", value: "[]" }
    ] },
  { id: "lab8-18", title: "How many lei", lvl: 2, lesson: "l22", src: "Lab 8 · regex: findall", doc: "lab8", p: 2,
    task: [
      "Write `total_lei(text)` that returns the sum of the natural numbers followed by one space and the word `lei`.",
      "    total_lei(\"Bread 7 lei, milk 12 lei, 3 eggs\")   ->   19"
    ],
    starter: String.raw`import re

def total_lei(text):
    # your code
    return 0

print(total_lei("Bread 7 lei, milk 12 lei, 3 eggs"))
`,
    solution: String.raw`import re

def total_lei(text):
    return sum([int(x) for x in re.findall(r"(\d+) lei\b", text)])

print(total_lei("Bread 7 lei, milk 12 lei, 3 eggs"))
`,
    hints: ["If the pattern has one group, `findall` returns only what that group matched. Put the group around the digits."],
    explain: [
      "Here the capturing group helps us: ` lei` must be there, but it is not returned.",
      "A lookahead does the same: `r\"\\d+(?= lei)\"`. `sum([])` is 0, so a text without prices is no problem."
    ],
    tests: [
      { name: "example", call: "total_lei(\"Bread 7 lei, milk 12 lei, 3 eggs\")", value: "19" },
      { name: "none", call: "total_lei(\"5 euro and 3 eggs\")", value: "0" },
      { name: "another word", call: "total_lei(\"2 leisure days, 100 lei\")", value: "100" }
    ] },
  { id: "lab8-19", title: "Take an event line apart", lvl: 2, lesson: "l22", src: "Lab 8 · regex: match", doc: "lab8", p: 2,
    task: [
      "An announcement has the form `Event name - dd.mm.yyyy: details`. Write `event(line)` that returns the tuple `(name, date, details)`, three strings, or `None` if the line does not have this form.",
      "    event(\"Concert - 05.12.2026: at 20:00 in the hall\")   ->   ('Concert', '05.12.2026', 'at 20:00 in the hall')"
    ],
    starter: String.raw`import re

def event(line):
    # your code
    return None

print(event("Concert - 05.12.2026: at 20:00 in the hall"))
`,
    solution: String.raw`import re

def event(line):
    m = re.match(r"(.+) - (\d{2}\.\d{2}\.\d{4}): (.+)", line)
    if m is None:
        return None
    return m.groups()

print(event("Concert - 05.12.2026: at 20:00 in the hall"))
`,
    hints: ["Three groups: the name, the date, the details. `m.groups()` returns all of them as a tuple."],
    explain: [
      "The name may contain ` - ` itself. `.+` first takes as much as it can and then gives characters back until the date fits.",
      "`findall` would return a list with one tuple. For one line with one fixed shape, `match` says more clearly what you mean."
    ],
    tests: [
      { name: "example", call: "event(\"Concert - 05.12.2026: at 20:00 in the hall\")", value: "('Concert', '05.12.2026', 'at 20:00 in the hall')" },
      { name: "dash in the name", call: "event(\"Lab test - group 151 - 15.01.2027: bring your ID\")", value: "('Lab test - group 151', '15.01.2027', 'bring your ID')" },
      { name: "not an event", call: "event(\"Buy milk: 2 litres\")", value: "None" }
    ] },
  { id: "lab8-20", title: "IPv4, IPv6 or neither", lvl: 3, lesson: "l22", src: "Lab 8 · regex problem 3", doc: "lab8", p: 2,
    task: [
      "(HackerRank, IP Address Validation) The first line holds n, then come n lines of text. For each line print:",
      "- `IPv4` if it is four numbers from 0 to 255 joined by points",
      "- `IPv6` if it is eight groups of 1 to 4 hexadecimal digits (0-9, a-f, capitals allowed) joined by `:`",
      "- `Neither` otherwise"
    ],
    stdin: "3\nThis line has junk text.\n121.18.19.20\n2001:0db8:0000:0000:0000:ff00:0042:8329\n",
    starter: String.raw`import re

n = int(input())
for _ in range(n):
    line = input()
    # your code
`,
    solution: String.raw`import re

n = int(input())
for _ in range(n):
    line = input()
    if re.fullmatch(r"\d{1,3}(\.\d{1,3}){3}", line) and all(int(x) <= 255 for x in line.split(".")):
        print("IPv4")
    elif re.fullmatch(r"[0-9a-fA-F]{1,4}(:[0-9a-fA-F]{1,4}){7}", line):
        print("IPv6")
    else:
        print("Neither")
`,
    hints: ["`re.fullmatch` is true only if the whole line fits the pattern.", "Four numbers are \"one number, then three times (point and number)\"."],
    explain: [
      "`{3}` and `{7}` repeat the bracket exactly that many times. With `re.match` instead of `fullmatch`, the line `1.2.3.4 and more` would pass, unless the pattern ends with `$`."
    ],
    tests: [
      { name: "example", stdin: "3\nThis line has junk text.\n121.18.19.20\n2001:0db8:0000:0000:0000:ff00:0042:8329\n", stdout: "Neither\nIPv4\nIPv6" },
      { name: "limits", stdin: "3\n255.255.255.255\n256.1.1.1\n1.2.3\n", stdout: "IPv4\nNeither\nNeither" },
      { name: "more", stdin: "3\n1.2.3.4 and more\n1:2:3:4:5:6:7:G\nA:b:0:1:22:333:4444:F\n", stdout: "Neither\nNeither\nIPv6" }
    ] },
  { id: "lab8r-1", title: "Remove two elements from each row", lvl: 3, lesson: "l13", src: "Lab 8 recap · exercise 1",
    task: [
      "The file `matrix.in` holds a matrix with at least 3 columns, one row per line, without its dimensions. From each row remove exactly two elements so that the product of the remaining ones is **minimal**. The others keep their order.",
      "For each row print the removed elements, what remains and the product, exactly like this:",
      "    Row 1: remove (3, 1), remaining [-2, 5, 4], product = -40",
      "Write the new matrix to `matrix_ex1.out`, numbers separated by one space. If several choices give the same product, take the one with the smallest first position, then the smallest second position."
    ],
    files: {"matrix.in": "3 -2 5 1 4\n-1 6 2 -3 7\n8 0 -4 2 1\n2 5 3 -6 9\n4 -2 7 1 3\n"},
    starter: String.raw`with open("matrix.in") as f:
    M = [[int(x) for x in line.split()] for line in f if line.strip() != ""]
# your code
`,
    solution: String.raw`with open("matrix.in") as f:
    M = [[int(x) for x in line.split()] for line in f if line.strip() != ""]

with open("matrix_ex1.out", "w") as g:
    for r, row in enumerate(M, 1):
        best = None
        for i in range(len(row)):
            for j in range(i + 1, len(row)):
                rest = [row[k] for k in range(len(row)) if k != i and k != j]
                product = 1
                for x in rest:
                    product *= x
                if best is None or product < best:
                    best, pair, keep = product, (row[i], row[j]), rest
        print(f"Row {r}: remove {pair}, remaining {keep}, product = {best}")
        g.write(" ".join([str(x) for x in keep]) + "\n")
`,
    hints: ["Rows are short, so try all the pairs of positions i < j.", "Do not think in terms of \"the two largest\": with negative numbers a large factor can make the product smaller."],
    explain: [
      "There are n(n-1)/2 pairs and each product costs O(n), so O(n³) for a row. For the small rows of a lab test that is fine, and it is surely correct.",
      "Starting with `best = None` avoids guessing a \"large enough\" first value."
    ],
    tests: [
      { name: "file from the lab", stdout: "Row 1: remove (3, 1), remaining [-2, 5, 4], product = -40\nRow 2: remove (-1, 2), remaining [6, -3, 7], product = -126\nRow 3: remove (0, 1), remaining [8, -4, 2], product = -64\nRow 4: remove (2, 3), remaining [5, -6, 9], product = -270\nRow 5: remove (1, 3), remaining [4, -2, 7], product = -56", files: {"matrix.in": "3 -2 5 1 4\n-1 6 2 -3 7\n8 0 -4 2 1\n2 5 3 -6 9\n4 -2 7 1 3\n"}, outFiles: {"matrix_ex1.out": "-2 5 4\n6 -3 7\n8 -4 2\n5 -6 9\n4 -2 7"} },
      { name: "three columns", stdout: "Row 1: remove (4, 9), remaining [2], product = 2\nRow 2: remove (0, 5), remaining [-1], product = -1", files: {"matrix.in": "4 2 9\n0 -1 5\n"}, outFiles: {"matrix_ex1.out": "2\n-1"} },
      { name: "equal choices", stdout: "Row 1: remove (1, 1), remaining [1, 1], product = 1", files: {"matrix.in": "1 1 1 1\n"}, outFiles: {"matrix_ex1.out": "1 1"} }
    ] },
  { id: "lab8r-2", title: "Sum of squares by column", lvl: 2, lesson: "l13", src: "Lab 8 recap · exercise 2",
    task: [
      "Read the matrix from `matrix.in`. For each column print the sum of the squares of its elements. Then print the number (from 1) and the elements of the column with the largest sum. If several columns have it, print one line for each of them. Use this format:",
      "    Column 1: sum of squares = 94",
      "    Maximum sum: column 5, elements [4, 7, 1, 9, 3], sum = 156"
    ],
    files: {"matrix.in": "3 -2 5 1 4\n-1 6 2 -3 7\n8 0 -4 2 1\n2 5 3 -6 9\n4 -2 7 1 3\n"},
    starter: String.raw`with open("matrix.in") as f:
    M = [[int(x) for x in line.split()] for line in f if line.strip() != ""]
# your code
`,
    solution: String.raw`with open("matrix.in") as f:
    M = [[int(x) for x in line.split()] for line in f if line.strip() != ""]

columns = [[row[j] for row in M] for j in range(len(M[0]))]
sums = [sum([x * x for x in col]) for col in columns]
for j in range(len(sums)):
    print(f"Column {j + 1}: sum of squares = {sums[j]}")
for j in range(len(sums)):
    if sums[j] == max(sums):
        print(f"Maximum sum: column {j + 1}, elements {columns[j]}, sum = {sums[j]}")
`,
    hints: ["Column j is `[row[j] for row in M]`."],
    explain: [
      "Working with the list of columns turns the problem into one about rows. `list(zip(*M))` gives the columns too, as tuples."
    ],
    tests: [
      { name: "file from the lab", stdout: "Column 1: sum of squares = 94\nColumn 2: sum of squares = 69\nColumn 3: sum of squares = 103\nColumn 4: sum of squares = 51\nColumn 5: sum of squares = 156\nMaximum sum: column 5, elements [4, 7, 1, 9, 3], sum = 156", files: {"matrix.in": "3 -2 5 1 4\n-1 6 2 -3 7\n8 0 -4 2 1\n2 5 3 -6 9\n4 -2 7 1 3\n"} },
      { name: "two columns with the maximum", stdout: "Column 1: sum of squares = 1\nColumn 2: sum of squares = 10\nColumn 3: sum of squares = 10\nMaximum sum: column 2, elements [-3, 1], sum = 10\nMaximum sum: column 3, elements [3, 1], sum = 10", files: {"matrix.in": "1 -3 3\n0 1 1\n"} },
      { name: "one number", stdout: "Column 1: sum of squares = 16\nMaximum sum: column 1, elements [-4], sum = 16", files: {"matrix.in": "-4\n"} }
    ] },
  { id: "lab8r-3", title: "Negatives become the mean", lvl: 2, lesson: "l13", src: "Lab 8 recap · exercise 3",
    task: [
      "Read the matrix from `matrix.in`. Compute the mean of the strictly positive elements of the whole matrix. Then replace every strictly negative element by this mean. Zeros stay.",
      "Print `Mean of the strictly positive elements = ` and the mean with 2 decimals. Write the new matrix to `matrix_ex3.out`: numbers separated by one space, the replaced ones with 2 decimals, the others as they were. If there are no positive elements, the mean is 0."
    ],
    files: {"matrix.in": "3 -2 5 1 4\n-1 6 2 -3 7\n8 0 -4 2 1\n2 5 3 -6 9\n4 -2 7 1 3\n"},
    starter: String.raw`with open("matrix.in") as f:
    M = [[int(x) for x in line.split()] for line in f if line.strip() != ""]
# your code
`,
    solution: String.raw`with open("matrix.in") as f:
    M = [[int(x) for x in line.split()] for line in f if line.strip() != ""]

positive = [x for row in M for x in row if x > 0]
mean = sum(positive) / len(positive) if positive else 0
print(f"Mean of the strictly positive elements = {mean:.2f}")

with open("matrix_ex3.out", "w") as g:
    for row in M:
        g.write(" ".join([f"{mean:.2f}" if x < 0 else str(x) for x in row]) + "\n")
`,
    hints: ["Compute the mean completely before you change anything.", "Take care of the division by zero when there are no positive elements."],
    explain: [
      "If you replaced while computing, the new positive values would enter the mean. Two separate steps avoid this."
    ],
    tests: [
      { name: "file from the lab", stdout: "Mean of the strictly positive elements = 4.06", files: {"matrix.in": "3 -2 5 1 4\n-1 6 2 -3 7\n8 0 -4 2 1\n2 5 3 -6 9\n4 -2 7 1 3\n"}, outFiles: {"matrix_ex3.out": "3 4.06 5 1 4\n4.06 6 2 4.06 7\n8 0 4.06 2 1\n2 5 3 4.06 9\n4 4.06 7 1 3"} },
      { name: "no positive", stdout: "Mean of the strictly positive elements = 0.00", files: {"matrix.in": "-1 0\n0 -5\n"}, outFiles: {"matrix_ex3.out": "0.00 0\n0 0.00"} },
      { name: "no negative", stdout: "Mean of the strictly positive elements = 1.50", files: {"matrix.in": "1 2\n"}, outFiles: {"matrix_ex3.out": "1 2"} }
    ] },
  { id: "lab8r-4", title: "Words on at least three lines", lvl: 2, lesson: "l16", src: "Lab 8 recap · exercise 4",
    task: [
      "In the recap lab a **word** is a group of letters, capitals do not matter, and empty lines are skipped (they are not counted). The function `words(line)` is given and returns the words of a line in small letters.",
      "Print, in alphabetical order, the words of `text.txt` that appear on at least 3 different lines, with the numbers of those lines (from 1). The word takes 8 characters, then a space, then `lines` and the list:",
      "    apples   lines [1, 3, 4]"
    ],
    files: {"text.txt": "Ann has apples and pears.\nTom has a cat and a dog, and they act like friends.\nRed apples and green pears are on the table.\nAnn and Tom go to the market to buy apples.\nA rat saw the art and the tar near a star.\nAnn has a silent dog that will listen and enlist.\n"},
    starter: String.raw`import re

def words(line):
    return re.findall(r"[^\W\d_]+", line.lower())

# your code
`,
    solution: String.raw`import re

def words(line):
    return re.findall(r"[^\W\d_]+", line.lower())

where = {}
n = 0
with open("text.txt") as f:
    for line in f:
        if line.strip() == "":
            continue
        n += 1
        for w in words(line):
            if w not in where:
                where[w] = []
            if n not in where[w]:
                where[w].append(n)

for w in sorted(where):
    if len(where[w]) >= 3:
        print(f"{w:<8} lines {where[w]}")
`,
    hints: ["Keep a dictionary: word -> list of line numbers. Add a line number only once.", "`f\"{w:<8}\"` writes w on 8 characters, aligned to the left."],
    explain: [
      "We need the line numbers, not only a count, so the value in the dictionary is a list. A dictionary finds a word in O(1) on average."
    ],
    tests: [
      { name: "file from the lab", stdout: "a        lines [2, 5, 6]\nand      lines [1, 2, 3, 4, 5, 6]\nann      lines [1, 4, 6]\napples   lines [1, 3, 4]\nhas      lines [1, 2, 6]\nthe      lines [3, 4, 5]", files: {"text.txt": "Ann has apples and pears.\nTom has a cat and a dog, and they act like friends.\nRed apples and green pears are on the table.\nAnn and Tom go to the market to buy apples.\nA rat saw the art and the tar near a star.\nAnn has a silent dog that will listen and enlist.\n"} },
      { name: "empty line, capitals, repeats", stdout: "yes      lines [1, 2, 3]", files: {"text.txt": "Yes yes yes\n\nyes no\nno YES\n"} },
      { name: "none", stdout: "", files: {"text.txt": "one\ntwo one\n"} }
    ] },
  { id: "lab8r-5", title: "The N longest words", lvl: 2, lesson: "l15", src: "Lab 8 recap · exercise 5",
    task: [
      "Read N from the keyboard. Print the N longest different words of `text.txt` with their length, for example `friends (7)`. Order: longer words first, equal lengths alphabetically. If there are fewer than N words, print them all."
    ],
    files: {"text.txt": "Ann has apples and pears.\nTom has a cat and a dog, and they act like friends.\nRed apples and green pears are on the table.\nAnn and Tom go to the market to buy apples.\nA rat saw the art and the tar near a star.\nAnn has a silent dog that will listen and enlist.\n"},
    stdin: "5\n",
    starter: String.raw`import re

def words(line):
    return re.findall(r"[^\W\d_]+", line.lower())

N = int(input())
# your code
`,
    solution: String.raw`import re

def words(line):
    return re.findall(r"[^\W\d_]+", line.lower())

N = int(input())
with open("text.txt") as f:
    distinct = set(words(f.read()))
for w in sorted(distinct, key=lambda w: (-len(w), w))[:N]:
    print(f"{w} ({len(w)})")
`,
    hints: ["A set keeps each word once.", "For \"descending by length, then ascending by word\" use the key `(-len(w), w)`."],
    explain: [
      "The key is a tuple. Tuples are compared from left to right, and the minus turns the order of the length around.",
      "A slice `[:N]` does not mind if there are fewer than N words."
    ],
    tests: [
      { name: "file from the lab", stdin: "5\n", stdout: "friends (7)\napples (6)\nenlist (6)\nlisten (6)\nmarket (6)", files: {"text.txt": "Ann has apples and pears.\nTom has a cat and a dog, and they act like friends.\nRed apples and green pears are on the table.\nAnn and Tom go to the market to buy apples.\nA rat saw the art and the tar near a star.\nAnn has a silent dog that will listen and enlist.\n"} },
      { name: "N too large", stdin: "10\n", stdout: "ccc (3)\nbb (2)\na (1)", files: {"text.txt": "bb a, BB! ccc\n"} },
      { name: "N = 1", stdin: "1\n", stdout: "alfa (4)", files: {"text.txt": "beta alfa\n"} }
    ] },
  { id: "lab8r-6", title: "Pairs of words on the same line", lvl: 3, lesson: "l16", src: "Lab 8 recap · exercise 6",
    task: [
      "Two different words form a pair if they appear on the same line of `text.txt`. The order does not matter, so write each pair with its words in alphabetical order. A pair is counted once for each line that holds both words.",
      "Print `Total distinct pairs: ` and their number, then, in alphabetical order, the pairs that appear on at least 3 lines, like this: `(and, ann): 3`"
    ],
    files: {"text.txt": "Ann has apples and pears.\nTom has a cat and a dog, and they act like friends.\nRed apples and green pears are on the table.\nAnn and Tom go to the market to buy apples.\nA rat saw the art and the tar near a star.\nAnn has a silent dog that will listen and enlist.\n"},
    starter: String.raw`import re

def words(line):
    return re.findall(r"[^\W\d_]+", line.lower())

# your code
`,
    solution: String.raw`import re

def words(line):
    return re.findall(r"[^\W\d_]+", line.lower())

pairs = {}
with open("text.txt") as f:
    for line in f:
        w = sorted(set(words(line)))
        for i in range(len(w)):
            for j in range(i + 1, len(w)):
                p = (w[i], w[j])
                pairs[p] = pairs.get(p, 0) + 1

print("Total distinct pairs:", len(pairs))
for a, b in sorted(pairs):
    if pairs[(a, b)] >= 3:
        print(f"({a}, {b}): {pairs[(a, b)]}")
`,
    hints: ["For one line: take the different words, sort them, then take all the pairs of positions i < j.", "A tuple can be the key of a dictionary."],
    explain: [
      "After sorting, the first word of the pair is always the smaller one, so `(and, ann)` and `(ann, and)` cannot both appear.",
      "`itertools.combinations(w, 2)` gives the same pairs as the two loops."
    ],
    tests: [
      { name: "file from the lab", stdout: "Total distinct pairs: 188\n(a, and): 3\n(and, ann): 3\n(and, apples): 3\n(and, has): 3\n(and, the): 3", files: {"text.txt": "Ann has apples and pears.\nTom has a cat and a dog, and they act like friends.\nRed apples and green pears are on the table.\nAnn and Tom go to the market to buy apples.\nA rat saw the art and the tar near a star.\nAnn has a silent dog that will listen and enlist.\n"} },
      { name: "repeats on a line", stdout: "Total distinct pairs: 3\n(a, b): 3", files: {"text.txt": "a b a b\nb a\nA, B, c\n"} },
      { name: "no pairs", stdout: "Total distinct pairs: 0", files: {"text.txt": "one\ntwo\n"} }
    ] },
  { id: "lab8r-7", title: "Sensors: read and look up", lvl: 2, lesson: "l17", src: "Lab 8 recap · exercise 7",
    task: [
      "Each line of a file has the form `Sensor % day % values`, with real values separated by spaces. The same sensor and day may appear on several lines: their values go into the same list.",
      "- `read_sensors(file_name)` returns a dictionary of dictionaries: sensor -> day -> list of values",
      "- `lookup(structure, sensor, day)` returns the list of values, or `[]` if the sensor or the day does not exist"
    ],
    files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"},
    starter: String.raw`def read_sensors(file_name):
    # your code
    return {}

def lookup(structure, sensor, day):
    # your code
    return []

s = read_sensors("sensors.in")
print(lookup(s, "Sensor1", "day2"))
`,
    solution: String.raw`def read_sensors(file_name):
    structure = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            sensor, day, values = [p.strip() for p in line.split("%")]
            if sensor not in structure:
                structure[sensor] = {}
            if day not in structure[sensor]:
                structure[sensor][day] = []
            structure[sensor][day] += [float(x) for x in values.split()]
    return structure

def lookup(structure, sensor, day):
    if sensor in structure and day in structure[sensor]:
        return structure[sensor][day]
    return []

s = read_sensors("sensors.in")
print(lookup(s, "Sensor1", "day2"))
`,
    hints: ["Split at `%`, then `strip()` each of the three parts.", "Create the inner dictionary and the list the first time you meet a sensor or a day."],
    explain: [
      "This structure answers \"values of sensor s on day d\" in O(1) on average, without walking through everything. Problem 2 of the lab test always starts with a step like this.",
      "Short form of the lookup: `structure.get(sensor, {}).get(day, [])`."
    ],
    tests: [
      { name: "structure", call: "read_sensors(\"sensors.in\")", value: "{'Sensor1': {'day1': [23.5, 24.0, 22.8], 'day2': [21.5, 22.0], 'day3': [22.0, 23.5]}, 'Sensor2': {'day1': [45.2, 44.9], 'day2': [46.1, 45.0]}, 'Sensor3': {'day3': [12.0, 11.5, 12.2], 'day4': [11.5, 15.0, 10.5]}, 'Sensor4': {'day2': [15.0]}}", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "lookup", call: "lookup(s, \"Sensor1\", \"day2\")", value: "[21.5, 22.0]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "missing day", call: "lookup(s, \"Sensor2\", \"day9\")", value: "[]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "missing sensor", call: "lookup(s, \"Sensor9\", \"day1\")", value: "[]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "same pair twice", call: "lookup(s, \"S\", \"d\")", value: "[1.0, 2.0, 3.0]", files: {"sensors.in": "S % d % 1 2\nS % d % 3\n"} }
    ] },
  { id: "lab8r-8", title: "Sensors: add a value", lvl: 2, lesson: "l17", src: "Lab 8 recap · exercise 8",
    task: [
      "Write `add_value(structure, sensor, day, value)` that adds the value to the list of that sensor and day (and creates them if they do not exist). The list inside the structure must end up sorted in ascending order, and the function returns it. `read_sensors` is given."
    ],
    files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"},
    starter: String.raw`import re

def day_key(day):
    # "day10" -> ["day", 10, ""], so day2 comes before day10
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", day)]

def read_sensors(file_name):
    structure = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            sensor, day, values = [p.strip() for p in line.split("%")]
            if sensor not in structure:
                structure[sensor] = {}
            if day not in structure[sensor]:
                structure[sensor][day] = []
            structure[sensor][day] += [float(x) for x in values.split()]
    return structure

def add_value(structure, sensor, day, value):
    # your code
    return []

s = read_sensors("sensors.in")
print(add_value(s, "Sensor1", "day1", 23.0))
`,
    solution: String.raw`import re

def day_key(day):
    # "day10" -> ["day", 10, ""], so day2 comes before day10
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", day)]

def read_sensors(file_name):
    structure = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            sensor, day, values = [p.strip() for p in line.split("%")]
            if sensor not in structure:
                structure[sensor] = {}
            if day not in structure[sensor]:
                structure[sensor][day] = []
            structure[sensor][day] += [float(x) for x in values.split()]
    return structure

def add_value(structure, sensor, day, value):
    if sensor not in structure:
        structure[sensor] = {}
    if day not in structure[sensor]:
        structure[sensor][day] = []
    structure[sensor][day].append(value)
    structure[sensor][day].sort()
    return structure[sensor][day]

s = read_sensors("sensors.in")
print(add_value(s, "Sensor1", "day1", 23.0))
`,
    hints: ["Two tests with `not in`, one for the sensor and one for the day, then append and sort."],
    explain: [
      "`sort()` works in place, so the list in the structure is the sorted one. `sorted(...)` would return a sorted copy and leave the structure unsorted."
    ],
    tests: [
      { name: "existing day", call: "add_value(read_sensors(\"sensors.in\"), \"Sensor1\", \"day1\", 23.0)", value: "[22.8, 23.0, 23.5, 24.0]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "new day", call: "add_value(s, \"Sensor1\", \"day5\", 20.1)", value: "[20.1]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "new sensor", call: "add_value(s, \"Sensor9\", \"day1\", 5.5)", value: "[5.5]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "the structure is changed", check: "t = read_sensors('sensors.in'); add_value(t, 'Sensor2', 'day2', 1.0); assert t['Sensor2']['day2'] == [1.0, 45.0, 46.1], 'the list inside the structure must be sorted too'", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} }
    ] },
  { id: "lab8r-9", title: "Sensors: delete a day", lvl: 2, lesson: "l17", src: "Lab 8 recap · exercise 9",
    task: [
      "Write `delete_values(structure, sensor, day)` that deletes the day of that sensor, with all its values, and returns the list of the days left for that sensor, sorted naturally (`day2` before `day10`, use the given `day_key`).",
      "- if the sensor does not exist, return `[]`",
      "- if the day does not exist, delete nothing and return the existing days",
      "- if the sensor has no days left, remove it from the structure"
    ],
    files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"},
    starter: String.raw`import re

def day_key(day):
    # "day10" -> ["day", 10, ""], so day2 comes before day10
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", day)]

def read_sensors(file_name):
    structure = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            sensor, day, values = [p.strip() for p in line.split("%")]
            if sensor not in structure:
                structure[sensor] = {}
            if day not in structure[sensor]:
                structure[sensor][day] = []
            structure[sensor][day] += [float(x) for x in values.split()]
    return structure

def delete_values(structure, sensor, day):
    # your code
    return []

s = read_sensors("sensors.in")
print(delete_values(s, "Sensor1", "day2"))
`,
    solution: String.raw`import re

def day_key(day):
    # "day10" -> ["day", 10, ""], so day2 comes before day10
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", day)]

def read_sensors(file_name):
    structure = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            sensor, day, values = [p.strip() for p in line.split("%")]
            if sensor not in structure:
                structure[sensor] = {}
            if day not in structure[sensor]:
                structure[sensor][day] = []
            structure[sensor][day] += [float(x) for x in values.split()]
    return structure

def delete_values(structure, sensor, day):
    if sensor not in structure:
        return []
    if day in structure[sensor]:
        del structure[sensor][day]
    days = sorted(structure[sensor], key=day_key)
    if days == []:
        del structure[sensor]
    return days

s = read_sensors("sensors.in")
print(delete_values(s, "Sensor1", "day2"))
`,
    hints: ["`del d[key]` removes a key from a dictionary. Check first that it is there, otherwise you get KeyError.", "Compute the list of days before you delete the empty sensor."],
    explain: [
      "Problem 2 of the lab test often ends with a part like this one: delete something, and if its container is left too small, delete the container as well."
    ],
    tests: [
      { name: "a day in the middle", call: "delete_values(read_sensors(\"sensors.in\"), \"Sensor1\", \"day2\")", value: "['day1', 'day3']", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "sensor disappears", check: "t = read_sensors('sensors.in'); a = delete_values(t, 'Sensor3', 'day3'); b = delete_values(t, 'Sensor3', 'day4'); assert a == ['day4'] and b == [] and 'Sensor3' not in t, 'after both deletions Sensor3 must be gone'", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "unknown sensor", call: "delete_values(s, \"Sensor9\", \"day1\")", value: "[]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "unknown day, natural order", call: "delete_values(s, \"S\", \"day7\")", value: "['day2', 'day10']", files: {"sensors.in": "S % day10 % 1\nS % day2 % 2\n"} }
    ] },
  { id: "lab8r-10", title: "Sensors: values between limits", lvl: 2, lesson: "l17", src: "Lab 8 recap · exercise 10",
    task: [
      "Write `values_between(structure, sensors, low, high)` that returns a list of tuples `(sensor, day, values)`, where `values` holds only the values v with low ≤ v ≤ high, in their order.",
      "Leave out the days with no such value and the sensors that do not exist. Order: the sensors as in the list `sensors`, and the days of each one sorted with `day_key`."
    ],
    files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"},
    starter: String.raw`import re

def day_key(day):
    # "day10" -> ["day", 10, ""], so day2 comes before day10
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", day)]

def read_sensors(file_name):
    structure = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            sensor, day, values = [p.strip() for p in line.split("%")]
            if sensor not in structure:
                structure[sensor] = {}
            if day not in structure[sensor]:
                structure[sensor][day] = []
            structure[sensor][day] += [float(x) for x in values.split()]
    return structure

def values_between(structure, sensors, low, high):
    # your code
    return []

s = read_sensors("sensors.in")
print(values_between(s, ["Sensor1", "Sensor3", "Sensor9"], 12.0, 23.0))
`,
    solution: String.raw`import re

def day_key(day):
    # "day10" -> ["day", 10, ""], so day2 comes before day10
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", day)]

def read_sensors(file_name):
    structure = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            sensor, day, values = [p.strip() for p in line.split("%")]
            if sensor not in structure:
                structure[sensor] = {}
            if day not in structure[sensor]:
                structure[sensor][day] = []
            structure[sensor][day] += [float(x) for x in values.split()]
    return structure

def values_between(structure, sensors, low, high):
    result = []
    for sensor in sensors:
        if sensor in structure:
            for day in sorted(structure[sensor], key=day_key):
                kept = [v for v in structure[sensor][day] if low <= v <= high]
                if kept:
                    result.append((sensor, day, kept))
    return result

s = read_sensors("sensors.in")
print(values_between(s, ["Sensor1", "Sensor3", "Sensor9"], 12.0, 23.0))
`,
    hints: ["For each day make the filtered list first, then add it only if it is not empty."],
    explain: [
      "`if kept:` is true for a list that has at least one element."
    ],
    tests: [
      { name: "example from the lab", call: "values_between(s, [\"Sensor1\", \"Sensor3\", \"Sensor9\"], 12.0, 23.0)", value: "[('Sensor1', 'day1', [22.8]), ('Sensor1', 'day2', [21.5, 22.0]), ('Sensor1', 'day3', [22.0]), ('Sensor3', 'day3', [12.0, 12.2]), ('Sensor3', 'day4', [15.0])]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "order of the list", call: "values_between(s, [\"Sensor4\", \"Sensor2\"], 15.0, 45.0)", value: "[('Sensor4', 'day2', [15.0]), ('Sensor2', 'day1', [44.9]), ('Sensor2', 'day2', [45.0])]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "nothing", call: "values_between(s, [\"Sensor1\"], 0, 1)", value: "[]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} }
    ] },
  { id: "lab8r-11", title: "Sensors: only some values", lvl: 2, lesson: "l17", src: "Lab 8 recap · exercise 11",
    task: [
      "Extend the previous function: `values_between(structure, sensors, low, high, wanted=None)`. If `wanted` is `None`, it works as before. Otherwise `wanted` is a set of numbers, and a value is kept only if it is between the limits **and** equal to one of them. Compare real numbers with `math.isclose(a, b)`."
    ],
    files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"},
    starter: String.raw`import math
import re

def day_key(day):
    # "day10" -> ["day", 10, ""], so day2 comes before day10
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", day)]

def read_sensors(file_name):
    structure = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            sensor, day, values = [p.strip() for p in line.split("%")]
            if sensor not in structure:
                structure[sensor] = {}
            if day not in structure[sensor]:
                structure[sensor][day] = []
            structure[sensor][day] += [float(x) for x in values.split()]
    return structure

def values_between(structure, sensors, low, high, wanted=None):
    # your code
    return []

s = read_sensors("sensors.in")
print(values_between(s, ["Sensor3", "Sensor4"], 10.0, 30.0, {10.5, 15.0}))
`,
    solution: String.raw`import math
import re

def day_key(day):
    # "day10" -> ["day", 10, ""], so day2 comes before day10
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", day)]

def read_sensors(file_name):
    structure = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            sensor, day, values = [p.strip() for p in line.split("%")]
            if sensor not in structure:
                structure[sensor] = {}
            if day not in structure[sensor]:
                structure[sensor][day] = []
            structure[sensor][day] += [float(x) for x in values.split()]
    return structure

def is_wanted(v, wanted):
    if wanted is None:
        return True
    return any(math.isclose(v, w) for w in wanted)

def values_between(structure, sensors, low, high, wanted=None):
    result = []
    for sensor in sensors:
        if sensor in structure:
            for day in sorted(structure[sensor], key=day_key):
                kept = [v for v in structure[sensor][day] if low <= v <= high and is_wanted(v, wanted)]
                if kept:
                    result.append((sensor, day, kept))
    return result

s = read_sensors("sensors.in")
print(values_between(s, ["Sensor3", "Sensor4"], 10.0, 30.0, {10.5, 15.0}))
`,
    hints: ["Put the new test in a small helper function that answers True or False for one value."],
    explain: [
      "Real numbers are stored with small errors: `0.1 + 0.2 == 0.3` is False, but `math.isclose(0.1 + 0.2, 0.3)` is True.",
      "Test `wanted is None`, not `not wanted`. An empty set means \"no value is wanted\", which is something else."
    ],
    tests: [
      { name: "as before", call: "values_between(s, [\"Sensor1\", \"Sensor2\", \"Sensor3\", \"Sensor4\"], 12.0, 23.0)", value: "[('Sensor1', 'day1', [22.8]), ('Sensor1', 'day2', [21.5, 22.0]), ('Sensor1', 'day3', [22.0]), ('Sensor3', 'day3', [12.0, 12.2]), ('Sensor3', 'day4', [15.0]), ('Sensor4', 'day2', [15.0])]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "two values", call: "values_between(s, [\"Sensor1\", \"Sensor2\", \"Sensor3\", \"Sensor4\"], 10.0, 30.0, {10.5, 15.0})", value: "[('Sensor3', 'day4', [15.0, 10.5]), ('Sensor4', 'day2', [15.0])]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "the limits still count", call: "values_between(s, [\"Sensor1\", \"Sensor2\", \"Sensor3\", \"Sensor4\"], 12.0, 30.0, {10.5, 15.0})", value: "[('Sensor3', 'day4', [15.0]), ('Sensor4', 'day2', [15.0])]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "empty set and rounding", check: "assert values_between(s, ['S'], 0, 2, set()) == [], 'an empty set keeps nothing'; assert values_between(s, ['S'], 0, 2, {0.1 + 0.2}) == [('S', 'day1', [0.3])], 'compare with math.isclose'", files: {"sensors.in": "S % day1 % 0.3 1\n"} }
    ] },
  { id: "lab8r-12", title: "Sensors with at least two days", lvl: 1, lesson: "l17", src: "Lab 8 recap · exercise 12",
    task: [
      "Write `sensors_two_days(structure)` that returns the dictionary with only those sensors that have records on at least two days. The function also prints them, in alphabetical order, with their days sorted by `day_key`:",
      "    Sensor2:",
      "        day1: [45.2, 44.9]",
      "        day2: [46.1, 45.0]",
      "(4 spaces before each day)"
    ],
    files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"},
    starter: String.raw`import re

def day_key(day):
    # "day10" -> ["day", 10, ""], so day2 comes before day10
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", day)]

def read_sensors(file_name):
    structure = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            sensor, day, values = [p.strip() for p in line.split("%")]
            if sensor not in structure:
                structure[sensor] = {}
            if day not in structure[sensor]:
                structure[sensor][day] = []
            structure[sensor][day] += [float(x) for x in values.split()]
    return structure

def sensors_two_days(structure):
    # your code
    return {}

sensors_two_days(read_sensors("sensors.in"))
`,
    solution: String.raw`import re

def day_key(day):
    # "day10" -> ["day", 10, ""], so day2 comes before day10
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", day)]

def read_sensors(file_name):
    structure = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            sensor, day, values = [p.strip() for p in line.split("%")]
            if sensor not in structure:
                structure[sensor] = {}
            if day not in structure[sensor]:
                structure[sensor][day] = []
            structure[sensor][day] += [float(x) for x in values.split()]
    return structure

def sensors_two_days(structure):
    result = {}
    for sensor in sorted(structure):
        if len(structure[sensor]) >= 2:
            result[sensor] = structure[sensor]
            print(sensor + ":")
            for day in sorted(structure[sensor], key=day_key):
                print(f"    {day}: {structure[sensor][day]}")
    return result

sensors_two_days(read_sensors("sensors.in"))
`,
    hints: ["`len` of the inner dictionary is the number of days."],
    explain: [
      "A dictionary comprehension does the selection in one line: `{s: d for s, d in structure.items() if len(d) >= 2}`."
    ],
    tests: [
      { name: "printed", stdout: "Sensor1:\n    day1: [23.5, 24.0, 22.8]\n    day2: [21.5, 22.0]\n    day3: [22.0, 23.5]\nSensor2:\n    day1: [45.2, 44.9]\n    day2: [46.1, 45.0]\nSensor3:\n    day3: [12.0, 11.5, 12.2]\n    day4: [11.5, 15.0, 10.5]", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "returned", call: "sensors_two_days(read_sensors(\"sensors.in\"))", value: "{'B': {'day1': [2.0], 'day2': [3.0]}}", files: {"sensors.in": "A % day1 % 1\nB % day1 % 2\nB % day2 % 3\n"} },
      { name: "none, same day twice", stdout: "", call: "sensors_two_days(read_sensors(\"sensors.in\"))", value: "{}", files: {"sensors.in": "A % day1 % 1\nA % day1 % 2\n"} }
    ] },
  { id: "lab8r-13", title: "Equal values in two lists", lvl: 2, lesson: "l14", src: "Lab 8 recap · exercise 13",
    task: [
      "Read two lines with integers. Print two lines:",
      "- `Tuples (i, j, value): ` and the list of all tuples (i, j, value) with list1[i] == list2[j] == value, positions from 0, sorted by i, then by j",
      "- `Common values: ` and the sorted list of the values that appear in both lists, each one once"
    ],
    stdin: "1 2 2 3 5 7\n2 3 3 4 5 2\n",
    starter: String.raw`list1 = [int(x) for x in input().split()]
list2 = [int(x) for x in input().split()]
# your code
`,
    solution: String.raw`list1 = [int(x) for x in input().split()]
list2 = [int(x) for x in input().split()]
tuples = [(i, j, a) for i, a in enumerate(list1) for j, b in enumerate(list2) if a == b]
print("Tuples (i, j, value):", tuples)
common = []
for i, j, v in tuples:
    if v not in common:
        common.append(v)
print("Common values:", sorted(common))
`,
    hints: ["A comprehension with two `for` parts walks through all the pairs (i, j), in exactly the order asked for.", "`enumerate` gives the position and the value together."],
    explain: [
      "Cost O(n · m), because every pair is checked. There may be n · m tuples to print anyway, for example when all the numbers are equal.",
      "With sets, the second line is `sorted(set(list1) & set(list2))`."
    ],
    tests: [
      { name: "example from the lab", stdin: "1 2 2 3 5 7\n2 3 3 4 5 2\n", stdout: "Tuples (i, j, value): [(1, 0, 2), (1, 5, 2), (2, 0, 2), (2, 5, 2), (3, 1, 3), (3, 2, 3), (4, 4, 5)]\nCommon values: [2, 3, 5]" },
      { name: "nothing in common", stdin: "1 2\n3 4\n", stdout: "Tuples (i, j, value): []\nCommon values: []" },
      { name: "sorted values", stdin: "9 1\n1 9\n", stdout: "Tuples (i, j, value): [(0, 1, 9), (1, 0, 1)]\nCommon values: [1, 9]" }
    ] },
  { id: "lab8r-14", title: "Sort by three criteria", lvl: 2, lesson: "l19", src: "Lab 8 recap · exercise 14",
    task: [
      "Write `ranking(people)` for a list of tuples `(name, score, age)`. It returns a new list sorted by score descending, then by name alphabetically, then by age ascending."
    ],
    starter: String.raw`def ranking(people):
    # your code
    return people

people = [("Ann", 90, 22), ("Bob", 85, 30), ("Ann", 90, 19), ("Chris", 90, 25),
          ("Dana", 70, 21), ("Bob", 85, 27), ("Alex", 85, 40)]
for name, score, age in ranking(people):
    print(f"{name:<8} {score:>4} {age:>4}")
`,
    solution: String.raw`def ranking_key(person):
    name, score, age = person
    return (-score, name, age)

def ranking(people):
    return sorted(people, key=ranking_key)

people = [("Ann", 90, 22), ("Bob", 85, 30), ("Ann", 90, 19), ("Chris", 90, 25),
          ("Dana", 70, 21), ("Bob", 85, 27), ("Alex", 85, 40)]
for name, score, age in ranking(people):
    print(f"{name:<8} {score:>4} {age:>4}")
`,
    hints: ["The key is a tuple with the criteria in order of importance.", "Descending for a number: put a minus in front of it."],
    explain: [
      "Tuples are compared from left to right: the name counts only when the scores are equal, the age only when the names are equal too.",
      "In short: `sorted(people, key=lambda p: (-p[1], p[0], p[2]))`. The minus works only for numbers. This pattern appears in almost every lab test."
    ],
    tests: [
      { name: "example from the lab", call: "ranking(people)", value: "[('Ann', 90, 19), ('Ann', 90, 22), ('Chris', 90, 25), ('Alex', 85, 40), ('Bob', 85, 27), ('Bob', 85, 30), ('Dana', 70, 21)]" },
      { name: "printed table", stdout: "Ann        90   19\nAnn        90   22\nChris      90   25\nAlex       85   40\nBob        85   27\nBob        85   30\nDana       70   21" },
      { name: "the list is not changed", check: "p = [('B', 1, 1), ('A', 2, 1)]; q = ranking(p); assert q == [('A', 2, 1), ('B', 1, 1)] and p == [('B', 1, 1), ('A', 2, 1)], 'return a new list, leave the old one alone'" },
      { name: "empty", call: "ranking([])", value: "[]" }
    ] },
  { id: "lab8r-15", title: "Word frequency and ranking of pairs", lvl: 3, lesson: "l16", src: "Lab 8 recap · exercise 15",
    task: [
      "Part a: count how many times each word appears in `text.txt` (all appearances count). Print the title `The 5 most frequent words:` and the first 5 words, by frequency descending, then alphabetically. Each line: 4 spaces, the word on 7 characters, the frequency.",
      "Part b: for the pairs of exercise 6, print the title `First 10 pairs: (a, b) common_lines sum_of_frequencies` and the first 10 pairs sorted by the number of common lines (descending), then by the sum of the two frequencies (descending), then alphabetically. Each line: 4 spaces, the pair, the two numbers:",
      "        (a, and) 3 12"
    ],
    files: {"text.txt": "Ann has apples and pears.\nTom has a cat and a dog, and they act like friends.\nRed apples and green pears are on the table.\nAnn and Tom go to the market to buy apples.\nA rat saw the art and the tar near a star.\nAnn has a silent dog that will listen and enlist.\n"},
    starter: String.raw`import re

def words(line):
    return re.findall(r"[^\W\d_]+", line.lower())

# your code
`,
    solution: String.raw`import re

def words(line):
    return re.findall(r"[^\W\d_]+", line.lower())

frequency = {}
pairs = {}
with open("text.txt") as f:
    for line in f:
        ws = words(line)
        for w in ws:
            frequency[w] = frequency.get(w, 0) + 1
        different = sorted(set(ws))
        for i in range(len(different)):
            for j in range(i + 1, len(different)):
                p = (different[i], different[j])
                pairs[p] = pairs.get(p, 0) + 1

print("The 5 most frequent words:")
for w in sorted(frequency, key=lambda w: (-frequency[w], w))[:5]:
    print(f"    {w:<7}{frequency[w]}")

def total(p):
    return frequency[p[0]] + frequency[p[1]]

print("First 10 pairs: (a, b) common_lines sum_of_frequencies")
for p in sorted(pairs, key=lambda p: (-pairs[p], -total(p), p))[:10]:
    print(f"    ({p[0]}, {p[1]}) {pairs[p]} {total(p)}")
`,
    hints: ["Two dictionaries: word -> count and pair -> number of lines.", "`sorted(d, key=...)` sorts the keys, and the key function may look up their values."],
    explain: [
      "Part a counts every appearance, part b counts lines. That is why part b works with the different words of the line.",
      "The last part of the key is the pair itself, a tuple of two strings, which gives the alphabetical order."
    ],
    tests: [
      { name: "file from the lab", stdout: "The 5 most frequent words:\n    and    7\n    a      5\n    the    4\n    ann    3\n    apples 3\nFirst 10 pairs: (a, b) common_lines sum_of_frequencies\n    (a, and) 3 12\n    (and, the) 3 11\n    (and, ann) 3 10\n    (and, apples) 3 10\n    (and, has) 3 10\n    (and, dog) 2 9\n    (and, pears) 2 9\n    (and, tom) 2 9\n    (a, has) 2 8\n    (a, dog) 2 7", files: {"text.txt": "Ann has apples and pears.\nTom has a cat and a dog, and they act like friends.\nRed apples and green pears are on the table.\nAnn and Tom go to the market to buy apples.\nA rat saw the art and the tar near a star.\nAnn has a silent dog that will listen and enlist.\n"} },
      { name: "short text", stdout: "The 5 most frequent words:\n    a      2\n    b      2\n    c      1\nFirst 10 pairs: (a, b) common_lines sum_of_frequencies\n    (a, b) 1 4\n    (a, c) 1 3", files: {"text.txt": "b a b\na c\n"} },
      { name: "one word", stdout: "The 5 most frequent words:\n    hi     1\nFirst 10 pairs: (a, b) common_lines sum_of_frequencies", files: {"text.txt": "hi\n"} }
    ] },
  { id: "lab8r-16", title: "The 3 × 3 square with the largest sum", lvl: 3, lesson: "l13", src: "Lab 8 recap · exercise 16",
    task: [
      "The matrix in `matrix.in` has at least 3 rows and 3 columns. Find the 3 × 3 square (3 consecutive rows and columns) with the largest sum. If there are several, take the first one, going row by row, then from left to right.",
      "Print its sum and its top left corner, counted from 1: `Maximum sum = 23, top-left corner: row 3, column 1`. Then replace with 0 all the elements outside the square and write the matrix to `matrix_ex16.out`, numbers separated by one space."
    ],
    files: {"matrix.in": "3 -2 5 1 4\n-1 6 2 -3 7\n8 0 -4 2 1\n2 5 3 -6 9\n4 -2 7 1 3\n"},
    starter: String.raw`with open("matrix.in") as f:
    M = [[int(x) for x in line.split()] for line in f if line.strip() != ""]
# your code
`,
    solution: String.raw`with open("matrix.in") as f:
    M = [[int(x) for x in line.split()] for line in f if line.strip() != ""]

m, n = len(M), len(M[0])
best = None
for i in range(m - 2):
    for j in range(n - 2):
        s = sum([M[x][y] for x in range(i, i + 3) for y in range(j, j + 3)])
        if best is None or s > best:
            best, row, col = s, i, j
print(f"Maximum sum = {best}, top-left corner: row {row + 1}, column {col + 1}")

with open("matrix_ex16.out", "w") as g:
    for i in range(m):
        line = [M[i][j] if row <= i < row + 3 and col <= j < col + 3 else 0 for j in range(n)]
        g.write(" ".join([str(x) for x in line]) + "\n")
`,
    hints: ["The top left corner can be at most at row m - 3 and column n - 3 (from 0), so `range(m - 2)` and `range(n - 2)`.", "Use `>` and not `>=`, so that the first square with the largest sum stays."],
    explain: [
      "There are (m - 2)(n - 2) squares with 9 additions each: O(m · n).",
      "Start with `best = None`, not with 0: all the sums may be negative."
    ],
    tests: [
      { name: "file from the lab", stdout: "Maximum sum = 23, top-left corner: row 3, column 1", files: {"matrix.in": "3 -2 5 1 4\n-1 6 2 -3 7\n8 0 -4 2 1\n2 5 3 -6 9\n4 -2 7 1 3\n"}, outFiles: {"matrix_ex16.out": "0 0 0 0 0\n0 0 0 0 0\n8 0 -4 0 0\n2 5 3 0 0\n4 -2 7 0 0"} },
      { name: "all negative", stdout: "Maximum sum = -9, top-left corner: row 1, column 1", files: {"matrix.in": "-1 -1 -1 -1\n-1 -1 -1 -1\n-1 -1 -1 -1\n"}, outFiles: {"matrix_ex16.out": "-1 -1 -1 0\n-1 -1 -1 0\n-1 -1 -1 0"} },
      { name: "exactly 3 x 3", stdout: "Maximum sum = 45, top-left corner: row 1, column 1", files: {"matrix.in": "1 2 3\n4 5 6\n7 8 9\n"}, outFiles: {"matrix_ex16.out": "1 2 3\n4 5 6\n7 8 9"} }
    ] },
  { id: "lab8r-17", title: "Words on more than half of the lines", lvl: 2, lesson: "l16", src: "Lab 8 recap · exercise 17",
    task: [
      "For each word of `text.txt` compute the percentage of the lines (without the empty ones) on which it appears. Print the words with a percentage strictly greater than 50, by percentage descending, then alphabetically, with one decimal: `and: 100.0%`"
    ],
    files: {"text.txt": "Ann has apples and pears.\nTom has a cat and a dog, and they act like friends.\nRed apples and green pears are on the table.\nAnn and Tom go to the market to buy apples.\nA rat saw the art and the tar near a star.\nAnn has a silent dog that will listen and enlist.\n"},
    starter: String.raw`import re

def words(line):
    return re.findall(r"[^\W\d_]+", line.lower())

# your code
`,
    solution: String.raw`import re

def words(line):
    return re.findall(r"[^\W\d_]+", line.lower())

count = {}
total = 0
with open("text.txt") as f:
    for line in f:
        if line.strip() == "":
            continue
        total += 1
        for w in set(words(line)):
            count[w] = count.get(w, 0) + 1

for w in sorted(count, key=lambda w: (-count[w], w)):
    if 2 * count[w] > total:
        print(f"{w}: {count[w] / total * 100:.1f}%")
`,
    hints: ["`set(words(line))` makes each word count once per line."],
    explain: [
      "`2 * count > total` says \"more than half\" with integers only. Sorting by the count gives the same order as sorting by the percentage, because the total is the same for all."
    ],
    tests: [
      { name: "file from the lab", stdout: "and: 100.0%", files: {"text.txt": "Ann has apples and pears.\nTom has a cat and a dog, and they act like friends.\nRed apples and green pears are on the table.\nAnn and Tom go to the market to buy apples.\nA rat saw the art and the tar near a star.\nAnn has a silent dog that will listen and enlist.\n"} },
      { name: "exactly half does not count", stdout: "a: 100.0%", files: {"text.txt": "a b\na c\n"} },
      { name: "empty lines, repeats", stdout: "y: 100.0%\nx: 66.7%", files: {"text.txt": "x x y\n\ny z\nx y\n"} }
    ] },
  { id: "lab8r-18", title: "Sensors with a repeated value", lvl: 3, lesson: "l17", src: "Lab 8 recap · exercise 18",
    task: [
      "Write `sensors_repeated_values(file_name)` that returns the sorted list of the sensors with at least one value recorded on at least two different days. For each such sensor, in alphabetical order, it also prints the repeated values, ascending, with their days sorted by `day_key`:",
      "    Sensor1: 22.0 on ['day2', 'day3'], 23.5 on ['day1', 'day3']"
    ],
    files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"},
    starter: String.raw`import re

def day_key(day):
    # "day10" -> ["day", 10, ""], so day2 comes before day10
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", day)]

def read_sensors(file_name):
    structure = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            sensor, day, values = [p.strip() for p in line.split("%")]
            if sensor not in structure:
                structure[sensor] = {}
            if day not in structure[sensor]:
                structure[sensor][day] = []
            structure[sensor][day] += [float(x) for x in values.split()]
    return structure

def sensors_repeated_values(file_name):
    # your code
    return []

print("Result:", sensors_repeated_values("sensors.in"))
`,
    solution: String.raw`import re

def day_key(day):
    # "day10" -> ["day", 10, ""], so day2 comes before day10
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", day)]

def read_sensors(file_name):
    structure = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            sensor, day, values = [p.strip() for p in line.split("%")]
            if sensor not in structure:
                structure[sensor] = {}
            if day not in structure[sensor]:
                structure[sensor][day] = []
            structure[sensor][day] += [float(x) for x in values.split()]
    return structure

def sensors_repeated_values(file_name):
    structure = read_sensors(file_name)
    result = []
    for sensor in sorted(structure):
        days = {}                               # value -> its days
        for day in sorted(structure[sensor], key=day_key):
            for v in set(structure[sensor][day]):
                if v not in days:
                    days[v] = []
                days[v].append(day)
        repeated = [f"{v} on {days[v]}" for v in sorted(days) if len(days[v]) >= 2]
        if repeated:
            result.append(sensor)
            print(sensor + ": " + ", ".join(repeated))
    return result

print("Result:", sensors_repeated_values("sensors.in"))
`,
    hints: ["For one sensor, turn the dictionary around: value -> list of the days on which it was recorded.", "A value that appears twice on the same day counts once for that day."],
    explain: [
      "Turning a dictionary around (from \"day -> values\" to \"value -> days\") answers the question directly. Walking through the days in sorted order keeps the lists of days sorted as well."
    ],
    tests: [
      { name: "file from the lab", stdout: "Sensor1: 22.0 on ['day2', 'day3'], 23.5 on ['day1', 'day3']\nSensor3: 11.5 on ['day3', 'day4']\nResult: ['Sensor1', 'Sensor3']", files: {"sensors.in": "Sensor1 % day1 % 23.5 24.0 22.8\nSensor2 % day1 % 45.2 44.9\nSensor1 % day2 % 21.5 22.0\nSensor3 % day3 % 12.0 11.5 12.2\nSensor1 % day3 % 22.0 23.5\nSensor2 % day2 % 46.1 45.0\nSensor3 % day4 % 11.5 15.0 10.5\nSensor4 % day2 % 15.0\n"} },
      { name: "same day does not count", stdout: "Result: []", files: {"sensors.in": "A % day1 % 5 5\nB % day1 % 5\n"} },
      { name: "natural order of days", stdout: "A: 1.0 on ['day2', 'day10']\nResult: ['A']", files: {"sensors.in": "A % day10 % 1\nA % day2 % 1\n"} }
    ] },
  { id: "lab8r-19", title: "Anagrams on the same line", lvl: 3, lesson: "l16", src: "Lab 8 recap · exercise 19",
    task: [
      "Two different words are anagrams if they are made of the same letters, each one the same number of times. For each line of `text.txt` print the groups of at least 2 different words of that line that are anagrams, sorted, like this:",
      "    Line 2: ['act', 'cat']",
      "Lines are counted from 1, without the empty ones. If a line has several groups, print each on its own line, in the alphabetical order of their first words."
    ],
    files: {"text.txt": "Ann has apples and pears.\nTom has a cat and a dog, and they act like friends.\nRed apples and green pears are on the table.\nAnn and Tom go to the market to buy apples.\nA rat saw the art and the tar near a star.\nAnn has a silent dog that will listen and enlist.\n"},
    starter: String.raw`import re

def words(line):
    return re.findall(r"[^\W\d_]+", line.lower())

# your code
`,
    solution: String.raw`import re

def words(line):
    return re.findall(r"[^\W\d_]+", line.lower())

n = 0
with open("text.txt") as f:
    for line in f:
        if line.strip() == "":
            continue
        n += 1
        groups = {}
        for w in sorted(set(words(line))):
            letters = "".join(sorted(w))
            if letters not in groups:
                groups[letters] = []
            groups[letters].append(w)
        for g in groups.values():
            if len(g) >= 2:
                print(f"Line {n}: {g}")
`,
    hints: ["Two words are anagrams exactly when their sorted letters are equal: `sorted(\"cat\") == sorted(\"act\")`.", "Use the sorted letters, joined in a string, as the key of a dictionary."],
    explain: [
      "The words are visited in alphabetical order, so each group is sorted, and the groups come out in the order of their first words (a dictionary keeps the order in which the keys were added).",
      "Grouping by a key that is the same for all the members is a standard idea. The exam uses it too (January 2025, 1a: words with the same set of consonants)."
    ],
    tests: [
      { name: "file from the lab", stdout: "Line 2: ['act', 'cat']\nLine 5: ['art', 'rat', 'tar']\nLine 6: ['enlist', 'listen', 'silent']", files: {"text.txt": "Ann has apples and pears.\nTom has a cat and a dog, and they act like friends.\nRed apples and green pears are on the table.\nAnn and Tom go to the market to buy apples.\nA rat saw the art and the tar near a star.\nAnn has a silent dog that will listen and enlist.\n"} },
      { name: "two groups, a repeated word", stdout: "Line 1: ['ab', 'ba']\nLine 1: ['no', 'on']", files: {"text.txt": "on no on ab ba\n\nx x\n"} },
      { name: "none", stdout: "", files: {"text.txt": "aab abb\n"} }
    ] },
  { id: "lab8r-20", title: "Remove K elements, keep the largest sum", lvl: 3, lesson: "l13", src: "Lab 8 recap · exercise 20",
    task: [
      "Read K (0 ≤ K ≤ number of elements). Remove exactly K elements from the matrix in `matrix.in` so that the sum of the others is as large as possible. If equal elements compete, remove the ones that come first, row by row. The others keep their order in the row, so rows may have different lengths or become empty.",
      "Print the removed elements in ascending order and the two sums:",
      "    Removed elements: [-6, -4, -3]",
      "    Initial sum = 55, remaining sum = 68",
      "Write the new matrix to `matrix_ex20.out`, numbers separated by one space."
    ],
    files: {"matrix.in": "3 -2 5 1 4\n-1 6 2 -3 7\n8 0 -4 2 1\n2 5 3 -6 9\n4 -2 7 1 3\n"},
    stdin: "3\n",
    starter: String.raw`with open("matrix.in") as f:
    M = [[int(x) for x in line.split()] for line in f if line.strip() != ""]
K = int(input())
# your code
`,
    solution: String.raw`with open("matrix.in") as f:
    M = [[int(x) for x in line.split()] for line in f if line.strip() != ""]
K = int(input())

elements = []
for i in range(len(M)):
    for j in range(len(M[i])):
        elements.append((M[i][j], i, j))
elements.sort()
removed = elements[:K]

total = sum([v for v, i, j in elements])
print("Removed elements:", [v for v, i, j in removed])
print(f"Initial sum = {total}, remaining sum = {total - sum([v for v, i, j in removed])}")

positions = [(i, j) for v, i, j in removed]
with open("matrix_ex20.out", "w") as g:
    for i in range(len(M)):
        row = [M[i][j] for j in range(len(M[i])) if (i, j) not in positions]
        g.write(" ".join([str(x) for x in row]) + "\n")
`,
    hints: ["To keep the largest sum, remove the K smallest elements.", "Remember where each element stands: work with tuples (value, row, column)."],
    explain: [
      "Sorting the tuples puts the smallest values first, and for equal values the smaller row, then the smaller column. So the tie rule comes for free.",
      "Do not delete by value with `remove`: you need positions, not values. For large matrices make `positions` a set, then `in` is fast."
    ],
    tests: [
      { name: "file from the lab", stdin: "3\n", stdout: "Removed elements: [-6, -4, -3]\nInitial sum = 55, remaining sum = 68", files: {"matrix.in": "3 -2 5 1 4\n-1 6 2 -3 7\n8 0 -4 2 1\n2 5 3 -6 9\n4 -2 7 1 3\n"}, outFiles: {"matrix_ex20.out": "3 -2 5 1 4\n-1 6 2 7\n8 0 2 1\n2 5 3 9\n4 -2 7 1 3"} },
      { name: "K = 0", stdin: "0\n", stdout: "Removed elements: []\nInitial sum = 10, remaining sum = 10", files: {"matrix.in": "1 2\n3 4\n"}, outFiles: {"matrix_ex20.out": "1 2\n3 4"} },
      { name: "equal elements", stdin: "2\n", stdout: "Removed elements: [1, 1]\nInitial sum = 8, remaining sum = 6", files: {"matrix.in": "5 1\n1 1\n"}, outFiles: {"matrix_ex20.out": "5\n1"} },
      { name: "everything", stdin: "2\n", stdout: "Removed elements: [-1, 5]\nInitial sum = 4, remaining sum = 0", files: {"matrix.in": "5 -1\n"}, outFiles: {"matrix_ex20.out": ""} }
    ] },
  { id: "n09-1", title: "Lines, words, characters", lvl: 1, lesson: "l09",
    task: [
      "Print three numbers about the file `text.txt`, on one line, separated by spaces: how many lines it has, how many words (separated by whitespace), and how many characters, counting also the `\\n` at the end of the lines."
    ],
    files: {"text.txt": "Ana has apples.\nTom has two cats.\n"},
    starter: String.raw`lines = words = chars = 0
with open("text.txt") as f:
    pass   # your code
print(lines, words, chars)
`,
    solution: String.raw`lines = words = chars = 0
with open("text.txt") as f:
    for line in f:
        lines += 1
        words += len(line.split())
        chars += len(line)
print(lines, words, chars)
`,
    hints: ["One loop is enough: `for line in f`. The line still has its `\\n`, so `len(line)` counts it."],
    explain: [
      "Only one line is in memory at a time, so the program works for a very large file too."
    ],
    tests: [
      { name: "two lines", stdout: "2 7 34", files: {"text.txt": "Ana has apples.\nTom has two cats.\n"} },
      { name: "empty line in the middle", stdout: "3 2 5", files: {"text.txt": "a\n\nb\n"} },
      { name: "empty file", stdout: "0 0 0", files: {"text.txt": ""} }
    ] },
  { id: "n09-2", title: "Sum of all the numbers", lvl: 1, lesson: "l09",
    task: [
      "The file `numbers.txt` holds integers separated by spaces, on several lines. Some lines may be empty. Print the sum of all the numbers."
    ],
    files: {"numbers.txt": "1 2 3\n10 -4 7 8\n\n100 5\n"},
    starter: String.raw`with open("numbers.txt") as f:
    pass   # your code
`,
    solution: String.raw`total = 0
with open("numbers.txt") as f:
    for line in f:
        total += sum([int(x) for x in line.split()])
print(total)
`,
    hints: ["What you read is text. `line.split()` cuts it into pieces, `int` turns each piece into a number."],
    explain: [
      "`split()` without arguments cuts at any whitespace, `\\n` included, and gives an empty list for an empty line.",
      "In one line: `sum([int(x) for x in f.read().split()])`. It is shorter, but it holds the whole file in memory."
    ],
    tests: [
      { name: "file from the lecture", stdout: "132", files: {"numbers.txt": "1 2 3\n10 -4 7 8\n\n100 5\n"} },
      { name: "double spaces", stdout: "6", files: {"numbers.txt": "1  2\n  3\n"} },
      { name: "no numbers", stdout: "0", files: {"numbers.txt": ""} }
    ] },
  { id: "n09-3", title: "Even here, odd there", lvl: 2, lesson: "l09",
    task: [
      "The file `values.txt` holds one integer per line. Write the even ones to `even.txt` and the odd ones to `odd.txt`, one per line, in the same order."
    ],
    files: {"values.txt": "12\n7\n-4\n33\n0\n"},
    starter: String.raw`with open("values.txt") as f:
    pass   # your code
`,
    solution: String.raw`with open("values.txt") as f, open("even.txt", "w") as e, open("odd.txt", "w") as o:
    for line in f:
        x = int(line)
        if x % 2 == 0:
            e.write(f"{x}\n")
        else:
            o.write(f"{x}\n")
`,
    hints: ["One `with` can open several files, separated by commas.", "`write` accepts only strings and does not add a new line."],
    explain: [
      "Do not open the output file with `\"w\"` inside the loop: each opening empties it again, and only the last number would stay.",
      "`int(line)` works although the line ends with `\\n`, because `int` ignores whitespace at the ends."
    ],
    tests: [
      { name: "mixed", files: {"values.txt": "12\n7\n-4\n33\n0\n"}, outFiles: {"even.txt": "12\n-4\n0", "odd.txt": "7\n33"} },
      { name: "only odd", files: {"values.txt": "1\n-3\n"}, outFiles: {"even.txt": "", "odd.txt": "1\n-3"} },
      { name: "one number", files: {"values.txt": "8\n"}, outFiles: {"even.txt": "8", "odd.txt": ""} }
    ] },
  { id: "n09-4", title: "Add the result to the sum", lvl: 2, lesson: "l09",
    task: [
      "(From lecture 4) The file `sum.txt` has one line, such as `12 + 300 + 9`, without a new line at the end. Compute the sum and write it at the end of the same line, after ` = `, so that the file becomes `12 + 300 + 9 = 321`."
    ],
    starter: String.raw`# create a small file to work with, only if it is missing
import os
if not os.path.exists("sum.txt"):
    with open("sum.txt", "w") as f:
        f.write("12 + 300 + 9")

# your code
`,
    solution: String.raw`# create a small file to work with, only if it is missing
import os
if not os.path.exists("sum.txt"):
    with open("sum.txt", "w") as f:
        f.write("12 + 300 + 9")

with open("sum.txt") as f:
    s = sum([int(x) for x in f.read().split("+")])
with open("sum.txt", "a") as f:
    f.write(f" = {s}")
`,
    hints: ["First open for reading and compute. Then open the same file again, in the mode that writes at the end."],
    explain: [
      "`\"a\"` keeps the old content and writes after the last character. `\"w\"` would delete the sum we have just read.",
      "`int(\" 300 \")` is fine, because spaces at the ends are ignored."
    ],
    tests: [
      { name: "example", check: "assert files['sum.txt'] == '12 + 300 + 9 = 321', 'sum.txt must hold 12 + 300 + 9 = 321'" },
      { name: "the old text stays at the start", check: "assert files['sum.txt'].startswith('12 + 300 + 9'), 'do not lose the old content'" },
      { name: "one line only", check: "assert files['sum.txt'].count(chr(10)) == 0, 'everything stays on one line'" }
    ] },
  { id: "n09-5", title: "A report with averages", lvl: 3, lesson: "l09",
    task: [
      "Each line of `grades.txt` has a name (one word) and one or more grades. Write `report.txt`: one line per student, `name average` with 2 decimals, by average descending and, for equal averages, by name."
    ],
    files: {"grades.txt": "Popescu 9 10 8\nIonescu 7 6 8 9\nAlbu 10 8\n"},
    starter: String.raw`students = []
with open("grades.txt") as f:
    pass   # your code
`,
    solution: String.raw`students = []
with open("grades.txt") as f:
    for line in f:
        parts = line.split()
        if parts == []:
            continue
        grades = [int(x) for x in parts[1:]]
        students.append((-sum(grades) / len(grades), parts[0]))
students.sort()

with open("report.txt", "w") as g:
    for minus_average, name in students:
        g.write(f"{name} {-minus_average:.2f}\n")
`,
    hints: ["`parts[0]` is the name, `parts[1:]` are the grades.", "Collect tuples in a list, sort the list, then write the file."],
    explain: [
      "Tuples are sorted by their first element, then by the second one. The average is stored with a minus, so ascending order of the tuples means descending order of the averages and ascending order of the names.",
      "With a key function: `students.sort(key=lambda s: (-s[1], s[0]))` for tuples (name, average)."
    ],
    tests: [
      { name: "two equal averages", files: {"grades.txt": "Popescu 9 10 8\nIonescu 7 6 8 9\nAlbu 10 8\n"}, outFiles: {"report.txt": "Albu 9.00\nPopescu 9.00\nIonescu 7.50"} },
      { name: "empty line", files: {"grades.txt": "B 5\n\nA 10\n"}, outFiles: {"report.txt": "A 10.00\nB 5.00"} },
      { name: "rounding", files: {"grades.txt": "X 10 9 9\n"}, outFiles: {"report.txt": "X 9.33"} }
    ] },
  { id: "n09-6", title: "Merge two sorted files", lvl: 3, lesson: "l09",
    task: [
      "The files `a.txt` and `b.txt` hold integers in ascending order, one per line. Write all of them in ascending order to `ab.txt`, one per line. Read both files line by line, without loading them into lists."
    ],
    files: {"a.txt": "1\n4\n9\n15\n", "b.txt": "2\n3\n10\n20\n25\n"},
    starter: String.raw`with open("a.txt") as fa, open("b.txt") as fb, open("ab.txt", "w") as out:
    pass   # your code
`,
    solution: String.raw`with open("a.txt") as fa, open("b.txt") as fb, open("ab.txt", "w") as out:
    la, lb = fa.readline(), fb.readline()
    while la != "" and lb != "":
        if int(la) <= int(lb):
            out.write(la)
            la = fa.readline()
        else:
            out.write(lb)
            lb = fb.readline()
    while la != "":
        out.write(la)
        la = fa.readline()
    while lb != "":
        out.write(lb)
        lb = fb.readline()
`,
    hints: ["Hold one line from each file. Write the smaller number, then read the next line from that file only.", "`readline()` returns `\"\"` at the end of the file."],
    explain: [
      "This is where `readline` is better than `for line in f`: we move through two files at different speeds.",
      "Compare the numbers and not the texts, because `\"10\" < \"9\"` is True for strings."
    ],
    tests: [
      { name: "example", files: {"a.txt": "1\n4\n9\n15\n", "b.txt": "2\n3\n10\n20\n25\n"}, outFiles: {"ab.txt": "1\n2\n3\n4\n9\n10\n15\n20\n25"} },
      { name: "one empty file", files: {"a.txt": "", "b.txt": "5\n6\n"}, outFiles: {"ab.txt": "5\n6"} },
      { name: "numbers and not texts", files: {"a.txt": "9\n100\n", "b.txt": "10\n11\n"}, outFiles: {"ab.txt": "9\n10\n11\n100"} }
    ] },
  { id: "n10-1", title: "A safe conversion", lvl: 1, lesson: "l10",
    task: [
      "Write `to_int(text)` that returns the integer written in `text`, or `None` if the text is not an integer. Use `try`."
    ],
    starter: String.raw`def to_int(text):
    # your code
    return int(text)

print(to_int("42"), to_int("abc"))
`,
    solution: String.raw`def to_int(text):
    try:
        return int(text)
    except ValueError:
        return None

print(to_int("42"), to_int("abc"))
`,
    hints: ["`int(\"abc\")` raises ValueError. Catch exactly that one."],
    explain: [
      "The test `text.isdigit()` is weaker: it says no to `\"-5\"` and to `\" 7 \"`, which `int` accepts."
    ],
    tests: [
      { name: "number", call: "to_int(\"42\")", value: "42" },
      { name: "not a number", call: "to_int(\"abc\")", value: "None" },
      { name: "negative, spaces", call: "[to_int(\"-5\"), to_int(\" 7 \")]", value: "[-5, 7]" },
      { name: "decimal and empty", call: "[to_int(\"3.5\"), to_int(\"\")]", value: "[None, None]" }
    ] },
  { id: "n10-2", title: "Read a file that may be missing", lvl: 1, lesson: "l10",
    task: [
      "Write `count_lines(name)` that returns the number of lines of the file `name`, or -1 if the file does not exist."
    ],
    files: {"data.txt": "a\nb\nc\n"},
    starter: String.raw`def count_lines(name):
    # your code
    return 0

print(count_lines("data.txt"), count_lines("nothing.txt"))
`,
    solution: String.raw`def count_lines(name):
    try:
        with open(name) as f:
            return len(f.readlines())
    except FileNotFoundError:
        return -1

print(count_lines("data.txt"), count_lines("nothing.txt"))
`,
    hints: ["The error appears when `open` runs, so `open` must be inside `try`."],
    explain: [
      "`with` closes the file, but it does not catch errors. You need both `with` and `try`."
    ],
    tests: [
      { name: "file exists", call: "count_lines(\"data.txt\")", value: "3", files: {"data.txt": "a\nb\nc\n"} },
      { name: "file is missing", call: "count_lines(\"nothing.txt\")", value: "-1", files: {"data.txt": "a\n"} },
      { name: "empty file", call: "count_lines(\"empty.txt\")", value: "0", files: {"data.txt": "x\n", "empty.txt": ""} }
    ] },
  { id: "n10-3", title: "Ask again until it is right", lvl: 2, lesson: "l10",
    task: [
      "Read lines from the keyboard until one of them is an integer from 1 to 10. For a line that is not an integer print `not a number`. For an integer outside 1..10 print `out of range`. For the good one print `ok` and the number, then stop."
    ],
    stdin: "ten\n15\n7\n",
    starter: String.raw`while True:
    line = input()
    # your code
    break
`,
    solution: String.raw`while True:
    line = input()
    try:
        x = int(line)
    except ValueError:
        print("not a number")
    else:
        if 1 <= x <= 10:
            print("ok", x)
            break
        print("out of range")
`,
    hints: ["The part `else` of a `try` runs only when there was no error.", "Leave the loop with `break` when the number is good."],
    explain: [
      "Keep in `try` only the line that can fail. Then you know exactly which error you caught.",
      "This loop is the standard way to check what the user types."
    ],
    tests: [
      { name: "example", stdin: "ten\n15\n7\n", stdout: "not a number\nout of range\nok 7" },
      { name: "right at once", stdin: "10\n", stdout: "ok 10" },
      { name: "decimal, zero", stdin: "2.5\n0\n1\n", stdout: "not a number\nout of range\nok 1" }
    ] },
  { id: "n10-4", title: "An invoice with bad lines", lvl: 3, lesson: "l10",
    task: [
      "Each line of `products.txt` should have the form `product,quantity,price` (an integer and a real number). For a line that breaks this rule print `Line K skipped` (lines are counted from 1). For the others add quantity · price. At the end print `Total: ` and the sum with 2 decimals."
    ],
    files: {"products.txt": "bread,2,3.50\nmilk,3,6.20\ncoffee,1,abc\neggs,10\n"},
    starter: String.raw`total = 0
with open("products.txt") as f:
    pass   # your code
print(f"Total: {total:.2f}")
`,
    solution: String.raw`total = 0
with open("products.txt") as f:
    number = 0
    for line in f:
        number += 1
        try:
            product, quantity, price = line.strip().split(",")
            value = int(quantity) * float(price)
        except ValueError:
            print(f"Line {number} skipped")
        else:
            total += value
print(f"Total: {total:.2f}")
`,
    hints: ["Two things can go wrong: a wrong number of pieces, and a piece that is not a number. Which exceptions are they?"],
    explain: [
      "Both are ValueError: `a, b, c = [1, 2]` says \"not enough values to unpack\", and `float(\"abc\")` says \"could not convert\". One `except` handles them.",
      "The `try` stands inside the loop, so one bad line does not stop the others."
    ],
    tests: [
      { name: "example", stdout: "Line 3 skipped\nLine 4 skipped\nTotal: 25.60", files: {"products.txt": "bread,2,3.50\nmilk,3,6.20\ncoffee,1,abc\neggs,10\n"} },
      { name: "all right", stdout: "Total: 5.50", files: {"products.txt": "a,1,1.5\nb,2,2\n"} },
      { name: "quantity must be an integer", stdout: "Line 1 skipped\nTotal: 0.00", files: {"products.txt": "a,1.5,2\n"} }
    ] },
  { id: "n10-5", title: "Raise your own error", lvl: 2, lesson: "l10",
    task: [
      "Write `average(grades)` that returns the mean of a list of grades. If the list is empty, raise `ValueError` with the message `no grades`. If a grade is not between 1 and 10, raise `ValueError` with the message `bad grade: X`, where X is the first such grade."
    ],
    starter: String.raw`def average(grades):
    # your code
    return sum(grades) / len(grades)

print(average([9, 10]))
`,
    solution: String.raw`def average(grades):
    if len(grades) == 0:
        raise ValueError("no grades")
    for g in grades:
        if g < 1 or g > 10:
            raise ValueError(f"bad grade: {g}")
    return sum(grades) / len(grades)

print(average([9, 10]))
`,
    hints: ["`raise ValueError(\"message\")` stops the function and sends the error to the caller."],
    explain: [
      "The function does not print and does not guess a result. The caller decides what to do, with `try ... except ValueError as e`, and `str(e)` is the message."
    ],
    tests: [
      { name: "empty list", check: "try: average([]); msg = None\nexcept ValueError as e: msg = str(e)\nassert msg == 'no grades', 'average([]) must raise ValueError with the message: no grades'" },
      { name: "bad grade", check: "try: average([5, 11, 0]); msg = None\nexcept ValueError as e: msg = str(e)\nassert msg == 'bad grade: 11', 'average([5, 11, 0]) must raise ValueError with the message: bad grade: 11'" },
      { name: "mean", call: "average([9, 10])", value: "9.5" }
    ] },
  { id: "n10-6", title: "Never overwrite a report", lvl: 3, lesson: "l10",
    task: [
      "Write `new_report(text)` that writes `text` to a new file and returns the name of that file. Try `report.txt` first. If it exists, try `report_1.txt`, then `report_2.txt`, and so on. Use the mode `\"x\"` and the exception it raises."
    ],
    starter: String.raw`def new_report(text):
    # your code
    return "report.txt"

print(new_report("first"))
`,
    solution: String.raw`def new_report(text):
    k = 0
    while True:
        name = "report.txt" if k == 0 else f"report_{k}.txt"
        try:
            with open(name, "x") as f:
                f.write(text)
            return name
        except FileExistsError:
            k += 1

print(new_report("first"))
`,
    hints: ["`open(name, \"x\")` creates the file, or raises FileExistsError if it is already there."],
    explain: [
      "`return` inside `with` is safe: the file is closed on the way out.",
      "In this program the first call already happens at the end, so the next call gives `report_1.txt`."
    ],
    tests: [
      { name: "first call", stdout: "report.txt", outFiles: {"report.txt": "first"} },
      { name: "next calls", call: "[new_report(\"b\"), new_report(\"c\")]", value: "['report_1.txt', 'report_2.txt']" },
      { name: "old file is kept", stdout: "report_1.txt", files: {"report.txt": "old\n"}, outFiles: {"report.txt": "old", "report_1.txt": "first"} }
    ] },
  { id: "n11-1", title: "The two largest different values", lvl: 2, lesson: "l11",
    task: [
      "Write `top_two(L)` that returns the list with the largest and the second largest **different** values of `L`. If all the values are equal, the list has only one element. `L` has at least one element. Try to do it in one pass, without sorting.",
      "    top_two([7, 3, 9, 9, 8])   ->   [9, 8]"
    ],
    starter: String.raw`def top_two(L):
    # your code
    return []

print(top_two([7, 3, 9, 9, 8]))
`,
    solution: String.raw`def top_two(L):
    first, second = L[0], None
    for x in L:
        if x > first:
            first, second = x, first
        elif x < first and (second is None or x > second):
            second = x
    if second is None:
        return [first]
    return [first, second]

print(top_two([7, 3, 9, 9, 8]))
`,
    hints: ["When a new maximum appears, the old maximum becomes the second one.", "A value equal to the maximum changes nothing."],
    explain: [
      "O(n) instead of O(n log n) for sorting. `None` means \"there is no second value yet\"; a number like 0 would be wrong for lists with negative numbers."
    ],
    tests: [
      { name: "example", call: "top_two([7, 3, 9, 9, 8])", value: "[9, 8]" },
      { name: "all equal", call: "top_two([4, 4])", value: "[4]" },
      { name: "negative", call: "top_two([-5, -2, -9])", value: "[-2, -5]" },
      { name: "ascending", call: "top_two([1, 2, 3])", value: "[3, 2]" }
    ] },
  { id: "n12-1", title: "Prefixes that are not multiples of 5", lvl: 2, lesson: "l12",
    task: [
      "(January 2025, 1b) `numbers` is a list of natural numbers greater than 0. Write `prefix_5(numbers)` whose body is a single `return [...]` with a list comprehension. It returns the numbers that are not multiples of 5 and have no prefix that is a multiple of 5. The prefixes of a number appear when you remove digits from its end: 123 has the prefixes 12 and 1.",
      "    prefix_5([800, 246, 153, 12])   ->   [246, 12]"
    ],
    starter: String.raw`def prefix_5(numbers):
    return []

print(prefix_5([800, 246, 153, 12]))
`,
    solution: String.raw`def prefix_5(numbers):
    return [x for x in numbers if "0" not in str(x) and "5" not in str(x)]

print(prefix_5([800, 246, 153, 12]))
`,
    hints: ["A number is a multiple of 5 exactly when its last digit is 0 or 5. What are the last digits of all the prefixes?"],
    explain: [
      "The last digits of the number and of its prefixes are all the digits of the number. So the condition says \"no digit is 0 or 5\".",
      "The direct way: `[x for x in numbers if all(int(str(x)[:i]) % 5 != 0 for i in range(1, len(str(x)) + 1))]`."
    ],
    tests: [
      { name: "example from the exam", call: "prefix_5([800, 246, 153, 12])", value: "[246, 12]" },
      { name: "all out", call: "prefix_5([5, 10, 51])", value: "[]" },
      { name: "one digit", call: "prefix_5([1, 5, 9])", value: "[1, 9]" },
      { name: "zero in the middle", call: "prefix_5([102, 122])", value: "[122]" }
    ] },
  { id: "n12-2", title: "Flatten and filter", lvl: 2, lesson: "l12",
    task: [
      "Write `big_words(sentences, k)` whose body is a single `return [...]` with a list comprehension. `sentences` is a list of strings with words separated by spaces. The result has all the words with at least k letters, in capitals, in their order.",
      "    big_words([\"ana has a cat\", \"tom sleeps\"], 3)   ->   ['ANA', 'HAS', 'CAT', 'TOM', 'SLEEPS']"
    ],
    starter: String.raw`def big_words(sentences, k):
    return []

print(big_words(["ana has a cat", "tom sleeps"], 3))
`,
    solution: String.raw`def big_words(sentences, k):
    return [w.upper() for s in sentences for w in s.split() if len(w) >= k]

print(big_words(["ana has a cat", "tom sleeps"], 3))
`,
    hints: ["Two `for` parts: first the sentences, then the words of a sentence."],
    explain: [
      "Write it first as nested loops: `for s in sentences:`, inside it `for w in s.split():`, inside it `if`. Then copy the three parts in the same order after the expression."
    ],
    tests: [
      { name: "example", call: "big_words([\"ana has a cat\", \"tom sleeps\"], 3)", value: "['ANA', 'HAS', 'CAT', 'TOM', 'SLEEPS']" },
      { name: "none", call: "big_words([\"a b\", \"c\"], 2)", value: "[]" },
      { name: "empty list", call: "big_words([], 1)", value: "[]" }
    ] },
  { id: "n12-3", title: "Perfect squares without sqrt", lvl: 3, lesson: "l12",
    task: [
      "Write `squares_between(a, b)` whose body is a single `return [...]` with a list comprehension. It returns the perfect squares x with a ≤ x ≤ b, in ascending order (0 ≤ a ≤ b ≤ 10000). Do not use `sqrt` or `** 0.5`.",
      "    squares_between(10, 50)   ->   [16, 25, 36, 49]"
    ],
    starter: String.raw`def squares_between(a, b):
    return []

print(squares_between(10, 50))
`,
    solution: String.raw`def squares_between(a, b):
    return [i * i for i in range(101) if a <= i * i <= b]

print(squares_between(10, 50))
`,
    hints: ["Do not ask of each number \"is it a square?\". Produce the squares and keep the ones in the interval."],
    explain: [
      "Choosing what to walk through is half of the solution. Here we walk through the roots 0..100, because 100² = 10000. The test `x ** 0.5 == int(x ** 0.5)` uses floats and becomes wrong for very large numbers."
    ],
    tests: [
      { name: "example", call: "squares_between(10, 50)", value: "[16, 25, 36, 49]" },
      { name: "ends included", call: "squares_between(0, 4)", value: "[0, 1, 4]" },
      { name: "none", call: "squares_between(17, 24)", value: "[]" },
      { name: "largest", call: "squares_between(9900, 10000)", value: "[10000]" }
    ] },
  { id: "n13-1", title: "A real matrix of zeros", lvl: 1, lesson: "l13",
    task: [
      "Write `zeros(m, n)` that returns a matrix with m rows and n columns full of zeros. The rows must be different lists, so that changing one row does not change the others."
    ],
    starter: String.raw`def zeros(m, n):
    return [[0] * n] * m

a = zeros(2, 3)
a[0][0] = 7
print(a)
`,
    solution: String.raw`def zeros(m, n):
    return [[0] * n for _ in range(m)]

a = zeros(2, 3)
a[0][0] = 7
print(a)
`,
    hints: ["Run the starter first. Why does the 7 appear twice?", "The expression in front of `for` is computed again at every step."],
    explain: [
      "`[[0] * n] * m` puts the same row m times into the matrix. In the comprehension `[0] * n` runs m times and gives m different lists.",
      "`[0] * n` alone is fine, because numbers cannot be changed in place."
    ],
    tests: [
      { name: "one change", stdout: "[[7, 0, 0], [0, 0, 0]]" },
      { name: "size", call: "zeros(3, 1)", value: "[[0], [0], [0]]" },
      { name: "independent rows", check: "b = zeros(3, 3); b[1][2] = 5; assert b == [[0, 0, 0], [0, 0, 5], [0, 0, 0]], 'only one element may change'" }
    ] },
  { id: "n13-2", title: "The two diagonals", lvl: 1, lesson: "l13",
    task: [
      "Write `diagonals(a)` that returns a tuple with two lists: the main diagonal of the square matrix `a` (from the top left corner) and the secondary one (from the top right corner), both from top to bottom.",
      "    diagonals([[1, 2, 3], [4, 5, 6], [7, 8, 9]])   ->   ([1, 5, 9], [3, 5, 7])"
    ],
    starter: String.raw`def diagonals(a):
    # your code
    return [], []

print(diagonals([[1, 2, 3], [4, 5, 6], [7, 8, 9]]))
`,
    solution: String.raw`def diagonals(a):
    n = len(a)
    return [a[i][i] for i in range(n)], [a[i][n - 1 - i] for i in range(n)]

print(diagonals([[1, 2, 3], [4, 5, 6], [7, 8, 9]]))
`,
    hints: ["On the main diagonal the column equals the row. On the secondary one, row + column = n - 1."],
    explain: [
      "`return x, y` packs two values into a tuple.",
      "One loop is enough for a diagonal. Two nested loops with `if i == j` also work, but they look at n² elements to find n."
    ],
    tests: [
      { name: "3 x 3", call: "diagonals([[1, 2, 3], [4, 5, 6], [7, 8, 9]])", value: "([1, 5, 9], [3, 5, 7])" },
      { name: "2 x 2", call: "diagonals([[1, 2], [3, 4]])", value: "([1, 4], [2, 3])" },
      { name: "1 x 1", call: "diagonals([[5]])", value: "([5], [5])" }
    ] },
  { id: "n13-3", title: "Delete rows and a column in place", lvl: 2, lesson: "l13",
    task: [
      "Write `clean(a, k)` that changes the matrix `a` in place: first it deletes all the rows that contain a 0, then it deletes column k (from 0) from the rows that are left. The function returns nothing."
    ],
    starter: String.raw`def clean(a, k):
    # your code
    pass

m = [[1, 2, 3], [0, 5, 6], [7, 0, 9], [4, 4, 4]]
clean(m, 1)
print(m)
`,
    solution: String.raw`def clean(a, k):
    for i in range(len(a) - 1, -1, -1):
        if 0 in a[i]:
            del a[i]
    for row in a:
        del row[k]

m = [[1, 2, 3], [0, 5, 6], [7, 0, 9], [4, 4, 4]]
clean(m, 1)
print(m)
`,
    hints: ["Two bad rows may stand one after the other. Go from the last row to the first one, or build a new list and put it back with `a[:] = ...`.", "Column k is `row[k]` in each row."],
    explain: [
      "Going forward, `del a[i]` moves the next row to position i, and the loop then jumps to i + 1 and never checks it.",
      "In the second loop we do not change the list `a`, only the lists inside it, so walking with `for row in a` is safe."
    ],
    tests: [
      { name: "neighbouring bad rows", check: "m = [[1, 2, 3], [0, 5, 6], [7, 0, 9], [4, 4, 4]]; clean(m, 1); assert m == [[1, 3], [4, 4]], 'the matrix must become [[1, 3], [4, 4]]'" },
      { name: "nothing to delete but the column", check: "m = [[1, 2], [3, 4]]; clean(m, 0); assert m == [[2], [4]], 'the matrix must become [[2], [4]]'" },
      { name: "all rows go", check: "m = [[0, 1], [0, 2], [3, 0]]; clean(m, 0); assert m == [], 'the matrix must become []'" }
    ] },
  { id: "n13-4", title: "Multiply two matrices", lvl: 2, lesson: "l13",
    task: [
      "Write `multiply(A, B)` that returns the product of the m × n matrix A and the n × p matrix B. The element at row i, column j of the result is the sum of A[i][k] · B[k][j] over all k.",
      "    multiply([[1, 2], [3, 4]], [[5, 6], [7, 8]])   ->   [[19, 22], [43, 50]]"
    ],
    starter: String.raw`def multiply(A, B):
    # your code
    return []

print(multiply([[1, 2], [3, 4]], [[5, 6], [7, 8]]))
`,
    solution: String.raw`def multiply(A, B):
    m, n, p = len(A), len(B), len(B[0])
    C = [[0] * p for _ in range(m)]
    for i in range(m):
        for j in range(p):
            for k in range(n):
                C[i][j] += A[i][k] * B[k][j]
    return C

print(multiply([[1, 2], [3, 4]], [[5, 6], [7, 8]]))
`,
    hints: ["The result has m rows and p columns. Make it full of zeros first, with different rows."],
    explain: [
      "Three nested loops: O(m · n · p). With `C = [[0] * p] * m` all rows would be the same list and every row would show the sum of all of them."
    ],
    tests: [
      { name: "2 x 2", call: "multiply([[1, 2], [3, 4]], [[5, 6], [7, 8]])", value: "[[19, 22], [43, 50]]" },
      { name: "2 x 3 by 3 x 2", call: "multiply([[1, 2, 3], [4, 5, 6]], [[7, 8], [9, 10], [11, 12]])", value: "[[58, 64], [139, 154]]" },
      { name: "row by column", call: "multiply([[1, 2, 3]], [[4], [5], [6]])", value: "[[32]]" }
    ] },
  { id: "n13-5", title: "Walk in a spiral", lvl: 3, lesson: "l13",
    task: [
      "Write `spiral(a)` that returns the list of the elements of a matrix in spiral order: along the first row, down the last column, back along the last row, up the first column, then the same for what is left inside.",
      "    spiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]])   ->   [1, 2, 3, 6, 9, 8, 7, 4, 5]"
    ],
    starter: String.raw`def spiral(a):
    # your code
    return []

print(spiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]]))
`,
    solution: String.raw`def spiral(a):
    top, bottom, left, right = 0, len(a) - 1, 0, len(a[0]) - 1
    result = []
    while top <= bottom and left <= right:
        for j in range(left, right + 1):
            result.append(a[top][j])
        top += 1
        for i in range(top, bottom + 1):
            result.append(a[i][right])
        right -= 1
        if top <= bottom:
            for j in range(right, left - 1, -1):
                result.append(a[bottom][j])
            bottom -= 1
        if left <= right:
            for i in range(bottom, top - 1, -1):
                result.append(a[i][left])
            left += 1
    return result

print(spiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]]))
`,
    hints: ["Keep four borders: top, bottom, left, right. After you walk along a side, move its border inwards.", "Check that something is left before you walk back along the bottom and up the left side."],
    explain: [
      "Without the two `if` tests a matrix with one row (or one column) left in the middle would be walked twice.",
      "Every element is visited once: O(m · n)."
    ],
    tests: [
      { name: "3 x 3", call: "spiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]])", value: "[1, 2, 3, 6, 9, 8, 7, 4, 5]" },
      { name: "3 x 4", call: "spiral([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]])", value: "[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]" },
      { name: "one row", call: "spiral([[1, 2, 3]])", value: "[1, 2, 3]" },
      { name: "one column", call: "spiral([[1], [2], [3]])", value: "[1, 2, 3]" }
    ] },
  { id: "n14-1", title: "Take a student apart", lvl: 1, lesson: "l14",
    task: [
      "A student is a tuple `(group, first name parts..., average)`, for example `(131, \"Popescu\", \"Ion\", 9.7)`. The name may have any number of parts, at least one.",
      "Write `describe(student)` that returns the string `Popescu Ion (131): 9.7`. Use unpacking with `*`."
    ],
    starter: String.raw`def describe(student):
    # your code
    return ""

print(describe((131, "Popescu", "Ion", 9.7)))
`,
    solution: String.raw`def describe(student):
    group, *name, average = student
    return f"{' '.join(name)} ({group}): {average}"

print(describe((131, "Popescu", "Ion", 9.7)))
`,
    hints: ["`group, *name, average = student` puts everything in the middle into `name`."],
    explain: [
      "The variable with the star is always a list, even if it receives one element or none."
    ],
    tests: [
      { name: "two names", call: "describe((131, \"Popescu\", \"Ion\", 9.7))", value: "'Popescu Ion (131): 9.7'" },
      { name: "three names", call: "describe((132, \"Popa\", \"Anca\", \"Maria\", 10))", value: "'Popa Anca Maria (132): 10'" },
      { name: "one name", call: "describe((151, \"Cher\", 8))", value: "'Cher (151): 8'" }
    ] },
  { id: "n14-2", title: "Who passed", lvl: 1, lesson: "l14",
    task: [
      "Write `passed(names, grades)` for two lists of the same length. It returns the list of the tuples `(name, grade)` with a grade of at least 5. Use `zip`.",
      "    passed([\"Ana\", \"Tom\", \"Eva\"], [9, 4, 5])   ->   [('Ana', 9), ('Eva', 5)]"
    ],
    starter: String.raw`def passed(names, grades):
    # your code
    return []

print(passed(["Ana", "Tom", "Eva"], [9, 4, 5]))
`,
    solution: String.raw`def passed(names, grades):
    return [(name, g) for name, g in zip(names, grades) if g >= 5]

print(passed(["Ana", "Tom", "Eva"], [9, 4, 5]))
`,
    hints: ["`zip(names, grades)` gives the pairs (names[0], grades[0]), (names[1], grades[1]), ..."],
    explain: [
      "With positions it would be `[(names[i], grades[i]) for i in range(len(names)) if grades[i] >= 5]`. With zip you name the things you use, and the code reads like the statement."
    ],
    tests: [
      { name: "example", call: "passed([\"Ana\", \"Tom\", \"Eva\"], [9, 4, 5])", value: "[('Ana', 9), ('Eva', 5)]" },
      { name: "nobody", call: "passed([\"A\"], [4])", value: "[]" },
      { name: "empty", call: "passed([], [])", value: "[]" }
    ] },
  { id: "n14-3", title: "Where is the maximum", lvl: 2, lesson: "l14",
    task: [
      "Write `find_max(L)` that returns a tuple `(maximum, positions)`, where `positions` is the list of all the positions of the maximum. `L` is not empty. Use `enumerate`.",
      "    find_max([3, 8, 1, 8])   ->   (8, [1, 3])"
    ],
    starter: String.raw`def find_max(L):
    # your code
    return 0, []

print(find_max([3, 8, 1, 8]))
`,
    solution: String.raw`def find_max(L):
    biggest = max(L)
    return biggest, [i for i, x in enumerate(L) if x == biggest]

print(find_max([3, 8, 1, 8]))
`,
    hints: ["`L.index(max(L))` finds only the first position.", "Compute the maximum once, before the comprehension."],
    explain: [
      "If you write `max(L)` inside the comprehension it is computed again for each element, and O(n) becomes O(n²).",
      "The caller can unpack the result: `value, places = find_max(L)`."
    ],
    tests: [
      { name: "example", call: "find_max([3, 8, 1, 8])", value: "(8, [1, 3])" },
      { name: "one element", call: "find_max([5])", value: "(5, [0])" },
      { name: "all equal", call: "find_max([0, 0, 0])", value: "(0, [0, 1, 2])" },
      { name: "negative", call: "find_max([-3, -1])", value: "(-1, [1])" }
    ] },
  { id: "n14-4", title: "Change a tuple", lvl: 2, lesson: "l14",
    task: [
      "Tuples cannot be changed, but you can build a new one. Write `replace_at(t, p, value)` that returns a new tuple like `t`, with `value` at position p. If p is not a valid position from 0 to len(t) - 1, return `t` itself.",
      "    replace_at((10, 20, 30), 1, 99)   ->   (10, 99, 30)"
    ],
    starter: String.raw`def replace_at(t, p, value):
    # your code
    return t

print(replace_at((10, 20, 30), 1, 99))
`,
    solution: String.raw`def replace_at(t, p, value):
    if p < 0 or p >= len(t):
        return t
    return t[:p] + (value,) + t[p + 1:]

print(replace_at((10, 20, 30), 1, 99))
`,
    hints: ["Join three tuples: what is before p, the new element, what is after p.", "A tuple with one element needs a comma: `(value,)`."],
    explain: [
      "`(value)` without the comma is just the value, and then `+` raises TypeError.",
      "Another way is through a list: `L = list(t)`, `L[p] = value`, `return tuple(L)`. Both copy the tuple, so the cost is O(n)."
    ],
    tests: [
      { name: "example", call: "replace_at((10, 20, 30), 1, 99)", value: "(10, 99, 30)" },
      { name: "first", call: "replace_at((1, 2), 0, \"a\")", value: "('a', 2)" },
      { name: "last", call: "replace_at((1, 2), 1, (3, 4))", value: "(1, (3, 4))" },
      { name: "bad position", call: "replace_at((1, 2), 2, 0)", value: "(1, 2)" }
    ] }
]);
