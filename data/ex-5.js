// Exercises for lessons 30-37: Dynamic Programming and Backtracking
window.PY_EX = (window.PY_EX || []).concat([
  {
    id: "n30-1",
    title: "Tribonacci with a table",
    lvl: 1,
    lesson: "l30",
    task: [
      "The numbers of this sequence start with `T(0) = 0`, `T(1) = 1`, `T(2) = 1`. From then on, each one is the sum of the **three** before it: `T(n) = T(n-1) + T(n-2) + T(n-3)`.",
      "Write a function `trib(n)` that returns `T(n)` using a table (a list `dp`), without recursion. `n >= 0`.",
    ],
    starter: String.raw`def trib(n):
    # dp[i] = ...
    pass
`,
    solution: String.raw`def trib(n):
    dp = [0] * (n + 3)          # dp[i] = T(i); at least 3 places
    dp[1] = dp[2] = 1
    for i in range(3, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2] + dp[i - 3]
    return dp[n]
`,
    hints: [
      "Write the three known values into the table first.",
      "The table needs a place for `dp[n]`, and also for `dp[2]` when `n` is 0 or 1.",
    ],
    explain: [
      "- State: `dp[i] = T(i)`. Order: from small `i` to large `i`.",
      "- The table has `n + 3` places, so writing `dp[1]` and `dp[2]` is safe even for `n = 0`.",
      "Time `O(n)`, memory `O(n)`. Three variables would be enough: `a, b, c = b, c, a + b + c`.",
    ],
    tests: [
      { name: "small", call: "trib(4)", value: "4" },
      { name: "base case 0", call: "trib(0)", value: "0" },
      { name: "base case 2", call: "trib(2)", value: "1" },
      { name: "10", call: "trib(10)", value: "149" },
      { name: "large, must be fast", call: "trib(60)", value: "2544489349890656" },
    ],
  },
  {
    id: "n30-2",
    title: "Binomial coefficients with memoization",
    lvl: 1,
    lesson: "l30",
    task: [
      "The number of ways to choose `k` things out of `n` is `C(n, k)`. It satisfies `C(n, 0) = C(n, n) = 1` and `C(n, k) = C(n-1, k-1) + C(n-1, k)`.",
      "The plain recursion below is correct but far too slow for `binom(40, 20)`. Change it so that every pair `(n, k)` is computed only once. Keep it recursive and use a dictionary. `0 <= k <= n`.",
    ],
    starter: String.raw`def binom(n, k):
    if k == 0 or k == n:
        return 1
    # remember the results!
    pass
`,
    solution: String.raw`memo = {}                      # memo[(n, k)] = C(n, k), once it is known

def binom(n, k):
    if k == 0 or k == n:
        return 1
    if (n, k) not in memo:
        memo[(n, k)] = binom(n - 1, k - 1) + binom(n - 1, k)
    return memo[(n, k)]
`,
    hints: [
      "The key of the dictionary must contain both numbers: a tuple `(n, k)`.",
      "Look in the dictionary before the two recursive calls, and store the result after them.",
    ],
    explain: [
      "The result depends on two numbers, so the state has two numbers and the key is a tuple.",
      "There are at most `n·k` different pairs and each one costs `O(1)`, so the time is `O(n·k)` instead of exponential.",
      "Here a shared dictionary is safe, because `C(n, k)` depends on nothing except `n` and `k`.",
    ],
    tests: [
      { name: "small", call: "binom(5, 2)", value: "10" },
      { name: "nothing chosen", call: "binom(7, 0)", value: "1" },
      { name: "all chosen", call: "binom(6, 6)", value: "1" },
      { name: "must be fast", call: "binom(40, 20)", value: "137846528820" },
    ],
  },
  {
    id: "n30-3",
    title: "Down to one",
    lvl: 2,
    lesson: "l30",
    task: [
      "You have a natural number `n >= 1`. In one step you may: subtract 1; or divide by 2, if the number is even; or divide by 3, if it is a multiple of 3.",
      "Write `steps(n)` that returns a list with a **shortest** chain of numbers from `n` to 1, both included. If there are several shortest chains, return any of them.",
      "Example: for 10 a shortest chain is `[10, 9, 3, 1]`. Dividing first, `10, 5, 4, 2, 1`, is longer.",
    ],
    starter: String.raw`def steps(n):
    # dp[x] = the smallest number of steps from x to 1
    pass
`,
    solution: String.raw`def steps(n):
    dp = [0] * (n + 1)          # dp[x] = smallest number of steps from x to 1
    nxt = [0] * (n + 1)         # nxt[x] = the number to go to from x
    for x in range(2, n + 1):
        nxt[x] = x - 1
        if x % 2 == 0 and dp[x // 2] < dp[nxt[x]]:
            nxt[x] = x // 2
        if x % 3 == 0 and dp[x // 3] < dp[nxt[x]]:
            nxt[x] = x // 3
        dp[x] = dp[nxt[x]] + 1
    chain = [n]
    while n != 1:
        n = nxt[n]
        chain.append(n)
    return chain
`,
    hints: [
      "From `x` you can go to at most three numbers. Which one has the shortest way to 1?",
      "Store the chosen next number in a second list. Then follow it from `n`.",
    ],
    explain: [
      "- State: `dp[x]` = the smallest number of steps from `x` to 1. Base: `dp[1] = 0`.",
      "- Recurrence: `dp[x] = 1 + min(dp[x-1], dp[x/2], dp[x/3])`, using only the allowed moves.",
      "Greedy (\"divide by the largest you can\") fails for 10, as the example shows.",
      "The state talks about the way **from x to 1**, so the chain comes out in the right order and needs no `reverse`. Time `O(n)`.",
    ],
    tests: [
      { name: "example", call: "steps(10)", check: String.raw`assert isinstance(got, list) and got[0] == 10 and got[-1] == 1, 'start at n and end at 1'
assert all(b == a - 1 or 2 * b == a or 3 * b == a for a, b in zip(got, got[1:])), 'a step is not allowed'
assert len(got) == 4, 'not a shortest chain: 4 numbers are enough'` },
      { name: "already 1", call: "steps(1)", check: String.raw`assert isinstance(got, list) and got[0] == 1 and got[-1] == 1, 'start at n and end at 1'
assert all(b == a - 1 or 2 * b == a or 3 * b == a for a, b in zip(got, got[1:])), 'a step is not allowed'
assert len(got) == 1, 'not a shortest chain: 1 numbers are enough'` },
      { name: "a power of 3", call: "steps(27)", check: String.raw`assert isinstance(got, list) and got[0] == 27 and got[-1] == 1, 'start at n and end at 1'
assert all(b == a - 1 or 2 * b == a or 3 * b == a for a, b in zip(got, got[1:])), 'a step is not allowed'
assert len(got) == 4, 'not a shortest chain: 4 numbers are enough'` },
      { name: "larger", call: "steps(1000)", check: String.raw`assert isinstance(got, list) and got[0] == 1000 and got[-1] == 1, 'start at n and end at 1'
assert all(b == a - 1 or 2 * b == a or 3 * b == a for a, b in zip(got, got[1:])), 'a step is not allowed'
assert len(got) == 10, 'not a shortest chain: 10 numbers are enough'` },
    ],
  },
  {
    id: "n30-4",
    title: "Covering a floor with tiles",
    lvl: 2,
    lesson: "l30",
    task: [
      "A floor of size `2 x n` is covered with tiles of size `2 x 1` (standing or lying) and `2 x 2`. In how many ways can it be covered? Write `floors(n)`, for `n >= 0`. An empty floor can be covered in exactly 1 way.",
      "Look at the right end of the floor: it is covered either by one standing tile (1 column), or by two lying tiles (2 columns), or by one square (2 columns).",
    ],
    starter: String.raw`def floors(n):
    pass
`,
    solution: String.raw`def floors(n):
    dp = [1] * (n + 1)          # dp[i] = ways to cover a floor with i columns
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + 2 * dp[i - 2]
    return dp[n]
`,
    hints: [
      "Split the ways by what covers the last column.",
      "Two of the three endings leave `n - 2` columns.",
    ],
    explain: [
      "Recurrence: `dp[n] = dp[n-1] + 2·dp[n-2]`. One ending uses one column, two endings use two columns.",
      "The three groups have nothing in common (the right end is different), so the numbers are added and nothing is counted twice.",
      "Base: `dp[0] = dp[1] = 1`. Time `O(n)`.",
    ],
    tests: [
      { name: "2 columns", call: "floors(2)", value: "3" },
      { name: "3 columns", call: "floors(3)", value: "5" },
      { name: "empty", call: "floors(0)", value: "1" },
      { name: "1 column", call: "floors(1)", value: "1" },
      { name: "large", call: "floors(50)", value: "750599937895083" },
    ],
  },
  {
    id: "n30-5",
    title: "Decoding a message",
    lvl: 3,
    lesson: "l30",
    task: [
      "Letters are written as numbers: `A = 1`, `B = 2`, ..., `Z = 26`, one after another without spaces. So `\"12\"` can mean `AB` (1, 2) or `L` (12).",
      "Write `decodings(s)` that returns in how many ways a non-empty string of digits can be decoded. No letter code starts with 0. If there is no way, return 0.",
    ],
    starter: String.raw`def decodings(s):
    # dp[i] = number of ways to decode the first i digits
    pass
`,
    solution: String.raw`def decodings(s):
    n = len(s)
    dp = [0] * (n + 1)          # dp[i] = ways to decode the first i digits
    dp[0] = 1
    for i in range(1, n + 1):
        if s[i - 1] != "0":                     # last letter has one digit
            dp[i] += dp[i - 1]
        if i >= 2 and 10 <= int(s[i - 2:i]) <= 26:   # last letter has two digits
            dp[i] += dp[i - 2]
    return dp[n]
`,
    hints: [
      "Ask what the last letter is: one digit or two digits.",
      "A single digit works if it is not 0. Two digits work if they make a number from 10 to 26.",
    ],
    explain: [
      "It is the stairs problem with conditions: a step of 1 is allowed only if the digit is not 0, a step of 2 only if the two digits form 10..26.",
      "`dp[0] = 1` means \"one way to decode nothing\". Without it every result would be 0.",
      "Time `O(n)`: the slice has always 2 characters, so it costs `O(1)`.",
    ],
    tests: [
      { name: "two ways", call: "decodings(\"12\")", value: "2" },
      { name: "three ways", call: "decodings(\"226\")", value: "3" },
      { name: "starts with 0", call: "decodings(\"06\")", value: "0" },
      { name: "a 0 inside", call: "decodings(\"2101\")", value: "1" },
      { name: "impossible 30", call: "decodings(\"130\")", value: "0" },
      { name: "long", call: "decodings(\"1\" * 40)", value: "165580141" },
    ],
  },
  {
    id: "lab12-1",
    title: "Climbing stairs",
    lvl: 1,
    lesson: "l31",
    src: "Lab 12 · exercise 1",
    task: [
      "You can climb 1 or 2 steps at a time. Write `stairs(n)` that returns in how many ways you can climb `n` stairs (`n >= 1`).",
    ],
    starter: String.raw`def stairs(n):
    pass
`,
    solution: String.raw`def stairs(n):
    dp = [1] * (n + 1)          # dp[i] = number of ways to climb i stairs
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]
`,
    hints: [
      "What was the last move: 1 step or 2 steps?",
      "`dp[0] = 1` and `dp[1] = 1`.",
    ],
    explain: [
      "The last move came from stair `n-1` or from stair `n-2`. The two groups are separate, so we add them.",
      "The official solution uses two variables instead of a list. Time `O(n)`, memory `O(1)`:",
      "    def stairs(n):",
      "        a, b = 1, 1",
      "        for _ in range(n):",
      "            a, b = b, a + b",
      "        return a",
      "",
      "    print(stairs(10))",
    ],
    tests: [
      { name: "1", call: "stairs(1)", value: "1" },
      { name: "2", call: "stairs(2)", value: "2" },
      { name: "5", call: "stairs(5)", value: "8" },
      { name: "10", call: "stairs(10)", value: "89" },
      { name: "large", call: "stairs(80)", value: "37889062373143906" },
    ],
  },
  {
    id: "lab12-2",
    title: "Maximum subarray sum (Kadane)",
    lvl: 2,
    lesson: "l31",
    src: "Lab 12 · exercise 2",
    task: [
      "Write `max_subarray(a)` that returns the largest sum of a non-empty **contiguous** part (neighbouring elements) of the list `a`. The list has at least one element.",
    ],
    starter: String.raw`def max_subarray(a):
    # dp[i] = largest sum of a part that ends at index i
    pass
`,
    solution: String.raw`def max_subarray(a):
    cur = a[0]                  # largest sum of a part that ends here
    best = a[0]                 # largest sum seen so far
    for i in range(1, len(a)):
        cur = max(a[i], cur + a[i])
        best = max(best, cur)
    return best
`,
    hints: [
      "Force the part to end at index `i`. What are the two possibilities?",
      "Do not start from 0: all numbers may be negative.",
    ],
    explain: [
      "State: `dp[i]` = the largest sum of a part that ends at `i`. Either the part is `a[i]` alone, or it continues the best part that ends at `i-1`.",
      "Each value needs only the previous one, so one variable `cur` replaces the list. The answer is the largest of all `dp` values, kept in `best`.",
      "Time `O(n)`. A version with `a[1:]` works too, but it copies the list.",
    ],
    tests: [
      { name: "mixed", call: "max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])", value: "6" },
      { name: "all negative", call: "max_subarray([-3, -1, -2])", value: "-1" },
      { name: "one element", call: "max_subarray([5])", value: "5" },
      { name: "best at the end", call: "max_subarray([3, -10, 2, 6])", value: "8" },
      { name: "must be fast", call: "max_subarray([1, -1, 2] * 20000)", value: "40000" },
    ],
  },
  {
    id: "lab12-3",
    title: "House robber",
    lvl: 2,
    lesson: "l31",
    src: "Lab 12 · exercise 3",
    task: [
      "Each house in a row contains some money. A robber cannot rob two **neighbouring** houses. Write `rob(houses)` that returns the largest amount he can get. For an empty list the answer is 0.",
    ],
    starter: String.raw`def rob(houses):
    pass
`,
    solution: String.raw`def rob(houses):
    n = len(houses)
    dp = [0] * (n + 2)          # dp[i + 2] = best amount from houses 0..i
    for i in range(n):
        dp[i + 2] = max(dp[i + 1], dp[i] + houses[i])
    return dp[n + 1]
`,
    hints: [
      "Look at the last house: skip it or rob it.",
      "If you rob house `i`, the best before it is the best up to house `i-2`.",
    ],
    explain: [
      "`best(i) = max(best(i-1), best(i-2) + houses[i])`.",
      "The solution shifts the table by two places, so houses 0 and 1 need no special case and the empty list works.",
      "Taking all houses with even index, or all with odd index, is **not** correct: see `[9, 1, 1, 9]`.",
      "Shorter, with two variables:",
      "    def rob(houses):",
      "        prev, cur = 0, 0",
      "        for x in houses:",
      "            prev, cur = cur, max(cur, prev + x)",
      "        return cur",
      "",
      "    print(rob([9, 1, 1, 9]))",
    ],
    tests: [
      { name: "four houses", call: "rob([1, 2, 3, 1])", value: "4" },
      { name: "five houses", call: "rob([2, 7, 9, 3, 1])", value: "12" },
      { name: "no houses", call: "rob([])", value: "0" },
      { name: "one house", call: "rob([8])", value: "8" },
      { name: "skip two in a row", call: "rob([9, 1, 1, 9])", value: "18" },
    ],
  },
  {
    id: "n31-1",
    title: "Fewest coins",
    lvl: 2,
    lesson: "l31",
    src: "Lab 12 · section 3.1",
    task: [
      "Write `pay(coins, S)`. `coins` is a list of different positive coin values, and you have as many of each as you need. Return a list with the coins that pay **exactly** `S` using as few coins as possible, in any order. If it cannot be done, return `None`. For `S = 0` return `[]`.",
    ],
    starter: String.raw`def pay(coins, S):
    pass
`,
    solution: String.raw`def pay(coins, S):
    INF = float("inf")
    dp = [0] + [INF] * S        # dp[s] = fewest coins that pay s
    last = [0] * (S + 1)        # last[s] = the last coin used for s
    for s in range(1, S + 1):
        for c in coins:
            if c <= s and dp[s - c] + 1 < dp[s]:
                dp[s] = dp[s - c] + 1
                last[s] = c
    if dp[S] == INF:
        return None
    used = []
    while S > 0:
        used.append(last[S])
        S -= last[S]
    return used
`,
    hints: [
      "`dp[s]` = the fewest coins for the amount `s`. Which coin could be the last one?",
      "Keep in `last[s]` the coin that gave the minimum, then walk back from `S`.",
    ],
    explain: [
      "`dp[s] = 1 + min(dp[s - c])` over the coins `c <= s`, with `dp[0] = 0` and infinity for \"impossible\".",
      "Infinity plus 1 is still infinity, so impossible amounts never look good.",
      "Time `O(S·k)` for `k` coin values.",
    ],
    tests: [
      { name: "Greedy fails here", call: "pay([1, 3, 4], 6)", check: String.raw`assert isinstance(got, list), 'a list is expected'
assert sum(got) == 6 and all(c in [1, 3, 4] for c in got), 'these coins do not pay 6'
assert len(got) == 2, 'it can be done with 2 coins'` },
      { name: "US coins", call: "pay([1, 5, 10, 25], 87)", check: String.raw`assert isinstance(got, list), 'a list is expected'
assert sum(got) == 87 and all(c in [1, 5, 10, 25] for c in got), 'these coins do not pay 87'
assert len(got) == 6, 'it can be done with 6 coins'` },
      { name: "nothing to pay", call: "pay([2, 3], 0)", check: String.raw`assert isinstance(got, list), 'a list is expected'
assert sum(got) == 0 and all(c in [2, 3] for c in got), 'these coins do not pay 0'
assert len(got) == 0, 'it can be done with 0 coins'` },
      { name: "no coin of 1", call: "pay([4, 6, 9], 23)", check: String.raw`assert isinstance(got, list), 'a list is expected'
assert sum(got) == 23 and all(c in [4, 6, 9] for c in got), 'these coins do not pay 23'
assert len(got) == 4, 'it can be done with 4 coins'` },
      { name: "impossible", call: "pay([5, 10], 3)", value: "None" },
    ],
  },
  {
    id: "n31-2",
    title: "How many ways to pay",
    lvl: 2,
    lesson: "l31",
    src: "Lab 12 · section 3.2",
    task: [
      "Write `ways(coins, S)` that returns in how many ways the amount `S >= 0` can be paid with coins of the given different values, as many of each as you like. The order does not matter: `1+2` and `2+1` are the same way.",
    ],
    starter: String.raw`def ways(coins, S):
    pass
`,
    solution: String.raw`def ways(coins, S):
    dp = [1] + [0] * S          # dp[s] = ways to pay s with the coins seen so far
    for c in coins:
        for s in range(c, S + 1):
            dp[s] += dp[s - c]
    return dp[S]
`,
    hints: [
      "There is one way to pay 0.",
      "If you get 3 for `ways([1, 2], 3)`, your loops are in the wrong order.",
    ],
    explain: [
      "The outer loop goes over the coins. When coin `c` is handled, `dp[s]` already counts the ways without `c`, and `dp[s-c]` counts the ways that may already contain some `c`.",
      "So each way is built in one fixed order of the coins, and is counted once.",
      "With the loops swapped, the program counts ordered sums. Time `O(S·k)`.",
    ],
    tests: [
      { name: "example", call: "ways([1, 2, 5], 5)", value: "4" },
      { name: "a dollar", call: "ways([1, 5, 10, 25], 100)", value: "242" },
      { name: "order must not count", call: "ways([1, 2], 3)", value: "2" },
      { name: "zero", call: "ways([3], 0)", value: "1" },
      { name: "impossible", call: "ways([2, 4], 7)", value: "0" },
    ],
  },
  {
    id: "n31-3",
    title: "Longest increasing subsequence",
    lvl: 2,
    lesson: "l31",
    src: "Written exam model 2023 · subject 3",
    task: [
      "Write `lis(a)` that returns a longest **strictly increasing** subsequence of the list `a`, as a list. If there are several, return any of them. For an empty list return `[]`.",
      "The time must be at most `O(n²)`.",
      "Example: for `[10, 9, 2, 5, 3, 7, 101, 18]` one answer is `[2, 5, 7, 101]`.",
    ],
    starter: String.raw`def lis(a):
    # dp[i] = length of the longest increasing subsequence that ends at a[i]
    pass
`,
    solution: String.raw`def lis(a):
    n = len(a)
    if n == 0:
        return []
    dp = [1] * n                # dp[i] = longest increasing subsequence ending at a[i]
    prev = [-1] * n             # prev[i] = index of the element before a[i]
    for i in range(n):
        for j in range(i):
            if a[j] < a[i] and dp[j] + 1 > dp[i]:
                dp[i] = dp[j] + 1
                prev[i] = j
    k = dp.index(max(dp))
    result = []
    while k != -1:
        result.append(a[k])
        k = prev[k]
    result.reverse()
    return result
`,
    hints: [
      "Force the subsequence to end at `a[i]`, and look for the element before it.",
      "The answer starts at the largest `dp`, not at the last position.",
      "You collect the elements from the end, so reverse them.",
    ],
    explain: [
      "**Correct because**: take a longest increasing subsequence ending at `a[i]`, and let `a[j]` be the element before `a[i]`. What stands before `a[i]` must be a longest one ending at `a[j]`; otherwise replace it with a longer one and get something better. So checking all `j < i` with `a[j] < a[i]` finds the best.",
      "Two nested loops: `O(n²)`. The walk back is `O(n)`.",
      "The old Romanian lecture notes solve it from right to left (\"the longest one that **starts** at `a[k]`\"). That is equally good, but the program printed there uses `lg` without giving it a value (`lg = len(a)` is missing), and it accepts equal neighbours.",
    ],
    tests: [
      { name: "example", call: "lis([10, 9, 2, 5, 3, 7, 101, 18])", check: String.raw`a = [10, 9, 2, 5, 3, 7, 101, 18]
assert isinstance(got, list) and all(x < y for x, y in zip(got, got[1:])), 'the result is not increasing'
it = iter(a)
assert all(x in it for x in got), 'not a subsequence of the list'
assert len(got) == 4, 'the longest one has 4 elements'` },
      { name: "equal numbers", call: "lis([7, 7, 7])", check: String.raw`a = [7, 7, 7]
assert isinstance(got, list) and all(x < y for x, y in zip(got, got[1:])), 'the result is not increasing'
it = iter(a)
assert all(x in it for x in got), 'not a subsequence of the list'
assert len(got) == 1, 'the longest one has 1 elements'` },
      { name: "decreasing", call: "lis([5, 4, 3])", check: String.raw`a = [5, 4, 3]
assert isinstance(got, list) and all(x < y for x, y in zip(got, got[1:])), 'the result is not increasing'
it = iter(a)
assert all(x in it for x in got), 'not a subsequence of the list'
assert len(got) == 1, 'the longest one has 1 elements'` },
      { name: "already sorted", call: "lis([1, 2, 3, 4])", check: String.raw`a = [1, 2, 3, 4]
assert isinstance(got, list) and all(x < y for x, y in zip(got, got[1:])), 'the result is not increasing'
it = iter(a)
assert all(x in it for x in got), 'not a subsequence of the list'
assert len(got) == 4, 'the longest one has 4 elements'` },
      { name: "empty", call: "lis([])", value: "[]" },
      { name: "best does not end last", call: "lis([1, 5, 6, 7, 2, 3])", check: String.raw`a = [1, 5, 6, 7, 2, 3]
assert isinstance(got, list) and all(x < y for x, y in zip(got, got[1:])), 'the result is not increasing'
it = iter(a)
assert all(x in it for x in got), 'not a subsequence of the list'
assert len(got) == 4, 'the longest one has 4 elements'` },
    ],
  },
  {
    id: "n31-4",
    title: "Alice's password",
    lvl: 3,
    lesson: "l31",
    src: "Written exam model 5 · subject 3",
    task: [
      "Alice builds a password from her favourite string by deleting characters. In the result, any two **neighbouring** characters must have ASCII codes that differ by at least `k` (in absolute value). She wants a password that is as long as possible.",
      "Read the string from the first line and `k` from the second. Print a longest password on the first line. On the second line print `unique` if there is only one password of that length, or `not unique` if different passwords of that length exist. Maximum complexity: `O(n²)`.",
      "Two passwords are different if the resulting **texts** are different.",
      "Example: for `aabz` and `k = 2` the longest passwords have 2 characters: `az` and `bz`. So the answer is `not unique`.",
    ],
    starter: String.raw`s = input()
k = int(input())
# dp[i] = length of the longest password that ends with s[i]
`,
    solution: String.raw`s = input()
k = int(input())
n = len(s)
dp = [1] * n              # dp[i] = longest password that ends with character i
prev = [-1] * n           # prev[i] = index of the character before it
ways = [1] * n            # ways[i] = how many different texts reach dp[i]

for i in range(n):
    for j in range(i):
        if abs(ord(s[i]) - ord(s[j])) >= k and dp[j] + 1 > dp[i]:
            dp[i] = dp[j] + 1
            prev[i] = j
    if dp[i] > 1:
        ways[i] = 0
        seen = set()      # characters already used as the one before s[i]
        for j in range(i - 1, -1, -1):
            if dp[j] == dp[i] - 1 and s[j] not in seen and abs(ord(s[i]) - ord(s[j])) >= k:
                seen.add(s[j])
                ways[i] += ways[j]

best = max(dp)
total = 0
seen = set()
for i in range(n - 1, -1, -1):
    if dp[i] == best and s[i] not in seen:
        seen.add(s[i])
        total += ways[i]

password = []
i = dp.index(best)
while i != -1:
    password.append(s[i])
    i = prev[i]
password.reverse()
print("".join(password))
print("unique" if total == 1 else "not unique")
`,
    hints: [
      "The password is a longest increasing subsequence with another condition: `abs(ord(s[i]) - ord(s[j])) >= k`.",
      "For uniqueness, count the texts of the largest length. Two equal letters can give the same text twice.",
      "If the same character appears twice with the same `dp`, the later one can do everything the earlier one can. So count only the last.",
    ],
    explain: [
      "The first part is the program for the longest increasing subsequence with a new condition. `O(n²)`.",
      "The second part is the hard one. Counting how many times the maximum is reached (`dp[j]` equal for two `j`) is a common but wrong shortcut. In `aaz` there are two ways to choose the `a`, but the text is `az` both times.",
      "Why only the last equal character counts: if `s[j1] == s[j2]`, `j1 < j2` and the lengths are equal, every text ending at `j1` can also end at `j2`.",
      "The statement of the exam does not say whether \"different\" is about the texts or about the deleted positions. On paper, write which one you chose.",
    ],
    tests: [
      { name: "exam example", stdin: "iepurasul_si_Alice_@.tara_minunilor\n15\n", check: String.raw`s, k = 'iepurasul_si_Alice_@.tara_minunilor', 15
p = lines[0]
it = iter(s)
assert all(c in it for c in p), 'not obtained by deleting characters'
assert all(abs(ord(x) - ord(y)) >= k for x, y in zip(p, p[1:])), 'two neighbours are too close'
assert len(p) == 16, 'the longest password has 16 characters'
assert lines[1] == 'not unique', 'wrong second line'` },
      { name: "two texts", stdin: "aabz\n2\n", check: String.raw`s, k = 'aabz', 2
p = lines[0]
it = iter(s)
assert all(c in it for c in p), 'not obtained by deleting characters'
assert all(abs(ord(x) - ord(y)) >= k for x, y in zip(p, p[1:])), 'two neighbours are too close'
assert len(p) == 2, 'the longest password has 2 characters'
assert lines[1] == 'not unique', 'wrong second line'` },
      { name: "same text in two ways", stdin: "aaz\n2\n", check: String.raw`s, k = 'aaz', 2
p = lines[0]
it = iter(s)
assert all(c in it for c in p), 'not obtained by deleting characters'
assert all(abs(ord(x) - ord(y)) >= k for x, y in zip(p, p[1:])), 'two neighbours are too close'
assert len(p) == 2, 'the longest password has 2 characters'
assert lines[1] == 'unique', 'wrong second line'` },
      { name: "nothing to delete", stdin: "azaz\n5\n", check: String.raw`s, k = 'azaz', 5
p = lines[0]
it = iter(s)
assert all(c in it for c in p), 'not obtained by deleting characters'
assert all(abs(ord(x) - ord(y)) >= k for x, y in zip(p, p[1:])), 'two neighbours are too close'
assert len(p) == 4, 'the longest password has 4 characters'
assert lines[1] == 'unique', 'wrong second line'` },
      { name: "one character", stdin: "q\n3\n", check: String.raw`s, k = 'q', 3
p = lines[0]
it = iter(s)
assert all(c in it for c in p), 'not obtained by deleting characters'
assert all(abs(ord(x) - ord(y)) >= k for x, y in zip(p, p[1:])), 'two neighbours are too close'
assert len(p) == 1, 'the longest password has 1 characters'
assert lines[1] == 'unique', 'wrong second line'` },
    ],
  },
  {
    id: "lab12-4",
    title: "Number triangle",
    lvl: 1,
    lesson: "l32",
    src: "Lab 12 · exercise 4",
    task: [
      "A triangle of numbers is given as a list of lists: the first row has 1 number, the second 2, and so on. Start at the top. From position `j` of a row you may go to position `j` or `j + 1` of the next row. Write `triangle(t)` that returns the **smallest** sum of a path from the top to the base. The function must not change `t`.",
    ],
    starter: String.raw`def triangle(t):
    pass
`,
    solution: String.raw`def triangle(t):
    dp = t[-1][:]               # dp[j] = smallest sum from position j down to the base
    for i in range(len(t) - 2, -1, -1):
        for j in range(i + 1):
            dp[j] = t[i][j] + min(dp[j], dp[j + 1])
    return dp[0]
`,
    hints: [
      "Go from the base to the top. For the last row, the smallest sum is the number itself.",
      "`dp[j] = t[i][j] + min(dp[j], dp[j + 1])`.",
    ],
    explain: [
      "State: the smallest sum **from this place down to the base**. Both cells below always exist, so there are no edge cases.",
      "One row is enough: when we compute `dp[j]`, the values `dp[j]` and `dp[j+1]` still belong to the row below, because we go from left to right.",
      "A triangle with `n` rows has `n(n+1)/2` numbers, so the time is `O(n²)`.",
    ],
    tests: [
      { name: "example", call: "triangle([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]])", value: "11" },
      { name: "one row", call: "triangle([[5]])", value: "5" },
      { name: "Greedy fails", call: "triangle([[1], [2, 3], [9, 9, 1]])", value: "5" },
      { name: "negative numbers", call: "triangle([[1], [-2, 3], [4, 5, -9]])", value: "-5" },
      { name: "t is not changed", call: "triangle([[1], [2, 3]])", check: String.raw`t = [[1], [2, 3]]
triangle(t)
assert t == [[1], [2, 3]], 'the function changed t'` },
    ],
  },
  {
    id: "n32-1",
    title: "Robot with obstacles",
    lvl: 1,
    lesson: "l32",
    src: "Lab 12 · section 4",
    task: [
      "A grid contains 0 (free) and 1 (obstacle). A robot starts in the top-left corner and moves only right or down. Write `count_paths(grid)` that returns the number of paths to the bottom-right corner. If the first or the last cell is an obstacle, the answer is 0.",
    ],
    starter: String.raw`def count_paths(grid):
    pass
`,
    solution: String.raw`def count_paths(grid):
    m, n = len(grid), len(grid[0])
    dp = [[0] * n for _ in range(m)]    # dp[i][j] = number of paths to cell (i, j)
    for i in range(m):
        for j in range(n):
            if grid[i][j] == 1:
                continue
            if i == 0 and j == 0:
                dp[i][j] = 1
            if i > 0:
                dp[i][j] += dp[i - 1][j]
            if j > 0:
                dp[i][j] += dp[i][j - 1]
    return dp[m - 1][n - 1]
`,
    hints: [
      "The last move came from above or from the left.",
      "Check `i > 0` and `j > 0`: index -1 means the last row or column, not an error.",
    ],
    explain: [
      "`dp[i][j] = dp[i-1][j] + dp[i][j-1]` on free cells and 0 on obstacles. The cells are visited row by row, so both values are ready.",
      "Time and memory `O(m·n)`.",
    ],
    tests: [
      { name: "lab example", call: "count_paths([[0, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [1, 0, 0, 0]])", value: "3" },
      { name: "empty 3 x 3", call: "count_paths([[0, 0, 0], [0, 0, 0], [0, 0, 0]])", value: "6" },
      { name: "start blocked", call: "count_paths([[1, 0], [0, 0]])", value: "0" },
      { name: "one free cell", call: "count_paths([[0]])", value: "1" },
      { name: "wall across", call: "count_paths([[0, 0], [1, 1], [0, 0]])", value: "0" },
    ],
  },
  {
    id: "n32-2",
    title: "Best path, right and down",
    lvl: 2,
    lesson: "l32",
    task: [
      "Read `m` and `n` from the first line, then `m` rows with `n` integers each (they can be negative). Start in cell `(1, 1)`, move only right or down, end in cell `(m, n)`.",
      "Print the largest possible sum of the visited cells. Then print the cells of a path with that sum, one per line, as `row column`, counted from 1. Any best path is accepted.",
    ],
    stdin: String.raw`3 3
1 3 1
1 5 1
4 2 1
`,
    starter: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]
`,
    solution: String.raw`m, n = [int(x) for x in input().split()]
a = [[int(x) for x in input().split()] for _ in range(m)]

dp = [[0] * n for _ in range(m)]        # dp[i][j] = largest sum of a path to (i, j)
prev = [[None] * n for _ in range(m)]   # prev[i][j] = the cell before (i, j)
for i in range(m):
    for j in range(n):
        if i > 0:
            prev[i][j] = (i - 1, j)
        if j > 0 and (i == 0 or dp[i][j - 1] > dp[i - 1][j]):
            prev[i][j] = (i, j - 1)
        dp[i][j] = a[i][j]
        if prev[i][j] is not None:
            pi, pj = prev[i][j]
            dp[i][j] += dp[pi][pj]

print(dp[m - 1][n - 1])
path = []
cell = (m - 1, n - 1)
while cell is not None:
    path.append(cell)
    cell = prev[cell[0]][cell[1]]
for i, j in reversed(path):
    print(i + 1, j + 1)
`,
    hints: [
      "On the first row you can only come from the left, on the first column only from above.",
      "Save the previous cell, then walk back from `(m, n)`.",
    ],
    explain: [
      "`dp[i][j] = a[i][j] + max(dp[i-1][j], dp[i][j-1])`, where only cells that exist are compared.",
      "With negative numbers, an outside neighbour must not count as 0. That is why the program tests `i == 0` and `j > 0` instead of using a border of zeros.",
      "Time `O(m·n)`: a constant amount of work per cell. The path has `m + n - 1` cells.",
    ],
    tests: [
      { name: "small", stdin: "3 3\n1 3 1\n1 5 1\n4 2 1\n", check: String.raw`b = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]
assert lines[0] == '12', 'the first line should be: 12'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (1, 1), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(0, 1), (1, 0)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1] == (3, 3), 'the path must end in the last cell'
assert sum(b[i - 1][j - 1] for i, j in p) == 12, 'the cells of the path do not add up to 12'` },
      { name: "one row", stdin: "1 3\n2 -1 3\n", check: String.raw`b = [[2, -1, 3]]
