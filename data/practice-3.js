// Written exam, Subject 1a: write a function.
window.PA_PRACTICE = (window.PA_PRACTICE || []).concat([
{ id: "w-func-1", set: "exam", ch: "func", lvl: 2, doc: "c7", p: 3, like: "Model exam and 2023, 1a", topic: "*args, dictionary of lists",
  q: "Write a function `prime_divisors` that receives a variable number of natural numbers, each at least 2, and returns a dictionary with pairs number: list of its **prime** divisors, in ascending order.\nFor the call `prime_divisors(50, 21)` the function returns `{50: [2, 5], 21: [3, 7]}`.",
  hints: [
    "The header has a star, and the result starts as an empty dictionary.",
    "Take the divisors d = 2, 3, 4, ... When d divides n, add it to the list and divide n by d as long as you can. Then the next divisor found is always prime.",
  ],
  a: "Each number is taken apart separately. When a divisor `d` is found, it is written once and removed completely from `x`. Because all the smaller divisors have already been removed, `d` must be prime.\n```\ndef prime_divisors(*nums):\n    result = {}\n    for n in nums:\n        divisors = []\n        x = n\n        d = 2\n        while x > 1:\n            if x % d == 0:\n                divisors.append(d)\n                while x % d == 0:\n                    x = x // d\n            d += 1\n        result[n] = divisors\n    return result\n```\nKeep `n` for the key and work on a copy `x`. Otherwise you would write the key 1 every time.\nFor a prime n the loop makes n steps, so the cost is O(n) for each number. If you stop at d * d > x and then add what is left of x when it is greater than 1, the cost goes down to O(√n).",
  ans: "Loop over `*nums`; for each number, divide out d = 2, 3, ... and collect every d that divides; store the list under the original number.",
  run: { code: String.raw`def prime_divisors(*nums):
    result = {}
    for n in nums:
        divisors = []
        x = n
        d = 2
        while x > 1:
            if x % d == 0:
                divisors.append(d)
                while x % d == 0:
                    x = x // d
            d += 1
        result[n] = divisors
    return result

print(prime_divisors(50, 21))
assert prime_divisors(50, 21) == {50: [2, 5], 21: [3, 7]}
assert prime_divisors(8, 13, 30) == {8: [2], 13: [13], 30: [2, 3, 5]}
assert prime_divisors() == {}
` } },
{ id: "w-func-2", set: "exam", ch: "func", lvl: 2, doc: "c6", p: 14, like: "September 2022, 1a", topic: "grouping by the mean of the digits",
  q: "Write a function `numbers` that receives a variable number of natural numbers and returns a dictionary with pairs mean: list of numbers. The list has the received numbers whose digits have that arithmetic mean. The lists have no duplicates and are sorted in **descending** order.\nFor `numbers(82375, 201, 51, 73, 3456, 2855, 1021, 90, 153)` the function returns `{1.0: [1021, 201], 3.0: [153, 51], 4.5: [3456, 90], 5.0: [82375, 2855, 73]}`.",
  hints: [
    "This is grouping. What is the key?",
    "To avoid duplicates, test before you append, or collect in sets.",
    "Sort the lists at the end, after all the numbers are in place.",
  ],
  a: "The key is the mean of the digits. For each number, find the mean, create an empty list for a new key, and append the number if it is not there yet. At the end sort each list in descending order.\n```\ndef numbers(*nums):\n    d = {}\n    for n in nums:\n        digits = [int(c) for c in str(n)]\n        mean = sum(digits) / len(digits)\n        if mean not in d:\n            d[mean] = []\n        if n not in d[mean]:\n            d[mean].append(n)\n    for mean in d:\n        d[mean].sort(reverse=True)\n    return d\n```\nChanging the lists while going over the keys is allowed, because no key is added or deleted.\nThe order of the pairs in the dictionary does not matter: two dictionaries with the same pairs are equal.\nA shorter way to avoid duplicates is `for n in set(nums)`.",
  ans: "Group by `sum(digits) / len(digits)`, add each number once, then sort every list with `reverse=True`.",
  run: { code: String.raw`def numbers(*nums):
    d = {}
    for n in nums:
        digits = [int(c) for c in str(n)]
        mean = sum(digits) / len(digits)
        if mean not in d:
            d[mean] = []
        if n not in d[mean]:
            d[mean].append(n)
    for mean in d:
        d[mean].sort(reverse=True)
    return d

r = numbers(82375, 201, 51, 73, 3456, 2855, 1021, 90, 153)
print(r)
assert r == {1.0: [1021, 201], 3.0: [153, 51], 4.5: [3456, 90], 5.0: [82375, 2855, 73]}
assert numbers(5, 5, 0) == {5.0: [5], 0.0: [0]}
` } },
{ id: "w-func-3", set: "exam", ch: "func", lvl: 2, doc: "c6", p: 14, like: "September 2022, 1a (other version)", topic: "the mean of the nonzero digits",
  q: "Write a function `numbers` that receives a variable number of **nonzero** natural numbers and returns a dictionary with pairs mean: list of numbers, where the key is the arithmetic mean of the **nonzero digits**. The lists have no duplicates and are sorted in ascending order.\nFor `numbers(82375, 202, 51, 73, 3456, 2855, 1302, 108, 153)` the function returns `{2.0: [202, 1302], 3.0: [51, 153], 4.5: [108, 3456], 5.0: [73, 2855, 82375]}`.\nWhy does the statement say that the numbers are nonzero?",
  hints: [
    "Keep only the digits different from `\"0\"` when you take the number apart.",
    "What would be the mean if a number had no nonzero digit?",
  ],
  a: "The zeros do not change the sum, but they must not be counted, so they are filtered out. This time the duplicates are removed at the start with a set, and going through the numbers in ascending order gives sorted lists directly.\n```\ndef numbers(*nums):\n    d = {}\n    for n in sorted(set(nums)):\n        digits = [int(c) for c in str(n) if c != \"0\"]\n        mean = sum(digits) / len(digits)\n        if mean not in d:\n            d[mean] = []\n        d[mean].append(n)\n    return d\n```\nFor n = 0 the list `digits` would be empty and the division would raise `ZeroDivisionError`. This is why the numbers must be nonzero.",
  ans: "Filter the digits with `if c != \"0\"`, group by their mean; going over `sorted(set(nums))` solves both the duplicates and the order.",
  run: { code: String.raw`def numbers(*nums):
    d = {}
    for n in sorted(set(nums)):
        digits = [int(c) for c in str(n) if c != "0"]
        mean = sum(digits) / len(digits)
        if mean not in d:
            d[mean] = []
        d[mean].append(n)
    return d

r = numbers(82375, 202, 51, 73, 3456, 2855, 1302, 108, 153)
print(r)
assert r == {2.0: [202, 1302], 3.0: [51, 153], 4.5: [108, 3456], 5.0: [73, 2855, 82375]}
assert numbers(7, 70, 7) == {7.0: [7, 70]}
` } },
{ id: "w-func-4", set: "exam", ch: "func", lvl: 2, doc: "c6", p: 17, like: "January 2022, 1a", topic: "digit frequencies as pairs",
  q: "Write a function `occurrences` that receives a variable number of natural numbers and returns a dictionary. For each number, the value is a list of pairs (digit, how many times the digit appears in the number), one pair for each distinct digit, in the order in which the digits first appear.\nFor `occurrences(1011, 234)` the function returns `{1011: [(1, 3), (0, 1)], 234: [(2, 1), (3, 1), (4, 1)]}`.",
  hints: [
    "For one number, count the digits in a small dictionary.",
    "How do you turn a dictionary into a list of pairs?",
  ],
  a: "For each number, count its digits with the counting pattern. `list(freq.items())` is then exactly the list of pairs, in the order in which the keys were inserted.\n```\ndef occurrences(*nums):\n    result = {}\n    for n in nums:\n        freq = {}\n        for c in str(n):\n            digit = int(c)\n            freq[digit] = freq.get(digit, 0) + 1\n        result[n] = list(freq.items())\n    return result\n```\nThe dictionary `freq` must be created **inside** the first loop. Outside it, the counts of all the numbers would be added together.\nThe original paper does not fix the order of the pairs, and its example mixes two orders. When the statement says nothing, any order is good; write in a sentence which one you use.",
  ans: "For each number build a digit -> count dictionary and store `list(freq.items())` under the number.",
  run: { code: String.raw`def occurrences(*nums):
    result = {}
    for n in nums:
        freq = {}
        for c in str(n):
            digit = int(c)
            freq[digit] = freq.get(digit, 0) + 1
        result[n] = list(freq.items())
    return result

r = occurrences(1011, 234, 8158558)
print(r)
assert r == {1011: [(1, 3), (0, 1)], 234: [(2, 1), (3, 1), (4, 1)], 8158558: [(8, 3), (1, 1), (5, 3)]}
assert occurrences(0) == {0: [(0, 1)]}
` } },
{ id: "w-func-5", set: "exam", ch: "func", lvl: 2, doc: "c7", p: 3, like: "January 2022, 1a (other version)", topic: "palindromes with vowels or consonants",
  q: "Write a function `palindromes` that receives a variable number of words made of small English letters. It returns a dictionary whose keys are the received words that are palindromes (the same read from left to right and from right to left). The value is the list of the **distinct** vowels of the word if it has more vowels than consonants, otherwise the list of its distinct consonants. The lists are in alphabetical order.\nFor `palindromes(\"asa\", \"merem\", \"palindrom\")` the function returns `{\"asa\": [\"a\"], \"merem\": [\"m\", \"r\"]}`.",
  hints: [
    "`w == w[::-1]` is the palindrome test.",
    "Compare the numbers of vowels and consonants with all the repetitions. Remove the duplicates only at the end.",
  ],
  a: "Skip the words that are not palindromes. For the others make two lists, vowels and consonants, compare their lengths and keep the right one, without duplicates and sorted.\n```\ndef palindromes(*words):\n    d = {}\n    for w in words:\n        if w == w[::-1]:\n            vowels = [c for c in w if c in \"aeiou\"]\n            consonants = [c for c in w if c not in \"aeiou\"]\n            if len(vowels) > len(consonants):\n                d[w] = sorted(set(vowels))\n            else:\n                d[w] = sorted(set(consonants))\n    return d\n```\nIn `merem` there are 2 vowels and 3 consonants (m, r, m), so the consonants are kept. As a set they are m and r.\nIf you compared the sets instead, `merem` would have 1 vowel against 2 consonants and the answer would be the same. But for `axa` it would change: 2 vowels against 1 consonant with repetitions, 1 against 1 without.",
  ans: "Test `w == w[::-1]`, split into vowels and consonants, compare the lengths, store `sorted(set(...))` of the winning list.",
  run: { code: String.raw`def palindromes(*words):
    d = {}
    for w in words:
        if w == w[::-1]:
            vowels = [c for c in w if c in "aeiou"]
            consonants = [c for c in w if c not in "aeiou"]
            if len(vowels) > len(consonants):
                d[w] = sorted(set(vowels))
            else:
                d[w] = sorted(set(consonants))
    return d

r = palindromes("asa", "merem", "palindrom")
print(r)
assert r == {"asa": ["a"], "merem": ["m", "r"]}
assert palindromes("axa", "abba", "x") == {"axa": ["a"], "abba": ["b"], "x": ["x"]}
` } },
{ id: "w-func-6", set: "exam", ch: "func", lvl: 2, doc: "s3", p: 3, like: "January 2025, 1a", topic: "the largest group",
  q: "Write a function `common_consonants` that receives a variable number of words (small letters) and returns the largest number of received words that have the **same set of consonants**.\nFor `common_consonants(\"este\", \"stea\", \"are\", \"rea\", \"tasta\")` the function returns 3, because `este`, `stea` and `tasta` all have the consonants s and t.",
  hints: [
    "Words with the same set of consonants form a group. What can be the key? A set cannot.",
    "You need only the size of each group, so a counter is enough.",
  ],
  a: "For each word build a key that describes its set of consonants: the distinct consonants, sorted and joined in a string. Count how many words have each key. The answer is the largest counter.\n```\ndef common_consonants(*words):\n    freq = {}\n    for w in words:\n        key = \"\".join(sorted(set(c for c in w if c not in \"aeiou\")))\n        freq[key] = freq.get(key, 0) + 1\n    return max(freq.values(), default=0)\n```\nThe sort in the key is necessary. The order of a set is not guaranteed, so `\"\".join(set(...))` could give `\"st\"` for one word and `\"ts\"` for another.\n`frozenset(c for c in w if c not in \"aeiou\")` is an equally good key, without sorting.\n`default=0` covers the call without words. If n is the total number of letters, the cost is about O(n), since a word has at most 21 distinct consonants to sort.",
  ans: "Count the words by the key `\"\".join(sorted(set(consonants)))` (or a `frozenset`) and return the largest count.",
  run: { code: String.raw`def common_consonants(*words):
    freq = {}
    for w in words:
        key = "".join(sorted(set(c for c in w if c not in "aeiou")))
        freq[key] = freq.get(key, 0) + 1
    return max(freq.values(), default=0)

print(common_consonants("este", "stea", "are", "rea", "tasta"))
assert common_consonants("este", "stea", "are", "rea", "tasta") == 3
assert common_consonants("oaie") == 1
assert common_consonants() == 0
` } },
{ id: "w-func-7", set: "exam", ch: "func", lvl: 1, doc: "s3", p: 4, topic: "groups of anagrams",
  q: "Write a function `anagram_groups` that receives a variable number of words (small letters) and returns a dictionary. The key is the string of the letters of a word in alphabetical order, the value is the list of the received words with these letters, in the order received.\nFor `anagram_groups(\"tea\", \"ten\", \"eat\")` the function returns `{\"aet\": [\"tea\", \"eat\"], \"ent\": [\"ten\"]}`.",
  hints: [
    "`sorted(\"tea\")` is a list of letters, and a list cannot be a key.",
  ],
  a: "Two words are anagrams exactly when their sorted letters are equal, so this string is the key of the group.\n```\ndef anagram_groups(*words):\n    d = {}\n    for w in words:\n        key = \"\".join(sorted(w))\n        if key not in d:\n            d[key] = []\n        d[key].append(w)\n    return d\n```\nWithout `join` you get `TypeError`, because `sorted` returns a list and lists cannot be keys. `tuple(sorted(w))` would also be allowed as a key, but the statement asks for a string.",
  ans: "Group with the key `\"\".join(sorted(w))`.",
  run: { code: String.raw`def anagram_groups(*words):
    d = {}
    for w in words:
        key = "".join(sorted(w))
        if key not in d:
            d[key] = []
        d[key].append(w)
    return d

print(anagram_groups("tea", "ten", "eat"))
assert anagram_groups("tea", "ten", "eat") == {"aet": ["tea", "eat"], "ent": ["ten"]}
assert anagram_groups("aab", "abb") == {"aab": ["aab"], "abb": ["abb"]}
` } },
{ id: "w-func-8", set: "exam", ch: "func", lvl: 1, doc: "c7", p: 3, topic: "a parameter after the star",
  q: "Write a function `long_words` that receives a variable number of words and a natural number `k`, and returns the **set** of the words with at least `k` letters. If `k` is not given in the call, its value is 5.\nWrite also a call for the words `apple`, `fig` and `pear` with k = 4.",
  hints: [
    "Where must `k` stand in the header, so that all the other arguments go to the star?",
  ],
  a: "`k` stands after the parameter with a star and has a default value. In a call it can be given only by name.\n```\ndef long_words(*words, k=5):\n    result = set()\n    for w in words:\n        if len(w) >= k:\n            result.add(w)\n    return result\n\nprint(long_words(\"apple\", \"fig\", \"pear\", k=4))\n```\nThe call `long_words(\"apple\", \"fig\", \"pear\", 4)` would be wrong: the 4 would become one of the words, and `len(4)` raises `TypeError`.\nThe empty set is `set()`; `{}` is a dictionary and has no `add`. In one line: `return {w for w in words if len(w) >= k}`.",
  ans: "`def long_words(*words, k=5): return {w for w in words if len(w) >= k}` and the call `long_words(\"apple\", \"fig\", \"pear\", k=4)`.",
  run: { code: String.raw`def long_words(*words, k=5):
    result = set()
    for w in words:
        if len(w) >= k:
            result.add(w)
    return result

r = long_words("apple", "fig", "pear", k=4)
print(sorted(r))
assert r == {"apple", "pear"}
assert long_words("apple", "fig", "pear") == {"apple"}
assert long_words() == set()
` } },
{ id: "w-func-9", set: "exam", ch: "func", lvl: 2, doc: "s3", p: 1, topic: "values common to all the lists",
  q: "Write a function `common` that receives a variable number of lists of integers and returns the list of the values that appear in **all** of them, without duplicates, in ascending order. If no list is received, it returns the empty list.\nFor `common([2, 1, 5, 1, 3], [1, 4, 2, 2], [2, 1, 1, 6, 8])` the function returns `[1, 2]`.\nWhat is its complexity if n is the total number of elements?",
  hints: [
    "The intersection of several sets. With what do you start?",
    "The parameter is a tuple of lists. What does `lists[0]` do when it is empty?",
  ],
  a: "Start with the set of the first list and intersect it with each of the others.\n```\ndef common(*lists):\n    if not lists:\n        return []\n    result = set(lists[0])\n    for L in lists[1:]:\n        result = result & set(L)\n    return sorted(result)\n```\nStarting from `set()` would be wrong, since the intersection with the empty set is empty.\nMaking the sets costs O(n) on average in total. Each intersection goes through the smaller set, so all of them together are also O(n). The final sort is O(k log k) for the k common values. In the worst case, with one list, the total is O(n log n).",
  ans: "Intersect the sets of all the lists, starting from the first one, and return `sorted(result)`; O(n log n) in the worst case because of the sort.",
  run: { code: String.raw`def common(*lists):
    if not lists:
        return []
    result = set(lists[0])
    for L in lists[1:]:
        result = result & set(L)
    return sorted(result)

print(common([2, 1, 5, 1, 3], [1, 4, 2, 2], [2, 1, 1, 6, 8]))
assert common([2, 1, 5, 1, 3], [1, 4, 2, 2], [2, 1, 1, 6, 8]) == [1, 2]
assert common() == []
assert common([3, 3, 1]) == [1, 3]
assert common([1], [2]) == []
` } },
{ id: "w-func-10", set: "exam", ch: "func", lvl: 2, doc: "c6", p: 14, topic: "where does each letter appear",
  q: "Write a function `letter_index` that receives a variable number of words and returns a dictionary letter: list of the **distinct** words that contain the letter, in alphabetical order.\nFor `letter_index(\"ana\", \"are\", \"ana\")` the function returns `{\"a\": [\"ana\", \"are\"], \"n\": [\"ana\"], \"r\": [\"are\"], \"e\": [\"are\"]}`.",
  hints: [
    "One word belongs to several groups, one for each of its letters.",
    "Both the letters of a word and the received words can repeat. Which collection removes both kinds of repetition?",
  ],
  a: "For each word go through its letters and put the word in the group of every letter. If the groups are sets, a repeated letter or a repeated word changes nothing. At the end each set becomes a sorted list.\n```\ndef letter_index(*words):\n    d = {}\n    for w in words:\n        for c in w:\n            if c not in d:\n                d[c] = set()\n            d[c].add(w)\n    for c in d:\n        d[c] = sorted(d[c])\n    return d\n```\nIn the last loop only the **values** change, not the keys, so it is allowed to assign while looping.\nWith lists instead of sets, `ana` would be put twice in the group of `a`.",
  ans: "Group the words by each of their letters, with sets as values, then replace every set with its sorted list.",
  run: { code: String.raw`def letter_index(*words):
    d = {}
    for w in words:
        for c in w:
            if c not in d:
                d[c] = set()
            d[c].add(w)
    for c in d:
        d[c] = sorted(d[c])
    return d

r = letter_index("ana", "are", "ana")
print(r)
assert r == {"a": ["ana", "are"], "n": ["ana"], "r": ["are"], "e": ["are"]}
assert letter_index() == {}
` } },
{ id: "w-func-11", set: "exam", ch: "func", lvl: 2, doc: "c7", p: 16, topic: "a sorted list of tuples",
  q: "Write a function `digit_ranking` that receives a variable number of natural numbers and returns a list of tuples (number, sum of its digits), one for each **distinct** number, sorted in descending order of the sum and, for equal sums, in ascending order of the number.\nFor `digit_ranking(12, 90, 21, 7, 12)` the function returns `[(90, 9), (7, 7), (12, 3), (21, 3)]`.",
  hints: [
    "First build the list of tuples, then sort it with a key.",
    "Which criterion needs a minus sign?",
  ],
  a: "Remove the duplicates with a set, build the tuples, then sort. The key is a tuple: minus the sum (descending), then the number (ascending).\n```\ndef digit_ranking(*nums):\n    result = []\n    for n in set(nums):\n        s = sum(int(c) for c in str(n))\n        result.append((n, s))\n    result.sort(key=lambda t: (-t[1], t[0]))\n    return result\n```\nThe order in which the set gives the numbers does not matter, because the key decides completely: two distinct numbers never have the same key.\n`return result.sort(...)` would return `None`.\nFor k numbers the sort costs O(k log k).",
  ans: "Tuples (n, digit sum) for `set(nums)`, sorted with `key=lambda t: (-t[1], t[0])`.",
  run: { code: String.raw`def digit_ranking(*nums):
    result = []
    for n in set(nums):
        s = sum(int(c) for c in str(n))
        result.append((n, s))
    result.sort(key=lambda t: (-t[1], t[0]))
    return result

print(digit_ranking(12, 90, 21, 7, 12))
assert digit_ranking(12, 90, 21, 7, 12) == [(90, 9), (7, 7), (12, 3), (21, 3)]
assert digit_ranking() == []
` } },
{ id: "w-func-12", set: "exam", ch: "func", lvl: 2, doc: "c6", p: 18, topic: "adding up several dictionaries",
  q: "Write a function `merge` that receives a variable number of dictionaries of the form product: quantity and returns a new dictionary with all the products and their **total** quantities. The received dictionaries must not change.\nFor `merge({\"milk\": 2, \"tea\": 1}, {\"milk\": 3})` the function returns `{\"milk\": 5, \"tea\": 1}`.\nWhy is the method `update` not enough here?",
  hints: [
    "Two loops: over the dictionaries, then over the pairs of each.",
    "The pattern is counting, but you add the quantity instead of 1.",
  ],
  a: "Go through every pair of every dictionary and add the quantity to the total of that product.\n```\ndef merge(*dicts):\n    total = {}\n    for d in dicts:\n        for product, q in d.items():\n            total[product] = total.get(product, 0) + q\n    return total\n```\n`total.update(d)` would replace the old quantity with the new one: `milk` would be 3, not 5.\nStarting with `total = dicts[0]` would be a mistake as well. That is not a copy, so the first dictionary of the caller would change (and the call without arguments would fail).",
  ans: "For each pair of each dictionary: `total[p] = total.get(p, 0) + q`; `update` overwrites instead of adding.",
  run: { code: String.raw`def merge(*dicts):
    total = {}
    for d in dicts:
        for product, q in d.items():
            total[product] = total.get(product, 0) + q
    return total

a = {"milk": 2, "tea": 1}
print(merge(a, {"milk": 3}))
assert merge(a, {"milk": 3}) == {"milk": 5, "tea": 1}
assert a == {"milk": 2, "tea": 1}
assert merge() == {}
` } },
{ id: "w-func-13", set: "exam", ch: "func", lvl: 1, doc: "c6", p: 5, topic: "a set of numbers with a property",
  q: "Write a function `same_digits` that receives a natural number `n` and then a variable number of natural numbers, and returns the **set** of those that use exactly the same distinct digits as `n`.\nFor `same_digits(122, 21, 12, 112, 123, 2)` the function returns `{21, 12, 112}`.",
  hints: [
    "Which operation compares two sets of digits?",
    "`n` is a normal parameter, before the star.",
  ],
  a: "Two numbers use the same distinct digits when the sets of their characters are equal. The set for `n` is computed once, before the loop.\n```\ndef same_digits(n, *nums):\n    digits = set(str(n))\n    result = set()\n    for x in nums:\n        if set(str(x)) == digits:\n            result.add(x)\n    return result\n```\nThe test `==` on sets ignores the order and the repetitions, which is what the statement wants. The test `<=` would also accept 2, whose digits are only a part of those of 122.\nAs a comprehension: `return {x for x in nums if set(str(x)) == digits}`.",
  ans: "Keep the x with `set(str(x)) == set(str(n))`.",
  run: { code: String.raw`def same_digits(n, *nums):
    digits = set(str(n))
    result = set()
    for x in nums:
        if set(str(x)) == digits:
            result.add(x)
    return result

r = same_digits(122, 21, 12, 112, 123, 2)
print(sorted(r))
assert r == {21, 12, 112}
assert same_digits(5) == set()
` } },
{ id: "w-func-14", set: "exam", ch: "func", lvl: 3, doc: "c6", p: 14, topic: "dictionary of dictionaries",
  q: "Write a function `catalogue` that receives a variable number of tuples (student, subject, grade) and returns a dictionary with pairs student: dictionary subject: **average** of the grades at that subject, rounded to two decimals.\nFor `catalogue((\"Ana\", \"PA\", 10), (\"Dan\", \"PA\", 7), (\"Ana\", \"PA\", 9), (\"Ana\", \"CSA\", 8))` the function returns `{\"Ana\": {\"PA\": 9.5, \"CSA\": 8.0}, \"Dan\": {\"PA\": 7.0}}`.",
  hints: [
    "You cannot compute an average before you have all the grades. First collect them in lists.",
    "Each `for` step gives a tuple of three values, which you can unpack.",
    "Two levels: is the student new? Is the subject new for this student?",
  ],
  a: "First collect the grades: student -> subject -> list of grades. Then replace each list with its average.\n```\ndef catalogue(*records):\n    d = {}\n    for student, subject, grade in records:\n        if student not in d:\n            d[student] = {}\n        if subject not in d[student]:\n            d[student][subject] = []\n        d[student][subject].append(grade)\n    for student in d:\n        for subject in d[student]:\n            L = d[student][subject]\n            d[student][subject] = round(sum(L) / len(L), 2)\n    return d\n```\nAveraging step by step, `(old + new) / 2`, is a common mistake: for the grades 10, 9, 8 it gives 8.75 instead of 9.\nWith r records, the first part costs O(r) on average. The second part goes through each grade once, so the total is O(r).",
  ans: "Collect student -> subject -> list of grades, then replace every list with `round(sum(L) / len(L), 2)`.",
  run: { code: String.raw`def catalogue(*records):
    d = {}
    for student, subject, grade in records:
        if student not in d:
            d[student] = {}
        if subject not in d[student]:
            d[student][subject] = []
        d[student][subject].append(grade)
    for student in d:
        for subject in d[student]:
            L = d[student][subject]
            d[student][subject] = round(sum(L) / len(L), 2)
    return d

r = catalogue(("Ana", "PA", 10), ("Dan", "PA", 7), ("Ana", "PA", 9), ("Ana", "CSA", 8))
print(r)
assert r == {"Ana": {"PA": 9.5, "CSA": 8.0}, "Dan": {"PA": 7.0}}
assert catalogue(("A", "x", 10), ("A", "x", 9), ("A", "x", 8)) == {"A": {"x": 9.0}}
` } },
{ id: "w-func-15", set: "exam", ch: "func", lvl: 3, doc: "c7", p: 6, topic: "find the mistakes",
  q: "The function below should receive a variable number of words and return a dictionary length: list of the words of that length, each list in alphabetical order. It has **five** mistakes. Find them and write the correct function.\n```\ndef by_length(words):\n    d = {}\n    for w in words:\n        if len(w) in d:\n            d[len(w)] = [w]\n        d[len(w)].append(w)\n    for k in d:\n        d[k] = d[k].sort()\n    print(d)\n```\nThe correct function returns `{3: [\"ana\", \"are\"], 4: [\"mere\"]}` for `by_length(\"mere\", \"are\", \"ana\")`.",
  hints: [
    "Compare the header with the call.",
    "When must the empty list be created, and what must it contain?",
    "What does the method `sort` return?",
    "The statement says \"return\".",
  ],
  a: "- The header has no star. With three arguments the call raises `TypeError`. It must be `def by_length(*words):`.\n- The condition is reversed. The list must be created when the key is **not** in the dictionary.\n- The new list must be empty, `[]`, since the next line appends the word anyway. With `[w]` the first word of each length would appear twice.\n- `d[k].sort()` sorts in place and returns `None`, so every list would be replaced by `None`.\n- The function prints the dictionary instead of returning it.\n```\ndef by_length(*words):\n    d = {}\n    for w in words:\n        if len(w) not in d:\n            d[len(w)] = []\n        d[len(w)].append(w)\n    for k in d:\n        d[k].sort()\n    return d\n```\nInstead of `d[k].sort()` you can write `d[k] = sorted(d[k])`.",
  ans: "Star in the header; `if len(w) not in d: d[len(w)] = []`; `d[k].sort()` without an assignment; `return d` instead of `print(d)`.",
  run: { code: String.raw`def by_length(*words):
    d = {}
    for w in words:
        if len(w) not in d:
            d[len(w)] = []
        d[len(w)].append(w)
    for k in d:
        d[k].sort()
    return d

r = by_length("mere", "are", "ana")
print(r)
assert r == {3: ["ana", "are"], 4: ["mere"]}
assert by_length() == {}
` } },
]);
