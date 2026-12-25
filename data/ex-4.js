// Exercises: complexity, recurrences, Greedy, heaps, binary search, Divide and Conquer (lessons l23-l29).
window.PY_EX = (window.PY_EX || []).concat([
  // ---------- l23 Counting steps and Big-O ----------
  { id: "n23-1", title: "Count the steps of a halving loop", lvl: 1, lesson: "l23",
    task: ["Write a function `halvings(n)` that returns how many times you can replace `n` by `n // 2` until it becomes 1 (or 0).", "For `n = 8` the values are 8, 4, 2, 1, so the answer is 3. For `n` equal to 0 or 1 the answer is 0."],
    starter: String.raw`def halvings(n):
    # your code
    pass
`,
    solution: String.raw`def halvings(n):
    steps = 0
    while n > 1:
        n = n // 2
        steps += 1
    return steps
`,
    hints: ["Use a `while` loop and a counter.", "The loop stops when `n` is no longer greater than 1."],
    explain: ["The answer is the whole part of `log2 n`. This is the number of steps of every loop that halves something.", "Try it with a million: only 19 steps. That is why binary search is fast.", "Cost: `O(log n)`."],
    tests: [{ name: "example", call: "halvings(8)", value: "3" }, { name: "one", call: "halvings(1)", value: "0" }, { name: "zero", call: "halvings(0)", value: "0" }, { name: "a million", call: "halvings(1000000)", value: "19" }, { name: "not a power of 2", call: "halvings(9)", value: "3" }] },
  { id: "n23-2", title: "Distinct values in linear time", lvl: 1, lesson: "l23",
    task: ["Write `distinct(L)` that returns a list with the distinct values of `L`, in the order of their first appearance.", "It must work in `O(n)` on average: one of the tests has 40000 different values. Searching in a list of results is too slow."],
    starter: String.raw`def distinct(L):
    # your code
    pass
`,
    solution: String.raw`def distinct(L):
    seen = set()
    result = []
    for x in L:
        if x not in seen:
            seen.add(x)
            result.append(x)
    return result
`,
    hints: ["Lecture 8 uses `x not in result`, which is `O(n)` for each x.", "Keep a set for the question 'seen before?' and a list for the order."],
    explain: ["The set answers `x in seen` in `O(1)` on average, so the whole function is `O(n)`.", "The version from the lecture is `O(n·d)`, where d is the number of distinct values. With 40000 different values that is about 800 million comparisons.", "Shorter: `list(dict.fromkeys(L))`, because a dictionary keeps its keys in insertion order."],
    tests: [{ name: "small", call: "distinct([3, 1, 3, 2, 1, 5])", value: "[3, 1, 2, 5]" }, { name: "empty", call: "distinct([])", value: "[]" }, { name: "words", call: "distinct(['b', 'a', 'b'])", value: "['b', 'a']" }, { name: "40000 values", check: "big = list(range(40000)) * 2; assert distinct(big) == list(range(40000)), 'wrong result for the big list'" }] },
  { id: "n23-3", title: "Negative values first", lvl: 2, lesson: "l23", src: "Lecture 8 · example c", doc: "c8", p: 8,
    task: ["Write `negatives_first(v)` that rearranges the list `v` **in place** so that all negative values come before the values that are zero or positive. It also returns `v`.", "The order inside the two groups does not matter. Use two indices and `O(1)` extra memory.", "For `[5, -3, 8, -1]` a correct result is `[-1, -3, 8, 5]`."],
    starter: String.raw`def negatives_first(v):
    i = 0
    j = len(v) - 1
    # your code
    return v
`,
    solution: String.raw`def negatives_first(v):
    i = 0
    j = len(v) - 1
    while i < j:
        if v[i] < 0:
            i += 1
        elif v[j] >= 0:
            j -= 1
        else:
            v[i], v[j] = v[j], v[i]
            i += 1
            j -= 1
    return v
`,
    hints: ["If `v[i]` is already negative, it is in the right half: move `i`.", "If `v[j]` is already non-negative, move `j`. Otherwise swap the two."],
    explain: ["Each step moves at least one index, and they move towards each other. So there are at most n steps: `O(n)`.", "The lecture writes the same idea with two inner `while` loops. The single loop is easier to check.", "The partition step of Quicksort is this algorithm with 'smaller than the pivot' instead of 'negative'."],
    tests: [
      { name: "example", check: "v = [5, -3, 8, -1]; r = negatives_first(v); assert r is v, 'change the same list and return it'; assert sorted(v) == [-3, -1, 5, 8], 'values were lost'; assert all(x < 0 for x in v[:2]), 'the negatives must come first'" },
      { name: "no negatives", check: "v = [0, 2, 1]; negatives_first(v); assert sorted(v) == [0, 1, 2]" },
      { name: "all negative and empty", check: "assert sorted(negatives_first([-1, -2])) == [-2, -1]; assert negatives_first([]) == []" },
      { name: "longer", check: "v = [3, -1, 0, -7, 5, -2, -2, 9]; negatives_first(v); assert sorted(v) == [-7, -2, -2, -1, 0, 3, 5, 9], 'values were lost'; assert all(x < 0 for x in v[:4]) and all(x >= 0 for x in v[4:]), 'wrong groups: ' + str(v)" }] },
  { id: "n23-4", title: "Prime test with square root cost", lvl: 1, lesson: "l23", src: "Program efficiency · approach 2", doc: "eff", p: 19,
    task: ["Write `is_prime(n)` that returns `True` if the natural number `n` is prime and `False` otherwise.", "Test divisors only while `d * d <= n`. Remember that 0 and 1 are not prime."],
    starter: String.raw`def is_prime(n):
    # your code
    pass
`,
    solution: String.raw`def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True
`,
    hints: ["Treat `n < 2` first.", "If no divisor up to the square root exists, there is none at all."],
    explain: ["If `n = d * e`, the smaller factor is at most the square root of n. So `O(√n)` divisions are enough.", "The program on the slide prints 'Prime' for n = 1, because its loop does not run. The first `if` repairs this."],
    tests: [{ name: "small numbers", call: "[n for n in range(20) if is_prime(n)]", value: "[2, 3, 5, 7, 11, 13, 17, 19]" }, { name: "one", call: "is_prime(1)", value: "False" }, { name: "square of a prime", call: "is_prime(49)", value: "False" }, { name: "big prime", call: "is_prime(1000000007)", value: "True" }] },
  { id: "n23-5", title: "Many range sums", lvl: 2, lesson: "l23",
    task: ["Write `range_sums(L, questions)`. Each question is a tuple `(a, b)` with `0 <= a <= b < len(L)`. For each one, compute the sum `L[a] + ... + L[b]`. Return the list of answers.", "Calling `sum(L[a:b+1])` for every question is too slow for the last test. Aim for `O(n + q)`, where q is the number of questions."],
    starter: String.raw`def range_sums(L, questions):
    # your code
    pass
`,
    solution: String.raw`def range_sums(L, questions):
    prefix = [0]
    for x in L:
        prefix.append(prefix[-1] + x)
    result = []
    for a, b in questions:
        result.append(prefix[b + 1] - prefix[a])
    return result
`,
    hints: ["Prepare a list `prefix`, where `prefix[i]` is the sum of the first i elements.", "The sum from a to b is `prefix[b + 1] - prefix[a]`."],
    explain: ["Building `prefix` costs `O(n)` once. Each question then costs `O(1)`.", "With `sum` of a slice, each question costs up to `O(n)`, so the total is `O(n·q)`.", "Example: L = [2, 4, 1], prefix = [0, 2, 6, 7]. The sum from 1 to 2 is 7 - 2 = 5."],
    tests: [{ name: "small", call: "range_sums([2, 4, 1, 3], [(0, 3), (1, 2), (2, 2)])", value: "[10, 5, 1]" }, { name: "negative values", call: "range_sums([-1, 5, -4], [(0, 0), (0, 2)])", value: "[-1, 0]" }, { name: "no questions", call: "range_sums([1], [])", value: "[]" }, { name: "20000 questions", check: "n = 20000; assert range_sums([1] * n, [(0, n - 1)] * n) == [n] * n" }] },
  { id: "s5-1a", title: "The majority candidate", lvl: 1, lesson: "l23", src: "Seminar 5 · problem 1", doc: "s5", p: 1,
    task: ["The list `votes` contains `n ≥ 1` positive natural numbers: each is the candidate chosen by one voter.", "Write `winner(votes)` that returns the candidate with **more than half** of the votes (at least `n // 2 + 1`), or 0 if there is none.", "Aim for `O(n)`."],
    starter: String.raw`def winner(votes):
    # your code
    pass
`,
    solution: String.raw`def winner(votes):
    count = {}
    for v in votes:
        count[v] = count.get(v, 0) + 1
    for v in count:
        if count[v] > len(votes) // 2:
            return v
    return 0
`,
    hints: ["Count the votes in a dictionary.", "Compare with `len(votes) // 2` using `>`, not `>=`."],
    explain: ["One pass to count, one pass over the candidates: `O(n)` time and `O(n)` memory.", "`votes.count(v)` for each distinct v would be `O(n²)`.", "The sorting version on page 1 of the seminar returns 0 for a list with one vote. The correct answer is that vote, and one of the tests checks it."],
    tests: [{ name: "no winner", call: "winner([1, 5, 5, 1, 1, 5])", value: "0" }, { name: "winner", call: "winner([7, 3, 7, 4, 7, 7])", value: "7" }, { name: "one vote", call: "winner([5])", value: "5" }, { name: "exactly half is not enough", call: "winner([2, 2, 3, 4])", value: "0" }, { name: "many candidates", check: "assert winner(list(range(1, 30001))) == 0" }] },
  { id: "s5-1b", title: "Boyer-Moore voting", lvl: 2, lesson: "l23", src: "Seminar 5 · problem 1, optimal version", doc: "s5", p: 3,
    task: ["Write two functions.", "- `candidate(votes)` makes one pass over the list with the Boyer-Moore rule and returns the tuple `(majority, advantage)` left at the end. Start with `(None, 0)`.", "- `winner(votes)` uses it, checks the candidate with one count, and returns the majority candidate or 0.", "The rule: if the advantage is 0, the current vote becomes the candidate with advantage 1. Otherwise the advantage grows by 1 for the same vote and drops by 1 for a different one."],
    starter: String.raw`def candidate(votes):
    majority = None
    advantage = 0
    # your code
    return majority, advantage

def winner(votes):
    # your code
    pass
`,
    solution: String.raw`def candidate(votes):
    majority = None
    advantage = 0
    for v in votes:
        if advantage == 0:
            majority = v
            advantage = 1
        elif v == majority:
            advantage += 1
        else:
            advantage -= 1
    return majority, advantage

def winner(votes):
    majority, advantage = candidate(votes)
    if advantage > 0 and votes.count(majority) > len(votes) // 2:
        return majority
    return 0
`,
    hints: ["Follow the three cases of the rule in this order: advantage 0, same vote, different vote.", "`votes.count(...)` is used once, outside any loop, so it does not spoil the `O(n)`."],
    explain: ["Each decrease cancels one vote of the candidate with one vote of somebody else. A candidate with more than half of the votes cannot lose all of them.", "The final check is necessary: `[1, 1, 2, 2, 3]` ends with candidate 3, who has only one vote.", "Cost: `O(n)` time, `O(1)` extra memory."],
    tests: [{ name: "trace", call: "candidate([7, 3, 7, 4, 7, 7])", value: "(7, 2)" }, { name: "wrong candidate left", call: "(candidate([1, 1, 2, 2, 3]), winner([1, 1, 2, 2, 3]))", value: "((3, 1), 0)" }, { name: "all cancelled", call: "winner([1, 5, 5, 1, 1, 5])", value: "0" }, { name: "one vote", call: "winner([5])", value: "5" }, { name: "winner", call: "winner([4, 4, 1, 4, 2])", value: "4" }] },
  { id: "s5-2a", title: "Pairs with sum S: two pointers", lvl: 2, lesson: "l23", src: "Seminar 5 · problem 2", doc: "s5", p: 5,
    task: ["The list `L` contains natural numbers in **strictly increasing** order. Write `pairs(L, S)` that returns the list of all pairs `(x, y)` with `x < y`, both in `L` and `x + y == S`.", "Return the pairs in increasing order of `x`. Aim for `O(n)` with no extra set."],
    starter: String.raw`def pairs(L, S):
    left = 0
    right = len(L) - 1
    result = []
    # your code
    return result
`,
    solution: String.raw`def pairs(L, S):
    left = 0
    right = len(L) - 1
    result = []
    while left < right:
        s = L[left] + L[right]
        if s < S:
            left += 1
        elif s > S:
            right -= 1
        else:
            result.append((L[left], L[right]))
            left += 1
            right -= 1
    return result
`,
    hints: ["Start with one index at each end.", "If the sum is too small, only moving `left` can make it larger."],
    explain: ["Each step moves at least one index inwards, so there are at most n - 1 steps: `O(n)`.", "No pair is lost. If `L[left] + L[right] < S`, then `L[left]` is too small even with the largest partner still available, so it can be dropped.", "The condition `left < right` keeps an element from being paired with itself."],
    tests: [{ name: "example", call: "pairs([2, 5, 7, 8, 10, 12, 15, 17, 25], 20)", value: "[(5, 15), (8, 12)]" }, { name: "odd sum", call: "pairs([1, 4, 5, 8], 9)", value: "[(1, 8), (4, 5)]" }, { name: "none", call: "pairs([1, 2, 3], 100)", value: "[]" }, { name: "no pair with itself", call: "pairs([5], 10)", value: "[]" }, { name: "big", check: "assert len(pairs(list(range(100000)), 99999)) == 50000" }] },
  { id: "s5-2b", title: "Pairs with sum S: binary search", lvl: 2, lesson: "l28", src: "Seminar 5 · problem 2, second version", doc: "s5", p: 4,
    task: ["Solve the same problem with binary search. The list `L` is strictly increasing.", "- `find(L, x, lo, hi)` returns `True` if `x` is one of `L[lo], ..., L[hi]` and `False` otherwise, in `O(log n)`.", "- `pairs(L, S)` uses it to look for `S - L[i]` to the right of position i. It returns the pairs in increasing order of the first element."],
    starter: String.raw`def find(L, x, lo, hi):
    # your code
    pass

def pairs(L, S):
    # your code
    pass
`,
    solution: String.raw`def find(L, x, lo, hi):
    while lo <= hi:
        mid = (lo + hi) // 2
        if L[mid] == x:
            return True
        if L[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return False

def pairs(L, S):
    result = []
    for i in range(len(L)):
        if 2 * L[i] >= S:
            break
        if find(L, S - L[i], i + 1, len(L) - 1):
            result.append((L[i], S - L[i]))
    return result
`,
    hints: ["Do not slice the list. Pass the limits as parameters.", "You may stop as soon as `2 * L[i] >= S`, because the partner would have to be smaller."],
    explain: ["n searches of `O(log n)` each: `O(n log n)`.", "The seminar suggests stopping when `L[i] >= S//2`. For an odd S this is wrong: with S = 9 and L[i] = 4 it would stop and miss (4, 5). The test `2 * L[i] >= S` is correct.", "The two-pointer version is better here. Binary search is useful when the second list is a different one."],
    tests: [{ name: "example", call: "pairs([2, 5, 7, 8, 10, 12, 15, 17, 25], 20)", value: "[(5, 15), (8, 12)]" }, { name: "odd sum", call: "pairs([1, 4, 5, 8], 9)", value: "[(1, 8), (4, 5)]" }, { name: "find", call: "(find([1, 3, 5], 5, 0, 2), find([1, 3, 5], 5, 0, 1), find([], 1, 0, -1))", value: "(True, False, False)" }, { name: "empty", call: "pairs([], 3)", value: "[]" }] },

  // ---------- l24 Recurrences ----------
  { id: "n24-1", title: "Compute a recurrence", lvl: 1, lesson: "l24",
    task: ["Write the recursive function `T(n)` for the recurrence of merge sort: `T(1) = 1` and `T(n) = 2·T(n // 2) + n` for `n > 1`.", "Check by hand that for powers of two the result is `n·log2(n) + n`."],
    starter: String.raw`def T(n):
    # your code
    pass
`,
    solution: String.raw`def T(n):
    if n <= 1:
        return 1
    return 2 * T(n // 2) + n
`,
    hints: ["Write the base case first.", "Call `T` once and multiply by 2. Calling it twice gives the same value, but does more work."],
    explain: ["For n = 8: 2·T(4) + 8 = 2·12 + 8 = 32 = 8·3 + 8.", "This function returns the cost of merge sort. Its own running time is only `O(log n)`, because it makes **one** recursive call. Do not confuse the value with the time."],
    tests: [{ name: "one", call: "T(1)", value: "1" }, { name: "eight", call: "T(8)", value: "32" }, { name: "1024", call: "T(1024)", value: "1024 * 10 + 1024" }] },
  { id: "n24-2", title: "Count the recursive calls", lvl: 2, lesson: "l24", src: "Complexity handout · problem 6", doc: "cx", p: 7,
    task: ["The handout asks for the complexity of a procedure `F(n)`: if `n <= 1` it prints 1, otherwise it calls itself **twice** with `n // 2`.", "Write `calls(n)` that returns the total number of calls made by `F(n)`, including the first one. Do not print anything."],
    starter: String.raw`def calls(n):
    # your code
    pass
`,
    solution: String.raw`def calls(n):
    if n <= 1:
        return 1
    return 1 + 2 * calls(n // 2)
`,
    hints: ["The call itself counts as 1.", "Both inner calls make the same number of calls."],
    explain: ["For n = 8 the levels have 1, 2, 4 and 8 calls: 15 in total. In general about 2n.", "So `F` is `O(n)`, not `O(log n)`. The Master Theorem agrees: a = 2, b = 2, k = 0, and 2 > 1."],
    tests: [{ name: "base", call: "calls(1)", value: "1" }, { name: "eight", call: "calls(8)", value: "15" }, { name: "1024", call: "calls(1024)", value: "2047" }, { name: "not a power", call: "calls(10)", value: "15" }] },
  { id: "n24-3", title: "The Master Theorem as a function", lvl: 2, lesson: "l24", src: "Complexity handout · section 5", doc: "cx", p: 6,
    task: ["Write `master(a, b, k)` for the recurrence `T(n) = a·T(n/b) + Θ(n^k)`, where `a ≥ 1`, `b ≥ 2` and `k ≥ 0` are integers. Return a tuple with the case and the answer as text:", "- `(1, 'n^log_b(a)')` with the real numbers in place of b and a, for example `(1, 'n^log_2(3)')`, if `a > b^k`", "- `(2, 'n^k log n')`, for example `(2, 'n^1 log n')`, if `a = b^k`", "- `(3, 'n^k')`, for example `(3, 'n^2')`, if `a < b^k`"],
    starter: String.raw`def master(a, b, k):
    # your code
    pass
`,
    solution: String.raw`def master(a, b, k):
    if a > b ** k:
        return (1, f"n^log_{b}({a})")
    if a == b ** k:
        return (2, f"n^{k} log n")
    return (3, f"n^{k}")
`,
    hints: ["Everything depends on comparing `a` with `b ** k`."],
    explain: ["Case 1: there are so many calls that they dominate. Case 2: every level costs the same, and there are log n levels. Case 3: the first level dominates.", "Read `n^0 log n` as `log n` and `n^0` as constant. `n^log_2(2)` is just n."],
    tests: [{ name: "merge sort", call: "master(2, 2, 1)", value: "(2, 'n^1 log n')" }, { name: "binary search", call: "master(1, 2, 0)", value: "(2, 'n^0 log n')" }, { name: "three calls", call: "master(3, 2, 1)", value: "(1, 'n^log_2(3)')" }, { name: "work dominates", call: "master(2, 2, 2)", value: "(3, 'n^2')" }, { name: "two calls, constant work", call: "master(2, 2, 0)", value: "(1, 'n^log_2(2)')" }] },
  { id: "n24-4", title: "Fast power", lvl: 2, lesson: "l24",
    task: ["Write `power(a, n)` that returns `a` to the power `n` (n natural) using Divide and Conquer: solve `n // 2` **once**, square the result, and multiply by `a` once more if n is odd.", "Do not use `**` or `pow`. The number of multiplications must be `O(log n)`."],
    starter: String.raw`def power(a, n):
    # your code
    pass
`,
    solution: String.raw`def power(a, n):
    if n == 0:
        return 1
    half = power(a, n // 2)
    if n % 2 == 0:
        return half * half
    return half * half * a
`,
    hints: ["Save the result of the recursive call in a variable.", "`power(a, n//2) * power(a, n//2)` gives the right number, but makes two calls."],
    explain: ["One call on half the size and constant work: `T(n) = T(n/2) + O(1)`, so `O(log n)` multiplications.", "With two calls the recurrence becomes `T(n) = 2T(n/2) + O(1)`, which is `O(n)`. The whole gain is lost. This difference is a typical exam trap.", "The cost of multiplying very large integers is ignored here, as in the RAM model."],
    tests: [{ name: "small", call: "power(2, 10)", value: "1024" }, { name: "zero", call: "power(5, 0)", value: "1" }, { name: "odd", call: "power(3, 7)", value: "2187" }, { name: "needs O(log n)", call: "power(1, 10 ** 15)", value: "1" }] },
  { id: "cx-9", title: "A sum of powers modulo 2022", lvl: 3, lesson: "l24", src: "Complexity handout · problem 9", doc: "cx", p: 9,
    task: ["Write `E(A, n)` that returns `(A + A² + ... + A^n) mod 2022`, for `1 < A < 2022` and `n ≥ 1`. The value of n can be huge, so aim for `O(log n)`.", "Use a helper that returns two values: `(A^n mod 2022, sum mod 2022)`.", "- n odd: solve `n - 1`, then add the last term", "- n even: with `k = n // 2`, the sum is `(1 + A^k)` times the sum for k"],
    starter: String.raw`def E1(A, n):
    # returns the pair (A^n mod 2022, sum mod 2022)
    pass

def E(A, n):
    # your code
    pass
`,
    solution: String.raw`def E1(A, n):
    if n == 1:
        return A % 2022, A % 2022
    if n % 2 == 1:
        t1, t2 = E1(A, n - 1)
        p = (t1 * A) % 2022
        return p, (p + t2) % 2022
    t1, t2 = E1(A, n // 2)
    return (t1 * t1) % 2022, ((1 + t1) * t2) % 2022

def E(A, n):
    return E1(A, n)[1]
`,
    hints: ["Base case: for n = 1 both values are A.", "In the even case the second half of the sum equals the first half times `A^k`."],
    explain: ["After an odd call the next one is even, so every two calls at least halve n: at most about 2·log2 n calls, `O(log n)`.", "Everything is reduced modulo 2022 after each multiplication, so the numbers stay small. That is allowed for + and ×, but not for division. This is why variant B in the handout is wrong.", "Check: A = 2, n = 4 gives 2 + 4 + 8 + 16 = 30."],
    tests: [{ name: "small", call: "E(2, 4)", value: "30" }, { name: "one term", call: "E(7, 1)", value: "7" }, { name: "against the direct sum", check: "assert all(E(A, n) == sum(A ** i for i in range(1, n + 1)) % 2022 for A in (2, 3, 10, 2021) for n in range(1, 40)), 'differs from the direct sum'" }, { name: "huge n", check: "r = E(5, 2022 ** 40); assert 0 <= r < 2022" }] },

  // ---------- l25 The Greedy method ----------
  { id: "n25-1", title: "Most shows in one hall", lvl: 1, lesson: "l25",
    task: ["You have one hall and a list of shows, each a tuple `(start, end)` with `start < end`. A show may begin exactly when another one ends.", "Write `max_shows(shows)` that returns a list with the largest possible number of shows that do not overlap. Choose them with the Greedy rule 'the show that ends first', and return them in the order in which they take place.", "In the tests the end times are distinct, so the result of this rule is unique."],
    starter: String.raw`def max_shows(shows):
    # your code
    pass
`,
    solution: String.raw`def end_time(show):
    return show[1]

def max_shows(shows):
    chosen = []
    last_end = None
    for start, end in sorted(shows, key=end_time):
        if last_end is None or start >= last_end:
            chosen.append((start, end))
            last_end = end
    return chosen
`,
    hints: ["Sort by the end time.", "Take a show if it starts at or after the end of the last one you took."],
    explain: ["Ending early leaves the most room for the rest. Lesson 26 turns this sentence into a proof.", "Sorting dominates: `O(n log n)`. The pass is `O(n)`.", "Sorting by start or by duration gives wrong results for some inputs."],
    tests: [{ name: "small", call: "max_shows([(10, 12), (9, 13), (12, 14), (13, 15)])", value: "[(10, 12), (12, 14)]" }, { name: "a long early show", call: "max_shows([(1, 10), (2, 3), (4, 5)])", value: "[(2, 3), (4, 5)]" }, { name: "a short show in the middle", call: "max_shows([(1, 5), (4, 7), (6, 11)])", value: "[(1, 5), (6, 11)]" }, { name: "none", call: "max_shows([])", value: "[]" }] },
  { id: "n25-2", title: "Fractional knapsack", lvl: 2, lesson: "l25",
    task: ["A knapsack can carry `G` kilograms. The list `objects` has tuples `(weight, value)` with positive numbers. You may cut objects: a part of an object has a proportional part of its value.", "Write `best_value(objects, G)` that returns the largest total value, rounded to 2 decimals with `round(x, 2)`."],
    starter: String.raw`def best_value(objects, G):
    # your code
    pass
`,
    solution: String.raw`def unit_value(obj):
    return obj[1] / obj[0]

def best_value(objects, G):
    total = 0
    for weight, value in sorted(objects, key=unit_value, reverse=True):
        if weight <= G:
            total += value
            G -= weight
        else:
            total += value * G / weight
            break
    return round(total, 2)
`,
    hints: ["Which object gives the most value for each kilogram?", "At most one object is cut: the first one that does not fit."],
    explain: ["Sort by value per kilogram, take whole objects while they fit, then a part of the next one.", "If a solution had less of a better object and more of a worse one, exchanging one gram would improve it. So the rule is right.", "Cost `O(n log n)`. If objects cannot be cut (0/1 knapsack), this rule fails and you need Dynamic Programming."],
    tests: [{ name: "classic", call: "best_value([(10, 60), (20, 100), (30, 120)], 50)", value: "240" }, { name: "everything fits", call: "best_value([(1, 5), (2, 3)], 10)", value: "8" }, { name: "only a part", call: "best_value([(3, 10)], 1)", value: "3.33" }, { name: "empty", call: "best_value([], 5)", value: "0" }] },
  { id: "n25-3", title: "Shortest waiting time", lvl: 1, lesson: "l25",
    task: ["Several customers wait at one counter. Serving customer i takes `t[i]` minutes. A customer waits until everyone before them has been served.", "Write `min_total_waiting(t)` that returns the smallest possible **sum** of the waiting times, choosing the best order. Your own serving time does not count as waiting."],
    starter: String.raw`def min_total_waiting(t):
    # your code
    pass
`,
    solution: String.raw`def min_total_waiting(t):
    total = 0
    elapsed = 0
    for time in sorted(t):
        total += elapsed
        elapsed += time
    return total
`,
    hints: ["Who should go first: the customer who needs 1 minute or the one who needs 30?", "Keep the time elapsed so far. The next customer has waited exactly that long."],
    explain: ["Serve in increasing order of time. If a longer customer is just before a shorter one, swapping them lowers the total by the difference.", "For [5, 1, 3]: order 1, 3, 5, waits 0 + 1 + 4 = 5.", "Cost: `O(n log n)`."],
    tests: [{ name: "small", call: "min_total_waiting([5, 1, 3])", value: "5" }, { name: "one customer", call: "min_total_waiting([9])", value: "0" }, { name: "equal times", call: "min_total_waiting([2, 2, 2])", value: "6" }, { name: "none", call: "min_total_waiting([])", value: "0" }] },
  { id: "s5-3", title: "The covering set (nails)", lvl: 2, lesson: "l25", src: "Seminar 5 · problem 3", doc: "s5", p: 6,
    task: ["The file `intervals.txt` has one closed interval on each line: two integers `a b` with `a <= b`.", "Find a set of points as small as possible such that each interval contains at least one of them. Use the Greedy rule from the seminar: sort by right end and choose right ends.", "Write the points to `cover.txt`, one on each line, in increasing order."],
    files: { "intervals.txt": "570 670\n500 590\n600 680\n690 840\n730 790\n700 800\n900 930\n" },
    starter: String.raw`intervals = []
with open("intervals.txt") as f:
    for line in f:
        a, b = line.split()
        intervals.append((int(a), int(b)))
# your code
`,
    solution: String.raw`def right_end(interval):
    return interval[1]

intervals = []
with open("intervals.txt") as f:
    for line in f:
        a, b = line.split()
        intervals.append((int(a), int(b)))

points = []
for a, b in sorted(intervals, key=right_end):
    if not points or a > points[-1]:
        points.append(b)

with open("cover.txt", "w") as g:
    for x in points:
        g.write(str(x) + "\n")
`,
    hints: ["An interval is already covered when its left end is at most the last point.", "Test an interval that starts exactly at the last point."],
    explain: ["The first interval (by right end) needs a point. Its right end is the best place, because all other intervals end later.", "Cost: `O(n log n)` for sorting, then one pass.", "The minimum number of points equals the maximum number of disjoint intervals. This is why the code looks like the shows problem."],
    tests: [
      { name: "example", files: { "intervals.txt": "570 670\n500 590\n600 680\n690 840\n730 790\n700 800\n900 930\n" }, outFiles: { "cover.txt": "590\n680\n790\n930\n" } },
      { name: "touching intervals", files: { "intervals.txt": "1 3\n3 5\n" }, outFiles: { "cover.txt": "3\n" } },
      { name: "one inside another", files: { "intervals.txt": "1 10\n4 5\n6 7\n" }, outFiles: { "cover.txt": "5\n7\n" } }] },
  { id: "s5-4", title: "Union of intervals", lvl: 2, lesson: "l25", src: "Seminar 5 · problem 4", doc: "s5", p: 7,
    task: ["Write `union(intervals)`, where `intervals` is a non-empty list of closed intervals given as tuples `(a, b)` with `a <= b`.", "Return a tuple: the list of disjoint intervals that form the union, from left to right, and the total length.", "Closed intervals that touch belong together: `[1, 2]` and `[2, 3]` give `[1, 3]`."],
    starter: String.raw`def union(intervals):
    # your code
    pass
`,
    solution: String.raw`def union(intervals):
    intervals = sorted(intervals)
    pieces = []
    low, high = intervals[0]
    for a, b in intervals[1:]:
        if a <= high:
            high = max(high, b)
        else:
            pieces.append((low, high))
            low, high = a, b
    pieces.append((low, high))
    length = 0
    for a, b in pieces:
        length += b - a
    return pieces, length
`,
    hints: ["Sort by the left end.", "If the next interval starts inside the current piece, extend the piece with `max`.", "Do not forget the last piece after the loop."],
    explain: ["After sorting, an interval either extends the current piece or starts a new one. A finished piece is never touched again.", "The seminar's code tests `a < high`, so it leaves `[1, 2]` and `[2, 3]` separate. With closed intervals that is a mistake, and `<=` corrects it.", "Cost: `O(n log n)`."],
    tests: [{ name: "example", call: "union([(570, 670), (500, 590), (690, 840), (600, 680), (730, 790), (700, 800), (900, 930)])", value: "([(500, 680), (690, 840), (900, 930)], 360)" }, { name: "touching", call: "union([(2, 3), (1, 2)])", value: "([(1, 3)], 2)" }, { name: "one inside another", call: "union([(1, 10), (2, 3), (4, 12)])", value: "([(1, 12)], 11)" }, { name: "single", call: "union([(5, 5)])", value: "([(5, 5)], 0)" }] },
  { id: "s5-5", title: "Projects with deadlines", lvl: 2, lesson: "l25", src: "Seminar 5 · problem 5", doc: "s5", p: 10,
    task: ["The file `projects.in` has on each line: the name of a project (no spaces), its deadline (a day, at least 1) and its profit. Each project takes exactly one day, and only one project is done per day.", "Schedule projects for the largest total profit. Write to `projects.out` one line `Day z: name profit` for each used day, in increasing order of days, then an empty line, then `Maximum profit: total`. Profits are written as floats.", "Use the Greedy rule: decreasing profit, latest free day. For equal profits keep the order from the file."],
    files: { "projects.in": "BlackFace 2 800\nTest2Test 5 700\nJava4All 1 150\nBestJob 2 900\nNiceTry 1 850\nJustDoIt 3 1000\nFileSeeker 3 950\nOzWizard 2 900\n" },
    starter: String.raw`projects = []
with open("projects.in") as f:
    for line in f:
        name, deadline, profit = line.split()
        projects.append((name, int(deadline), float(profit)))
# your code
`,
    solution: String.raw`def profit_key(p):
    return p[2]

projects = []
with open("projects.in") as f:
    for line in f:
        name, deadline, profit = line.split()
        projects.append((name, int(deadline), float(profit)))

projects.sort(key=profit_key, reverse=True)
last_day = max([p[1] for p in projects])
schedule = [None] * (last_day + 1)
total = 0.0
for p in projects:
    for day in range(p[1], 0, -1):
        if schedule[day] is None:
            schedule[day] = p
            total += p[2]
            break

with open("projects.out", "w") as g:
    for day in range(1, last_day + 1):
        if schedule[day] is not None:
            g.write(f"Day {day}: {schedule[day][0]} {schedule[day][2]}\n")
    g.write(f"\nMaximum profit: {total}\n")
`,
    hints: ["Python's sort is stable, also with `reverse=True`: equal profits keep their order.", "Search for a free day from the deadline down to 1, and stop at the first one."],
    explain: ["Placing a project as late as possible keeps the early days free for projects with short deadlines.", "Cost: `O(n log n + n·D)`, where D is the largest deadline. Seminar 6 improves this with a heap."],
    tests: [
      { name: "example", files: { "projects.in": "BlackFace 2 800\nTest2Test 5 700\nJava4All 1 150\nBestJob 2 900\nNiceTry 1 850\nJustDoIt 3 1000\nFileSeeker 3 950\nOzWizard 2 900\n" }, outFiles: { "projects.out": "Day 1: BestJob 900.0\nDay 2: FileSeeker 950.0\nDay 3: JustDoIt 1000.0\nDay 5: Test2Test 700.0\n\nMaximum profit: 3550.0\n" } },
      { name: "one project", files: { "projects.in": "A 3 10\n" }, outFiles: { "projects.out": "Day 3: A 10.0\n\nMaximum profit: 10.0\n" } },
      { name: "same deadline", files: { "projects.in": "A 1 10\nB 1 30\nC 1 20\n" }, outFiles: { "projects.out": "Day 1: B 30.0\n\nMaximum profit: 30.0\n" } }] },
  { id: "s5-7", title: "Projects without free days", lvl: 2, lesson: "l25", src: "Seminar 5 · proposed problem 2", doc: "s5", p: 13,
    task: ["Write `compact_schedule(projects)`, where `projects` is a non-empty list of tuples `(name, deadline, profit)`.", "First schedule as in problem 5 (decreasing profit, latest free day; for equal profits keep the order of the list). Then move projects to earlier days so that no day is free between them, keeping their order.", "Return a tuple: the list of names for days 1, 2, 3, ... and the total profit."],
    starter: String.raw`def compact_schedule(projects):
    # your code
    pass
`,
    solution: String.raw`def profit_key(p):
    return p[2]

def compact_schedule(projects):
    last_day = max([p[1] for p in projects])
    schedule = [None] * (last_day + 1)
    total = 0
    for p in sorted(projects, key=profit_key, reverse=True):
        for day in range(p[1], 0, -1):
            if schedule[day] is None:
                schedule[day] = p[0]
                total += p[2]
                break
    names = [name for name in schedule if name is not None]
    return names, total
`,
    hints: ["Solve problem 5 first.", "Removing the free days from the list moves everything to the left."],
    explain: ["A project only moves to an earlier day, so it still meets its deadline. The set of projects does not change, so the profit stays maximal.", "Example: days 1, 2, 3 and 5 become days 1, 2, 3 and 4."],
    tests: [{ name: "example", call: "compact_schedule([('BlackFace', 2, 800), ('Test2Test', 5, 700), ('Java4All', 1, 150), ('BestJob', 2, 900), ('NiceTry', 1, 850), ('JustDoIt', 3, 1000), ('FileSeeker', 3, 950), ('OzWizard', 2, 900)])", value: "(['BestJob', 'FileSeeker', 'JustDoIt', 'Test2Test'], 3550)" }, { name: "late project", call: "compact_schedule([('A', 9, 5)])", value: "(['A'], 5)" }, { name: "two gaps", call: "compact_schedule([('A', 2, 5), ('B', 6, 7), ('C', 6, 1)])", value: "(['A', 'C', 'B'], 13)" }] },
  { id: "s5-8", title: "Highway repairs", lvl: 2, lesson: "l25", src: "Seminar 5 · proposed problem 3", doc: "s5", p: 13,
    task: ["The first line of `highway.in` is the length `K` of a highway in km (a positive integer). Each of the next lines has two integers `x y` with `0 <= x < y <= K`: the asphalt is damaged between km x and km y. There is at least one such line.", "Write to `highway.out`:", "- the damaged portions, joined and from left to right, one on each line, as `[x, y]`", "- the undamaged portions, from left to right, one on each line, as `(x, y)`; skip portions of length 0", "- the degree of wear: damaged km divided by K, as a percentage rounded to a whole number with `round`, for example `35%`"],
    files: { "highway.in": "200\n57 67\n50 59\n69 84\n100 121\n60 68\n73 79\n160 170\n70 80\n120 127\n" },
    starter: String.raw`with open("highway.in") as f:
    K = int(f.readline())
    intervals = []
    for line in f:
        x, y = line.split()
        intervals.append((int(x), int(y)))
# your code
`,
    solution: String.raw`with open("highway.in") as f:
    K = int(f.readline())
    intervals = []
    for line in f:
        x, y = line.split()
        intervals.append((int(x), int(y)))

intervals.sort()
damaged = [intervals[0]]
for x, y in intervals[1:]:
    low, high = damaged[-1]
    if x <= high:
        damaged[-1] = (low, max(high, y))
    else:
        damaged.append((x, y))

good = []
position = 0
total = 0
for x, y in damaged:
    if position < x:
        good.append((position, x))
    position = y
    total += y - x
if position < K:
    good.append((position, K))

with open("highway.out", "w") as g:
    for x, y in damaged:
        g.write(f"[{x}, {y}]\n")
    for x, y in good:
        g.write(f"({x}, {y})\n")
    g.write(f"{round(100 * total / K)}%\n")
`,
    hints: ["The damaged portions are the union from problem 4.", "The good portions are the gaps. Keep the position where the last damaged portion ended, starting from 0."],
    explain: ["Sort, join, then walk through the gaps. Sorting dominates: `O(n log n)`.", "The first gap starts at 0 and the last one ends at K. Both can be missing, so each has its own test."],
    tests: [
      { name: "example", files: { "highway.in": "200\n57 67\n50 59\n69 84\n100 121\n60 68\n73 79\n160 170\n70 80\n120 127\n" }, outFiles: { "highway.out": "[50, 68]\n[69, 84]\n[100, 127]\n[160, 170]\n(0, 50)\n(68, 69)\n(84, 100)\n(127, 160)\n(170, 200)\n35%\n" } },
      { name: "everything damaged", files: { "highway.in": "10\n4 10\n0 4\n" }, outFiles: { "highway.out": "[0, 10]\n100%\n" } },
      { name: "one portion at the start", files: { "highway.in": "100\n0 25\n" }, outFiles: { "highway.out": "[0, 25]\n(25, 100)\n25%\n" } }] },
  { id: "lab10-1a", title: "Tower of cubes", lvl: 2, lesson: "l25", src: "Lab 10 · problem 1a",
    task: ["You have n cubes with **distinct** side lengths. Each has a colour, a number from 1 to p. Build a tower of maximum height. A cube may not stand on a cube of the same colour or on a cube with a smaller side.", "The file `date.in` has `n p` on the first line, then n lines `side colour`. Write to `date.out` the height of the tower (the **sum** of the sides), then on the second line the numbers of the cubes from base to top, separated by spaces. Cubes are numbered from 1 in the order of the file."],
    files: { "date.in": "4 2\n5 1\n10 1\n9 1\n8 2\n" },
    starter: String.raw`with open("date.in") as f:
    n, p = f.readline().split()
    cubes = []
    for i in range(int(n)):
        side, colour = f.readline().split()
        cubes.append((int(side), int(colour), i + 1))
# your code
`,
    solution: String.raw`with open("date.in") as f:
    n, p = f.readline().split()
    cubes = []
    for i in range(int(n)):
        side, colour = f.readline().split()
        cubes.append((int(side), int(colour), i + 1))

cubes.sort(reverse=True)
tower = []
for cube in cubes:
    if not tower or cube[1] != tower[-1][1]:
        tower.append(cube)

height = sum([cube[0] for cube in tower])
with open("date.out", "w") as g:
    g.write(str(height) + "\n")
    g.write(" ".join([str(cube[2]) for cube in tower]) + "\n")
`,
    hints: ["Sort by side, largest first.", "Put a cube on the tower if its colour differs from the colour of the top cube."],
    explain: ["In a run of consecutive cubes with the same colour, at most one can be used before the colour changes. The largest is the best one, and it is the one we take.", "Cost: `O(n log n)`.", "The example in the lab prints 3 on the first line. That is the number of cubes. The height, as the statement and the official solution compute it, is 10 + 8 + 5 = 23."],
    tests: [
      { name: "example", files: { "date.in": "4 2\n5 1\n10 1\n9 1\n8 2\n" }, outFiles: { "date.out": "23\n2 4 1\n" } },
      { name: "one colour", files: { "date.in": "3 1\n1 1\n3 1\n2 1\n" }, outFiles: { "date.out": "3\n2\n" } },
      { name: "all different", files: { "date.in": "3 3\n1 1\n2 2\n3 3\n" }, outFiles: { "date.out": "6\n3 2 1\n" } }] },
  { id: "lab10-2", title: "Covering points, with their number", lvl: 1, lesson: "l25", src: "Lab 10 · problem 2",
    task: ["Same problem as the nails from seminar 5, as a function. Write `covering_points(intervals)` for a list of closed intervals `(a, b)`.", "Return the smallest set of points as a list, in increasing order. Choose right ends, as in the Greedy rule. For an empty list return `[]`."],
    starter: String.raw`def covering_points(intervals):
    # your code
    pass
`,
    solution: String.raw`def right_end(interval):
    return interval[1]

def covering_points(intervals):
    points = []
    for a, b in sorted(intervals, key=right_end):
        if not points or a > points[-1]:
            points.append(b)
    return points
`,
    hints: ["Sort by right end.", "A new point is needed only if the interval starts after the last point."],
    explain: ["`O(n log n)`. The official solution uses `float('-inf')` as the first 'last point'. Testing `not points` does the same job.", "The example input in the lab ends with `590 680` and `790 930`. These look like the expected answer (590, 680, 790, 930) pasted into the input. As extra intervals they do not change the result, and the first test includes them."],
    tests: [{ name: "lab example", call: "covering_points([(570, 670), (500, 590), (600, 680), (690, 840), (730, 790), (700, 800), (900, 930), (590, 680), (790, 930)])", value: "[590, 680, 790, 930]" }, { name: "empty", call: "covering_points([])", value: "[]" }, { name: "one point is enough", call: "covering_points([(1, 9), (2, 5), (5, 6)])", value: "[5]" }, { name: "a single point interval", call: "covering_points([(4, 4), (1, 3)])", value: "[3, 4]" }] },
  { id: "lab10-3", title: "Pairs of students", lvl: 1, lesson: "l25", src: "Lab 10 · problem 3",
    task: ["Read from the keyboard `n`, then `h`, then a line with the heights of the n students (integers).", "A pair is valid if the two heights differ by **less than** h. Each student is in at most one pair. Print the maximum number of valid pairs."],
    stdin: "8\n10\n172 162 190 183 170 188 165 210\n",
    starter: String.raw`n = int(input())
h = int(input())
heights = [int(x) for x in input().split()]
# your code
`,
    solution: String.raw`n = int(input())
h = int(input())
heights = [int(x) for x in input().split()]
heights.sort()
pairs = 0
i = 0
while i < n - 1:
    if heights[i + 1] - heights[i] < h:
        pairs += 1
        i += 2
    else:
        i += 1
print(pairs)
`,
    hints: ["After sorting, the best partner of a student is a neighbour.", "If the smallest student cannot be paired with the next one, nobody can be their partner."],
    explain: ["Take the smallest height. If it fits with the next one, pairing them is safe: in any solution the smallest can be given this partner instead. If it does not fit, skip it.", "Cost: `O(n log n)`.", "The balance problem from the January 2022 exam is the same, with `<= g` instead of `< h`."],
    tests: [{ name: "example", stdin: "8\n10\n172 162 190 183 170 188 165 210\n", stdout: "3" }, { name: "strictly less", stdin: "2\n5\n160 165\n", stdout: "0" }, { name: "one student", stdin: "1\n10\n180\n", stdout: "0" }, { name: "chain", stdin: "4\n3\n1 3 5 7\n", stdout: "2" }] },
  { id: "lab10-4", title: "Paying with powers of e", lvl: 1, lesson: "l25", src: "Lab 10 · problem 4",
    task: ["There are banknotes with the values `1, e, e², ..., e^n` (e ≥ 2), as many as you like of each. Read `S n e` from one line and pay the sum S with the fewest banknotes.", "Print, for each value used, in decreasing order, a line `value count`. On the last line print the total number of banknotes."],
    stdin: "107 3 5\n",
    starter: String.raw`S, n, e = [int(x) for x in input().split()]
# your code
`,
    solution: String.raw`S, n, e = [int(x) for x in input().split()]
total = 0
for k in range(n, -1, -1):
    value = e ** k
    count = S // value
    if count > 0:
        print(value, count)
        total += count
        S = S % value
print(total)
`,
    hints: ["Use the largest banknote as many times as possible: `S // value`.", "What remains is `S % value`."],
    explain: ["Greedy is right here because each value divides the next one. If a solution has e notes of value `e^k` (k < n), one note of value `e^(k+1)` can replace them.", "With other coin systems the same rule can fail: 6 with coins 4, 3, 1 gives 4+1+1 instead of 3+3. See lesson 26.", "Cost: `O(n)` steps."],
    tests: [{ name: "small", stdin: "107 3 5\n", stdout: "25 4\n5 1\n1 2\n7" }, { name: "only ones", stdin: "3 0 7\n", stdout: "1 3\n3" }, { name: "exact power", stdin: "8 3 2\n", stdout: "8 1\n1" }, { name: "more than the largest note", stdin: "20 2 2\n", stdout: "4 5\n5" }] },
  { id: "lab10-5", title: "Smallest sum of k numbers", lvl: 3, lesson: "l25", src: "Lab 10 · problem 5",
    task: ["You get `n` digits and a number `k`. Use **all** the digits to form k natural numbers, none of which starts with 0, so that their sum is as small as possible. There are at least k non-zero digits.", "Read `n k` from the first line and the digits from the second line, separated by spaces. Print only the minimum sum."],
    stdin: "6 2\n3 0 1 2 0 5\n",
    starter: String.raw`n, k = [int(x) for x in input().split()]
digits = [int(x) for x in input().split()]
# your code
`,
    solution: String.raw`n, k = [int(x) for x in input().split()]
digits = [int(x) for x in input().split()]
digits.sort()
zeros = digits.count(0)
first = digits[zeros:zeros + k]
rest = [0] * zeros + digits[zeros + k:]

numbers = first
for j in range(len(rest)):
    i = j % k
    numbers[i] = numbers[i] * 10 + rest[j]
print(sum(numbers))
`,
    hints: ["The first digits have the largest weight. Which digits should go there?", "After the k first digits, deal out the remaining digits in increasing order, one to each number in turn.", "The zeros are the best second digits."],
    explain: ["The lengths of the numbers must be as equal as possible, because an extra position multiplies by 10. Small digits go to the high positions.", "For the digits 0 0 1 2 3 5 and k = 2: 103 + 205 = 308.", "The rule was checked against a brute-force search on small random inputs. Cost: `O(n log n)`, or `O(n)` if you count the ten digits."],
    tests: [{ name: "example", stdin: "6 2\n3 0 1 2 0 5\n", stdout: "308" }, { name: "one number", stdin: "4 1\n0 9 1 0\n", stdout: "1009" }, { name: "one digit each", stdin: "3 3\n4 5 6\n", stdout: "15" }, { name: "unequal lengths", stdin: "3 2\n9 1 5\n", stdout: "24" }] },
  { id: "lab10-10", title: "Score after flipping a matrix", lvl: 2, lesson: "l25", src: "Lab 10 · problem 10",
    task: ["You have a matrix of 0 and 1. A move changes every value of one row or of one column (0 becomes 1, 1 becomes 0). You can make as many moves as you like.", "The score is the sum of the rows, each read as a binary number. Write `matrix_score(grid)` that returns the largest possible score."],
    starter: String.raw`def matrix_score(grid):
    # your code
    pass
`,
    solution: String.raw`def matrix_score(grid):
    m = len(grid)
    n = len(grid[0])
    score = 0
    for j in range(n):
        ones = 0
        for i in range(m):
            if grid[i][j] == grid[i][0]:
                ones += 1
        best = max(ones, m - ones)
        score += best * 2 ** (n - 1 - j)
    return score
`,
    hints: ["The first column is worth more than all the others together. Make it all ones by flipping rows.", "For each other column, flip it if it has more zeros than ones."],
    explain: ["Once the first column is fixed, only column flips are left, and the columns do not influence each other.", "No flip is really done. After fixing the rows, cell (i, j) is 1 exactly when `grid[i][j] == grid[i][0]`.", "Cost: `O(m·n)`, the size of the matrix."],
    tests: [{ name: "example", call: "matrix_score([[0, 0, 1, 1], [1, 0, 1, 0], [1, 1, 0, 0]])", value: "39" }, { name: "one cell", call: "matrix_score([[0]])", value: "1" }, { name: "two rows", call: "matrix_score([[0, 1], [1, 1]])", value: "5" }] },
  { id: "lab10-11", title: "Two city scheduling", lvl: 2, lesson: "l25", src: "Lab 10 · problem 11",
    task: ["2n people are invited to interviews. `costs[i] = (a, b)`: sending person i to city A costs a, and to city B costs b. Exactly n people must go to each city.", "Write `two_city_cost(costs)` that returns the smallest total cost."],
    starter: String.raw`def two_city_cost(costs):
    # your code
    pass
`,
    solution: String.raw`def difference(c):
    return c[0] - c[1]

def two_city_cost(costs):
    ordered = sorted(costs, key=difference)
    n = len(ordered) // 2
    total = 0
    for i in range(len(ordered)):
        if i < n:
            total += ordered[i][0]
        else:
            total += ordered[i][1]
    return total
`,
    hints: ["Send everybody to B first. How much do you save or lose if one person goes to A instead?", "Sort by `a - b`."],
    explain: ["Sending everybody to B costs a fixed sum. Moving person i to A changes it by `a - b`. We need the n smallest changes.", "Sorting by a alone fails: with (10, 100) and (5, 6), the second person is cheaper for A, but the first one must not go to B.", "Cost: `O(n log n)`."],
    tests: [{ name: "example", call: "two_city_cost([(10, 20), (30, 200), (400, 50), (30, 20)])", value: "110" }, { name: "not the cheapest A", call: "two_city_cost([(10, 100), (5, 6)])", value: "16" }, { name: "empty", call: "two_city_cost([])", value: "0" }, { name: "four equal people", call: "two_city_cost([(3, 4)] * 4)", value: "14" }] },

  // ---------- l26 Proving Greedy ----------
  { id: "n26-1", title: "Where does the coin rule fail?", lvl: 2, lesson: "l26",
    task: ["`coins` is a list of distinct positive integers that contains 1. The Greedy rule pays a sum by always taking the largest coin that fits.", "Write three functions:", "- `greedy_count(coins, S)`: the number of coins used by the Greedy rule", "- `best_count(coins, S)`: the true minimum, for example with a list `best` where `best[s] = 1 + min(best[s - c])`", "- `first_failure(coins, limit)`: the smallest sum from 1 to `limit` for which Greedy uses more coins than necessary, or `None`"],
    starter: String.raw`def greedy_count(coins, S):
    # your code
    pass

def best_count(coins, S):
    # your code
    pass

def first_failure(coins, limit):
    # your code
    pass
`,
    solution: String.raw`def greedy_count(coins, S):
    count = 0
    for c in sorted(coins, reverse=True):
        count += S // c
        S = S % c
    return count

def best_count(coins, S):
    best = [0] * (S + 1)
    for s in range(1, S + 1):
        best[s] = 1 + min([best[s - c] for c in coins if c <= s])
    return best[S]

def first_failure(coins, limit):
    for S in range(1, limit + 1):
        if greedy_count(coins, S) > best_count(coins, S):
            return S
    return None
`,
    hints: ["For `best_count`, the last coin c leaves the sum s - c, which you have already solved.", "Compare the two counts for S = 1, 2, 3, ..."],
    explain: ["For coins 1, 3, 4 the first failure is 6: Greedy gives 4+1+1, the best is 3+3.", "This is how you look for a counterexample: compare the rule with a slow method that is surely correct, on small inputs.", "If no failure appears up to a limit, that is not a proof. It only makes the rule more believable."],
    tests: [{ name: "1 3 4", call: "(greedy_count([1, 3, 4], 6), best_count([1, 3, 4], 6), first_failure([1, 3, 4], 50))", value: "(3, 2, 6)" }, { name: "Romanian coins", call: "first_failure([1, 5, 10, 50], 120)", value: "None" }, { name: "1 10 25", call: "first_failure([1, 10, 25], 60)", value: "30" }, { name: "zero", call: "(greedy_count([1, 2], 0), best_count([1, 2], 0))", value: "(0, 0)" }] },
  { id: "n26-2", title: "Break three rules for shows", lvl: 2, lesson: "l26",
    task: ["For the problem 'most shows in one hall', three rules are proposed. A show is `(start, end)`, and a show may begin when another ends.", "Create three lists of shows, each a **counterexample** for one rule. The rule takes shows in its order and keeps each one that does not overlap those already kept.", "- `by_start`: earliest start first", "- `by_length`: shortest first", "- `by_last_end`: latest end first", "In each list, the number of shows chosen by the rule must be smaller than the best possible number. Use at most 6 shows per list and give the shows different keys, so that ties do not matter."],
    starter: String.raw`by_start = []
by_length = []
by_last_end = []
`,
    solution: String.raw`by_start = [(1, 10), (2, 3), (4, 5)]
by_length = [(1, 5), (4, 7), (6, 11)]
by_last_end = [(1, 10), (2, 3), (4, 5)]
`,
    hints: ["For the first rule: one very long show that starts first.", "For the second: a short show that overlaps the end of one and the start of another.", "For the third: which show blocks everything and ends last?"],
    explain: ["In `by_start` and `by_last_end`, the show (1, 10) is taken first and blocks two others.", "In `by_length`, the lengths are 4, 3 and 5. The shortest, (4, 7), overlaps both others.", "On paper write three things: the input, what the rule gives, and a better solution. That is a complete disproof."],
    tests: [
      { name: "by_start", check: "def ok(L, key):\n    def fits(a, C): return all(a[1] <= c[0] or c[1] <= a[0] for c in C)\n    C = []\n    for a in sorted(L, key=key):\n        if fits(a, C): C.append(a)\n    B = []\n    for a in sorted(L, key=lambda t: t[1]):\n        if not B or a[0] >= B[-1][1]: B.append(a)\n    return 0 < len(L) <= 6 and len({key(a) for a in L}) == len(L) and len(C) < len(B)\nassert ok(by_start, lambda t: t[0]), 'not a counterexample for the earliest start'" },
      { name: "by_length", check: "def ok(L, key):\n    def fits(a, C): return all(a[1] <= c[0] or c[1] <= a[0] for c in C)\n    C = []\n    for a in sorted(L, key=key):\n        if fits(a, C): C.append(a)\n    B = []\n    for a in sorted(L, key=lambda t: t[1]):\n        if not B or a[0] >= B[-1][1]: B.append(a)\n    return 0 < len(L) <= 6 and len({key(a) for a in L}) == len(L) and len(C) < len(B)\nassert ok(by_length, lambda t: t[1] - t[0]), 'not a counterexample for the shortest show'" },
      { name: "by_last_end", check: "def ok(L, key):\n    def fits(a, C): return all(a[1] <= c[0] or c[1] <= a[0] for c in C)\n    C = []\n    for a in sorted(L, key=key):\n        if fits(a, C): C.append(a)\n    B = []\n    for a in sorted(L, key=lambda t: t[1]):\n        if not B or a[0] >= B[-1][1]: B.append(a)\n    return 0 < len(L) <= 6 and len({key(a) for a in L}) == len(L) and len(C) < len(B)\nassert ok(by_last_end, lambda t: -t[1]), 'not a counterexample for the latest end'" }] },
  { id: "n26-3", title: "Smallest maximum delay", lvl: 2, lesson: "l26",
    task: ["One machine does n activities, one after another, without breaks, starting at time 0. Activity i is a tuple `(duration, deadline)`. If it ends at time e, its delay is `max(0, e - deadline)`.", "Write `min_max_delay(activities)` that returns the smallest possible value of the **largest** delay, choosing the best order. For an empty list return 0."],
    starter: String.raw`def min_max_delay(activities):
    # your code
    pass
`,
    solution: String.raw`def deadline(activity):
    return activity[1]

def min_max_delay(activities):
    time = 0
    worst = 0
    for duration, limit in sorted(activities, key=deadline):
        time += duration
        worst = max(worst, time - limit)
    return worst
`,
    hints: ["Which activity is the most urgent one?", "Sort by deadline. The duration does not matter for the order."],
    explain: ["Exchange argument: suppose activity i stands right before j, but i has the later deadline. Swap them. j ends earlier. i now ends when j used to end, and i has the later deadline, so its delay is at most the old delay of j. The maximum does not grow.", "Repeat the swaps until the order is by deadline.", "Sorting by duration fails: (1, 100) and (10, 10) should be done in the order (10, 10), (1, 100).", "Cost: `O(n log n)`."],
    tests: [{ name: "small", call: "min_max_delay([(3, 4), (2, 3), (4, 6)])", value: "3" }, { name: "not by duration", call: "min_max_delay([(1, 100), (10, 10)])", value: "0" }, { name: "empty", call: "min_max_delay([])", value: "0" }, { name: "all late", call: "min_max_delay([(5, 1), (5, 2)])", value: "8" }] },
  { id: "n26-4", title: "Cars and fuel cans", lvl: 2, lesson: "l26",
    task: ["Based on the exam of January 2025. There are n cars and m fuel cans. Car i needs at least `need[i]` litres to arrive, and can j has `cans[j]` litres. A car can get at most one can, and a can goes to at most one car.", "Write `distribute(need, cans)` that returns a list `r` of length n: `r[i]` is the number of the can given to car i (cans are numbered from 1), or 0 if the car gets none. The number of cars that arrive must be maximum. Any optimal solution is accepted.", "Aim for `O(n log n + m log m)`."],
    starter: String.raw`def distribute(need, cans):
    result = [0] * len(need)
    # your code
    return result
`,
    solution: String.raw`def distribute(need, cans):
    result = [0] * len(need)
    cars = sorted([(need[i], i) for i in range(len(need))])
    sorted_cans = sorted([(cans[j], j) for j in range(len(cans))])
    c = 0
    for litres, j in sorted_cans:
        if c < len(cars) and cars[c][0] <= litres:
            result[cars[c][1]] = j + 1
            c += 1
    return result
`,
    hints: ["Sort both lists, but keep the original positions in tuples.", "Go through the cans from small to large. If the can is enough for the car that needs least, use it. If not, it is useless for everybody."],
    explain: ["If the smallest can is too small for the least demanding car, no car can use it. Otherwise giving it to that car is safe.", "Exchange argument: let c be the least demanding car and k the smallest can that is enough for it. Take an optimal solution. If c has another can y, then y is at least as large as k, so c and the user of k (if any) can swap cans. If c has no can, give it k. If another car had k, that car loses it, but c gains one. The number of cars never drops.", "Two sorts and one pass: `O(n log n + m log m)`."],
    tests: [
      { name: "exam example", check: "need = [20, 15, 10, 82, 30, 58, 70, 15]; cans = [10, 5, 40, 17, 90, 25]; r = distribute(need, cans); used = [x for x in r if x]; assert len(r) == 8 and len(used) == len(set(used)), 'a can is used twice'; assert all(cans[r[i] - 1] >= need[i] for i in range(8) if r[i]), 'a can is too small'; assert len(used) == 5, 'expected 5 cars, got ' + str(len(used))" },
      { name: "nobody arrives", call: "distribute([10, 20], [5, 9, 1])", value: "[0, 0]" },
      { name: "more cans than cars", check: "r = distribute([3], [1, 2, 3, 4]); assert r in ([3], [4]), r" },
      { name: "no cans", call: "distribute([1, 2], [])", value: "[0, 0]" }] },
  { id: "s5-9", title: "Polynomial with the largest value", lvl: 3, lesson: "l26", src: "Seminar 5 · proposed problem 4", doc: "s5", p: 13,
    task: ["You have a list `A` of `n + 1` numbers and a number `x0`. Use all numbers of `A` as the coefficients of a polynomial of degree at most n, so that its value at `x0` is maximum.", "Write `max_polynomial(A, x0)` that returns the list of coefficients `[a0, a1, ..., an]`, where `ak` multiplies `x^k`. If several arrangements give the maximum, any of them is accepted.", "`x0` can also be negative, or between 0 and 1. As a simplification, the leading coefficient may be 0."],
    starter: String.raw`def max_polynomial(A, x0):
    # your code
    pass
`,
    solution: String.raw`def max_polynomial(A, x0):
    powers = []
    for k in range(len(A)):
        powers.append((x0 ** k, k))
    powers.sort()
    coefficients = [0] * len(A)
    values = sorted(A)
    for i in range(len(A)):
        k = powers[i][1]
        coefficients[k] = values[i]
    return coefficients
`,
    hints: ["The value is a sum of products `ak * x0**k`. The powers are fixed numbers.", "Pair the largest coefficient with the largest power, the second largest with the second largest, and so on.", "For x0 = -2 the powers are 1, -2, 4, -8. Their order is not the order of the exponents."],
    explain: ["Exchange argument: if a ≤ b and p ≤ q, then `a·p + b·q ≥ a·q + b·p`, because the difference is `(b - a)(q - p) ≥ 0`. So any pair in the wrong order can be swapped without loss.", "For x0 > 1 this means the largest coefficient goes to the largest exponent, as in the example of the seminar.", "The seminar asks for degree exactly n. If the rule puts 0 on x^n, that condition needs a separate discussion. Cost: `O(n log n)`."],
    tests: [
      { name: "example", call: "max_polynomial([2, -1, 7, 3], 2)", value: "[-1, 2, 3, 7]" },
      { name: "negative x0", check: "from itertools import permutations\nA = [2, -1, 7, 3]\nval = lambda c, x: sum(c[k] * x ** k for k in range(len(c)))\nr = max_polynomial(A, -2)\nassert sorted(r) == sorted(A), 'use every number once'\nassert val(r, -2) == max(val(p, -2) for p in permutations(A)), 'not the maximum'" },
      { name: "x0 between 0 and 1", check: "from itertools import permutations\nA = [4, 1, 9]\nval = lambda c, x: sum(c[k] * x ** k for k in range(len(c)))\nr = max_polynomial(A, 0.5)\nassert sorted(r) == sorted(A)\nassert val(r, 0.5) == max(val(p, 0.5) for p in permutations(A)), 'not the maximum'" },
      { name: "one number", call: "max_polynomial([5], 3)", value: "[5]" }] },
  { id: "lab10-1b", title: "Tower of cubes with equal sides", lvl: 3, lesson: "l26", src: "Lab 10 · problem 1b",
    task: ["In lab 10, problem 1, what happens if sides can be equal? Here a cube may stand only on a **strictly larger** cube of a different colour.", "Write `tower_height(cubes)`, where `cubes` is a list of tuples `(side, colour)`, that returns the largest possible sum of sides. The simple rule from part a) is no longer correct."],
    starter: String.raw`def tower_height(cubes):
    # your code
    pass
`,
    solution: String.raw`def tower_height(cubes):
    groups = {}
    for side, colour in cubes:
        if side not in groups:
            groups[side] = set()
        groups[side].add(colour)

    height = 0
    tops = set()
    for side in sorted(groups, reverse=True):
        usable = set()
        for colour in groups[side]:
            if height == 0 or len(tops) > 1 or colour not in tops:
                usable.add(colour)
        if usable:
            height += side
            tops = usable
    return height
`,
    hints: ["Counterexample for the simple rule: (10, 2), (10, 1), (5, 1). Which cube of side 10 should be the base?", "Do not decide at once. Remember the **set** of colours that can be on top of a tower of maximum height.", "Process all cubes with the same side together. At most one of them can be used."],
    explain: ["A cube of colour c can be placed if some best tower ends in a different colour. That is true if the set has two or more colours, or its only colour is not c.", "A tower that is not one of the highest has lost at least one whole side, and that side is larger than any side still to come. It could catch up only by one more cube, never overtake.", "Sorting the distinct sides and one pass: `O(n log n)`. It was checked against a brute-force search on random small inputs."],
    tests: [{ name: "counterexample", call: "tower_height([(10, 2), (10, 1), (5, 1)])", value: "15" }, { name: "distinct sides", call: "tower_height([(5, 1), (10, 1), (9, 1), (8, 2)])", value: "23" }, { name: "all the same", call: "tower_height([(4, 1), (4, 2), (4, 3)])", value: "4" }, { name: "empty", call: "tower_height([])", value: "0" }, { name: "skip a group", call: "tower_height([(9, 1), (7, 1), (5, 1), (5, 2), (3, 2), (3, 1)])", value: "17" }] },
  { id: "lab10-6a", title: "The left or right game", lvl: 2, lesson: "l26", src: "Lab 10 · problem 6a",
    task: ["A row has an even number of positive integers. Two players take turns; each takes the number from the left end or from the right end. Player 1 starts.", "Player 1 uses the **parity strategy**: compute the sum of the numbers on even positions (0, 2, 4, ...) and on odd positions. Choose the larger sum (even positions if they are equal) and always take the end whose original position has that parity.", "Write `play(a, moves2)`, where `moves2` is a string with the moves of player 2, for example `'LR'` (one letter for each turn). Return the tuple `(sum1, sum2, moves1)`, where `moves1` is the string with the moves of player 1."],
    starter: String.raw`def play(a, moves2):
    # your code
    pass
`,
    solution: String.raw`def play(a, moves2):
    parity = 0
    if sum(a[1::2]) > sum(a[0::2]):
        parity = 1
    left = 0
    right = len(a) - 1
    sum1 = sum2 = 0
    moves1 = ""
    for move in moves2:
        if left % 2 == parity:
            sum1 += a[left]
            left += 1
            moves1 += "L"
        else:
            sum1 += a[right]
            right -= 1
            moves1 += "R"
        if move == "L":
            sum2 += a[left]
            left += 1
        else:
            sum2 += a[right]
            right -= 1
    return sum1, sum2, moves1
`,
    hints: ["When player 1 moves, the number of remaining values is even, so the two ends have different parities.", "Keep two indices, `left` and `right`, into the original list."],
    explain: ["After player 1 takes an end, both remaining ends have the other parity. Player 2 can never take a number that player 1 wants.", "So player 1 gets the larger of the two sums, whatever player 2 does. That is at least half of the total: at least a draw.", "Cost: `O(n)`."],
    tests: [{ name: "example, L then last", call: "play([2, 1, 4, 3], 'LL')", value: "(6, 4, 'LL')" }, { name: "example, R", call: "play([2, 1, 4, 3], 'RL')", value: "(6, 4, 'LR')" }, { name: "two numbers", call: "play([1, 9], 'L')", value: "(9, 1, 'R')" }, { name: "any opponent", check: "from itertools import product\na = [3, 9, 1, 2, 7, 7]\nfor m in product('LR', repeat=3):\n    s1, s2, _ = play(a, ''.join(m))\n    assert s1 == 18 and s2 == 11, (m, s1, s2)" }] },
  { id: "lab10-6b", title: "Can player 1 do better?", lvl: 3, lesson: "l26", src: "Lab 10 · problem 6b",
    task: ["Same game. If the parity strategy gives a draw, could player 1 be sure of a strictly larger sum with another strategy? Let a program answer.", "Write `best_guaranteed(a)` that returns the largest sum player 1 can be sure of when player 2 plays perfectly. The list has an even length of at most 60.", "Think recursively: when it is your turn on `a[i..j]`, you take one end, and the opponent then plays in the best way on what is left."],
    starter: String.raw`def best_guaranteed(a):
    # your code
    pass
`,
    solution: String.raw`def best_guaranteed(a):
    memo = {}

    def best(i, j):
        # the largest sum the player to move can get from a[i..j]
        if i > j:
            return 0
        if (i, j) not in memo:
            total = sum(a[i:j + 1])
            other = min(best(i + 1, j), best(i, j - 1))
            memo[(i, j)] = total - other
        return memo[(i, j)]

    return best(0, len(a) - 1)
`,
    hints: ["You get the total of the segment minus what the opponent gets from the rest.", "So leave the opponent the segment that is worse for them.", "The same segments appear many times. Save the results in a dictionary."],
    explain: ["It depends on the list. For [3, 2, 3, 4] both parity sums are 6, but player 1 can be sure of 7. For [5, 1, 1, 5] nobody can force more than 6.", "There are `O(n²)` segments, and this version spends up to `O(n)` on `sum`, so `O(n³)`. Prefix sums reduce it to `O(n²)`.", "This is Dynamic Programming, not Greedy: we try both choices. Taking the larger end is a losing rule for [1, 2, 9, 3]."],
    tests: [{ name: "better than a draw", call: "best_guaranteed([3, 2, 3, 4])", value: "7" }, { name: "only a draw", call: "best_guaranteed([5, 1, 1, 5])", value: "6" }, { name: "lab example", call: "best_guaranteed([2, 1, 4, 3])", value: "6" }, { name: "40 numbers", check: "a = [(i * 37) % 11 + 1 for i in range(40)]; r = best_guaranteed(a); assert r >= max(sum(a[0::2]), sum(a[1::2])), r" }] },
]);