assert lines[0] == '4', 'the first line should be: 4'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (1, 1), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(0, 1), (1, 0)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1] == (1, 3), 'the path must end in the last cell'
assert sum(b[i - 1][j - 1] for i, j in p) == 4, 'the cells of the path do not add up to 4'` },
      { name: "one column", stdin: "3 1\n1\n1\n1\n", check: String.raw`b = [[1], [1], [1]]
assert lines[0] == '3', 'the first line should be: 3'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (1, 1), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(0, 1), (1, 0)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1] == (3, 1), 'the path must end in the last cell'
assert sum(b[i - 1][j - 1] for i, j in p) == 3, 'the cells of the path do not add up to 3'` },
      { name: "all negative", stdin: "2 2\n-1 -5\n-2 -1\n", check: String.raw`b = [[-1, -5], [-2, -1]]
assert lines[0] == '-4', 'the first line should be: -4'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (1, 1), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(0, 1), (1, 0)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1] == (2, 2), 'the path must end in the last cell'
assert sum(b[i - 1][j - 1] for i, j in p) == -4, 'the cells of the path do not add up to -4'` },
      { name: "Greedy fails", stdin: "3 3\n1 2 1\n1 1 1\n9 9 1\n", check: String.raw`b = [[1, 2, 1], [1, 1, 1], [9, 9, 1]]
assert lines[0] == '21', 'the first line should be: 21'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (1, 1), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(0, 1), (1, 0)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1] == (3, 3), 'the path must end in the last cell'
assert sum(b[i - 1][j - 1] for i, j in p) == 21, 'the cells of the path do not add up to 21'` },
    ],
  },
  {
    id: "n32-3",
    title: "The knight and the pawns",
    lvl: 3,
    lesson: "l32",
    src: "Written exam models 1, 2, 4 · subject 3",
    task: [
      "On an `n x n` chess board there are a black knight and white pawns. The knight wants to meet as many pawns as possible and to end on the **last row**. It moves like a knight in chess, but only **downwards**, to a row with a larger number.",
      "Read `n > 4`, then the board (`n` rows with 0 = empty, 1 = pawn), then the row and the column of the knight, counted from 1. A pawn on the start cell counts too.",
      "Print `Maximum X pawns`, then the cells of the path, one per line, as `row column`. Any best path is accepted. Maximum complexity: `O(n²)`.",
    ],
    stdin: String.raw`5
0 0 0 0 0
0 0 1 0 0
0 1 0 0 0
0 0 1 0 0
0 0 0 0 1
1 1
`,
    starter: String.raw`n = int(input())
board = [[int(x) for x in input().split()] for _ in range(n)]
xs, ys = [int(x) - 1 for x in input().split()]
moves = [(1, -2), (1, 2), (2, -1), (2, 1)]
`,
    solution: String.raw`n = int(input())
board = [[int(x) for x in input().split()] for _ in range(n)]
xs, ys = [int(x) - 1 for x in input().split()]
moves = [(1, -2), (1, 2), (2, -1), (2, 1)]

dp = [[-1] * n for _ in range(n)]       # dp[i][j] = most pawns on a walk to (i, j), -1 = impossible
prev = [[None] * n for _ in range(n)]   # the cell before (i, j) on that walk
dp[xs][ys] = board[xs][ys]
for i in range(xs + 1, n):
    for j in range(n):
        for di, dj in moves:
            pi, pj = i - di, j - dj
            if pi >= 0 and 0 <= pj < n and dp[pi][pj] != -1:
                if dp[pi][pj] + board[i][j] > dp[i][j]:
                    dp[i][j] = dp[pi][pj] + board[i][j]
                    prev[i][j] = (pi, pj)

best = max(dp[n - 1])
print("Maximum", best, "pawns")
cell = (n - 1, dp[n - 1].index(best))
path = []
while cell is not None:
    path.append(cell)
    cell = prev[cell[0]][cell[1]]
for i, j in reversed(path):
    print(i + 1, j + 1)
`,
    hints: [
      "Write the four moves as pairs `(di, dj)`. The previous cell is `(i - di, j - dj)`.",
      "Mark the cells the knight cannot reach with -1, not with 0.",
      "The answer is the largest value on the last row.",
    ],
    explain: [
      "**Why DP**: the end of a best walk does not depend on how the knight arrived in a cell, so the part before must be a best walk to that cell (otherwise replace it). Many walks pass through the same cell, so each cell is solved once.",
      "All moves go down. So, filling row by row, the needed rows are complete.",
      "`n²` cells, 4 moves each: `O(n²)`.",
    ],
    tests: [
      { name: "exam example 1", stdin: "5\n0 0 0 0 0\n0 0 1 0 0\n0 1 0 0 0\n0 0 1 0 0\n0 0 0 0 1\n1 1\n", check: String.raw`b = [[0, 0, 0, 0, 0], [0, 0, 1, 0, 0], [0, 1, 0, 0, 0], [0, 0, 1, 0, 0], [0, 0, 0, 0, 1]]
assert lines[0] == 'Maximum 3 pawns', 'the first line should be: Maximum 3 pawns'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (1, 1), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(1, -2), (1, 2), (2, -1), (2, 1)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1][0] == 5, 'the path must end on the last row'
assert sum(b[i - 1][j - 1] for i, j in p) == 3, 'the cells of the path do not add up to 3'` },
      { name: "exam example 2", stdin: "5\n0 0 0 0 0\n0 0 0 1 0\n0 1 0 0 0\n0 0 1 1 0\n0 0 0 0 1\n1 1\n", check: String.raw`b = [[0, 0, 0, 0, 0], [0, 0, 0, 1, 0], [0, 1, 0, 0, 0], [0, 0, 1, 1, 0], [0, 0, 0, 0, 1]]
assert lines[0] == 'Maximum 2 pawns', 'the first line should be: Maximum 2 pawns'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (1, 1), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(1, -2), (1, 2), (2, -1), (2, 1)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1][0] == 5, 'the path must end on the last row'
assert sum(b[i - 1][j - 1] for i, j in p) == 2, 'the cells of the path do not add up to 2'` },
      { name: "no pawns", stdin: "5\n0 0 0 0 0\n0 0 0 0 0\n0 0 0 0 0\n0 0 0 0 0\n0 0 0 0 0\n2 3\n", check: String.raw`b = [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]]
assert lines[0] == 'Maximum 0 pawns', 'the first line should be: Maximum 0 pawns'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (2, 3), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(1, -2), (1, 2), (2, -1), (2, 1)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1][0] == 5, 'the path must end on the last row'
assert sum(b[i - 1][j - 1] for i, j in p) == 0, 'the cells of the path do not add up to 0'` },
      { name: "already on the last row", stdin: "5\n0 0 0 0 0\n0 0 1 0 0\n0 1 0 0 0\n0 0 1 0 0\n0 0 0 0 1\n5 5\n", check: String.raw`b = [[0, 0, 0, 0, 0], [0, 0, 1, 0, 0], [0, 1, 0, 0, 0], [0, 0, 1, 0, 0], [0, 0, 0, 0, 1]]
assert lines[0] == 'Maximum 1 pawns', 'the first line should be: Maximum 1 pawns'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (5, 5), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(1, -2), (1, 2), (2, -1), (2, 1)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1][0] == 5, 'the path must end on the last row'
assert sum(b[i - 1][j - 1] for i, j in p) == 1, 'the cells of the path do not add up to 1'` },
      { name: "6 x 6", stdin: "6\n1 0 1 1 0 1\n0 1 1 0 1 0\n1 1 0 1 0 1\n0 1 0 1 1 0\n1 0 1 0 1 1\n1 1 0 1 0 1\n1 4\n", check: String.raw`b = [[1, 0, 1, 1, 0, 1], [0, 1, 1, 0, 1, 0], [1, 1, 0, 1, 0, 1], [0, 1, 0, 1, 1, 0], [1, 0, 1, 0, 1, 1], [1, 1, 0, 1, 0, 1]]
assert lines[0] == 'Maximum 5 pawns', 'the first line should be: Maximum 5 pawns'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (1, 4), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(1, -2), (1, 2), (2, -1), (2, 1)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1][0] == 6, 'the path must end on the last row'
assert sum(b[i - 1][j - 1] for i, j in p) == 5, 'the cells of the path do not add up to 5'` },
    ],
  },
  {
    id: "n32-4",
    title: "The cricket and the ants",
    lvl: 3,
    lesson: "l32",
    src: "Written exam model 6 · subject 3",
    task: [
      "A cricket collects seeds on a field with `m` rows and `n` columns. It starts in the **top-right** corner and moves to a neighbouring cell to the west, to the south or to the south-west. It may stop in any cell of the last row.",
      "A value `c >= 0` is a number of seeds, and the cricket takes them all. A value `c < 0` means ants, who want `-c` seeds. The cricket may enter such a cell only if it **has** at least that many seeds, and it pays them.",
      "Read `m n` and the field. Print `maximum X seeds on the path`, where `X` is the largest number of seeds at the end, then the cells as `row column`, counted from 1. Any best path is accepted. The start value is not negative and at least one path exists. Maximum complexity: `O(mn)`.",
    ],
    stdin: String.raw`4 4
5 2 3 1
-14 7 1 -2
1 -10 -3 15
-1 6 12 2
`,
    starter: String.raw`m, n = [int(x) for x in input().split()]
c = [[int(x) for x in input().split()] for _ in range(m)]
`,
    solution: String.raw`m, n = [int(x) for x in input().split()]
c = [[int(x) for x in input().split()] for _ in range(m)]
moves = [(0, -1), (1, 0), (1, -1)]      # west, south, south-west

dp = [[-1] * n for _ in range(m)]       # dp[i][j] = most seeds after cell (i, j), -1 = impossible
prev = [[None] * n for _ in range(m)]
dp[0][n - 1] = c[0][n - 1]
for i in range(m):
    for j in range(n - 1, -1, -1):      # right to left: moves go west
        for di, dj in moves:
            pi, pj = i - di, j - dj
            if pi >= 0 and pj < n and dp[pi][pj] != -1:
                seeds = dp[pi][pj] + c[i][j]
                if seeds >= 0 and seeds > dp[i][j]:
                    dp[i][j] = seeds
                    prev[i][j] = (pi, pj)

best = max(dp[m - 1])
print("maximum", best, "seeds on the path")
cell = (m - 1, dp[m - 1].index(best))
path = []
while cell is not None:
    path.append(cell)
    cell = prev[cell[0]][cell[1]]
for i, j in reversed(path):
    print(i + 1, j + 1)
`,
    hints: [
      "`dp[i][j]` = the most seeds the cricket can have after cell `(i, j)`. If the result would be negative, the cell cannot be entered.",
      "One move stays in the same row and goes left. So fill each row from right to left.",
    ],
    explain: [
      "**Why the maximum is enough**: suppose the cricket can continue from a cell with some number of seeds. With more seeds it can make exactly the same moves and ends with more. So only the largest number matters for each cell.",
      "In the example, the path down the right side has a larger total (34), but it is not allowed: after 1 seed the ants ask for 2.",
      "Three moves per cell: `O(m·n)`.",
    ],
    tests: [
      { name: "exam example", stdin: "4 4\n5 2 3 1\n-14 7 1 -2\n1 -10 -3 15\n-1 6 12 2\n", check: String.raw`b = [[5, 2, 3, 1], [-14, 7, 1, -2], [1, -10, -3, 15], [-1, 6, 12, 2]]
assert lines[0] == 'maximum 20 seeds on the path', 'the first line should be: maximum 20 seeds on the path'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (1, 4), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(0, -1), (1, 0), (1, -1)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1][0] == 4, 'the path must end on the last row'
have = 0
for i, j in p:
    have += b[i - 1][j - 1]
    assert have >= 0, 'not enough seeds to enter cell ' + str((i, j))
assert sum(b[i - 1][j - 1] for i, j in p) == 20, 'the cells of the path do not add up to 20'` },
      { name: "one row", stdin: "1 3\n4 1 2\n", check: String.raw`b = [[4, 1, 2]]
assert lines[0] == 'maximum 7 seeds on the path', 'the first line should be: maximum 7 seeds on the path'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (1, 3), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(0, -1), (1, 0), (1, -1)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1][0] == 1, 'the path must end on the last row'
have = 0
for i, j in p:
    have += b[i - 1][j - 1]
    assert have >= 0, 'not enough seeds to enter cell ' + str((i, j))
assert sum(b[i - 1][j - 1] for i, j in p) == 7, 'the cells of the path do not add up to 7'` },
      { name: "ants take everything", stdin: "2 2\n0 3\n-9 -3\n", check: String.raw`b = [[0, 3], [-9, -3]]
assert lines[0] == 'maximum 0 seeds on the path', 'the first line should be: maximum 0 seeds on the path'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (1, 2), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(0, -1), (1, 0), (1, -1)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1][0] == 2, 'the path must end on the last row'
have = 0
for i, j in p:
    have += b[i - 1][j - 1]
    assert have >= 0, 'not enough seeds to enter cell ' + str((i, j))
assert sum(b[i - 1][j - 1] for i, j in p) == 0, 'the cells of the path do not add up to 0'` },
      { name: "stop early on the last row", stdin: "2 2\n1 1\n-5 4\n", check: String.raw`b = [[1, 1], [-5, 4]]
assert lines[0] == 'maximum 5 seeds on the path', 'the first line should be: maximum 5 seeds on the path'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0] == (1, 2), 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(0, -1), (1, 0), (1, -1)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1][0] == 2, 'the path must end on the last row'
have = 0
for i, j in p:
    have += b[i - 1][j - 1]
    assert have >= 0, 'not enough seeds to enter cell ' + str((i, j))
assert sum(b[i - 1][j - 1] for i, j in p) == 5, 'the cells of the path do not add up to 5'` },
    ],
  },
  {
    id: "n32-5",
    title: "The tired skier",
    lvl: 3,
    lesson: "l32",
    src: "Written exam model 7 · subject 3",
    task: [
      "A ski resort is an `n x n` board. A natural number is the fatigue collected in that cell. The value `-1` marks a cabin. A skier starts in **any** cell of the first row and moves one row down each time: straight, down-left or down-right. When he reaches a cabin he stops there for good. A cabin adds no fatigue.",
      "Read `n` and the board. Print `Largest fatigue X` for the path to a cabin with the largest total, then the cells of the path, as `row column`, counted from 1. Any best path is accepted. At least one cabin can be reached. Maximum complexity: `O(n²)`.",
    ],
    stdin: String.raw`4
5 2 6 11
-1 7 1 -1
4 10 3 5
1 6 -1 2
`,
    starter: String.raw`n = int(input())
c = [[int(x) for x in input().split()] for _ in range(n)]
`,
    solution: String.raw`n = int(input())
c = [[int(x) for x in input().split()] for _ in range(n)]

dp = [[-1] * n for _ in range(n)]       # dp[i][j] = largest fatigue when arriving in (i, j), -1 = impossible
prev = [[None] * n for _ in range(n)]
for j in range(n):
    dp[0][j] = max(c[0][j], 0)          # a cabin adds nothing
for i in range(1, n):
    for j in range(n):
        for pj in (j - 1, j, j + 1):    # column of the previous cell
            if 0 <= pj < n and c[i - 1][pj] != -1 and dp[i - 1][pj] != -1:
                total = dp[i - 1][pj] + max(c[i][j], 0)
                if total > dp[i][j]:
                    dp[i][j] = total
                    prev[i][j] = (i - 1, pj)

best = -1                               # the best cabin
for i in range(n):
    for j in range(n):
        if c[i][j] == -1 and dp[i][j] > best:
            best = dp[i][j]
            cell = (i, j)
print("Largest fatigue", best)
path = []
while cell is not None:
    path.append(cell)
    cell = prev[cell[0]][cell[1]]
for i, j in reversed(path):
    print(i + 1, j + 1)
`,
    hints: [
      "A cabin can be the last cell, but never the previous cell of a move.",
      "The answer is the largest `dp` among all cabins, on any row.",
    ],
    explain: [
      "`dp[i][j] = fatigue(i, j) + max(dp[i-1][j-1], dp[i-1][j], dp[i-1][j+1])`, using only previous cells that are reachable and are **not** cabins.",
      "Without that condition the skier would ski through cabins.",
      "Only 3 previous cells for each of the `n²` cells: `O(n²)`. Looking for the best cabin is also `O(n²)`.",
    ],
    tests: [
      { name: "exam example 1", stdin: "4\n5 2 6 11\n-1 7 1 -1\n4 10 3 5\n1 6 -1 2\n", check: String.raw`b = [[5, 2, 6, 11], [0, 7, 1, 0], [4, 10, 3, 5], [1, 6, 0, 2]]
assert lines[0] == 'Largest fatigue 23', 'the first line should be: Largest fatigue 23'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0][0] == 1, 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(1, -1), (1, 0), (1, 1)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
c = [[5, 2, 6, 11], [-1, 7, 1, -1], [4, 10, 3, 5], [1, 6, -1, 2]]
assert c[p[-1][0] - 1][p[-1][1] - 1] == -1, 'the path must end at a cabin'
assert all(c[i - 1][j - 1] != -1 for i, j in p[:-1]), 'the skier stops at the first cabin'
assert sum(b[i - 1][j - 1] for i, j in p) == 23, 'the cells of the path do not add up to 23'` },
      { name: "exam example 2", stdin: "4\n5 2 6 31\n-1 7 -1 -1\n4 10 3 5\n1 6 -1 2\n", check: String.raw`b = [[5, 2, 6, 31], [0, 7, 0, 0], [4, 10, 3, 5], [1, 6, 0, 2]]
assert lines[0] == 'Largest fatigue 31', 'the first line should be: Largest fatigue 31'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0][0] == 1, 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(1, -1), (1, 0), (1, 1)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
c = [[5, 2, 6, 31], [-1, 7, -1, -1], [4, 10, 3, 5], [1, 6, -1, 2]]
assert c[p[-1][0] - 1][p[-1][1] - 1] == -1, 'the path must end at a cabin'
assert all(c[i - 1][j - 1] != -1 for i, j in p[:-1]), 'the skier stops at the first cabin'
assert sum(b[i - 1][j - 1] for i, j in p) == 31, 'the cells of the path do not add up to 31'` },
      { name: "small", stdin: "2\n1 2\n-1 5\n", check: String.raw`b = [[1, 2], [0, 5]]