window.PY_EX = window.PY_EX.concat([
  // ---------- l27 Heaps and priority queues ----------
  { id: "n27-1", title: "The k smallest values", lvl: 1, lesson: "l27",
    task: ["Write `k_smallest(L, k)` that returns a list with the k smallest values of `L`, in increasing order (`0 <= k <= len(L)`).", "Use `heapq.heapify` and `heapq.heappop`. Do not sort, and do not change the list you receive."],
    starter: String.raw`import heapq

def k_smallest(L, k):
    # your code
    pass
`,
    solution: String.raw`import heapq

def k_smallest(L, k):
    heap = list(L)
    heapq.heapify(heap)
    result = []
    for i in range(k):
        result.append(heapq.heappop(heap))
    return result
`,
    hints: ["Copy the list first: `heapify` changes the list it gets.", "Every `heappop` gives the next smallest value."],
    explain: ["`heapify` is `O(n)` and each pop is `O(log n)`: `O(n + k log n)` in total. For a small k this beats sorting.", "The library has this ready: `heapq.nsmallest(k, L)`."],
    tests: [{ name: "small", call: "k_smallest([7, 2, 9, 4, 2], 3)", value: "[2, 2, 4]" }, { name: "k = 0", call: "k_smallest([1, 2], 0)", value: "[]" }, { name: "all", call: "k_smallest([3, 1, 2], 3)", value: "[1, 2, 3]" }, { name: "the input stays the same", check: "L = [5, 4, 3]; k_smallest(L, 2); assert L == [5, 4, 3], 'you changed the list'" }] },
  { id: "n27-2", title: "The emergency room", lvl: 2, lesson: "l27", src: "Lab 10 · heaps notebook",
    task: ["Read commands from the keyboard until the line `stop`.", "- `add severity name`: a patient arrives; severity 1 is the most serious (an integer), and the name is one word", "- `treat`: print the name of the most serious patient and remove them; if nobody is waiting, print `nobody`", "For equal severity, the patient who arrived first is treated first."],
    stdin: "add 4 Anna\nadd 1 Mike\nadd 4 Bob\ntreat\ntreat\ntreat\ntreat\nstop\n",
    starter: String.raw`import heapq

room = []
line = input()
while line != "stop":
    # your code
    line = input()
`,
    solution: String.raw`import heapq

room = []
arrival = 0
line = input()
while line != "stop":
    parts = line.split()
    if parts[0] == "add":
        heapq.heappush(room, (int(parts[1]), arrival, parts[2]))
        arrival += 1
    elif room:
        severity, order, name = heapq.heappop(room)
        print(name)
    else:
        print("nobody")
    line = input()
`,
    hints: ["Use tuples in the heap. Python compares them from left to right.", "Put a counter after the severity, so that ties follow the order of arrival and not the alphabet."],
    explain: ["The tuple is `(severity, arrival, name)`. The counter makes every tuple unique, so names are never compared.", "Each command costs `O(log n)`. With `min` and `remove` on a list each `treat` would be `O(n)`."],
    tests: [{ name: "example", stdin: "add 4 Anna\nadd 1 Mike\nadd 4 Bob\ntreat\ntreat\ntreat\ntreat\nstop\n", stdout: "Mike\nAnna\nBob\nnobody" }, { name: "arrival order, not alphabet", stdin: "add 2 Zoe\nadd 2 Adam\ntreat\ntreat\nstop\n", stdout: "Zoe\nAdam" }, { name: "severity as a number", stdin: "add 10 A\nadd 9 B\ntreat\nstop\n", stdout: "B" }, { name: "nothing", stdin: "stop\n", stdout: "" }] },
  { id: "s6-1a", title: "Merge two sorted lists", lvl: 1, lesson: "l27", src: "Seminar 6 · problem 1, function merge", doc: "s6", p: 2,
    task: ["Write `merge(a, b)` for two lists sorted in increasing order. Return a new sorted list with all their elements, in `O(len(a) + len(b))`.", "Do not call `sort` or `sorted`."],
    starter: String.raw`def merge(a, b):
    # your code
    pass
`,
    solution: String.raw`def merge(a, b):
    i = j = 0
    result = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result
`,
    hints: ["Keep one index in each list and always copy the smaller of the two current elements.", "When one list is finished, copy the rest of the other."],
    explain: ["Every step copies one element, so the cost is the total length.", "Avoid `a.pop(0)`: it moves all remaining elements and makes the function quadratic."],
    tests: [{ name: "small", call: "merge([1, 4, 9], [2, 3, 10])", value: "[1, 2, 3, 4, 9, 10]" }, { name: "one empty", call: "merge([], [1, 2])", value: "[1, 2]" }, { name: "equal values", call: "merge([1, 1], [1])", value: "[1, 1, 1]" }, { name: "long", check: "a = list(range(0, 60000, 2)); b = list(range(1, 60000, 2)); assert merge(a, b) == list(range(60000))" }] },
  { id: "s6-1b", title: "Merge n sorted sequences", lvl: 2, lesson: "l27", src: "Seminar 6 · problem 1", doc: "s6", p: 3,
    task: ["Each line of `sequences.txt` contains a non-empty sequence of integers sorted in increasing order. There is at least one line.", "Merge all sequences with the smallest total number of operations, where merging lengths p and q costs p + q. Always merge the two shortest ones.", "Print the minimum total cost on the first line and the final sequence on the second line, with spaces."],
    files: { "sequences.txt": "1 5 9\n2 3\n4\n0 6 7 8\n" },
    starter: String.raw`import heapq

heap = []
with open("sequences.txt") as f:
    for line in f:
        seq = [int(x) for x in line.split()]
        heapq.heappush(heap, (len(seq), seq))
# your code
`,
    solution: String.raw`import heapq

def merge(a, b):
    i = j = 0
    result = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result

heap = []
with open("sequences.txt") as f:
    for line in f:
        seq = [int(x) for x in line.split()]
        heapq.heappush(heap, (len(seq), seq))

total = 0
while len(heap) > 1:
    p, a = heapq.heappop(heap)
    q, b = heapq.heappop(heap)
    total += p + q
    heapq.heappush(heap, (p + q, merge(a, b)))

print(total)
print(*heap[0][1])
`,
    hints: ["Repeat while the heap has more than one element.", "Pop two, merge, add the cost, push the result."],
    explain: ["Lengths 3, 2, 1, 4: 1+2=3, 3+3=6, 4+6=10. Total 19.", "The seminar uses `queue.PriorityQueue`. `heapq` works the same way on a list and is faster.", "If N is the total length, all merges together cost at most `O(N log n)`."],
    tests: [{ name: "example", files: { "sequences.txt": "1 5 9\n2 3\n4\n0 6 7 8\n" }, stdout: "19\n0 1 2 3 4 5 6 7 8 9" }, { name: "single sequence", files: { "sequences.txt": "3 4\n" }, stdout: "0\n3 4" }, { name: "two sequences", files: { "sequences.txt": "5 5\n1 5 7\n" }, stdout: "5\n1 5 5 5 7" }] },
  { id: "lab10-8", title: "Optimal merging: only the cost", lvl: 1, lesson: "l27", src: "Lab 10 · problem 8",
    task: ["You get the lengths of n sorted sequences. Merging lengths A and B costs A + B. Write `merge_cost(lengths)` that returns the smallest total cost of merging all of them into one, in `O(n log n)`.", "For zero or one sequence the cost is 0. Do not change the list you receive."],
    starter: String.raw`import heapq

def merge_cost(lengths):
    # your code
    pass
`,
    solution: String.raw`import heapq

def merge_cost(lengths):
    heap = list(lengths)
    heapq.heapify(heap)
    total = 0
    while len(heap) > 1:
        a = heapq.heappop(heap)
        b = heapq.heappop(heap)
        total += a + b
        heapq.heappush(heap, a + b)
    return total
`,
    hints: ["Always merge the two shortest sequences.", "The new sequence goes back into the heap."],
    explain: ["n - 1 merges, each with two pops and one push: `O(n log n)`.", "A length is paid once for every merge it takes part in. The shortest ones should be paid most often, so they are merged first.", "Huffman codes use exactly the same algorithm."],
    tests: [{ name: "lab example", call: "merge_cost([20, 30, 20, 35])", value: "210" }, { name: "seminar example", call: "merge_cost([30, 20, 10, 25])", value: "170" }, { name: "one", call: "merge_cost([8])", value: "0" }, { name: "none", call: "merge_cost([])", value: "0" }] },
  { id: "s6-2", title: "Projects in O(n log n)", lvl: 3, lesson: "l27", src: "Seminar 6 · problem 2", doc: "s6", p: 4,
    task: ["Write `schedule(projects)`, where `projects` is a list of tuples `(name, deadline, profit)`. Each project takes one day, and deadlines are at least 1.", "Return the tuple `(total, days)`: the maximum total profit and a dictionary `{day: name}` for the days that are used.", "Use the method with a heap: replace deadlines larger than n with n, go through the days from n down to 1, and on each day take the most profitable project still available. In the tests the profits are distinct."],
    starter: String.raw`import heapq

def schedule(projects):
    # your code
    pass
`,
    solution: String.raw`import heapq

def schedule(projects):
    n = len(projects)
    by_day = {}
    for name, deadline, profit in projects:
        d = min(deadline, n)
        if d not in by_day:
            by_day[d] = []
        by_day[d].append((-profit, name))

    heap = []
    total = 0
    days = {}
    for day in range(n, 0, -1):
        for item in by_day.get(day, []):
            heapq.heappush(heap, item)
        if heap:
            minus_profit, name = heapq.heappop(heap)
            total += -minus_profit
            days[day] = name
    return total, days
`,
    hints: ["On day d, every project with deadline d or later may be done.", "Store `-profit` so that the smallest value in the heap is the most profitable project."],
    explain: ["Each project is pushed once and popped at most once: `O(n log n)`.", "Grouping projects by day in a dictionary replaces the sorting from the seminar.", "Replacing large deadlines by n is safe: n projects never need more than n days."],
    tests: [{ name: "example", call: "schedule([('BlackFace', 2, 800), ('Test2Test', 5, 700), ('Java4All', 1, 150), ('BestJob', 2, 900), ('NiceTry', 1, 850), ('JustDoIt', 3, 1000), ('FileSeeker', 3, 950)])", value: "(3550, {5: 'Test2Test', 3: 'JustDoIt', 2: 'FileSeeker', 1: 'BestJob'})" }, { name: "huge deadlines", call: "schedule([('A', 1000000000, 5), ('B', 1000000000, 9)])", value: "(14, {2: 'B', 1: 'A'})" }, { name: "same deadline", call: "schedule([('A', 1, 5), ('B', 1, 9)])", value: "(9, {1: 'B'})" }, { name: "none", call: "schedule([])", value: "(0, {})" }] },
  { id: "s6-5", title: "Shows with a priority queue", lvl: 1, lesson: "l27", src: "Seminar 6 · proposed problem 1", doc: "s6", p: 9,
    task: ["Solve the problem 'most shows in one hall' with `queue.PriorityQueue` instead of sorting.", "Write `count_shows(shows)` that returns the maximum number of shows that do not overlap. A show is `(start, end)` and may start when another ends."],
    starter: String.raw`import queue

def count_shows(shows):
    pq = queue.PriorityQueue()
    # your code
`,
    solution: String.raw`import queue

def count_shows(shows):
    pq = queue.PriorityQueue()
    for start, end in shows:
        pq.put((end, start))
    count = 0
    last_end = None
    while not pq.empty():
        end, start = pq.get()
        if last_end is None or start >= last_end:
            count += 1
            last_end = end
    return count
`,
    hints: ["The queue orders tuples by the first item. What should come first in the tuple?", "Always test `empty()` before `get()`. A `get()` on an empty queue waits forever."],
    explain: ["n insertions and n extractions of `O(log n)`: `O(n log n)`, the same as sorting.", "Taking everything out of a heap one by one is a sorting method: heapsort."],
    tests: [{ name: "small", call: "count_shows([(10, 12), (9, 13), (12, 14), (13, 15)])", value: "2" }, { name: "a long early show", call: "count_shows([(1, 10), (2, 3), (4, 5)])", value: "2" }, { name: "none", call: "count_shows([])", value: "0" }, { name: "one after another", call: "count_shows([(i, i + 1) for i in range(100)])", value: "100" }] },
  { id: "lab10-7", title: "Activities with deadlines", lvl: 2, lesson: "l27", src: "Lab 10 · problem 7",
    task: ["There are n activities of duration 1. The file `date.in` has n on the first line, then n lines `p t`: the profit and the deadline of activity i (`1 <= t <= n`, i counted from 1).", "Choose activities and an order so that each chosen one ends by its deadline (the k-th activity ends at time k) and the total profit is maximum. Aim for `O(n log n)`.", "Write to `date.out` the total profit, then on the second line the numbers of the chosen activities in the order of execution. Any optimal order is accepted."],
    files: { "date.in": "4\n4 3\n1 1\n2 1\n5 3\n" },
    starter: String.raw`import heapq

jobs = []
with open("date.in") as f:
    n = int(f.readline())
    for i in range(1, n + 1):
        p, t = f.readline().split()
        jobs.append((int(t), int(p), i))
# your code
`,
    solution: String.raw`import heapq

jobs = []
with open("date.in") as f:
    n = int(f.readline())
    for i in range(1, n + 1):
        p, t = f.readline().split()
        jobs.append((int(t), int(p), i))

jobs.sort()
heap = []
for t, p, i in jobs:
    heapq.heappush(heap, (p, i, t))
    if len(heap) > t:
        heapq.heappop(heap)

total = 0
chosen = []
for p, i, t in heap:
    total += p
    chosen.append((t, i))
chosen.sort()

with open("date.out", "w") as g:
    g.write(str(total) + "\n")
    g.write(" ".join([str(i) for t, i in chosen]) + "\n")
`,
    hints: ["Sort by deadline and keep the chosen activities in a min-heap by profit.", "Among the activities with deadline at most t, at most t can be done. If there are more, throw away the least profitable one."],
    explain: ["After an activity with deadline t is processed, the heap has at most t activities. So, in order of deadlines, the k-th chosen activity has a deadline of at least k, and the schedule is valid.", "Each activity is pushed once and popped at most once: `O(n log n)`.", "Here the heap removes the worst choice. In seminar 6 it takes out the best one. Both give the same profit."],
    tests: [
      { name: "example", files: { "date.in": "4\n4 3\n1 1\n2 1\n5 3\n" }, check: "J = {1: (4, 3), 2: (1, 1), 3: (2, 1), 4: (5, 3)}\nr = files['date.out'].split()\norder = [int(x) for x in r[1:]]\nassert int(r[0]) == 11, 'the profit should be 11'\nassert len(set(order)) == len(order) and sum(J[i][0] for i in order) == 11, 'the activities do not give this profit'\nassert all(J[i][1] >= k for k, i in enumerate(order, 1)), 'a deadline is missed'" },
      { name: "all have deadline 1", files: { "date.in": "3\n5 1\n9 1\n7 1\n" }, outFiles: { "date.out": "9\n2\n" } },
      { name: "everything fits", files: { "date.in": "3\n5 1\n9 2\n7 3\n" }, outFiles: { "date.out": "21\n1 2 3\n" } }] },
  { id: "lab10-9", title: "Minimum number of rooms", lvl: 2, lesson: "l27", src: "Lab 10 · problem 9",
    task: ["You have n **closed** intervals `[s, f]`. Intervals that overlap, or even touch at one point, cannot share a room.", "The file `date.in` has n on the first line, then n lines `s f`. Write to `date.out` the minimum number of rooms on the first line, then one line for each room with its intervals in increasing order, for example `[10, 14] [17, 18]`.", "Follow this method: sort the intervals, and give each one the room that becomes free first if it is free, otherwise open a new room at the end of the list."],
    files: { "date.in": "3\n10 14\n12 16\n17 18\n" },
    starter: String.raw`import heapq

intervals = []
with open("date.in") as f:
    n = int(f.readline())
    for i in range(n):
        s, e = f.readline().split()
        intervals.append((int(s), int(e)))
# your code
`,
    solution: String.raw`import heapq

intervals = []
with open("date.in") as f:
    n = int(f.readline())
    for i in range(n):
        s, e = f.readline().split()
        intervals.append((int(s), int(e)))

intervals.sort()
heap = []
rooms = []
for s, e in intervals:
    if heap and heap[0][0] < s:
        end, r = heapq.heappop(heap)
    else:
        r = len(rooms)
        rooms.append([])
    rooms[r].append((s, e))
    heapq.heappush(heap, (e, r))

with open("date.out", "w") as g:
    g.write(str(len(rooms)) + "\n")
    for room in rooms:
        g.write(" ".join([f"[{s}, {e}]" for s, e in room]) + "\n")
`,
    hints: ["Put `(end, room number)` in a min-heap: the top is the room that becomes free first.", "The intervals are closed, so the room is free only if its end is **strictly** less than s."],
    explain: ["A new room is opened only when every existing room is busy at time s. Then there are that many intervals that contain s, so no solution can use fewer rooms.", "Cost: `O(n log n)`.", "For half-open intervals `[s, f)`, such as shows, the test would be `heap[0][0] <= s`."],
    tests: [
      { name: "example", files: { "date.in": "3\n10 14\n12 16\n17 18\n" }, outFiles: { "date.out": "2\n[10, 14] [17, 18]\n[12, 16]\n" } },
      { name: "touching", files: { "date.in": "2\n1 2\n2 3\n" }, outFiles: { "date.out": "2\n[1, 2]\n[2, 3]\n" } },
      { name: "one room", files: { "date.in": "3\n5 6\n1 2\n3 4\n" }, outFiles: { "date.out": "1\n[1, 2] [3, 4] [5, 6]\n" } }] },
  { id: "lab10-12", title: "No two equal neighbours", lvl: 3, lesson: "l27", src: "Lab 10 · problem 12",
    task: ["Write `reorganize(s)` that rearranges the letters of the non-empty string `s` so that no two neighbouring letters are equal. Return any such string, or the empty string if this is impossible.", "Greedy idea: always place the most frequent remaining letter that differs from the last one placed. Use a heap."],
    starter: String.raw`import heapq

def reorganize(s):
    # your code
    pass
`,
    solution: String.raw`import heapq

def reorganize(s):
    count = {}
    for c in s:
        count[c] = count.get(c, 0) + 1
    if max(count.values()) > (len(s) + 1) // 2:
        return ""

    heap = [(-count[c], c) for c in count]
    heapq.heapify(heap)
    result = ""
    waiting = None
    while heap:
        minus, c = heapq.heappop(heap)
        result += c
        if waiting is not None:
            heapq.heappush(heap, waiting)
            waiting = None
        if minus + 1 < 0:
            waiting = (minus + 1, c)
    return result
`,
    hints: ["When is it impossible? A letter can take at most every second place: `(n + 1) // 2` places.", "After placing a letter, keep it out of the heap for one step."],
    explain: ["The most frequent letter is the hardest to place, so it is used as early as possible.", "The counts are stored with a minus sign, because `heapq` gives the smallest value. Adding 1 to a negative count means one letter was used.", "There are n steps with `O(log k)` heap work, where k is the number of distinct letters."],
    tests: [
      { name: "aab", call: "reorganize('aab')", value: "'aba'" }, { name: "impossible", call: "reorganize('aaab')", value: "''" },
      { name: "longer", check: "for s in ['aabbcc', 'vvvlo', 'aaabbbccd', 'z', 'aaaabbbc']:\n    r = reorganize(s)\n    assert sorted(r) == sorted(s), 'wrong letters for ' + s + ': ' + r\n    assert all(r[i] != r[i + 1] for i in range(len(r) - 1)), 'equal neighbours in ' + r" },
      { name: "two equal letters", call: "reorganize('zz')", value: "''" }] },
  { id: "n27-3", title: "Running median", lvl: 3, lesson: "l27",
    task: ["Numbers arrive one by one. After each one, we want the **lower median** of all numbers so far: the element at position `(k - 1) // 2` in the sorted list of the k numbers.", "Write `running_medians(L)` that returns the list of these medians. Aim for `O(n log n)` with two heaps: one for the smaller half, one for the larger half."],
    starter: String.raw`import heapq

def running_medians(L):
    small = []   # the smaller half, stored with minus signs
    large = []   # the larger half
    result = []
    # your code
    return result
`,
    solution: String.raw`import heapq

def running_medians(L):
    small = []
    large = []
    result = []
    for x in L:
        if small and x > -small[0]:
            heapq.heappush(large, x)
        else:
            heapq.heappush(small, -x)
        if len(small) > len(large) + 1:
            heapq.heappush(large, -heapq.heappop(small))
        elif len(large) > len(small):
            heapq.heappush(small, -heapq.heappop(large))
        result.append(-small[0])
    return result
`,
    hints: ["Keep `small` equal to `large` in size, or one element longer. Then the median is the largest element of `small`.", "A max-heap is a min-heap of negative values."],
    explain: ["After each insertion at most one element moves between the heaps. Each step is `O(log n)`.", "Sorting after every number would cost `O(n² log n)` in the general case."],
    tests: [{ name: "small", call: "running_medians([5, 2, 8, 1, 9])", value: "[5, 2, 5, 2, 5]" }, { name: "empty", call: "running_medians([])", value: "[]" }, { name: "equal values", call: "running_medians([4, 4, 4])", value: "[4, 4, 4]" }, { name: "against sorting", check: "a = [(i * 7919) % 101 for i in range(200)]; assert running_medians(a) == [sorted(a[:k])[(k - 1) // 2] for k in range(1, 201)]" }] },

  // ---------- l28 Binary search ----------
  { id: "n28-1", title: "Binary search", lvl: 1, lesson: "l28", src: "Program efficiency · slide 21", doc: "eff", p: 21,
    task: ["Write `binary_search(L, x)` for a list sorted in increasing order, with distinct values. Return the position of `x`, or -1 if it is missing.", "Do not use `in`, `index` or slices. The cost must be `O(log n)`."],
    starter: String.raw`def binary_search(L, x):
    # your code
    pass
`,
    solution: String.raw`def binary_search(L, x):
    low = 0
    high = len(L) - 1
    while low <= high:
        mid = (low + high) // 2
        if L[mid] == x:
            return mid
        if L[mid] < x:
            low = mid + 1
        else:
            high = mid - 1
    return -1
`,
    hints: ["Keep the limits of the part where x can still be.", "Use `low <= high`, and never keep `mid` in the next part."],
    explain: ["Each step halves the part that is left: `T(n) = T(n/2) + O(1)`, so `O(log n)`.", "The last test uses a `range` object with a billion elements. It is not a real list, but it supports `len` and indexing in `O(1)`."],
    tests: [{ name: "found", call: "binary_search([1, 3, 5, 7, 9, 11], 9)", value: "4" }, { name: "missing", call: "binary_search([1, 3, 5], 4)", value: "-1" }, { name: "empty", call: "binary_search([], 1)", value: "-1" }, { name: "both ends", call: "(binary_search([2, 4], 2), binary_search([2, 4], 4))", value: "(0, 1)" }, { name: "a billion elements", call: "binary_search(range(10 ** 9), 123456789)", value: "123456789" }] },
  { id: "s6-3", title: "The first 1", lvl: 1, lesson: "l28", src: "Seminar 6 · problem 3", doc: "s6", p: 6,
    task: ["The list `lsb` has some values 0 followed by some values 1. Either group may be missing, and the list may be empty.", "Write `position_1(lsb)` that returns the position of the first 1, or -1 if there is none, in `O(log n)`."],
    starter: String.raw`def position_1(lsb):
    # your code
    pass
`,
    solution: String.raw`def position_1(lsb):
    low = 0
    high = len(lsb)
    while low < high:
        mid = (low + high) // 2
        if lsb[mid] == 1:
            high = mid
        else:
            low = mid + 1
    if low == len(lsb):
        return -1
    return low
`,
    hints: ["If the middle is 1, the first 1 is there or further left, so keep the middle.", "If the middle is 0, the first 1 is after it."],
    explain: ["The answer always stays between `low` and `high`. When they meet, it is found.", "`high` starts at `len(lsb)`, which stands for 'there is no 1'. This removes the special cases from the seminar's version.", "`O(log n)`."],
    tests: [{ name: "mixed", call: "position_1([0, 0, 0, 0, 1, 1, 1])", value: "4" }, { name: "only 0", call: "position_1([0, 0, 0])", value: "-1" }, { name: "only 1", call: "position_1([1, 1, 1])", value: "0" }, { name: "empty", call: "position_1([])", value: "-1" }, { name: "every split", check: "assert all(position_1([0] * i + [1] * (9 - i)) == i for i in range(9))" }] },
  { id: "s6-6", title: "First and last position", lvl: 2, lesson: "l28", src: "Seminar 6 · proposed problem 2", doc: "s6", p: 9,
    task: ["Write two functions for a list sorted in increasing order, possibly with repeated values:", "- `first_position(L, x)`: the first position where x appears, or -1", "- `last_position(L, x)`: the last position where x appears, or -1", "Then write `count(L, x)`, the number of occurrences, using these two. Everything must be `O(log n)`."],
    starter: String.raw`def first_position(L, x):
    # your code
    pass

def last_position(L, x):
    # your code
    pass

def count(L, x):
    # your code
    pass
`,
    solution: String.raw`def first_position(L, x):
    low, high = 0, len(L) - 1
    answer = -1
    while low <= high:
        mid = (low + high) // 2
        if L[mid] == x:
            answer = mid
            high = mid - 1
        elif L[mid] < x:
            low = mid + 1
        else:
            high = mid - 1
    return answer

def last_position(L, x):
    low, high = 0, len(L) - 1
    answer = -1
    while low <= high:
        mid = (low + high) // 2
        if L[mid] == x:
            answer = mid
            low = mid + 1
        elif L[mid] < x:
            low = mid + 1
        else:
            high = mid - 1
    return answer

def count(L, x):
    first = first_position(L, x)
    if first == -1:
        return 0
    return last_position(L, x) - first + 1
`,
    hints: ["Start from the usual binary search. When you find x, save the position and continue on one side.", "For the first position continue to the left, for the last one to the right."],
    explain: ["The hint in the seminar says to compute the difference of the two positions. You must add 1: positions 2 to 5 contain 4 elements.", "Finding one position and walking left and right is `O(n)` when all elements are equal."],
    tests: [{ name: "seminar example", call: "count([1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 5], 2)", value: "4" }, { name: "positions", call: "(first_position([1, 1, 2, 2, 2, 2, 4], 2), last_position([1, 1, 2, 2, 2, 2, 4], 2))", value: "(2, 5)" }, { name: "missing", call: "(first_position([1, 3], 2), last_position([1, 3], 2), count([1, 3], 2))", value: "(-1, -1, 0)" }, { name: "all equal", call: "count([7] * 1000, 7)", value: "1000" }, { name: "empty", call: "count([], 1)", value: "0" }] },
  { id: "lab11-2", title: "nr_aparitii", lvl: 2, lesson: "l28", src: "Lab 11 · problem 2",
    task: ["Write `nr_aparitii(lst, x)` ('number of occurrences') that returns how many times x appears in the list `lst`, sorted in increasing order, in `O(log n)`.", "Use the method from the lab: the first position with a value `>= x` and the first position with a value `> x`. The answer is their difference."],
    starter: String.raw`def lower_bound(lst, x):
    # first position p with lst[p] >= x, or len(lst)
    pass

def upper_bound(lst, x):
    # first position p with lst[p] > x, or len(lst)
    pass

def nr_aparitii(lst, x):
    # your code
    pass
`,
    solution: String.raw`def lower_bound(lst, x):
    low, high = 0, len(lst)
    while low < high:
        mid = (low + high) // 2
        if lst[mid] < x:
            low = mid + 1
        else:
            high = mid
    return low

def upper_bound(lst, x):
    low, high = 0, len(lst)
    while low < high:
        mid = (low + high) // 2
        if lst[mid] <= x:
            low = mid + 1
        else:
            high = mid
    return low

def nr_aparitii(lst, x):
    return upper_bound(lst, x) - lower_bound(lst, x)
`,
    hints: ["The two functions differ in a single character.", "If x is missing, both functions return the same position."],
    explain: ["The elements equal to x are exactly on the positions from `lower_bound` up to, but not including, `upper_bound`. So no `+ 1` here.", "The module `bisect` has both functions: `bisect_left` and `bisect_right`.", "Two binary searches are still `O(log n)`."],
    tests: [{ name: "example", call: "nr_aparitii([1, 1, 2, 2, 2, 2, 6, 9, 9, 20], 2)", value: "4" }, { name: "missing", call: "nr_aparitii([1, 1, 1], 3)", value: "0" }, { name: "last one", call: "nr_aparitii([1, 2], 2)", value: "1" }, { name: "all", call: "nr_aparitii([2, 2, 2, 2], 2)", value: "4" }, { name: "bounds", call: "(lower_bound([1, 3, 3, 5], 4), upper_bound([1, 3, 3, 5], 3), lower_bound([], 1))", value: "(3, 3, 0)" }] },
  { id: "lab11-1", title: "The peak of a mountain", lvl: 2, lesson: "l28", src: "Lab 11 · problem 1",
    task: ["A list is a **mountain** if it increases strictly up to a peak, then decreases strictly. The peak may also be the first or the last element.", "The file `date.in` has n on the first line and the n values on the second. Write the peak value to `date.out`. The search itself must be `O(log n)`."],
    files: { "date.in": "5\n4 8 10 11 5\n" },
    starter: String.raw`def peak(a, lo, hi):
    # returns the largest value of a[lo..hi]
    pass

with open("date.in") as f:
    n = int(f.readline())
    a = [int(x) for x in f.readline().split()]
# your code
`,
    solution: String.raw`def peak(a, lo, hi):
    if lo == hi:
        return a[lo]
    mid = (lo + hi) // 2
    if a[mid] < a[mid + 1]:
        return peak(a, mid + 1, hi)
    return peak(a, lo, mid)

with open("date.in") as f:
    n = int(f.readline())
    a = [int(x) for x in f.readline().split()]

with open("date.out", "w") as g:
    g.write(str(peak(a, 0, n - 1)) + "\n")
`,
    hints: ["Compare the middle element with its right neighbour.", "Going up: the peak is to the right. Going down: the peak is at the middle or to the left."],
    explain: ["`T(n) = T(n/2) + O(1)`, so `O(log n)`.", "`mid + 1` always exists, because `lo < hi` means `mid < hi`.", "Pass the limits, not slices. With `peak(a[mid+1:])` the recurrence becomes `T(n/2) + O(n)`, which is `O(n)`."],
    tests: [{ name: "example", files: { "date.in": "5\n4 8 10 11 5\n" }, outFiles: { "date.out": "11\n" } }, { name: "only down", files: { "date.in": "3\n9 4 1\n" }, outFiles: { "date.out": "9\n" } }, { name: "only up", files: { "date.in": "4\n1 2 3 4\n" }, outFiles: { "date.out": "4\n" } }, { name: "one element", files: { "date.in": "1\n7\n" }, outFiles: { "date.out": "7\n" } }] },
  { id: "n28-2", title: "Whole square root", lvl: 2, lesson: "l28",
    task: ["Write `int_sqrt(n)` that returns the largest natural number r with `r * r <= n`, for a natural number n.", "Use binary search on the answer, with integers only. Do not use `math`, `**0.5` or floats."],
    starter: String.raw`def int_sqrt(n):
    # your code
    pass
`,
    solution: String.raw`def int_sqrt(n):
    low = 0
    high = n
    while low < high:
        mid = (low + high + 1) // 2
        if mid * mid <= n:
            low = mid
        else:
            high = mid - 1
    return low
`,
    hints: ["The answers 0, 1, 2, ... are first good (`r * r <= n`), then bad. Find the last good one.", "With `low = mid` you must round the middle up, otherwise the loop never ends when `high = low + 1`."],
    explain: ["The search is over possible answers, not over a list. This works because the condition changes only once, from true to false.", "`O(log n)` steps. For very large n the float `n ** 0.5` is not exact, and this function is."],
    tests: [{ name: "perfect square", call: "int_sqrt(49)", value: "7" }, { name: "between", call: "int_sqrt(50)", value: "7" }, { name: "small values", call: "[int_sqrt(n) for n in range(6)]", value: "[0, 1, 1, 1, 2, 2]" }, { name: "very large", call: "int_sqrt((10 ** 20 + 7) ** 2 - 1)", value: "10 ** 20 + 6" }] },
  { id: "n28-3", title: "The smallest truck", lvl: 3, lesson: "l28",
    task: ["Packages must be delivered in the given order. Every day one truck takes the next packages, as many consecutive ones as fit in its capacity. `weights` is a non-empty list of positive integers, and there are D days (`D ≥ 1`).", "Write `min_capacity(weights, D)` that returns the smallest capacity with which everything is delivered in at most D days."],
    starter: String.raw`def days_needed(weights, capacity):
    # your code
    pass

def min_capacity(weights, D):
    # your code
    pass
`,
    solution: String.raw`def days_needed(weights, capacity):
    days = 1
    load = 0
    for w in weights:
        if load + w > capacity:
            days += 1
            load = 0
        load += w
    return days

def min_capacity(weights, D):
    low = max(weights)
    high = sum(weights)
    while low < high:
        mid = (low + high) // 2
        if days_needed(weights, mid) <= D:
            high = mid
        else:
            low = mid + 1
    return low
`,
    hints: ["For a fixed capacity it is easy to count the days: load greedily.", "If a capacity is enough, every larger one is enough too. So you can use binary search.", "The answer lies between the heaviest package and the total weight."],
    explain: ["This is **searching for the answer**: a yes/no test that changes once, combined with binary search for the point of change.", "Cost: `O(n log S)`, where S is the sum of the weights. Trying each capacity in turn would be `O(n·S)`."],
    tests: [{ name: "example", call: "min_capacity([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5)", value: "15" }, { name: "one day", call: "min_capacity([3, 2, 5], 1)", value: "10" }, { name: "many days", call: "min_capacity([3, 2, 5], 10)", value: "5" }, { name: "large weights", call: "min_capacity([10 ** 12, 10 ** 12, 10 ** 12], 2)", value: "2 * 10 ** 12" }] },
  { id: "s5-6a", title: "Generate a doubly sorted matrix", lvl: 2, lesson: "l28", src: "Seminar 5 · proposed problem 1a", doc: "s5", p: 13,
    task: ["In a **doubly sorted** matrix every row increases strictly from left to right, and every column increases strictly from top to bottom.", "Write `generate(m, n)` that returns such a matrix with m rows and n columns (`m, n ≥ 1`), as a list of lists of random integers. Two calls should normally give different matrices."],
    starter: String.raw`import random

def generate(m, n):
    # your code
    pass
`,
    solution: String.raw`import random

def generate(m, n):
    matrix = []
    for i in range(m):
        row = []
        for j in range(n):
            lowest = 0
            if i > 0:
                lowest = max(lowest, matrix[i - 1][j])
            if j > 0:
                lowest = max(lowest, row[j - 1])
            row.append(lowest + random.randint(1, 10))
        matrix.append(row)
    return matrix
`,
    hints: ["Fill the matrix row by row. Each value must be larger than its left and its upper neighbour.", "Add a random positive number to the larger of the two."],
    explain: ["Only the two neighbours matter. The other conditions follow from them.", "Another way: sort m·n distinct random numbers and write them row by row.", "Cost: `O(m·n)`."],
    tests: [
      { name: "5 x 4", check: "M = generate(5, 4); assert len(M) == 5 and all(len(r) == 4 for r in M), 'wrong size'; assert all(r[j] < r[j + 1] for r in M for j in range(3)), 'a row is not increasing'; assert all(M[i][j] < M[i + 1][j] for i in range(4) for j in range(4)), 'a column is not increasing'" },
      { name: "one cell", check: "M = generate(1, 1); assert len(M) == 1 and len(M[0]) == 1" },
      { name: "random", check: "assert len({str(generate(4, 4)) for _ in range(10)}) > 1, 'always the same matrix'" }] },
  { id: "s5-6b", title: "Search in a doubly sorted matrix", lvl: 2, lesson: "l28", src: "Seminar 5 · proposed problem 1b", doc: "s5", p: 13,
    task: ["Rows and columns of the matrix `M` (m × n) increase strictly. Write two functions that return a position `(row, column)` where `x` appears, counted from 0, or `None`:", "- `search_rows(M, x)`: a binary search in each row, `O(m log n)`", "- `search_corner(M, x)`: start in the top-right corner, `O(m + n)`", "If x appears more than once, any position is accepted."],
    starter: String.raw`def search_rows(M, x):
    # your code
    pass

def search_corner(M, x):
    # your code
    pass
`,
    solution: String.raw`def search_rows(M, x):
    for i in range(len(M)):
        low, high = 0, len(M[i]) - 1
        while low <= high:
            mid = (low + high) // 2
            if M[i][mid] == x:
                return i, mid
            if M[i][mid] < x:
                low = mid + 1
            else:
                high = mid - 1
    return None

def search_corner(M, x):
    i = 0
    j = len(M[0]) - 1
    while i < len(M) and j >= 0:
        if M[i][j] == x:
            return i, j
        if M[i][j] > x:
            j -= 1
        else:
            i += 1
    return None
`,
    hints: ["In the top-right corner: everything to the left is smaller, everything below is larger.", "One comparison therefore removes a whole row or a whole column."],
    explain: ["The corner search removes one row or one column at each step, so it makes at most m + n steps.", "The third version from the seminar, `O(m·n)`, simply looks at every cell.", "The bottom-left corner works in the same way. The top-left corner does not: both directions grow."],
    tests: [
      { name: "every value", check: "M = [[7, 10, 14, 21], [10, 15, 18, 22], [14, 23, 32, 41], [41, 43, 51, 71], [66, 70, 75, 90]]\nfor f in (search_rows, search_corner):\n    for x in {v for r in M for v in r}:\n        p = f(M, x)\n        assert p is not None and M[p[0]][p[1]] == x, f'{f.__name__}: {x} not found'" },
      { name: "missing values", check: "M = [[7, 10, 14, 21], [10, 15, 18, 22], [14, 23, 32, 41]]\nassert all(f(M, x) is None for f in (search_rows, search_corner) for x in (1, 16, 99))" },
      { name: "one row", call: "(search_rows([[1, 5, 9]], 9), search_corner([[1, 5, 9]], 1))", value: "((0, 2), (0, 0))" },
      { name: "one column", call: "search_corner([[1], [4], [6]], 6)", value: "(2, 0)" }] },
  { id: "lab11-7", title: "Median of two sorted lists", lvl: 3, lesson: "l28", src: "Lab 11 · problem 7",
    task: ["Lists `a` and `b` are sorted in increasing order and have the **same** length `n ≥ 1`. Imagine them merged. The merged list has 2n elements, so its median is the mean of the two middle ones.", "Write `median(a, b)` that returns this median in `O(log n)`, without merging.", "Example: `[1, 3, 5, 7]` and `[2, 4, 6, 8]` give 4.5."],
    starter: String.raw`def median(a, b):
    # your code
    pass
`,
    solution: String.raw`def median(a, b):
    n = len(a)
    infinity = float("inf")
    low, high = 0, n
    while low < high:
        i = (low + high) // 2
        j = n - i
        # i elements of a and j of b are on the left side
        if a[i] < b[j - 1]:
            low = i + 1
        else:
            high = i
    i = low
    j = n - i
    a_left = a[i - 1] if i > 0 else -infinity
    b_left = b[j - 1] if j > 0 else -infinity
    a_right = a[i] if i < n else infinity
    b_right = b[j] if j < n else infinity
    return (max(a_left, b_left) + min(a_right, b_right)) / 2
`,
    hints: ["The left half of the merged list has n elements: i from a and n - i from b. Search for i.", "If `a[i] < b[j - 1]`, too few elements of a are on the left, so i must grow.", "At the ends use minus and plus infinity for values that do not exist."],
    explain: ["When the split is right, the median is the mean of the largest element on the left and the smallest on the right.", "The search runs over i from 0 to n: `O(log n)`.", "Last year's solution (halving both lists by comparing their medians) gives wrong results from n = 4 on. For [6, 6, 6, 11] and [9, 9, 12, 14] it returns 10 instead of 9. For an even length it keeps parts of different sizes."],
    tests: [{ name: "example", call: "median([1, 3, 5, 7], [2, 4, 6, 8])", value: "4.5" }, { name: "one element each", call: "median([1], [4])", value: "2.5" }, { name: "separate", call: "median([1, 2], [3, 4])", value: "2.5" }, { name: "from the explanation", call: "median([6, 6, 6, 11], [9, 9, 12, 14])", value: "9" }, { name: "against merging", check: "import random\nrandom.seed(5)\nfor _ in range(300):\n    n = random.randint(1, 12)\n    a = sorted(random.randint(0, 15) for _ in range(n)); b = sorted(random.randint(0, 15) for _ in range(n))\n    c = sorted(a + b)\n    assert median(a, b) == (c[n - 1] + c[n]) / 2, (a, b)" }] },

  // ---------- l29 Divide and Conquer ----------
  { id: "n29-1", title: "Merge sort", lvl: 1, lesson: "l29",
    task: ["Write `merge_sort(L)` that returns a **new** sorted list: split in two halves, sort each one recursively, and merge them.", "Do not use `sort`, `sorted` or `heapq`."],
    starter: String.raw`def merge(a, b):
    # your code
    pass

def merge_sort(L):
    # your code
    pass
`,
    solution: String.raw`def merge(a, b):
    i = j = 0
    result = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    return result + a[i:] + b[j:]

def merge_sort(L):
    if len(L) <= 1:
        return L[:]
    mid = len(L) // 2
    return merge(merge_sort(L[:mid]), merge_sort(L[mid:]))
`,
    hints: ["A list with 0 or 1 elements is already sorted.", "The base case must include the empty list."],
    explain: ["`T(n) = 2T(n/2) + O(n)`: the slices and the merge are both `O(n)`. The Master Theorem gives `O(n log n)`.", "With `<=` in the merge, equal elements keep their order: the sort is stable."],
    tests: [{ name: "small", call: "merge_sort([5, 2, 9, 1, 5])", value: "[1, 2, 5, 5, 9]" }, { name: "empty", call: "merge_sort([])", value: "[]" }, { name: "words", call: "merge_sort(['b', 'c', 'a'])", value: "['a', 'b', 'c']" }, { name: "new list", check: "L = [3, 1, 2]; r = merge_sort(L); assert L == [3, 1, 2], 'the input was changed'; assert r == [1, 2, 3]" }, { name: "5000 numbers", check: "L = [(i * 7919) % 5003 for i in range(5000)]; assert merge_sort(L) == sorted(L)" }] },
  { id: "n29-2", title: "Maximum subarray", lvl: 2, lesson: "l29", src: "Lecture 8 notebook · exercise H2",
    task: ["Find the largest sum of a non-empty sequence of consecutive elements of a list, with Divide and Conquer.", "Write `max_sum(L, lo, hi)` for the part `L[lo..hi]`, both ends included. The best sequence is in the left half, in the right half, or it crosses the middle."],
    starter: String.raw`def max_sum(L, lo, hi):
    # your code
    pass
`,
    solution: String.raw`def max_sum(L, lo, hi):
    if lo == hi:
        return L[lo]
    mid = (lo + hi) // 2
    best_left = max_sum(L, lo, mid)
    best_right = max_sum(L, mid + 1, hi)

    left_part = s = L[mid]
    for i in range(mid - 1, lo - 1, -1):
        s += L[i]
        left_part = max(left_part, s)
    right_part = s = L[mid + 1]
    for i in range(mid + 2, hi + 1):
        s += L[i]
        right_part = max(right_part, s)

    return max(best_left, best_right, left_part + right_part)
`,
    hints: ["A sequence that crosses the middle is the best ending at `mid` plus the best starting at `mid + 1`.", "Start the partial sums from an element, not from 0: all values may be negative."],
    explain: ["The two loops together visit each element once: `T(n) = 2T(n/2) + O(n)`, so `O(n log n)`.", "Kadane's algorithm does it in `O(n)`: `current = max(x, current + x)`, `best = max(best, current)`. The lecture notebook compares both ideas with the slow versions."],
    tests: [{ name: "classic", call: "max_sum([-2, 1, -3, 4, -1, 2, 1, -5, 4], 0, 8)", value: "6" }, { name: "all negative", call: "max_sum([-5, -2, -9], 0, 2)", value: "-2" }, { name: "one element", call: "max_sum([3], 0, 0)", value: "3" }, { name: "whole list", call: "max_sum([1, 2, 3, 4], 0, 3)", value: "10" }] },
  { id: "n29-3", title: "Count the inversions", lvl: 2, lesson: "l29", src: "Last year's Divide and Conquer slides · inversions",
    task: ["An **inversion** is a pair of positions `i < j` with `L[i] > L[j]`. For `[1, 2, 11, 9, 4, 6]` there are 5.", "Write `inversions(L)` that returns their number in `O(n log n)`, by adding a counter to merge sort. Do not change `L`."],
    starter: String.raw`def sort_and_count(L):
    # returns the pair (sorted list, number of inversions)
    pass

def inversions(L):
    # your code
    pass
`,
    solution: String.raw`def sort_and_count(L):
    if len(L) <= 1:
        return L[:], 0
    mid = len(L) // 2
    a, inv_a = sort_and_count(L[:mid])
    b, inv_b = sort_and_count(L[mid:])
    result = []
    count = inv_a + inv_b
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
            count += len(a) - i
    return result + a[i:] + b[j:], count

def inversions(L):
    return sort_and_count(L)[1]
`,
    hints: ["Total = inversions in the left half + in the right half + between the halves.", "During the merge, when an element of the right half is taken first, it is smaller than **all** elements still left in the left half."],
    explain: ["The counting adds `O(1)` to each step of the merge, so the recurrence stays `2T(n/2) + O(n)`: `O(n log n)`.", "With `a[i] <= b[j]` equal elements are not counted, which matches the definition.", "Comparing all pairs is `O(n²)`."],
    tests: [{ name: "example", call: "inversions([1, 2, 11, 9, 4, 6])", value: "5" }, { name: "sorted", call: "inversions([1, 2, 3])", value: "0" }, { name: "reversed", call: "inversions([5, 4, 3, 2, 1])", value: "10" }, { name: "equal values", call: "inversions([2, 2, 1, 1])", value: "4" }, { name: "large", call: "inversions(list(range(5000, 0, -1)))", value: "5000 * 4999 // 2" }] },
  { id: "n29-4", title: "Significant inversions", lvl: 3, lesson: "l29", src: "Last year's lab · problem 4",
    task: ["A **significant inversion** is a pair of positions `i < j` with `L[i] > 2 * L[j]`. The values are positive integers.", "Read `n`, then a line with the n values. Print the number of significant inversions. Aim for `O(n log n)`."],
    stdin: "5\n9 1 1 4 2\n",
    starter: String.raw`n = int(input())
L = [int(x) for x in input().split()]
# your code
`,
    solution: String.raw`def solve(L):
    # returns the pair (sorted list, number of significant inversions)
    if len(L) <= 1:
        return L[:], 0
    mid = len(L) // 2
    a, count_a = solve(L[:mid])
    b, count_b = solve(L[mid:])
    count = count_a + count_b

    i = 0
    for y in b:
        while i < len(a) and a[i] <= 2 * y:
            i += 1
        count += len(a) - i

    result = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    return result + a[i:] + b[j:], count

n = int(input())
L = [int(x) for x in input().split()]
print(solve(L)[1])
`,
    hints: ["Count in a separate pass before the merge. The conditions for counting and for merging are different.", "Both halves are sorted, so the index in the left half only moves forward."],
    explain: ["Two linear passes for each call: still `2T(n/2) + O(n)`, so `O(n log n)`.", "Last year's file `di_pb_4_new.py` leaves out the merge. The halves are then not sorted, and the count is wrong: for `9 1 1` it gives 3 instead of 2. The file `di_pb_4_old.py` is right."],
    tests: [{ name: "example", stdin: "5\n9 1 1 4 2\n", stdout: "4" }, { name: "needs sorted halves", stdin: "3\n9 1 1\n", stdout: "2" }, { name: "exactly double does not count", stdin: "2\n4 2\n", stdout: "0" }, { name: "one value", stdin: "1\n5\n", stdout: "0" }] },
  { id: "n29-5", title: "Quickselect: the k-th smallest", lvl: 2, lesson: "l29", src: "Last year's Divide and Conquer slides · k-th minimum",
    task: ["Write `kth(L, k)` that returns the k-th smallest element of a non-empty list (`1 <= k <= len(L)`; values may repeat), without sorting the list.", "Choose a random pivot, split the values into smaller, equal and larger, and continue in **one** part only."],
    starter: String.raw`import random

def kth(L, k):
    # your code
    pass
`,
    solution: String.raw`import random

def kth(L, k):
    pivot = random.choice(L)
    smaller = [x for x in L if x < pivot]
    equal = [x for x in L if x == pivot]
    larger = [x for x in L if x > pivot]
    if k <= len(smaller):
        return kth(smaller, k)
    if k <= len(smaller) + len(equal):
        return pivot
    return kth(larger, k - len(smaller) - len(equal))
`,
    hints: ["If there are at least k smaller values, the answer is among them.", "When you continue among the larger ones, reduce k by the number of values you left out."],
    explain: ["With a good pivot about half remains: `T(n) = T(n/2) + O(n)`, so `O(n)`. This is also the average cost with a random pivot.", "In the worst case the pivot is always the minimum or the maximum: `T(n) = T(n-1) + O(n)`, so `O(n²)`.", "Quicksort continues in both parts and costs `O(n log n)` on average."],
    tests: [{ name: "small", call: "kth([10, 2, 6, 12, 4, 11], 2)", value: "4" }, { name: "minimum and maximum", call: "(kth([3, 1, 2], 1), kth([3, 1, 2], 3))", value: "(1, 3)" }, { name: "repeated values", call: "[kth([5, 5, 1, 5], k) for k in (1, 2, 3, 4)]", value: "[1, 5, 5, 5]" }, { name: "all equal", call: "kth([7] * 3000, 1500)", value: "7" }] },
  { id: "s6-7", title: "Towers of Hanoi", lvl: 1, lesson: "l29", src: "Seminar 6 · proposed problem 3", doc: "s6", p: 9,
    task: ["There are n disks on rod `A`, the largest at the bottom. Move them all to rod `C`, using `B` as help. Move one disk at a time and never put a larger disk on a smaller one.", "Write `hanoi(n, source, target, helper)` that returns the shortest list of moves, each a tuple `(from, to)`. For `n = 0` the list is empty."],
    starter: String.raw`def hanoi(n, source, target, helper):
    # your code
    pass
`,
    solution: String.raw`def hanoi(n, source, target, helper):
    if n == 0:
        return []
    first = hanoi(n - 1, source, helper, target)
    last = hanoi(n - 1, helper, target, source)
    return first + [(source, target)] + last
`,
    hints: ["Before the largest disk can move, the other n - 1 must be on the helper rod.", "The roles of the rods change in the recursive calls."],
    explain: ["The number of moves is `M(n) = 2M(n-1) + 1`, with M(0) = 0. So `M(n) = 2^n - 1`: 1, 3, 7, 15, ...", "The size drops by 1, not by half, so the Master Theorem does not apply. Unrolling gives `O(2^n)` moves.", "Joining lists adds some copying. Printing the moves directly avoids it."],
    tests: [{ name: "two disks", call: "hanoi(2, 'A', 'C', 'B')", value: "[('A', 'B'), ('A', 'C'), ('B', 'C')]" }, { name: "one disk", call: "hanoi(1, 'A', 'C', 'B')", value: "[('A', 'C')]" }, { name: "no disks", call: "hanoi(0, 'A', 'C', 'B')", value: "[]" }, { name: "legal moves", check: "rods = {'A': [6, 5, 4, 3, 2, 1], 'B': [], 'C': []}\nmoves = hanoi(6, 'A', 'C', 'B')\nassert len(moves) == 63, len(moves)\nfor s, t in moves:\n    d = rods[s].pop()\n    assert not rods[t] or rods[t][-1] > d, 'larger disk on a smaller one'\n    rods[t].append(d)\nassert rods['C'] == [6, 5, 4, 3, 2, 1]" }] },
  { id: "s6-4", title: "The cutting problem", lvl: 3, lesson: "l29", src: "Seminar 6 · problem 4", doc: "s6", p: 7,
    task: ["A metal sheet is a rectangle with the corners `(xl, yl)` (lower left) and `(xr, yr)` (upper right). It has small holes at integer points. Only cuts that go across the whole piece, horizontal or vertical, are allowed. Find the piece of maximum area without holes **inside** it. Holes on the border are allowed.", "The file `plate.in` has `xl yl` on the first line, `xr yr` on the second, and one hole `x y` on each following line. Write to `plate.out` only the maximum area."],
    files: { "plate.in": "2 1\n8 5\n3 2\n4 4\n5 3\n7 4\n" },
    starter: String.raw`with open("plate.in") as f:
    xl, yl = [int(x) for x in f.readline().split()]
    xr, yr = [int(x) for x in f.readline().split()]
    holes = []
    for line in f:
        x, y = line.split()
        holes.append((int(x), int(y)))
# your code
`,
    solution: String.raw`with open("plate.in") as f:
    xl, yl = [int(x) for x in f.readline().split()]
    xr, yr = [int(x) for x in f.readline().split()]
    holes = []
    for line in f:
        x, y = line.split()
        holes.append((int(x), int(y)))

known = {}

def max_area(xl, yl, xr, yr):
    piece = (xl, yl, xr, yr)
    if piece in known:
        return known[piece]
    best = (xr - xl) * (yr - yl)
    for x, y in holes:
        if xl < x < xr and yl < y < yr:
            best = max(max_area(xl, yl, xr, y),
                       max_area(xl, y, xr, yr),
                       max_area(xl, yl, x, yr),
                       max_area(x, yl, xr, yr))
            break
    known[piece] = best
    return best

with open("plate.out", "w") as g:
    g.write(str(max_area(xl, yl, xr, yr)) + "\n")
`,
    hints: ["If the piece has no hole inside, its area is the answer.", "Otherwise take any hole inside. The best piece lies below it, above it, to its left or to its right."],
    explain: ["The four subproblems overlap and have different sizes, so the Master Theorem does not apply.", "The seminar's version can solve the same rectangle many times. The dictionary `known` stores each result once.", "Any rectangle without holes can really be cut out: this is what the four cases use."],
    tests: [{ name: "example", files: { "plate.in": "2 1\n8 5\n3 2\n4 4\n5 3\n7 4\n" }, outFiles: { "plate.out": "10\n" } }, { name: "no holes", files: { "plate.in": "0 0\n4 5\n" }, outFiles: { "plate.out": "20\n" } }, { name: "one hole in the centre", files: { "plate.in": "0 0\n4 6\n2 3\n" }, outFiles: { "plate.out": "12\n" } }, { name: "hole on the border", files: { "plate.in": "0 0\n3 3\n0 1\n" }, outFiles: { "plate.out": "9\n" } }] },
  { id: "lab11-3", title: "Numbering a board by quadrants", lvl: 2, lesson: "l29", src: "Lab 11 · problem 3",
    task: ["A board has size `2^N × 2^N`. Number its cells 1, 2, 3, ... by visiting the quadrants recursively in this order: top right, bottom left, top left, bottom right.", "Write `board(N)` that returns the matrix as a list of lists. For N = 0 it is `[[1]]`.", "For N = 1 it is `[[3, 1], [2, 4]]`."],
    starter: String.raw`def board(N):
    # your code
    pass
`,
    solution: String.raw`def board(N):
    size = 2 ** N
    M = [[0] * size for i in range(size)]

    def fill(row, col, side, first):
        # numbers the square starting at (row, col), beginning with first
        if side == 1:
            M[row][col] = first
            return
        h = side // 2
        cells = h * h
        fill(row, col + h, h, first)
        fill(row + h, col, h, first + cells)
        fill(row, col, h, first + 2 * cells)
        fill(row + h, col + h, h, first + 3 * cells)

    fill(0, 0, size, 1)
    return M
`,
    hints: ["Write a helper that gets the top-left corner and the side of the square.", "Each quadrant has `h * h` cells, so you know where its numbering starts."],
    explain: ["With side s: `T(s) = 4T(s/2) + O(1)`, so `O(s²)`, the number of cells. In terms of N this is `O(4^N)`.", "The lab's version uses a counter that grows at every cell. Passing the first number does the same without `nonlocal`.", "The lab also asks you to write the matrix, aligned, to `tabla.out`: `str(x).rjust(width)` helps."],
    tests: [{ name: "N = 0", call: "board(0)", value: "[[1]]" }, { name: "N = 1", call: "board(1)", value: "[[3, 1], [2, 4]]" }, { name: "N = 2", call: "board(2)", value: "[[11, 9, 3, 1], [10, 12, 2, 4], [7, 5, 15, 13], [6, 8, 14, 16]]" }, { name: "all numbers once", check: "M = board(5); assert sorted(v for r in M for v in r) == list(range(1, 1025))" }] },
  { id: "lab11-4", title: "Weighted median", lvl: 3, lesson: "l29", src: "Lab 11 · problem 4",
    task: ["You get distinct values `x` and positive integer weights `w`, two lists of the same length. Let W be the sum of all weights. The **lower weighted median** is the smallest value v for which the weights of all values `<= v` add up to at least W/2.", "Write `weighted_median(x, w)` with the quickselect idea: choose a pivot, compute the weight on its left, and continue on one side. Aim for `O(n)` on average.", "The lab uses weights between 0 and 1 with sum 1. Integer weights avoid rounding errors, and the problem is the same."],
    starter: String.raw`import random

def weighted_median(x, w):
    # your code
    pass
`,
    solution: String.raw`import random

def weighted_median(x, w):
    items = [(x[i], w[i]) for i in range(len(x))]
    total = sum(w)
    before = 0
    while True:
        pivot, pivot_weight = random.choice(items)
        smaller = [t for t in items if t[0] < pivot]
        larger = [t for t in items if t[0] > pivot]
        left = before + sum([t[1] for t in smaller])
        if 2 * left >= total:
            items = smaller
        elif 2 * (left + pivot_weight) >= total:
            return pivot
        else:
            before = left + pivot_weight
            items = larger
`,
    hints: ["Remember the weight of everything you have already thrown away on the left.", "Compare `2 * weight` with W. This avoids fractions."],
    explain: ["If the weight to the left of the pivot already reaches half, the answer is on the left. If the pivot completes the half, it is the answer. Otherwise go right.", "One step costs `O(n)` and on average leaves a constant fraction: `O(n)` in total. A median-of-medians pivot makes this the worst case too.", "In the lab's example 9 also satisfies the definition with 'at most 1/2 on each side'. The lower median, 6, is the expected answer.", "If you must read weights such as 0.1, use `Fraction('0.1')`. Sums of floats are not exact."],
    tests: [{ name: "lab example, weights x 100", call: "weighted_median([5, 1, 3, 2, 9, 6, 11], [10, 12, 5, 10, 20, 13, 30])", value: "6" }, { name: "equal weights", call: "weighted_median([4, 1, 3, 2], [1, 1, 1, 1])", value: "2" }, { name: "one heavy value", call: "weighted_median([1, 2, 100], [1, 1, 50])", value: "100" }, { name: "one value", call: "weighted_median([8], [3])", value: "8" }] },
  { id: "lab11-5", title: "Largest empty rectangle in a forest", lvl: 3, lesson: "l29", src: "Lab 11 · problem 5",
    task: ["A forest is a rectangle with corners `(x1, y1)` and `(x2, y2)`. There are m trees strictly inside it. Find the largest area of a rectangle, with sides parallel to the axes, that has no tree in its interior. Trees on its border are allowed.", "Write `largest_empty(x1, y1, x2, y2, trees)`, where `trees` is a list of tuples `(x, y)`.", "Use the hint from the lab: cut at the median x of the trees. A rectangle lies to the left of the cut, to its right, or crosses it."],
    starter: String.raw`def largest_empty(x1, y1, x2, y2, trees):
    # your code
    pass
`,
    solution: String.raw`def by_y(tree):
    return tree[1]

def largest_empty(x1, y1, x2, y2, trees):
    if not trees:
        return (x2 - x1) * (y2 - y1)

    xs = sorted([t[0] for t in trees])
    cut = xs[len(xs) // 2]
    left_trees = [t for t in trees if t[0] < cut]
    right_trees = [t for t in trees if t[0] > cut]
    best = max(largest_empty(x1, y1, cut, y2, left_trees),
               largest_empty(cut, y1, x2, y2, right_trees))

    # rectangles that cross the line x = cut
    ordered = sorted(trees, key=by_y)
    for bottom in [y1] + [t[1] for t in ordered]:
        left, right = x1, x2
        blocked = False
        for x, y in ordered:
            if y <= bottom:
                continue
            best = max(best, (right - left) * (y - bottom))
            if x == cut:
                blocked = True
                break
            if x < cut:
                left = max(left, x)
            else:
                right = min(right, x)
        if not blocked:
            best = max(best, (right - left) * (y2 - bottom))
    return best
`,
    hints: ["For a rectangle that crosses the cut, fix the bottom side: it is the bottom of the forest or the y of a tree.", "Move the top side up from tree to tree. Every tree you pass limits the rectangle on the left or on the right.", "A tree exactly on the cut stops the rectangle."],
    explain: ["Combine step: `O(k)` bottoms times `O(k)` trees, so `O(k²)`. Then `T(k) = 2T(k/2) + O(k²)`, which is `O(k²)` by the Master Theorem, case 3.", "It is the same problem as the cutting of a metal sheet in seminar 6, solved in a faster way.", "The solution was checked against an exhaustive search on random small forests, including trees with equal coordinates."],
    tests: [{ name: "example", call: "largest_empty(2, 1, 8, 5, [(3, 2), (4, 4), (5, 3), (7, 4)])", value: "10" }, { name: "no trees", call: "largest_empty(0, 0, 4, 5, [])", value: "20" }, { name: "one tree", call: "largest_empty(0, 0, 4, 6, [(2, 3)])", value: "12" }, { name: "trees in a column", call: "largest_empty(0, 0, 10, 10, [(5, 2), (5, 5), (5, 8)])", value: "50" }, { name: "same height", call: "largest_empty(0, 0, 9, 9, [(3, 3), (6, 3)])", value: "54" }] },
  { id: "lab11-6", title: "Tiling with L pieces", lvl: 3, lesson: "l29", src: "Lab 11 · problem 6",
    task: ["A board of size `2^n × 2^n` has one missing cell, given by its row and column, **counted from 1**. Cover all other cells with L-shaped pieces of three cells, which may be rotated.", "Write `tile(n, row, col)` that returns the board as a list of lists. The missing cell contains 0. The cells of each piece contain the number of the piece: 1, 2, 3, ... Any correct tiling is accepted."],
    starter: String.raw`def tile(n, row, col):
    # your code
    pass
`,
    solution: String.raw`def tile(n, row, col):
    size = 2 ** n
    board = [[0] * size for i in range(size)]
    pieces = 0

    def solve(r, c, side, hr, hc):
        # covers the square with corner (r, c); the cell (hr, hc) is already taken
        nonlocal pieces
        if side == 1:
            return
        pieces += 1
        number = pieces
        h = side // 2
        for i in range(2):
            for j in range(2):
                qr, qc = r + i * h, c + j * h
                if qr <= hr < qr + h and qc <= hc < qc + h:
                    solve(qr, qc, h, hr, hc)
                else:
                    # the cell of this quadrant that touches the centre
                    cr, cc = r + h - 1 + i, c + h - 1 + j
                    board[cr][cc] = number
                    solve(qr, qc, h, cr, cc)

    solve(0, 0, size, row - 1, col - 1)
    return board
`,
    hints: ["Divide the board into four quadrants. Only one of them has the missing cell.", "Put one L piece in the centre so that it takes one cell from each of the other three quadrants.", "Now every quadrant is a smaller board with exactly one cell taken."],
    explain: ["The four subproblems are the same problem with half the side: `T(s) = 4T(s/2) + O(1) = O(s²)`, the size of the board.", "Exactly `(4^n - 1) / 3` pieces are used.", "`number = pieces` is needed, because `pieces` grows during the recursive calls."],
    tests: [
      { name: "2 x 2", call: "tile(1, 1, 1)", value: "[[0, 1], [1, 1]]" }, { name: "1 x 1", call: "tile(0, 1, 1)", value: "[[0]]" },
      { name: "all holes of a 4 x 4 and one 16 x 16", check: "def valid(n, r, c):\n    B = tile(n, r, c); N = 2 ** n; cells = {}\n    for i in range(N):\n        for j in range(N): cells.setdefault(B[i][j], []).append((i, j))\n    assert cells.pop(0) == [(r - 1, c - 1)], 'the 0 must be only on the missing cell'\n    assert sorted(cells) == list(range(1, (N * N - 1) // 3 + 1)), 'wrong piece numbers'\n    for k, v in cells.items():\n        rows = {a for a, b in v}; cols = {b for a, b in v}\n        assert len(v) == 3 and max(rows) - min(rows) == 1 and max(cols) - min(cols) == 1, f'piece {k} is not an L'\nfor r in range(1, 5):\n    for c in range(1, 5): valid(2, r, c)\nvalid(4, 7, 12)" }] },
]);