assert lines[0] == 'Largest fatigue 2', 'the first line should be: Largest fatigue 2'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0][0] == 1, 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(1, -1), (1, 0), (1, 1)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
c = [[1, 2], [-1, 5]]
assert c[p[-1][0] - 1][p[-1][1] - 1] == -1, 'the path must end at a cabin'
assert all(c[i - 1][j - 1] != -1 for i, j in p[:-1]), 'the skier stops at the first cabin'
assert sum(b[i - 1][j - 1] for i, j in p) == 2, 'the cells of the path do not add up to 2'` },
      { name: "cabin above a rich cell", stdin: "3\n3 1 9\n0 -1 -1\n-1 50 -1\n", check: String.raw`b = [[3, 1, 9], [0, 0, 0], [0, 50, 0]]
assert lines[0] == 'Largest fatigue 9', 'the first line should be: Largest fatigue 9'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0][0] == 1, 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(1, -1), (1, 0), (1, 1)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
c = [[3, 1, 9], [0, -1, -1], [-1, 50, -1]]
assert c[p[-1][0] - 1][p[-1][1] - 1] == -1, 'the path must end at a cabin'
assert all(c[i - 1][j - 1] != -1 for i, j in p[:-1]), 'the skier stops at the first cabin'
assert sum(b[i - 1][j - 1] for i, j in p) == 9, 'the cells of the path do not add up to 9'` },
    ],
  },
  {
    id: "n33-1",
    title: "0/1 knapsack with the items",
    lvl: 2,
    lesson: "l33",
    src: "Lab 12 · section 6",
    task: [
      "Write `knapsack(weights, values, W)`. Item `i` has weight `weights[i]` (at least 1) and value `values[i]`. Each item can be taken at most once, and the total weight must be at most `W`. Return a pair `(best value, list of chosen indices in increasing order)`. Indices start at 0. If several choices are best, return any of them.",
    ],
    starter: String.raw`def knapsack(weights, values, W):
    pass
`,
    solution: String.raw`def knapsack(weights, values, W):
    n = len(weights)
    # dp[i][c] = best value with the first i items and capacity c
    dp = [[0] * (W + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        w, v = weights[i - 1], values[i - 1]
        for c in range(W + 1):
            dp[i][c] = dp[i - 1][c]
            if w <= c and dp[i - 1][c - w] + v > dp[i][c]:
                dp[i][c] = dp[i - 1][c - w] + v
    chosen = []
    c = W
    for i in range(n, 0, -1):
        if dp[i][c] != dp[i - 1][c]:
            chosen.append(i - 1)
            c -= weights[i - 1]
    chosen.reverse()
    return dp[n][W], chosen
`,
    hints: [
      "For each item: leave it (`dp[i-1][c]`) or take it (`dp[i-1][c-w] + v`).",
      "To find the items, compare `dp[i][c]` with `dp[i-1][c]`, starting from the last item.",
    ],
    explain: [
      "If the value changes between row `i-1` and row `i`, the `i`-th item was needed, so it is in the solution. Then continue with the capacity that remains.",
      "In the test \"best ratio fails\", the item of weight 6 has the best value per kilogram, but then nothing else fits.",
      "Time and memory `O(n·W)`.",
    ],
    tests: [
      { name: "lab example", call: "knapsack([3, 1, 2, 5, 2], [2000, 1500, 200, 1800, 600], 7)", check: String.raw`w, v = [3, 1, 2, 5, 2], [2000, 1500, 200, 1800, 600]
best, ch = got
assert best == 4100, 'the best value is 4100'
assert ch == sorted(set(ch)), 'indices must be increasing and different'
assert sum(w[i] for i in ch) <= 7, 'too heavy'
assert sum(v[i] for i in ch) == best, 'these items do not have that value'` },
      { name: "nothing fits", call: "knapsack([5, 6], [10, 10], 4)", check: String.raw`w, v = [5, 6], [10, 10]
best, ch = got
assert best == 0, 'the best value is 0'
assert ch == sorted(set(ch)), 'indices must be increasing and different'
assert sum(w[i] for i in ch) <= 4, 'too heavy'
assert sum(v[i] for i in ch) == best, 'these items do not have that value'` },
      { name: "best ratio fails", call: "knapsack([6, 5, 5], [30, 24, 24], 10)", check: String.raw`w, v = [6, 5, 5], [30, 24, 24]
best, ch = got
assert best == 48, 'the best value is 48'
assert ch == sorted(set(ch)), 'indices must be increasing and different'
assert sum(w[i] for i in ch) <= 10, 'too heavy'
assert sum(v[i] for i in ch) == best, 'these items do not have that value'` },
      { name: "everything fits", call: "knapsack([1, 2], [5, 5], 10)", check: String.raw`w, v = [1, 2], [5, 5]
best, ch = got
assert best == 10, 'the best value is 10'
assert ch == sorted(set(ch)), 'indices must be increasing and different'
assert sum(w[i] for i in ch) <= 10, 'too heavy'
assert sum(v[i] for i in ch) == best, 'these items do not have that value'` },
    ],
  },
  {
    id: "n33-2",
    title: "Longest common subsequence",
    lvl: 2,
    lesson: "l33",
    src: "Lab 12 · section 5",
    task: [
      "Write `lcs(a, b)` that returns a longest string that can be obtained from both strings by deleting characters. If there are several, return any of them. If there is none, return `\"\"`.",
    ],
    starter: String.raw`def lcs(a, b):
    pass
`,
    solution: String.raw`def lcs(a, b):
    m, n = len(a), len(b)
    # dp[i][j] = length of the LCS of a[:i] and b[:j]
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    result = []
    i, j = m, n
    while i > 0 and j > 0:
        if a[i - 1] == b[j - 1]:
            result.append(a[i - 1])
            i -= 1
            j -= 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            i -= 1
        else:
            j -= 1
    result.reverse()
    return "".join(result)
`,
    hints: [
      "Compare the last characters of the two pieces.",
      "Walk back from the corner. When the characters are equal, keep the character and go diagonally.",
    ],
    explain: [
      "If the last characters are equal, some longest answer uses both of them. If they differ, they cannot both be the last character of the answer, so one of them can be dropped.",
      "The characters are collected from the end, so they are reversed. Time `O(m·n)`.",
    ],
    tests: [
      { name: "several answers", call: "lcs('ABCBDAB', 'BDCABA')", check: String.raw`for s in ('ABCBDAB', 'BDCABA'):
    it = iter(s)
    assert all(c in it for c in got), 'not a subsequence of ' + s
assert len(got) == 4, 'the longest has 4 characters'` },
      { name: "words", call: "lcs('DYNAMIC', 'PROGRAMMING')", check: String.raw`for s in ('DYNAMIC', 'PROGRAMMING'):
    it = iter(s)
    assert all(c in it for c in got), 'not a subsequence of ' + s
assert len(got) == 3, 'the longest has 3 characters'` },
      { name: "equal", call: "lcs('abc', 'abc')", check: String.raw`for s in ('abc', 'abc'):
    it = iter(s)
    assert all(c in it for c in got), 'not a subsequence of ' + s
assert len(got) == 3, 'the longest has 3 characters'` },
      { name: "nothing in common", call: "lcs(\"abc\", \"xyz\")", value: "''" },
      { name: "empty string", call: "lcs(\"\", \"abc\")", value: "''" },
    ],
  },
  {
    id: "n33-3",
    title: "Edit distance",
    lvl: 2,
    lesson: "l33",
    src: "Lab 12 · section 8",
    task: [
      "Write `distance(a, b)` that returns the smallest number of operations that turn the string `a` into the string `b`. One operation inserts a character, deletes a character, or replaces a character with another.",
    ],
    starter: String.raw`def distance(a, b):
    pass
`,
    solution: String.raw`def distance(a, b):
    m, n = len(a), len(b)
    # dp[i][j] = fewest operations that turn a[:i] into b[:j]
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]
`,
    hints: [
      "Turning a text of `i` characters into an empty one takes `i` deletes.",
      "`dp[i-1][j]` is delete, `dp[i][j-1]` is insert, `dp[i-1][j-1]` is replace.",
    ],
    explain: [
      "The last characters are either equal (free), or one of the three operations repairs the end. The rest is a smaller problem of the same kind.",
      "Time `O(m·n)`. If only the number is needed, two rows are enough: memory `O(n)`.",
    ],
    tests: [
      { name: "kitten", call: "distance(\"kitten\", \"sitting\")", value: "3" },
      { name: "only deletes", call: "distance(\"programming\", \"program\")", value: "4" },
      { name: "mixed", call: "distance(\"dynamic\", \"dynamite\")", value: "2" },
      { name: "from empty", call: "distance(\"\", \"abc\")", value: "3" },
      { name: "equal", call: "distance(\"sun\", \"sun\")", value: "0" },
    ],
  },
  {
    id: "n33-4",
    title: "Can we make the sum?",
    lvl: 1,
    lesson: "l33",
    task: [
      "Write `can_make(numbers, S)` that returns `True` if some of the natural numbers in the list (each used at most once) add up to exactly `S`, and `False` otherwise. The sum 0 can always be made, by choosing nothing. All numbers are at least 1.",
    ],
    starter: String.raw`def can_make(numbers, S):
    pass
`,
    solution: String.raw`def can_make(numbers, S):
    dp = [True] + [False] * S       # dp[s] = can the sum s be made?
    for x in numbers:
        for s in range(S, x - 1, -1):
            if dp[s - x]:
                dp[s] = True
    return dp[S]
`,
    hints: [
      "It is a knapsack that stores only yes or no.",
      "If `can_make([5], 10)` gives `True`, you use the same number twice. Go through the sums from large to small.",
    ],
    explain: [
      "`dp[s]` becomes `True` if `s` could already be made, or if `s - x` could be made without `x`.",
      "Going down from `S`, the value `dp[s-x]` was not changed yet in this round, so it does not contain `x`.",
      "Time `O(n·S)`. Trying all subsets would cost `O(2^n)`.",
    ],
    tests: [
      { name: "yes", call: "can_make([3, 34, 4, 12, 5], 9)", value: "True" },
      { name: "no", call: "can_make([3, 34, 4, 12, 5], 11)", value: "False" },
      { name: "each number once", call: "can_make([5], 10)", value: "False" },
      { name: "zero", call: "can_make([], 0)", value: "True" },
      { name: "must be fast", call: "can_make(list(range(2, 202, 2)), 5001)", value: "False" },
    ],
  },
  {
    id: "n33-5",
    title: "Two fair piles",
    lvl: 3,
    lesson: "l33",
    task: [
      "Several gifts have prices given in a list of natural numbers. Split all of them into two groups so that the difference between the two total prices is as small as possible. Write `split(prices)` that returns a pair `(difference, first group)`. The first group is a list with the prices in one of the two groups. Any best split is accepted.",
    ],
    starter: String.raw`def split(prices):
    pass
`,
    solution: String.raw`def split(prices):
    n = len(prices)
    total = sum(prices)
    # can[i][s] = True if some of the first i gifts cost exactly s
    can = [[False] * (total + 1) for _ in range(n + 1)]
    can[0][0] = True
    for i in range(1, n + 1):
        x = prices[i - 1]
        for s in range(total + 1):
            can[i][s] = can[i - 1][s] or (s >= x and can[i - 1][s - x])
    s = total // 2                  # the best sum that is at most half
    while not can[n][s]:
        s -= 1
    difference = total - 2 * s
    group = []
    for i in range(n, 0, -1):
        if not can[i - 1][s]:       # gift i is needed
            group.append(prices[i - 1])
            s -= prices[i - 1]
    return difference, group
`,
    hints: [
      "If one group costs `s`, the difference is `total - 2·s`. Which sums `s` are possible?",
      "Look for the largest possible sum that is at most half of the total.",
      "Keep the full table, so you can find which gifts were used.",
    ],
    explain: [
      "It is the yes/no knapsack for all sums, followed by a search from the middle downwards.",
      "Greedy (each gift to the poorer pile, largest first) gives 8+5+4 = 17 and 7+6 = 13 for the test `[8, 7, 6, 5, 4]`, but 8+7 = 6+5+4.",
      "Time `O(n·total)`.",
    ],
    tests: [
      { name: "equal piles", call: "split([3, 1, 1, 2, 2, 1])", check: String.raw`from collections import Counter
d, g = got
p = [3, 1, 1, 2, 2, 1]
assert not Counter(g) - Counter(p), 'the group contains gifts that do not exist'
assert abs(sum(p) - 2 * sum(g)) == d, 'the difference does not match the group'
assert d == 0, 'the smallest difference is 0'` },
      { name: "not possible equally", call: "split([5, 5, 3])", check: String.raw`from collections import Counter
d, g = got
p = [5, 5, 3]
assert not Counter(g) - Counter(p), 'the group contains gifts that do not exist'
assert abs(sum(p) - 2 * sum(g)) == d, 'the difference does not match the group'
assert d == 3, 'the smallest difference is 3'` },
      { name: "one gift", call: "split([7])", check: String.raw`from collections import Counter
d, g = got
p = [7]
assert not Counter(g) - Counter(p), 'the group contains gifts that do not exist'
assert abs(sum(p) - 2 * sum(g)) == d, 'the difference does not match the group'
assert d == 7, 'the smallest difference is 7'` },
      { name: "Greedy fails", call: "split([8, 7, 6, 5, 4])", check: String.raw`from collections import Counter
d, g = got
p = [8, 7, 6, 5, 4]
assert not Counter(g) - Counter(p), 'the group contains gifts that do not exist'
assert abs(sum(p) - 2 * sum(g)) == d, 'the difference does not match the group'
assert d == 0, 'the smallest difference is 0'` },
      { name: "no gifts", call: "split([])", check: String.raw`from collections import Counter
d, g = got
p = []
assert not Counter(g) - Counter(p), 'the group contains gifts that do not exist'
assert abs(sum(p) - 2 * sum(g)) == d, 'the difference does not match the group'
assert d == 0, 'the smallest difference is 0'` },
    ],
  },
  {
    id: "n34-1",
    title: "The metal bar",
    lvl: 2,
    lesson: "l34",
    src: "Written exam January 2025 · subject 3",
    task: [
      "A craftsman has a metal bar of length `L`. He has orders for pieces of lengths `l1, ..., lk`, with prices `p1, ..., pk`, and can sell any number of pieces of each length. Pieces of length 1 can always be sold.",
      "Read `L k`, then the `k` lengths, then the `k` prices (natural numbers). Print the largest gain on the first line, and the lengths of the pieces on the second line, in increasing order, separated by spaces. Any best cutting is accepted. Maximum complexity: `O(k·L)`.",
      "Try to write the whole exam answer on paper first: state, recurrence, proof, program, complexity.",
    ],
    stdin: String.raw`9 5
1 2 4 5 6
5 6 21 22 23
`,
    starter: String.raw`L, k = [int(x) for x in input().split()]
lengths = [int(x) for x in input().split()]
prices = [int(x) for x in input().split()]
`,
    solution: String.raw`L, k = [int(x) for x in input().split()]
lengths = [int(x) for x in input().split()]
prices = [int(x) for x in input().split()]

dp = [0] * (L + 1)          # dp[x] = largest gain for a bar of length x
cut = [0] * (L + 1)         # cut[x] = one piece from a best cutting of x
for x in range(1, L + 1):
    dp[x] = -1
    for i in range(k):
        if lengths[i] <= x and dp[x - lengths[i]] + prices[i] > dp[x]:
            dp[x] = dp[x - lengths[i]] + prices[i]
            cut[x] = lengths[i]

count = [0] * (L + 1)       # count[y] = number of pieces of length y
x = L
while x > 0:
    count[cut[x]] += 1
    x -= cut[x]
print(dp[L])
print(*[y for y in range(1, L + 1) for _ in range(count[y])])
`,
    hints: [
      "`dp[x]` = the largest gain from a bar of length `x`. What is one piece of the best cutting?",
      "`cut[x]` remembers that piece. Then walk back: `x -= cut[x]`.",
    ],
    explain: [
      "**Correct**: a best cutting of `x` contains some piece `l_i`. The rest must be a best cutting of `x - l_i`, otherwise replace it with a better one. So the maximum over all `i` is the best gain.",
      "**Complexity**: `L` values, `k` choices each: `O(k·L)`. Counting the pieces per length avoids sorting, so nothing is above the limit.",
      "Prices may be 0, so `dp[x]` starts at -1. Otherwise `cut[x]` could stay 0 and the last loop would never end.",
      "This is the unbounded knapsack: each length can be used again.",
    ],
    tests: [
      { name: "exam example", stdin: "9 5\n1 2 4 5 6\n5 6 21 22 23\n", check: String.raw`price = dict(zip([1, 2, 4, 5, 6], [5, 6, 21, 22, 23]))
assert lines[0].strip() == '47', 'the largest gain is 47'
x = [int(v) for v in lines[1].split()]
assert sum(x) == 9 and all(v in price for v in x), 'these pieces do not make a bar of length 9'
assert x == sorted(x), 'the lengths must be in increasing order'
assert sum(price[v] for v in x) == 47, 'these pieces do not bring 47'` },
      { name: "only ones", stdin: "3 1\n1\n2\n", check: String.raw`price = dict(zip([1], [2]))
assert lines[0].strip() == '6', 'the largest gain is 6'
x = [int(v) for v in lines[1].split()]
assert sum(x) == 3 and all(v in price for v in x), 'these pieces do not make a bar of length 3'
assert x == sorted(x), 'the lengths must be in increasing order'
assert sum(price[v] for v in x) == 6, 'these pieces do not bring 6'` },
      { name: "lengths not sorted", stdin: "7 3\n5 1 3\n11 1 7\n", check: String.raw`price = dict(zip([5, 1, 3], [11, 1, 7]))
assert lines[0].strip() == '15', 'the largest gain is 15'
x = [int(v) for v in lines[1].split()]
assert sum(x) == 7 and all(v in price for v in x), 'these pieces do not make a bar of length 7'
assert x == sorted(x), 'the lengths must be in increasing order'
assert sum(price[v] for v in x) == 15, 'these pieces do not bring 15'` },
      { name: "pieces of price 0", stdin: "4 2\n1 9\n0 100\n", check: String.raw`price = dict(zip([1, 9], [0, 100]))
assert lines[0].strip() == '0', 'the largest gain is 0'
x = [int(v) for v in lines[1].split()]
assert sum(x) == 4 and all(v in price for v in x), 'these pieces do not make a bar of length 4'
assert x == sorted(x), 'the lengths must be in increasing order'
assert sum(price[v] for v in x) == 0, 'these pieces do not bring 0'` },
      { name: "longer bar", stdin: "50 4\n1 7 11 13\n1 10 17 19\n", check: String.raw`price = dict(zip([1, 7, 11, 13], [1, 10, 17, 19]))
assert lines[0].strip() == '74', 'the largest gain is 74'
x = [int(v) for v in lines[1].split()]
assert sum(x) == 50 and all(v in price for v in x), 'these pieces do not make a bar of length 50'
assert x == sorted(x), 'the lengths must be in increasing order'
assert sum(price[v] for v in x) == 74, 'these pieces do not bring 74'` },
    ],
  },
  {
    id: "n34-2",
    title: "The bar with a price for every length",
    lvl: 2,
    lesson: "l34",
    src: "Written exam February 2020 · subject 3",
    task: [
      "A bar of `n` metres can be cut into pieces of any whole length from 1 to `n`. `prices[i]` is the price of a piece of length `i + 1`. Write `cut_bar(prices)` for a bar of length `n = len(prices)`. Return a pair `(largest gain, list of the piece lengths)`. The order of the pieces does not matter and any best cutting is accepted. Maximum complexity: `O(n²)`.",
    ],
    starter: String.raw`def cut_bar(prices):
    pass
`,
    solution: String.raw`def cut_bar(prices):
    n = len(prices)
    dp = [0] * (n + 1)          # dp[x] = largest gain for a bar of length x
    cut = [0] * (n + 1)         # cut[x] = one piece from a best cutting of x
    for x in range(1, n + 1):
        dp[x] = -1
        for y in range(1, x + 1):
            if prices[y - 1] + dp[x - y] > dp[x]:
                dp[x] = prices[y - 1] + dp[x - y]
                cut[x] = y
    pieces = []
    x = n
    while x > 0:
        pieces.append(cut[x])
        x -= cut[x]
    return dp[n], pieces
`,
    hints: [
      "Which length can one piece of the best cutting have?",
      "It is the metal bar problem with `k = n` lengths: 1, 2, ..., n.",
    ],
    explain: [
      "`dp[x] = max(prices[y-1] + dp[x-y])` for `y` from 1 to `x`.",
      "The number of steps is `1 + 2 + ... + n = n(n+1)/2`, so the time is `O(n²)`, as required.",
      "For the example, 1 + 2 + 2 metres bring 2 + 5 + 5 = 12.",
    ],
    tests: [
      { name: "exam example", call: "cut_bar([2, 5, 6, 8, 10])", check: String.raw`p = [2, 5, 6, 8, 10]
best, x = got
assert best == 12, 'the largest gain is 12'
assert sum(x) == 5 and all(v >= 1 for v in x), 'the pieces do not make the bar'
assert sum(p[v - 1] for v in x) == best, 'the pieces do not bring that gain'` },
      { name: "do not cut", call: "cut_bar([1, 1, 1, 50])", check: String.raw`p = [1, 1, 1, 50]
best, x = got
assert best == 50, 'the largest gain is 50'
assert sum(x) == 4 and all(v >= 1 for v in x), 'the pieces do not make the bar'
assert sum(p[v - 1] for v in x) == best, 'the pieces do not bring that gain'` },
      { name: "only ones", call: "cut_bar([3, 4, 5])", check: String.raw`p = [3, 4, 5]
best, x = got
assert best == 9, 'the largest gain is 9'
assert sum(x) == 3 and all(v >= 1 for v in x), 'the pieces do not make the bar'
assert sum(p[v - 1] for v in x) == best, 'the pieces do not bring that gain'` },
      { name: "one metre", call: "cut_bar([7])", check: String.raw`p = [7]
best, x = got
assert best == 7, 'the largest gain is 7'
assert sum(x) == 1 and all(v >= 1 for v in x), 'the pieces do not make the bar'
assert sum(p[v - 1] for v in x) == best, 'the pieces do not bring that gain'` },
      { name: "longer", call: "cut_bar([1, 5, 8, 9, 10, 17, 17, 20, 24, 30, 31])", check: String.raw`p = [1, 5, 8, 9, 10, 17, 17, 20, 24, 30, 31]
best, x = got
assert best == 31, 'the largest gain is 31'
assert sum(x) == 11 and all(v >= 1 for v in x), 'the pieces do not make the bar'
assert sum(p[v - 1] for v in x) == best, 'the pieces do not bring that gain'` },
    ],
  },
  {
    id: "n34-3",
    title: "The knight that goes right",
    lvl: 3,
    lesson: "l34",
    src: "Written exam model 3 · subject 3",
    task: [
      "On an `n x n` board (`n > 4`) there are pawns (value 1, worth 1 point), rooks (value 2, worth 2 points) and empty cells (0). A knight is placed on **any** cell of the first column. It moves like a chess knight, but only to the **right**, and must end on the last column. It collects the points of all the cells it stands on.",
      "Read `n` and the board. Print `Maximum score X`, then the cells of the path as `row column`, counted from 1. Any best path is accepted. Maximum complexity: `O(n²)`.",
    ],
    stdin: String.raw`6
0 0 1 0 0 0
0 0 2 2 0 1
0 0 0 2 0 2
0 0 2 0 1 0
0 0 0 0 0 0
0 0 1 0 0 0
`,
    starter: String.raw`n = int(input())
board = [[int(x) for x in input().split()] for _ in range(n)]
`,
    solution: String.raw`n = int(input())
board = [[int(x) for x in input().split()] for _ in range(n)]
moves = [(-2, 1), (2, 1), (-1, 2), (1, 2)]

dp = [[-1] * n for _ in range(n)]       # dp[i][j] = best score on a walk to (i, j), -1 = impossible
prev = [[None] * n for _ in range(n)]
for i in range(n):
    dp[i][0] = board[i][0]              # the knight can start on any row
for j in range(1, n):                   # column by column
    for i in range(n):
        for di, dj in moves:
            pi, pj = i - di, j - dj
            if 0 <= pi < n and pj >= 0 and dp[pi][pj] != -1:
                if dp[pi][pj] + board[i][j] > dp[i][j]:
                    dp[i][j] = dp[pi][pj] + board[i][j]
                    prev[i][j] = (pi, pj)

row = 0                                 # best row on the last column
for i in range(n):
    if dp[i][n - 1] > dp[row][n - 1]:
        row = i
print("Maximum score", dp[row][n - 1])
path = []
cell = (row, n - 1)
while cell is not None:
    path.append(cell)
    cell = prev[cell[0]][cell[1]]
for i, j in reversed(path):
    print(i + 1, j + 1)
`,
    hints: [
      "It is the knight problem turned by 90 degrees. What must the outer loop go over?",
      "Every cell of the first column is a base case.",
    ],
    explain: [
      "All moves increase the column, so the table is filled **column by column**. Filling it row by row would read cells that are not ready.",
      "The start is free, so all cells of the first column are base cases. The end is free too, so we take the best cell of the last column.",
      "The maximum score 6 in the exam model is right, but the path printed there (`1 3`, `3 4`, `4 2`, `6 3`) is not: it starts on column 3, goes left, and collects 4 points. A correct path is `3 1`, `4 3`, `2 4`, `4 5`, `2 6`.",
      "`n²` cells and 4 moves: `O(n²)`.",
    ],
    tests: [
      { name: "board from the exam model", stdin: "6\n0 0 1 0 0 0\n0 0 2 2 0 1\n0 0 0 2 0 2\n0 0 2 0 1 0\n0 0 0 0 0 0\n0 0 1 0 0 0\n", check: String.raw`b = [[0, 0, 1, 0, 0, 0], [0, 0, 2, 2, 0, 1], [0, 0, 0, 2, 0, 2], [0, 0, 2, 0, 1, 0], [0, 0, 0, 0, 0, 0], [0, 0, 1, 0, 0, 0]]
assert lines[0] == 'Maximum score 6', 'the first line should be: Maximum score 6'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0][1] == 1, 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(-2, 1), (2, 1), (-1, 2), (1, 2)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1][1] == 6, 'the path must end on the last column'
assert sum(b[i - 1][j - 1] for i, j in p) == 6, 'the cells of the path do not add up to 6'` },
      { name: "empty board", stdin: "5\n0 0 0 0 0\n0 0 0 0 0\n0 0 0 0 0\n0 0 0 0 0\n0 0 0 0 0\n", check: String.raw`b = [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]]
assert lines[0] == 'Maximum score 0', 'the first line should be: Maximum score 0'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0][1] == 1, 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(-2, 1), (2, 1), (-1, 2), (1, 2)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1][1] == 5, 'the path must end on the last column'
assert sum(b[i - 1][j - 1] for i, j in p) == 0, 'the cells of the path do not add up to 0'` },
      { name: "start matters", stdin: "5\n0 0 0 0 0\n2 0 0 0 0\n0 0 0 0 0\n0 0 0 0 0\n1 0 0 0 0\n", check: String.raw`b = [[0, 0, 0, 0, 0], [2, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [1, 0, 0, 0, 0]]
assert lines[0] == 'Maximum score 2', 'the first line should be: Maximum score 2'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0][1] == 1, 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(-2, 1), (2, 1), (-1, 2), (1, 2)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1][1] == 5, 'the path must end on the last column'
assert sum(b[i - 1][j - 1] for i, j in p) == 2, 'the cells of the path do not add up to 2'` },
      { name: "5 x 5", stdin: "5\n1 0 2 0 1\n0 2 0 1 0\n1 0 1 0 2\n0 1 0 2 0\n2 0 1 0 1\n", check: String.raw`b = [[1, 0, 2, 0, 1], [0, 2, 0, 1, 0], [1, 0, 1, 0, 2], [0, 1, 0, 2, 0], [2, 0, 1, 0, 1]]
assert lines[0] == 'Maximum score 5', 'the first line should be: Maximum score 5'
p = [tuple(int(x) for x in l.split()) for l in lines[1:]]
assert p and all(1 <= i <= len(b) and 1 <= j <= len(b[0]) for i, j in p), 'a cell is outside the board'
assert p[0][1] == 1, 'the path starts in a wrong cell'
assert all((c - a, d - e) in [(-2, 1), (2, 1), (-1, 2), (1, 2)] for (a, e), (c, d) in zip(p, p[1:])), 'a move is not allowed'
assert p[-1][1] == 5, 'the path must end on the last column'
assert sum(b[i - 1][j - 1] for i, j in p) == 5, 'the cells of the path do not add up to 5'` },
    ],
  },
  {
    id: "n34-4",
    title: "Shows with tickets",
    lvl: 3,
    lesson: "l34",
    task: [
      "Each show is a triple `(start, end, income)` with `start < end`. One hall can host one show at a time. A show may begin exactly when another ends. Write `best_income(shows)` that returns the largest total income of shows that do not overlap. For an empty list return 0. Maximum complexity: `O(n²)`.",
      "Greedy solves this problem when we only want the **number** of shows. With incomes it does not work any more.",
    ],
    starter: String.raw`def best_income(shows):
    pass
`,
    solution: String.raw`def best_income(shows):
    shows = sorted(shows, key=lambda t: t[1])      # by end time
    n = len(shows)
    dp = [0] * n            # dp[i] = best income if show i is the LAST one
    for i in range(n):
        start, end, income = shows[i]
        best = 0
        for j in range(i):
            if shows[j][1] <= start and dp[j] > best:
                best = dp[j]
        dp[i] = best + income
    return max(dp, default=0)
`,
    hints: [
      "Sort by end time. Then use a state of the form \"show `i` is the last one\".",
      "Which shows can come right before show `i`?",
    ],
    explain: [
      "The same pattern as the longest increasing subsequence: `dp[i] = income[i] + max(dp[j])` over shows `j` that end before `i` starts.",
      "Sorting by end time guarantees that such a `j` comes before `i` in the list, so `dp[j]` is ready.",
      "Why Greedy fails: the show that ends first may bring little money and block a rich one.",
      "Sorting is `O(n log n)`, the two loops `O(n²)`, together `O(n²)`.",
    ],
    tests: [
      { name: "Greedy by end fails", call: "best_income([(1, 3, 5), (2, 6, 20), (6, 8, 4)])", value: "24" },
      { name: "touching shows", call: "best_income([(1, 2, 3), (2, 3, 4)])", value: "7" },
      { name: "no shows", call: "best_income([])", value: "0" },
      { name: "all overlap", call: "best_income([(1, 9, 3), (2, 8, 7), (3, 7, 5)])", value: "7" },
      { name: "not sorted", call: "best_income([(9, 11, 6), (1, 4, 5), (5, 9, 11), (3, 5, 6), (0, 6, 8)])", value: "23" },
    ],
  },
  {
    id: "n35-1",
    title: "All permutations",
    lvl: 1,
    lesson: "l35",
    src: "Written exam model 2023 · subject 4",
    task: [
      "Read a natural number `n >= 1`. Print all permutations of the set `{1, 2, ..., n}`, one per line, with the numbers separated by one space. The lines may be in any order. Use backtracking, not `itertools`.",
    ],
    stdin: String.raw`3
`,
    starter: String.raw`n = int(input())
sol = [0] * (n + 1)      # sol[k] = the number on position k

def back(k):
    pass

back(1)
`,
    solution: String.raw`def back(k):
    for v in range(1, n + 1):
        sol[k] = v
        if v not in sol[1:k]:           # different from all the numbers before it
            if k == n:
                print(*sol[1:])
            else:
                back(k + 1)

n = int(input())
sol = [0] * (n + 1)                     # sol[k] = the number on position k
back(1)
`,
    hints: [
      "Values for `sol[k]`: 1 to `n`. Valid: not among `sol[1:k]`. Solution: `k == n`.",
    ],
    explain: [
      "Every position tries every number, and a repeated number stops the branch at once. So each permutation is built exactly once.",
      "There are `n!` solutions of length `n`, so at least `n·n!` steps are needed just to print them.",
      "The test `v not in sol[1:k]` costs up to `n`. A list `used` of `True` and `False` would make it `O(1)`.",
    ],
    tests: [
      { name: "n = 3", stdin: "3\n", anyOrder: true, stdout: "1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1\n" },
      { name: "n = 1", stdin: "1\n", anyOrder: true, stdout: "1\n" },
      { name: "n = 2", stdin: "2\n", anyOrder: true, stdout: "1 2\n2 1\n" },
      { name: "n = 4", stdin: "4\n", anyOrder: true, stdout: "1 2 3 4\n1 2 4 3\n1 3 2 4\n1 3 4 2\n1 4 2 3\n1 4 3 2\n2 1 3 4\n2 1 4 3\n2 3 1 4\n2 3 4 1\n2 4 1 3\n2 4 3 1\n3 1 2 4\n3 1 4 2\n3 2 1 4\n3 2 4 1\n3 4 1 2\n3 4 2 1\n4 1 2 3\n4 1 3 2\n4 2 1 3\n4 2 3 1\n4 3 1 2\n4 3 2 1\n" },
    ],
  },
  {
    id: "n35-2",
    title: "Teams of m",
    lvl: 1,
    lesson: "l35",
    task: [
      "Read `n` and `m` from one line (`1 <= m <= n`). Print all ways to choose a team of `m` people out of `1, 2, ..., n`. The order inside a team does not matter, so print each team once, with its numbers in **increasing** order, separated by spaces. The lines may be in any order.",
    ],
    stdin: String.raw`4 2
`,
    starter: String.raw`n, m = [int(x) for x in input().split()]
`,
    solution: String.raw`def back(k):
    for v in range(sol[k - 1] + 1, n + 1):      # larger than the previous one
        sol[k] = v
        if k == m:
            print(*sol[1:])
        else:
            back(k + 1)

n, m = [int(x) for x in input().split()]
sol = [0] * (m + 1)                             # sol[k] = the k-th person, sol[0] = 0
back(1)
`,
    hints: [
      "If you always write a team in increasing order, how do you choose the first value for `sol[k]`?",
    ],
    explain: [
      "`range(sol[k-1] + 1, n + 1)` makes every team strictly increasing. So no person repeats, and each team appears once.",
      "No validity test is needed: the values are already good.",
      "You can prune more: `v` may go only up to `n - (m - k)`, so that enough larger numbers remain.",
    ],
    tests: [
      { name: "4 choose 2", stdin: "4 2\n", anyOrder: true, stdout: "1 2\n1 3\n1 4\n2 3\n2 4\n3 4\n" },
      { name: "5 choose 3", stdin: "5 3\n", anyOrder: true, stdout: "1 2 3\n1 2 4\n1 2 5\n1 3 4\n1 3 5\n1 4 5\n2 3 4\n2 3 5\n2 4 5\n3 4 5\n" },
      { name: "3 choose 3", stdin: "3 3\n", anyOrder: true, stdout: "1 2 3\n" },
      { name: "4 choose 1", stdin: "4 1\n", anyOrder: true, stdout: "1\n2\n3\n4\n" },
    ],
  },
  {
    id: "n35-3",
    title: "All subsets",
    lvl: 2,
    lesson: "l35",
    task: [
      "Write `subsets(items)` that returns a list with all subsets of a list of different items. Each subset is a list that keeps the items in their original order. The empty subset is included. The order of the subsets does not matter. Do not use `itertools`.",
    ],
    starter: String.raw`def subsets(items):
    result = []
    return result
`,
    solution: String.raw`def subsets(items):
    n = len(items)
    result = []
    sol = [0] * (n + 1)         # sol[k] = 1 if item k is in the subset, else 0

    def back(k):
        if k > n:               # all items are decided
            result.append([items[i - 1] for i in range(1, n + 1) if sol[i] == 1])
            return
        for v in (0, 1):
            sol[k] = v
            back(k + 1)

    back(1)
    return result
`,
    hints: [
      "For each item there are only two possibilities: in or out.",
      "Add a new list to the result, never `sol` itself: the same `sol` is changed later.",
    ],
    explain: [
      "Each item is decided with 0 or 1, so there are `2^n` subsets.",
      "Here the solution test is at the start of `back`, with `k > n`. It is another common form of the template, and it also works for an empty list.",
    ],
    tests: [
      { name: "three numbers", call: "subsets([1, 2, 3])", check: String.raw`want = [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]
assert isinstance(got, list) and sorted(got) == sorted(want), 'missing, repeated or wrong subsets'` },
      { name: "letters", call: "subsets(['a', 'b'])", check: String.raw`want = [[], ['a'], ['b'], ['a', 'b']]
assert isinstance(got, list) and sorted(got) == sorted(want), 'missing, repeated or wrong subsets'` },
      { name: "one item", call: "subsets([5])", check: String.raw`want = [[], [5]]
assert isinstance(got, list) and sorted(got) == sorted(want), 'missing, repeated or wrong subsets'` },
      { name: "no items", call: "subsets([])", check: String.raw`want = [[]]
assert isinstance(got, list) and sorted(got) == sorted(want), 'missing, repeated or wrong subsets'` },
    ],
  },
  {
    id: "n35-4",
    title: "Words from letters, no repeats",
    lvl: 2,
    lesson: "l35",
    task: [
      "Read a word, possibly with repeated letters. Print all **different** words that use all its letters (rearrangements), one per line, in any order. For `aab` these are `aab`, `aba`, `baa`.",
    ],
    stdin: String.raw`aab
`,
    starter: String.raw`word = input()
`,
    solution: String.raw`def back(k):
    for c in letters:                   # each different letter once
        sol[k] = c
        if sol[1:k + 1].count(c) <= word.count(c):
            if k == n:
                print("".join(sol[1:]))
            else:
                back(k + 1)

word = input()
n = len(word)
letters = sorted(set(word))             # the different letters
sol = [""] * (n + 1)                    # sol[k] = the letter on position k
back(1)
`,
    hints: [
      "Loop over the **different** letters, not over the positions of the word.",
      "A letter may appear in `sol` at most as many times as in the word.",
    ],
    explain: [
      "If you loop over positions, the two `a` letters of `aab` are treated as different, and every word is printed twice.",
      "With one attempt per different letter, two solutions always differ in some place. The test with `count` replaces \"not used yet\".",
    ],
    tests: [
      { name: "aab", stdin: "aab\n", anyOrder: true, stdout: "aab\naba\nbaa\n" },
      { name: "abc", stdin: "abc\n", anyOrder: true, stdout: "abc\nacb\nbac\nbca\ncab\ncba\n" },
      { name: "zzz", stdin: "zzz\n", anyOrder: true, stdout: "zzz\n" },
      { name: "anna", stdin: "anna\n", anyOrder: true, stdout: "aann\nanan\nanna\nnaan\nnana\nnnaa\n" },
    ],
  },
  {
    id: "n35-5",
    title: "No two ones together",
    lvl: 1,
    lesson: "l35",
    task: [
      "Read `n >= 1`. Print all strings of length `n` made of `0` and `1` that do not contain two neighbouring ones. One string per line, in any order.",
    ],
    stdin: String.raw`3
`,
    starter: String.raw`n = int(input())
`,
    solution: String.raw`def back(k):
    for v in (0, 1):
        sol[k] = v
        if v == 0 or sol[k - 1] == 0:       # a 1 must not follow a 1
            if k == n:
                print(*sol[1:], sep="")
            else:
                back(k + 1)

n = int(input())
sol = [0] * (n + 1)                         # sol[k] = the k-th character
back(1)
`,
    hints: [
      "Compare the new digit only with the one before it.",
      "`sol[0] = 0` makes the first position work without a special case.",
    ],
    explain: [
      "Only the new pair `sol[k-1], sol[k]` must be checked. Earlier pairs were checked before.",
      "How many such strings are there? 2, 3, 5, 8, ...: Fibonacci. If the question were only \"how many\", DP would answer it in `O(n)`. Backtracking is for **listing** them.",
    ],
    tests: [
      { name: "n = 3", stdin: "3\n", anyOrder: true, stdout: "000\n001\n010\n100\n101\n" },
      { name: "n = 1", stdin: "1\n", anyOrder: true, stdout: "0\n1\n" },
      { name: "n = 2", stdin: "2\n", anyOrder: true, stdout: "00\n01\n10\n" },
      { name: "n = 6", stdin: "6\n", anyOrder: true, stdout: "000000\n000001\n000010\n000100\n000101\n001000\n001001\n001010\n010000\n010001\n010010\n010100\n010101\n100000\n100001\n100010\n100100\n100101\n101000\n101001\n101010\n" },
    ],
  },
  {
    id: "s7-4a",
    title: "Sums, order does not matter",
    lvl: 1,
    lesson: "l36",
    src: "Seminar 7 (last year) · problem 4a",
    task: [
      "Read `n >= 1`. Print all ways to write `n` as a sum of natural numbers `>= 1`. The order of the terms does not matter, so print each sum once, with its terms in **non-decreasing** order, joined by `+`. The number `n` alone is also a sum. One sum per line, in any order of the lines.",
    ],
    stdin: String.raw`4
`,
    starter: String.raw`n = int(input())
`,
    solution: String.raw`def back(k, s):                             # s = sum of sol[1..k-1]
    first = 1 if k == 1 else sol[k - 1]
    for v in range(first, n - s + 1):
        sol[k] = v
        if s + v == n:
            print(*sol[1:k + 1], sep="+")
        else:
            back(k + 1, s + v)

n = int(input())
sol = [0] * (n + 1)                         # sol[k] = the k-th term
back(1, 0)
`,
    hints: [
      "Start the values from the previous term.",
      "`sol[0]` is 0, but the first term must be at least 1.",
    ],
    explain: [
      "Non-decreasing order gives exactly one form for each sum, so `1+3` is printed and `3+1` is not.",
      "The range ends at `n - s`, what is still missing, so the sum never passes `n`.",
      "The program from the seminar also calls `back` after a complete sum. That is harmless, because then the range is empty.",
    ],
    tests: [
      { name: "n = 4", stdin: "4\n", anyOrder: true, stdout: "1+1+1+1\n1+1+2\n1+3\n2+2\n4\n" },
      { name: "n = 1", stdin: "1\n", anyOrder: true, stdout: "1\n" },
      { name: "n = 6", stdin: "6\n", anyOrder: true, stdout: "1+1+1+1+1+1\n1+1+1+1+2\n1+1+1+3\n1+1+2+2\n1+1+4\n1+2+3\n1+5\n2+2+2\n2+4\n3+3\n6\n" },
      { name: "n = 9", stdin: "9\n", anyOrder: true, stdout: "1+1+1+1+1+1+1+1+1\n1+1+1+1+1+1+1+2\n1+1+1+1+1+1+3\n1+1+1+1+1+2+2\n1+1+1+1+1+4\n1+1+1+1+2+3\n1+1+1+1+5\n1+1+1+2+2+2\n1+1+1+2+4\n1+1+1+3+3\n1+1+1+6\n1+1+2+2+3\n1+1+2+5\n1+1+3+4\n1+1+7\n1+2+2+2+2\n1+2+2+4\n1+2+3+3\n1+2+6\n1+3+5\n1+4+4\n1+8\n2+2+2+3\n2+2+5\n2+3+4\n2+7\n3+3+3\n3+6\n4+5\n9\n" },
    ],
  },
  {
    id: "s7-4b",
    title: "Sums with different terms",
    lvl: 1,
    lesson: "l36",
    src: "Seminar 7 (last year) · problem 4b",
    task: [
      "Read `n >= 1`. Print all ways to write `n` as a sum of **different** natural numbers `>= 1`. The order matters: `1+3` and `3+1` are two ways. Join the terms with `+`, one sum per line, in any order of the lines.",
    ],
    stdin: String.raw`4
`,
    starter: String.raw`n = int(input())
`,
    solution: String.raw`def back(k, s):                             # s = sum of sol[1..k-1]
    for v in range(1, n - s + 1):
        sol[k] = v
        if v not in sol[1:k]:               # different from all the terms before
            if s + v == n:
                print(*sol[1:k + 1], sep="+")
            else:
                back(k + 1, s + v)

n = int(input())
sol = [0] * (n + 1)                         # sol[k] = the k-th term
back(1, 0)
`,
    hints: [
      "Values 1 to `n - s`, and the validity test from permutations.",
    ],
    explain: [
      "The order matters, so the values start from 1. \"Different\" is the same test as for permutations: `v not in sol[1:k]`.",
    ],
    tests: [
      { name: "n = 4", stdin: "4\n", anyOrder: true, stdout: "1+3\n3+1\n4\n" },
      { name: "n = 1", stdin: "1\n", anyOrder: true, stdout: "1\n" },
      { name: "n = 6", stdin: "6\n", anyOrder: true, stdout: "1+2+3\n1+3+2\n1+5\n2+1+3\n2+3+1\n2+4\n3+1+2\n3+2+1\n4+2\n5+1\n6\n" },
      { name: "n = 9", stdin: "9\n", anyOrder: true, stdout: "1+2+6\n1+3+5\n1+5+3\n1+6+2\n1+8\n2+1+6\n2+3+4\n2+4+3\n2+6+1\n2+7\n3+1+5\n3+2+4\n3+4+2\n3+5+1\n3+6\n4+2+3\n4+3+2\n4+5\n5+1+3\n5+3+1\n5+4\n6+1+2\n6+2+1\n6+3\n7+2\n8+1\n9\n" },
    ],
  },
  {
    id: "s7-4c",
    title: "Different terms, order does not matter",
    lvl: 1,
    lesson: "l36",
    src: "Seminar 7 (last year) · problem 4c",
    task: [
      "Read `n >= 1`. Print all ways to write `n` as a sum of **different** natural numbers `>= 1`, where the order does **not** matter. Print the terms in increasing order, joined by `+`, one sum per line, in any order of the lines.",
    ],
    stdin: String.raw`4
`,
    starter: String.raw`n = int(input())
`,
    solution: String.raw`def back(k, s):                             # s = sum of sol[1..k-1]
    for v in range(sol[k - 1] + 1, n - s + 1):
        sol[k] = v
        if s + v == n:
            print(*sol[1:k + 1], sep="+")
        else:
            back(k + 1, s + v)

n = int(input())
sol = [0] * (n + 1)                         # sol[k] = the k-th term, sol[0] = 0
back(1, 0)
`,
    hints: [
      "Each term must be larger than the one before it.",
    ],
    explain: [
      "Strictly increasing terms are different and have only one order, so one change of the range solves both conditions.",
      "With `sol[0] = 0` the first term starts from 1 without a special case.",
    ],
    tests: [
      { name: "n = 4", stdin: "4\n", anyOrder: true, stdout: "1+3\n4\n" },
      { name: "n = 1", stdin: "1\n", anyOrder: true, stdout: "1\n" },
      { name: "n = 6", stdin: "6\n", anyOrder: true, stdout: "1+2+3\n1+5\n2+4\n6\n" },
      { name: "n = 9", stdin: "9\n", anyOrder: true, stdout: "1+2+6\n1+3+5\n1+8\n2+3+4\n2+7\n3+6\n4+5\n9\n" },
    ],
  },
  {
    id: "s7-4d",
    title: "Sums with exactly p terms",
    lvl: 2,
    lesson: "l36",
    src: "Seminar 7 (last year) · problem 4d",
    task: [
      "Read `n` and `p` from one line. Print all ways to write `n` as a sum of **exactly `p`** natural numbers `>= 1`. The order matters. Join the terms with `+`, one sum per line, in any order of the lines. If there is no way, print `Impossible`.",
    ],
    stdin: String.raw`4 3
`,
    starter: String.raw`n, p = [int(x) for x in input().split()]
`,
    solution: String.raw`def back(k, s):                             # s = sum of sol[1..k-1]
    global found
    for v in range(1, n - s - (p - k) + 1):     # leave at least 1 for each remaining term
        sol[k] = v
        if k == p:
            if s + v == n:
                print(*sol[1:], sep="+")
                found = True
        else:
            back(k + 1, s + v)

n, p = [int(x) for x in input().split()]
sol = [0] * (p + 1)                         # sol[k] = the k-th term
found = False
back(1, 0)
if not found:
    print("Impossible")
`,
    hints: [
      "A solution has `k == p` **and** the right sum.",
      "Do not go deeper than level `p`.",
      "`found` is changed inside the function: it needs `global`.",
    ],
    explain: [
      "The solution length is fixed, so `sol` has `p + 1` places and the recursion stops at level `p`.",
      "The remaining `p - k` terms need at least 1 each. So `v` can be at most `n - s - (p - k)`. This prunes many branches. The seminar solution uses the simpler limit `n - s`, which is also correct.",
      "The message for \"no solutions\" is an addition to the original problem.",
    ],
    tests: [
      { name: "n = 4, p = 3", stdin: "4 3\n", anyOrder: true, stdout: "1+1+2\n1+2+1\n2+1+1\n" },
      { name: "n = 4, p = 1", stdin: "4 1\n", anyOrder: true, stdout: "4\n" },
      { name: "n = 6, p = 2", stdin: "6 2\n", anyOrder: true, stdout: "1+5\n2+4\n3+3\n4+2\n5+1\n" },
      { name: "n = 2, p = 3", stdin: "2 3\n", anyOrder: true, stdout: "Impossible\n" },
    ],
  },
  {
    id: "n36-1",
    title: "Bags of gold",
    lvl: 2,
    lesson: "l36",
    src: "Written exam models 1 to 4 · subject 4",
    task: [
      "Lucky inherited `G` kilograms of gold. He splits all of it into `n` bags, each with a whole number of kilograms (at least 1), so that the difference between any two bags is at most `D`.",
      "Read `G`, `n` and `D` from one line. Print all the ways, one per line, in the form `1 + 4 + 5`, in any order of the lines. The bags are numbered, so `1 + 4 + 5` and `1 + 5 + 4` are different ways. If there is no way, print `Impossible`.",
    ],
    stdin: String.raw`10 3 4
`,
    starter: String.raw`G, n, D = [int(x) for x in input().split()]
`,
    solution: String.raw`def back(k, s):                                 # s = gold already used in bags 1..k-1
    global found
    for v in range(1, G - s - (n - k) + 1):     # leave at least 1 kg for each later bag
        sol[k] = v
        if all(abs(v - sol[i]) <= D for i in range(1, k)):
            if k == n:
                if s + v == G:
                    print(*sol[1:], sep=" + ")
                    found = True
            else:
                back(k + 1, s + v)

G, n, D = [int(x) for x in input().split()]
sol = [0] * (n + 1)                             # sol[k] = weight of bag k
found = False                                   # was any solution printed?
back(1, 0)
if not found:
    print("Impossible")
`,
    hints: [
      "`sol[k]` = the weight of bag `k`. Compare a new bag with all earlier bags.",
      "A solution needs `k == n` and the full sum `G`.",
      "The exam calls the difference `k`. Use another name.",
    ],
    explain: [
      "The new bag is compared with all earlier bags, so in the end every pair was compared.",
      "**Part b) of the exam**: show only the solutions with a bag of 1 kg, by changing one instruction. Change the test before the printing: `if s + v == G and 1 in sol[1:n + 1]:`. Do not put it in the validity test, because a bag of 1 kg may come later.",
      "With that change, the exam example has 6 solutions.",
      "The exam model prints 22 solutions for this example, but one of them, `3 + 6 + 1`, is a mistake: 6 and 1 differ by 5. The right number is 21.",
    ],
    tests: [
      { name: "exam example", stdin: "10 3 4\n", anyOrder: true, stdout: "1 + 4 + 5\n1 + 5 + 4\n2 + 2 + 6\n2 + 3 + 5\n2 + 4 + 4\n2 + 5 + 3\n2 + 6 + 2\n3 + 2 + 5\n3 + 3 + 4\n3 + 4 + 3\n3 + 5 + 2\n4 + 1 + 5\n4 + 2 + 4\n4 + 3 + 3\n4 + 4 + 2\n4 + 5 + 1\n5 + 1 + 4\n5 + 2 + 3\n5 + 3 + 2\n5 + 4 + 1\n6 + 2 + 2\n" },
      { name: "equal bags only", stdin: "6 3 0\n", anyOrder: true, stdout: "2 + 2 + 2\n" },
      { name: "impossible", stdin: "7 3 0\n", anyOrder: true, stdout: "Impossible\n" },
      { name: "one bag", stdin: "5 1 2\n", anyOrder: true, stdout: "5\n" },
      { name: "too many bags", stdin: "3 4 5\n", anyOrder: true, stdout: "Impossible\n" },
    ],
  },
  {
    id: "n36-2",
    title: "Cutting a pipe",
    lvl: 2,
    lesson: "l36",
    src: "Written exam model 5 · subject 4",
    task: [
      "A pipe of length `p` metres (`1 <= p <= 50`) must be cut into **at least two** pieces, whose lengths are divisors of `p`. Two ways are the same if they have the same pieces in another order.",
      "Read `p`. Print every way once, with the lengths in non-decreasing order joined by `+`, one per line (in any order of the lines). At the end print `Ways: X`, the number of ways.",
    ],
    stdin: String.raw`6
`,
    starter: String.raw`p = int(input())
`,
    solution: String.raw`def back(k, s):                             # s = total length of pieces 1..k-1
    global count
    for i in range(sol[k - 1], len(d)):     # not before the previous length
        sol[k] = i
        if s + d[i] == p:
            print("+".join([str(d[j]) for j in sol[1:k + 1]]))
            count += 1
        elif s + d[i] < p:
            back(k + 1, s + d[i])

p = int(input())
d = [x for x in range(1, p) if p % x == 0]  # allowed lengths; p itself is left out
sol = [0] * (p + 1)                         # sol[k] = index in d of the length of piece k
count = 0                                   # number of ways
back(1, 0)
print("Ways:", count)
`,
    hints: [
      "Make a list `d` with the divisors smaller than `p`. Let `sol[k]` be an index in `d`.",
      "Start from the previous index, so each way appears once.",
    ],
    explain: [
      "`p` itself is not in `d`, so a way always has at least two pieces. For `p = 1` the list is empty and the answer is 0.",
      "**Part b) of the exam**: only ways with exactly two different lengths, by adding one instruction. Add `if len(set(sol[1:k + 1])) == 2:` before the printing (and the counting). For 6 these are `1+1+1+1+2`, `1+1+1+3` and `1+1+2+2`.",
    ],
    tests: [
      { name: "p = 6", stdin: "6\n", anyOrder: true, stdout: "1+1+1+1+1+1\n1+1+1+1+2\n1+1+1+3\n1+1+2+2\n1+2+3\n2+2+2\n3+3\nWays: 7\n" },
      { name: "p = 4", stdin: "4\n", anyOrder: true, stdout: "1+1+1+1\n1+1+2\n2+2\nWays: 3\n" },
      { name: "p = 1", stdin: "1\n", anyOrder: true, stdout: "Ways: 0\n" },
      { name: "p = 7", stdin: "7\n", anyOrder: true, stdout: "1+1+1+1+1+1+1\nWays: 1\n" },
      { name: "p = 12", stdin: "12\n", anyOrder: true, stdout: "1+1+1+1+1+1+1+1+1+1+1+1\n1+1+1+1+1+1+1+1+1+1+2\n1+1+1+1+1+1+1+1+1+3\n1+1+1+1+1+1+1+1+2+2\n1+1+1+1+1+1+1+1+4\n1+1+1+1+1+1+1+2+3\n1+1+1+1+1+1+2+2+2\n1+1+1+1+1+1+2+4\n1+1+1+1+1+1+3+3\n1+1+1+1+1+1+6\n1+1+1+1+1+2+2+3\n1+1+1+1+1+3+4\n1+1+1+1+2+2+2+2\n1+1+1+1+2+2+4\n1+1+1+1+2+3+3\n1+1+1+1+2+6\n1+1+1+1+4+4\n1+1+1+2+2+2+3\n1+1+1+2+3+4\n1+1+1+3+3+3\n1+1+1+3+6\n1+1+2+2+2+2+2\n1+1+2+2+2+4\n1+1+2+2+3+3\n1+1+2+2+6\n1+1+2+4+4\n1+1+3+3+4\n1+1+4+6\n1+2+2+2+2+3\n1+2+2+3+4\n1+2+3+3+3\n1+2+3+6\n1+3+4+4\n2+2+2+2+2+2\n2+2+2+2+4\n2+2+2+3+3\n2+2+2+6\n2+2+4+4\n2+3+3+4\n2+4+6\n3+3+3+3\n3+3+6\n4+4+4\n6+6\nWays: 44\n" },
    ],
  },
  {
    id: "n36-3",
    title: "Numbers with close digits",
    lvl: 2,
    lesson: "l36",
    src: "Written exam model 6 · subject 4",
    task: [
      "A natural number is *p-bounded* if any two of its digits differ by at most `p`. Read `p` and `c` from one line (`0 <= p <= 9`, `c >= 0`). Print all p-bounded numbers that have only **non-zero** digits and whose digit sum is `c`, one per line, in any order. If there is none, print `Impossible`.",
    ],
    stdin: String.raw`3 6
`,
    starter: String.raw`p, c = [int(x) for x in input().split()]
`,
    solution: String.raw`def back(k, s):                                     # s = sum of digits 1..k-1
    global found
    for v in range(1, min(9, c - s) + 1):           # a digit is at most 9
        sol[k] = v
        if all(abs(v - sol[i]) <= p for i in range(1, k)):
            if s + v == c:
                print(*sol[1:k + 1], sep="")
                found = True
            else:
                back(k + 1, s + v)

p, c = [int(x) for x in input().split()]
sol = [0] * (c + 1)                                 # sol[k] = the k-th digit
found = False
back(1, 0)
if not found:
    print("Impossible")
`,
    hints: [
      "`sol[k]` = digit `k`, from 1 to 9, and not more than what is missing.",
      "At most `c` digits are possible, all equal to 1.",
    ],
    explain: [
      "The number of digits is not fixed, so the solution test looks only at the sum.",
      "A solution always exists for `c >= 1`: the number `11...1` with `c` digits. So \"Impossible\" appears only for `c = 0`.",
      "**Part b) of the exam**: only numbers whose first digit equals the last one. Change the solution test before the printing: `if s + v == c and sol[1] == sol[k]:`. Then for a complete sum that fails, the `else` calls `back` with nothing missing, and its loop is empty, so nothing bad happens.",
    ],
    tests: [
      { name: "exam example", stdin: "3 6\n", anyOrder: true, stdout: "111111\n11112\n11121\n1113\n11211\n1122\n1131\n114\n12111\n1212\n1221\n123\n1311\n132\n141\n21111\n2112\n2121\n213\n2211\n222\n231\n24\n3111\n312\n321\n33\n411\n42\n6\n" },
      { name: "equal digits", stdin: "0 6\n", anyOrder: true, stdout: "111111\n222\n33\n6\n" },
      { name: "sum 0", stdin: "4 0\n", stdout: "Impossible\n" },
      { name: "digits stop at 9", stdin: "2 11\n", anyOrder: true, stdout: "11111111111\n1111111112\n1111111121\n111111113\n1111111211\n111111122\n111111131\n1111112111\n111111212\n111111221\n11111123\n111111311\n11111132\n1111121111\n111112112\n111112121\n11111213\n111112211\n11111222\n11111231\n111113111\n11111312\n11111321\n1111133\n1111211111\n111121112\n111121121\n11112113\n111121211\n11112122\n11112131\n111122111\n11112212\n11112221\n1111223\n11112311\n1111232\n111131111\n11113112\n11113121\n1111313\n11113211\n1111322\n1111331\n1112111111\n111211112\n111211121\n11121113\n111211211\n11121122\n11121131\n111212111\n11121212\n11121221\n1112123\n11121311\n1112132\n111221111\n11122112\n11122121\n1112213\n11122211\n1112222\n1112231\n11123111\n1112312\n1112321\n111233\n111311111\n11131112\n11131121\n1113113\n11131211\n1113122\n1113131\n11132111\n1113212\n1113221\n111323\n1113311\n111332\n1121111111\n112111112\n112111121\n11211113\n112111211\n11211122\n11211131\n112112111\n11211212\n11211221\n1121123\n11211311\n1121132\n112121111\n11212112\n11212121\n1121213\n11212211\n1121222\n1121231\n11213111\n1121312\n1121321\n112133\n112211111\n11221112\n11221121\n1122113\n11221211\n1122122\n1122131\n11222111\n1122212\n1122221\n112223\n1122311\n112232\n11231111\n1123112\n1123121\n112313\n1123211\n112322\n112331\n113111111\n11311112\n11311121\n1131113\n11311211\n1131122\n1131131\n11312111\n1131212\n1131221\n113123\n1131311\n113132\n11321111\n1132112\n1132121\n113213\n1132211\n113222\n113231\n1133111\n113312\n113321\n11333\n1211111111\n121111112\n121111121\n12111113\n121111211\n12111122\n12111131\n121112111\n12111212\n12111221\n1211123\n12111311\n1211132\n121121111\n12112112\n12112121\n1211213\n12112211\n1211222\n1211231\n12113111\n1211312\n1211321\n121133\n121211111\n12121112\n12121121\n1212113\n12121211\n1212122\n1212131\n12122111\n1212212\n1212221\n121223\n1212311\n121232\n12131111\n1213112\n1213121\n121313\n1213211\n121322\n121331\n122111111\n12211112\n12211121\n1221113\n12211211\n1221122\n1221131\n12212111\n1221212\n1221221\n122123\n1221311\n122132\n12221111\n1222112\n1222121\n122213\n1222211\n122222\n122231\n1223111\n122312\n122321\n12233\n12311111\n1231112\n1231121\n123113\n1231211\n123122\n123131\n1232111\n123212\n123221\n12323\n123311\n12332\n131111111\n13111112\n13111121\n1311113\n13111211\n1311122\n1311131\n13112111\n1311212\n1311221\n131123\n1311311\n131132\n13121111\n1312112\n1312121\n131213\n1312211\n131222\n131231\n1313111\n131312\n131321\n13133\n13211111\n1321112\n1321121\n132113\n1321211\n132122\n132131\n1322111\n132212\n132221\n13223\n132311\n13232\n1331111\n133112\n133121\n13313\n133211\n13322\n13331\n2111111111\n211111112\n211111121\n21111113\n211111211\n21111122\n21111131\n211112111\n21111212\n21111221\n2111123\n21111311\n2111132\n211121111\n21112112\n21112121\n2111213\n21112211\n2111222\n2111231\n21113111\n2111312\n2111321\n211133\n211211111\n21121112\n21121121\n2112113\n21121211\n2112122\n2112131\n21122111\n2112212\n2112221\n211223\n2112311\n211232\n21131111\n2113112\n2113121\n211313\n2113211\n211322\n211331\n212111111\n21211112\n21211121\n2121113\n21211211\n2121122\n2121131\n21212111\n2121212\n2121221\n212123\n2121311\n212132\n21221111\n2122112\n2122121\n212213\n2122211\n212222\n212231\n2123111\n212312\n212321\n21233\n21311111\n2131112\n2131121\n213113\n2131211\n213122\n213131\n2132111\n213212\n213221\n21323\n213311\n21332\n221111111\n22111112\n22111121\n2211113\n22111211\n2211122\n2211131\n22112111\n2211212\n2211221\n221123\n2211311\n221132\n22121111\n2212112\n2212121\n221213\n2212211\n221222\n221231\n2213111\n221312\n221321\n22133\n22211111\n2221112\n2221121\n222113\n2221211\n222122\n222131\n2222111\n222212\n222221\n22223\n222311\n22232\n2231111\n223112\n223121\n22313\n223211\n22322\n22331\n2234\n2243\n23111111\n2311112\n2311121\n231113\n2311211\n231122\n231131\n2312111\n231212\n231221\n23123\n231311\n23132\n2321111\n232112\n232121\n23213\n232211\n23222\n23231\n2324\n233111\n23312\n23321\n2333\n2342\n2423\n2432\n311111111\n31111112\n31111121\n3111113\n31111211\n3111122\n3111131\n31112111\n3111212\n3111221\n311123\n3111311\n311132\n31121111\n3112112\n3112121\n311213\n3112211\n311222\n311231\n3113111\n311312\n311321\n31133\n31211111\n3121112\n3121121\n312113\n3121211\n312122\n312131\n3122111\n312212\n312221\n31223\n312311\n31232\n3131111\n313112\n313121\n31313\n313211\n31322\n31331\n32111111\n3211112\n3211121\n321113\n3211211\n321122\n321131\n3212111\n321212\n321221\n32123\n321311\n32132\n3221111\n322112\n322121\n32213\n322211\n32222\n32231\n3224\n323111\n32312\n32321\n3233\n3242\n3311111\n331112\n331121\n33113\n331211\n33122\n33131\n332111\n33212\n33221\n3323\n33311\n3332\n335\n3422\n344\n353\n4223\n4232\n4322\n434\n443\n533\n56\n65\n" },
      { name: "sum 1", stdin: "5 1\n", anyOrder: true, stdout: "1\n" },
    ],
  },
  {
    id: "n36-4",
    title: "Admission scores",
    lvl: 3,
    lesson: "l36",
    src: "Written exam February 2020 · subject 4",
    task: [
      "An exam has `n` tests. At test `i` a candidate gets a whole number of points between 0 and `M[i]`. To be admitted, the total must be **at least** `R`.",
      "Read `n`, then the `n` values `M[i]` on one line, then `R`. Print all the possible lists of scores of an admitted candidate, one per line, separated by spaces, in any order of the lines. If there is none, print `Impossible`.",
      "Prune: do not continue a branch that can no longer reach `R`.",
    ],
    stdin: String.raw`3
5 4 7
14
`,
    starter: String.raw`n = int(input())
M = [0] + [int(x) for x in input().split()]     # M[1] is the first test
R = int(input())
`,
    solution: String.raw`def back(k, s):                             # s = points at tests 1..k-1
    global found
    for v in range(0, M[k] + 1):
        sol[k] = v
        if s + v + rest[k + 1] >= R:        # R can still be reached
            if k == n:
                print(*sol[1:])
                found = True
            else:
                back(k + 1, s + v)

n = int(input())
M = [0] + [int(x) for x in input().split()]     # M[k] = largest score at test k
R = int(input())
rest = [0] * (n + 2)                        # rest[k] = M[k] + M[k+1] + ... + M[n]
for k in range(n, 0, -1):
    rest[k] = rest[k + 1] + M[k]
sol = [0] * (n + 1)                         # sol[k] = score at test k
found = False
back(1, 0)
if not found:
    print("Impossible")
`,
    hints: [
      "What is the largest total you can still reach after choosing `v` at test `k`?",
      "Compute in advance the sums of the last maximums.",
    ],
    explain: [
      "The values depend on `k`: from 0 to `M[k]`.",
      "After test `k`, the best possible total is `s + v + rest[k+1]`. If this is below `R`, no continuation can help. When `k == n`, `rest[n+1]` is 0, so the same test says that the total is at least `R`. So one condition does both jobs.",
      "Without pruning, the last test would try `11^12` lists.",
    ],
    tests: [
      { name: "exam example", stdin: "3\n5 4 7\n14\n", anyOrder: true, stdout: "3 4 7\n4 3 7\n4 4 6\n4 4 7\n5 2 7\n5 3 6\n5 3 7\n5 4 5\n5 4 6\n5 4 7\n" },
      { name: "all maximums", stdin: "2\n2 3\n5\n", anyOrder: true, stdout: "2 3\n" },
      { name: "impossible", stdin: "2\n1 1\n3\n", anyOrder: true, stdout: "Impossible\n" },
      { name: "one test", stdin: "1\n4\n2\n", anyOrder: true, stdout: "2\n3\n4\n" },
      { name: "must prune", stdin: "12\n10 10 10 10 10 10 10 10 10 10 10 10\n119\n", anyOrder: true, stdout: "9 10 10 10 10 10 10 10 10 10 10 10\n10 9 10 10 10 10 10 10 10 10 10 10\n10 10 9 10 10 10 10 10 10 10 10 10\n10 10 10 9 10 10 10 10 10 10 10 10\n10 10 10 10 9 10 10 10 10 10 10 10\n10 10 10 10 10 9 10 10 10 10 10 10\n10 10 10 10 10 10 9 10 10 10 10 10\n10 10 10 10 10 10 10 9 10 10 10 10\n10 10 10 10 10 10 10 10 9 10 10 10\n10 10 10 10 10 10 10 10 10 9 10 10\n10 10 10 10 10 10 10 10 10 10 9 10\n10 10 10 10 10 10 10 10 10 10 10 9\n10 10 10 10 10 10 10 10 10 10 10 10\n" },
    ],
  },
  {
    id: "n37-1",
    title: "The queens",
    lvl: 2,
    lesson: "l37",
    task: [
      "Read `n >= 1`. Place `n` queens on an `n x n` board so that no two are on the same row, column or diagonal. Print all solutions, one per line, in any order: `n` numbers separated by spaces, where the `k`-th number is the **column** of the queen in row `k`. If there is no solution, print `Impossible`.",
    ],
    stdin: String.raw`4
`,
    starter: String.raw`n = int(input())
`,
    solution: String.raw`def valid(k):
    for i in range(1, k):
        if sol[i] == sol[k] or abs(sol[i] - sol[k]) == k - i:
            return False
    return True

def back(k):
    global found
    for v in range(1, n + 1):
        sol[k] = v
        if valid(k):
            if k == n:
                print(*sol[1:])
                found = True
            else:
                back(k + 1)

n = int(input())
sol = [0] * (n + 1)             # sol[k] = column of the queen in row k
found = False
back(1)
if not found:
    print("Impossible")
`,
    hints: [
      "One queen in each row: `sol[k]` = its column.",
      "Same diagonal: the distance between the rows equals the distance between the columns.",
    ],
    explain: [
      "Rows can never collide, because each row has one place in `sol`. `valid` checks columns and both kinds of diagonals (the `abs` covers both).",
      "For `n = 2` and `n = 3` there is no solution. For `n = 8` there are 92.",
    ],
    tests: [
      { name: "n = 4", stdin: "4\n", anyOrder: true, stdout: "2 4 1 3\n3 1 4 2\n" },
      { name: "n = 1", stdin: "1\n", anyOrder: true, stdout: "1\n" },
      { name: "n = 3", stdin: "3\n", anyOrder: true, stdout: "Impossible\n" },
      { name: "n = 6", stdin: "6\n", anyOrder: true, stdout: "2 4 6 1 3 5\n3 6 2 5 1 4\n4 1 5 2 6 3\n5 3 1 6 4 2\n" },
    ],
  },
  {
    id: "n37-2",
    title: "Mega-safe PIN codes",
    lvl: 2,
    lesson: "l37",
    src: "Written exam January 2025 · subject 4",
    task: [
      "A PIN code with `n >= 3` digits is *mega-safe* if all its digits are non-zero, no two neighbouring digits are equal, and every digit appears at most `p` times (`1 <= p <= n`).",
      "Read `n` and `p` from one line. Print all mega-safe codes, one per line, in any order. At the end print `Total: X`, where `X` is their number.",
    ],
    stdin: String.raw`3 2
`,
    starter: String.raw`n, p = [int(x) for x in input().split()]
`,
    solution: String.raw`def back(k):
    global count
    for v in range(1, 10):
        sol[k] = v
        if v != sol[k - 1] and sol[1:k + 1].count(v) <= p:
            if k == n:
                print(*sol[1:], sep="")
                count += 1
            else:
                back(k + 1)

n, p = [int(x) for x in input().split()]
sol = [0] * (n + 1)             # sol[k] = the k-th digit; sol[0] = 0 is not a real digit
count = 0
back(1)
print("Total:", count)
`,
    hints: [
      "Two validity conditions for the new digit: different from the previous one, and not too many copies.",
      "Count only in `sol[1:k + 1]`. Old values may remain after place `k`.",
    ],
    explain: [
      "Only the new digit is checked: its neighbour before it and its number of copies. The other digits were checked at their own turn.",
      "Counting in the whole list `sol` would be wrong, because places after `k` may contain digits from earlier attempts.",
      "For `p = 1` the number of codes is `9·8·7 = 504`, the arrangements of 9 digits taken 3 at a time.",
    ],
    tests: [
      { name: "n = 3, p = 2", stdin: "3 2\n", anyOrder: true, stdout: "121\n123\n124\n125\n126\n127\n128\n129\n131\n132\n134\n135\n136\n137\n138\n139\n141\n142\n143\n145\n146\n147\n148\n149\n151\n152\n153\n154\n156\n157\n158\n159\n161\n162\n163\n164\n165\n167\n168\n169\n171\n172\n173\n174\n175\n176\n178\n179\n181\n182\n183\n184\n185\n186\n187\n189\n191\n192\n193\n194\n195\n196\n197\n198\n212\n213\n214\n215\n216\n217\n218\n219\n231\n232\n234\n235\n236\n237\n238\n239\n241\n242\n243\n245\n246\n247\n248\n249\n251\n252\n253\n254\n256\n257\n258\n259\n261\n262\n263\n264\n265\n267\n268\n269\n271\n272\n273\n274\n275\n276\n278\n279\n281\n282\n283\n284\n285\n286\n287\n289\n291\n292\n293\n294\n295\n296\n297\n298\n312\n313\n314\n315\n316\n317\n318\n319\n321\n323\n324\n325\n326\n327\n328\n329\n341\n342\n343\n345\n346\n347\n348\n349\n351\n352\n353\n354\n356\n357\n358\n359\n361\n362\n363\n364\n365\n367\n368\n369\n371\n372\n373\n374\n375\n376\n378\n379\n381\n382\n383\n384\n385\n386\n387\n389\n391\n392\n393\n394\n395\n396\n397\n398\n412\n413\n414\n415\n416\n417\n418\n419\n421\n423\n424\n425\n426\n427\n428\n429\n431\n432\n434\n435\n436\n437\n438\n439\n451\n452\n453\n454\n456\n457\n458\n459\n461\n462\n463\n464\n465\n467\n468\n469\n471\n472\n473\n474\n475\n476\n478\n479\n481\n482\n483\n484\n485\n486\n487\n489\n491\n492\n493\n494\n495\n496\n497\n498\n512\n513\n514\n515\n516\n517\n518\n519\n521\n523\n524\n525\n526\n527\n528\n529\n531\n532\n534\n535\n536\n537\n538\n539\n541\n542\n543\n545\n546\n547\n548\n549\n561\n562\n563\n564\n565\n567\n568\n569\n571\n572\n573\n574\n575\n576\n578\n579\n581\n582\n583\n584\n585\n586\n587\n589\n591\n592\n593\n594\n595\n596\n597\n598\n612\n613\n614\n615\n616\n617\n618\n619\n621\n623\n624\n625\n626\n627\n628\n629\n631\n632\n634\n635\n636\n637\n638\n639\n641\n642\n643\n645\n646\n647\n648\n649\n651\n652\n653\n654\n656\n657\n658\n659\n671\n672\n673\n674\n675\n676\n678\n679\n681\n682\n683\n684\n685\n686\n687\n689\n691\n692\n693\n694\n695\n696\n697\n698\n712\n713\n714\n715\n716\n717\n718\n719\n721\n723\n724\n725\n726\n727\n728\n729\n731\n732\n734\n735\n736\n737\n738\n739\n741\n742\n743\n745\n746\n747\n748\n749\n751\n752\n753\n754\n756\n757\n758\n759\n761\n762\n763\n764\n765\n767\n768\n769\n781\n782\n783\n784\n785\n786\n787\n789\n791\n792\n793\n794\n795\n796\n797\n798\n812\n813\n814\n815\n816\n817\n818\n819\n821\n823\n824\n825\n826\n827\n828\n829\n831\n832\n834\n835\n836\n837\n838\n839\n841\n842\n843\n845\n846\n847\n848\n849\n851\n852\n853\n854\n856\n857\n858\n859\n861\n862\n863\n864\n865\n867\n868\n869\n871\n872\n873\n874\n875\n876\n878\n879\n891\n892\n893\n894\n895\n896\n897\n898\n912\n913\n914\n915\n916\n917\n918\n919\n921\n923\n924\n925\n926\n927\n928\n929\n931\n932\n934\n935\n936\n937\n938\n939\n941\n942\n943\n945\n946\n947\n948\n949\n951\n952\n953\n954\n956\n957\n958\n959\n961\n962\n963\n964\n965\n967\n968\n969\n971\n972\n973\n974\n975\n976\n978\n979\n981\n982\n983\n984\n985\n986\n987\n989\nTotal: 576\n" },
      { name: "n = 3, p = 1", stdin: "3 1\n", anyOrder: true, stdout: "123\n124\n125\n126\n127\n128\n129\n132\n134\n135\n136\n137\n138\n139\n142\n143\n145\n146\n147\n148\n149\n152\n153\n154\n156\n157\n158\n159\n162\n163\n164\n165\n167\n168\n169\n172\n173\n174\n175\n176\n178\n179\n182\n183\n184\n185\n186\n187\n189\n192\n193\n194\n195\n196\n197\n198\n213\n214\n215\n216\n217\n218\n219\n231\n234\n235\n236\n237\n238\n239\n241\n243\n245\n246\n247\n248\n249\n251\n253\n254\n256\n257\n258\n259\n261\n263\n264\n265\n267\n268\n269\n271\n273\n274\n275\n276\n278\n279\n281\n283\n284\n285\n286\n287\n289\n291\n293\n294\n295\n296\n297\n298\n312\n314\n315\n316\n317\n318\n319\n321\n324\n325\n326\n327\n328\n329\n341\n342\n345\n346\n347\n348\n349\n351\n352\n354\n356\n357\n358\n359\n361\n362\n364\n365\n367\n368\n369\n371\n372\n374\n375\n376\n378\n379\n381\n382\n384\n385\n386\n387\n389\n391\n392\n394\n395\n396\n397\n398\n412\n413\n415\n416\n417\n418\n419\n421\n423\n425\n426\n427\n428\n429\n431\n432\n435\n436\n437\n438\n439\n451\n452\n453\n456\n457\n458\n459\n461\n462\n463\n465\n467\n468\n469\n471\n472\n473\n475\n476\n478\n479\n481\n482\n483\n485\n486\n487\n489\n491\n492\n493\n495\n496\n497\n498\n512\n513\n514\n516\n517\n518\n519\n521\n523\n524\n526\n527\n528\n529\n531\n532\n534\n536\n537\n538\n539\n541\n542\n543\n546\n547\n548\n549\n561\n562\n563\n564\n567\n568\n569\n571\n572\n573\n574\n576\n578\n579\n581\n582\n583\n584\n586\n587\n589\n591\n592\n593\n594\n596\n597\n598\n612\n613\n614\n615\n617\n618\n619\n621\n623\n624\n625\n627\n628\n629\n631\n632\n634\n635\n637\n638\n639\n641\n642\n643\n645\n647\n648\n649\n651\n652\n653\n654\n657\n658\n659\n671\n672\n673\n674\n675\n678\n679\n681\n682\n683\n684\n685\n687\n689\n691\n692\n693\n694\n695\n697\n698\n712\n713\n714\n715\n716\n718\n719\n721\n723\n724\n725\n726\n728\n729\n731\n732\n734\n735\n736\n738\n739\n741\n742\n743\n745\n746\n748\n749\n751\n752\n753\n754\n756\n758\n759\n761\n762\n763\n764\n765\n768\n769\n781\n782\n783\n784\n785\n786\n789\n791\n792\n793\n794\n795\n796\n798\n812\n813\n814\n815\n816\n817\n819\n821\n823\n824\n825\n826\n827\n829\n831\n832\n834\n835\n836\n837\n839\n841\n842\n843\n845\n846\n847\n849\n851\n852\n853\n854\n856\n857\n859\n861\n862\n863\n864\n865\n867\n869\n871\n872\n873\n874\n875\n876\n879\n891\n892\n893\n894\n895\n896\n897\n912\n913\n914\n915\n916\n917\n918\n921\n923\n924\n925\n926\n927\n928\n931\n932\n934\n935\n936\n937\n938\n941\n942\n943\n945\n946\n947\n948\n951\n952\n953\n954\n956\n957\n958\n961\n962\n963\n964\n965\n967\n968\n971\n972\n973\n974\n975\n976\n978\n981\n982\n983\n984\n985\n986\n987\nTotal: 504\n" },
      { name: "n = 4, p = 2", stdin: "4 2\n", check: String.raw`codes = lines[:-1]
assert all(len(c) == 4 and '0' not in c and all(x != y for x, y in zip(c, c[1:])) and all(c.count(x) <= 2 for x in c) for c in codes), 'a code is not mega-safe'
assert len(set(codes)) == len(codes) == 4608, 'there are 4608 different codes'
assert lines[-1] == 'Total: 4608', 'wrong last line'` },
    ],
  },
  {
    id: "n37-3",
    title: "Passwords with a pattern",
    lvl: 2,
    lesson: "l37",
    src: "Written exam model 7 · subject 4",
    task: [
      "Read a pattern made of the characters `l` and `s`, then a line with different letters, then a line with different symbols (both separated by spaces). A password has the length of the pattern. Where the pattern has `l`, the password has one of the letters. Where it has `s`, one of the symbols. No letter and no symbol may appear twice.",
      "Print all passwords, one per line, in any order, or `Impossible` if there is none.",
    ],
    stdin: String.raw`lslsll
a b c D
@ .
`,
    starter: String.raw`pattern = input()
L = input().split()
S = input().split()
`,
    solution: String.raw`def back(k):
    global found
    values = L if pattern[k - 1] == "l" else S      # what may stand on place k
    for v in values:
        sol[k] = v
        if v not in sol[1:k]:
            if k == n:
                print("".join(sol[1:]))
                found = True
            else:
                back(k + 1)

pattern = input()
L = input().split()
S = input().split()
n = len(pattern)
sol = [""] * (n + 1)            # sol[k] = the k-th character of the password
found = False
back(1)
if not found:
    print("Impossible")
`,
    hints: [
      "The list of values depends on the pattern at place `k`.",
      "The pattern is a string, so place `k` is `pattern[k - 1]`.",
    ],
    explain: [
      "Only the values change with `k`. The validity test is the one from permutations.",
      "**Part b) of the exam**: only passwords that start with a vowel. Add `if sol[1] in \"aeiouAEIOU\":` right before the printing. If you write it into `if k == n and ...`, a finished password that fails goes to the `else` branch, calls `back(n + 1)`, and crashes.",
      "The vowel test may also go into the validity test. That is correct here, because the first character is already known, and it prunes more.",
    ],
    tests: [
      { name: "exam example", stdin: "lslsll\na b c D\n@ .\n", anyOrder: true, stdout: "a@b.cD\na@b.Dc\na@c.bD\na@c.Db\na@D.bc\na@D.cb\na.b@cD\na.b@Dc\na.c@bD\na.c@Db\na.D@bc\na.D@cb\nb@a.cD\nb@a.Dc\nb@c.aD\nb@c.Da\nb@D.ac\nb@D.ca\nb.a@cD\nb.a@Dc\nb.c@aD\nb.c@Da\nb.D@ac\nb.D@ca\nc@a.bD\nc@a.Db\nc@b.aD\nc@b.Da\nc@D.ab\nc@D.ba\nc.a@bD\nc.a@Db\nc.b@aD\nc.b@Da\nc.D@ab\nc.D@ba\nD@a.bc\nD@a.cb\nD@b.ac\nD@b.ca\nD@c.ab\nD@c.ba\nD.a@bc\nD.a@cb\nD.b@ac\nD.b@ca\nD.c@ab\nD.c@ba\n" },
      { name: "only symbols", stdin: "ss\nx\n# ! ?\n", anyOrder: true, stdout: "#!\n#?\n!#\n!?\n?#\n?!\n" },
      { name: "not enough letters", stdin: "lll\na b\n@\n", anyOrder: true, stdout: "Impossible\n" },
      { name: "one place", stdin: "l\na E\n.\n", anyOrder: true, stdout: "a\nE\n" },
    ],
  },
  {
    id: "n37-4",
    title: "Colouring a map",
    lvl: 2,
    lesson: "l37",
    task: [
      "A map has `n` countries and there are `m` colours, numbered from 1. Read `n m q` from the first line. Each of the next `q` lines contains two different countries that are neighbours. Neighbouring countries must get different colours.",
      "Print all colourings, one per line, in any order: `n` numbers, the colours of countries `1, 2, ..., n`. If there is none, print `Impossible`.",
    ],
    stdin: String.raw`3 3 2
1 2
2 3
`,
    starter: String.raw`n, m, q = [int(x) for x in input().split()]
`,
    solution: String.raw`def back(k):
    global found
    for v in range(1, m + 1):
        sol[k] = v
        if all(sol[i] != v for i in range(1, k) if near[k][i]):
            if k == n:
                print(*sol[1:])
                found = True
            else:
                back(k + 1)

n, m, q = [int(x) for x in input().split()]
near = [[False] * (n + 1) for _ in range(n + 1)]    # near[a][b] = are a and b neighbours?
for _ in range(q):
    a, b = [int(x) for x in input().split()]
    near[a][b] = near[b][a] = True
sol = [0] * (n + 1)                                 # sol[k] = colour of country k
found = False
back(1)
if not found:
    print("Impossible")
`,
    hints: [
      "Compare country `k` only with its neighbours that already have a colour.",
      "Mark both `near[a][b]` and `near[b][a]`.",
    ],
    explain: [
      "A country is compared only with earlier neighbours. The later neighbours will compare themselves with it when their turn comes.",
    ],
    tests: [
      { name: "four countries", stdin: "4 3 5\n1 2\n2 3\n3 4\n4 1\n1 3\n", anyOrder: true, stdout: "1 2 3 2\n1 3 2 3\n2 1 3 1\n2 3 1 3\n3 1 2 1\n3 2 1 2\n" },
      { name: "triangle with 2 colours", stdin: "3 2 3\n1 2\n2 3\n1 3\n", anyOrder: true, stdout: "Impossible\n" },
      { name: "no neighbours", stdin: "2 2 0\n", anyOrder: true, stdout: "1 1\n1 2\n2 1\n2 2\n" },
      { name: "a line", stdin: "4 2 3\n1 2\n2 3\n3 4\n", anyOrder: true, stdout: "1 2 1 2\n2 1 2 1\n" },
    ],
  },
  {
    id: "n37-5",
    title: "Correct brackets",
    lvl: 3,
    lesson: "l37",
    task: [
      "Read `n >= 1`. Print all correct sequences made of `n` opening and `n` closing round brackets, one per line, in any order. A sequence is correct if every closing bracket matches an earlier opening one. For `n = 2`: `(())` and `()()`.",
      "Never build a sequence that cannot be completed.",
    ],
    stdin: String.raw`3
`,
    starter: String.raw`n = int(input())
`,
    solution: String.raw`def back(k, opened, closed):            # how many of each were used on places 1..k-1
    if k > 2 * n:
        print("".join(sol[1:]))
        return
    if opened < n:
        sol[k] = "("
        back(k + 1, opened + 1, closed)
    if closed < opened:
        sol[k] = ")"
        back(k + 1, opened, closed + 1)

n = int(input())
sol = [""] * (2 * n + 1)                # sol[k] = the k-th bracket
back(1, 0, 0)
`,
    hints: [
      "Carry two numbers: how many brackets are opened and how many are closed.",
      "When may you write `(`? When may you write `)`?",
    ],
    explain: [
      "`(` is allowed while fewer than `n` were used. `)` is allowed only if some bracket is still open: `closed < opened`.",
      "There are only two values, each with its own condition, so two `if` statements replace the `for` loop. Every branch ends in a solution, so nothing is wasted.",
    ],
    tests: [
      { name: "n = 3", stdin: "3\n", anyOrder: true, stdout: "((()))\n(()())\n(())()\n()(())\n()()()\n" },
      { name: "n = 1", stdin: "1\n", anyOrder: true, stdout: "()\n" },
      { name: "n = 2", stdin: "2\n", anyOrder: true, stdout: "(())\n()()\n" },
      { name: "n = 5", stdin: "5\n", anyOrder: true, stdout: "((((()))))\n(((()())))\n(((())()))\n(((()))())\n(((())))()\n((()(())))\n((()()()))\n((()())())\n((()()))()\n((())(()))\n((())()())\n((())())()\n((()))(())\n((()))()()\n(()((())))\n(()(()()))\n(()(())())\n(()(()))()\n(()()(()))\n(()()()())\n(()()())()\n(()())(())\n(()())()()\n(())((()))\n(())(()())\n(())(())()\n(())()(())\n(())()()()\n()(((())))\n()((()()))\n()((())())\n()((()))()\n()(()(()))\n()(()()())\n()(()())()\n()(())(())\n()(())()()\n()()((()))\n()()(()())\n()()(())()\n()()()(())\n()()()()()\n" },
    ],
  },
]);
