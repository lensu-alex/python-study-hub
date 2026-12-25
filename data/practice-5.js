// Written practice: Dynamic Programming (dp) and Backtracking (back)
window.PA_PRACTICE = (window.PA_PRACTICE || []).concat([
  {
    id: "w-dp-1",
    set: "exam",
    ch: "dp",
    lvl: 1,
    topic: "Why a recursion is slow",
    q: "How many calls does `fib(6)` make in total, counting the first one? How many **different** arguments appear?\n```\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n```",
    hints: [
      "Let `C(n)` be the number of calls. `C(0) = C(1) = 1`.",
      "`C(n) = 1 + C(n-1) + C(n-2)`.",
    ],
    a: "`C(2) = 3`, `C(3) = 5`, `C(4) = 9`, `C(5) = 15`, `C(6) = 1 + 15 + 9 = 25`.\nThe different arguments are 0, 1, ..., 6: seven of them. The subproblems **overlap**, so storing the results reduces the time from exponential to `O(n)`.",
    ans: "25 calls, 7 different arguments",
    run: { "code": String.raw`def calls(n):
    return 1 if n < 2 else 1 + calls(n - 1) + calls(n - 2)

print(calls(6))` },
  },
  {
    id: "w-dp-2",
    set: "exam",
    ch: "dp",
    lvl: 1,
    topic: "Two properties",
    q: "Name the two properties a problem must have so that Dynamic Programming helps. Explain each in one sentence, using the coin problem (fewest coins that pay the amount `S`) as an example.",
    hints: [
      "One is about best solutions, the other about repeated work.",
    ],
    a: "**Optimal substructure**: if the last coin of a best payment of `S` is `c`, the other coins are a best payment of `S - c`. Otherwise we could replace them with fewer coins.\n**Overlapping subproblems**: the same smaller amount is reached in many ways (with coins 1 and 3, the amount `S - 4` is reached by 1 then 3 and by 3 then 1), so we solve it once and store it.",
    ans: "Optimal substructure and overlapping subproblems",
  },
  {
    id: "w-dp-3",
    set: "exam",
    ch: "dp",
    lvl: 1,
    topic: "Fill a table: fewest coins",
    q: "Coins of values 1, 4 and 5, as many as you like. `dp[s]` is the fewest coins that pay exactly `s`. Fill in `dp[0]` to `dp[8]`. Which coins pay 8? What does Greedy (largest coin first) do?",
    hints: [
      "`dp[s] = 1 + min(dp[s-1], dp[s-4], dp[s-5])`, using only the ones that exist.",
    ],
    a: "`dp[0..8] = 0, 1, 2, 3, 1, 1, 2, 3, 2`.\nFor example, `dp[8] = 1 + min(dp[7], dp[4], dp[3]) = 1 + min(3, 1, 3) = 2`, with the coins 4 + 4.\nGreedy takes 5, then 1, 1, 1: four coins. So Greedy is not optimal for these coins.",
    ans: "0 1 2 3 1 1 2 3 2; pay 8 as 4+4, Greedy needs 4 coins",
    run: { "code": String.raw`dp = [0]
for s in range(1, 9):
    dp.append(1 + min(dp[s - c] for c in (1, 4, 5) if c <= s))
print(*dp)` },
  },
  {
    id: "w-dp-4",
    set: "exam",
    ch: "dp",
    lvl: 2,
    topic: "Fill a table: increasing subsequence",
    q: "For the list `3, 1, 4, 1, 5, 9, 2, 6` write `dp[i]`, the length of the longest strictly increasing subsequence that ends at position `i`, and `prev[i]`, the index of the element before it (`-1` if none; if several are equally good, take the smallest index). Positions start at 0. Then rebuild a longest subsequence.",
    hints: [
      "For each `i`, look at all `j < i` with a smaller value.",
    ],
    a: "`dp = 1, 1, 2, 1, 3, 4, 2, 4`\n`prev = -1, -1, 0, -1, 2, 4, 1, 4`\nThe maximum is 4, first reached at index 5 (value 9). Walk back: 5, 4, 2, 0. The values, reversed: `3, 4, 5, 9`. Starting from index 7 gives `3, 4, 5, 6`, which is equally good.",
    ans: "length 4, for example 3 4 5 9",
    run: { "code": String.raw`a = [3, 1, 4, 1, 5, 9, 2, 6]
dp, prev = [1] * 8, [-1] * 8
for i in range(8):
    for j in range(i):
        if a[j] < a[i] and dp[j] + 1 > dp[i]:
            dp[i], prev[i] = dp[j] + 1, j
print(*dp)
print(*prev)` },
  },
  {
    id: "w-dp-5",
    set: "exam",
    ch: "dp",
    lvl: 2,
    like: "Exam model 2023, subject 3",
    topic: "Prove a recurrence",
    q: "For the longest strictly increasing subsequence we use `dp[i] = 1 + max(dp[j])` over all `j < i` with `a[j] < a[i]` (or 1 if there is no such `j`). Argue that this is correct, in 3 to 5 sentences, as the exam asks.",
    hints: [
      "Take a best subsequence that ends at `a[i]` and look at the element before `a[i]`.",
      "Show both: we miss nothing, and every value can be obtained.",
    ],
    a: "Take a longest increasing subsequence ending at `a[i]`. If it has only one element, its length is 1. Otherwise let `a[j]` be the element just before `a[i]`; then `j < i` and `a[j] < a[i]`.\nThe part up to `a[j]` is an increasing subsequence ending at `a[j]`. It must be a longest one: if a longer one existed, we could put `a[i]` after it and get a better subsequence ending at `a[i]`, a contradiction. So the best length is `dp[j] + 1` for some allowed `j`, and the formula looks at all of them.\nIn the other direction, for every allowed `j` we can put `a[i]` after a best subsequence ending at `a[j]`. So the formula never promises a length that cannot be reached.\nThe values are computed for increasing `i`, so all `dp[j]` are ready. The answer is `max(dp)`, because a longest subsequence ends somewhere.",
    ans: "Look at the element before a[i], then replace the front part (cut and paste)",
  },
  {
    id: "w-dp-6",
    set: "exam",
    ch: "dp",
    lvl: 2,
    topic: "State and recurrence: taxi stops",
    q: "A road has `n` stops. At stop `i` you can buy a ticket that takes you forward by at most `r[i]` stops. You start at stop 1 and want to reach stop `n` with as few tickets as possible. Give the state, the recurrence, the base case, the order, the answer and the complexity.",
    hints: [
      "Count tickets needed to **arrive** at a stop.",
      "From which stops can you reach stop `i` directly?",
    ],
    a: "**State**: `dp[i]` = the fewest tickets needed to stand at stop `i` (infinity if it cannot be reached).\n**Recurrence**: `dp[i] = 1 + min(dp[j])` over all `j < i` with `j + r[j] >= i`.\n**Base**: `dp[1] = 0`. **Order**: `i` from 2 to `n`. **Answer**: `dp[n]`.\nThere are `n` states and at most `n` choices for each: `O(n²)`.",
    ans: "dp[i] = 1 + min(dp[j]) for j < i, j + r[j] >= i; O(n^2)",
  },
  {
    id: "w-dp-7",
    set: "exam",
    ch: "dp",
    lvl: 2,
    like: "January 2025, subject 3",
    topic: "Fill a table: metal bar",
    q: "A bar can be cut into pieces of lengths 1, 3 and 4, sold for 2, 7 and 9. Fill in `dp[x]`, the largest gain for a bar of length `x`, for `x` from 0 to 7. Which pieces give `dp[7]`?",
    hints: [
      "`dp[x] = max(dp[x-1] + 2, dp[x-3] + 7, dp[x-4] + 9)`.",
    ],
    a: "`dp = 0, 2, 4, 7, 9, 11, 14, 16`.\nFor example `dp[4] = max(7 + 2, 2 + 7, 0 + 9) = 9`, `dp[6] = max(11 + 2, 7 + 7, 4 + 9) = 14`, `dp[7] = max(14 + 2, 9 + 7, 7 + 9) = 16`.\nAll three choices are equal for 7. Pieces: `1 3 3` or `3 4`, both worth 16.",
    ans: "0 2 4 7 9 11 14 16; pieces 3 4 (or 1 3 3)",
    run: { "code": String.raw`dp = [0]
for x in range(1, 8):
    dp.append(max(dp[x - l] + p for l, p in ((1, 2), (3, 7), (4, 9)) if l <= x))
print(*dp)` },
  },
  {
    id: "w-dp-8",
    set: "exam",
    ch: "dp",
    lvl: 2,
    topic: "Fill a table: knapsack",
    q: "Items (weight, value): A (2, 3), B (3, 5), C (4, 6). Capacity 6. Each item at most once. Write the table `dp[i][c]` for `i = 0..3` and `c = 0..6`, then find the chosen items by walking back.",
    hints: [
      "Row 0 is all zeros.",
      "`dp[i][c] = max(dp[i-1][c], dp[i-1][c-w] + v)`.",
    ],
    a: "```\nc      0 1 2 3 4 5 6\nnone   0 0 0 0 0 0 0\nA      0 0 3 3 3 3 3\nA,B    0 0 3 5 5 8 8\nA,B,C  0 0 3 5 6 8 9\n```\nWalk back from `dp[3][6] = 9`. It differs from `dp[2][6] = 8`, so C is taken and 2 remain. `dp[2][2] = dp[1][2] = 3`, so B is not taken. `dp[1][2]` differs from `dp[0][2]`, so A is taken. The items A and C weigh 6 and are worth 9.",
    ans: "9, with items A and C",
    run: { "code": String.raw`dp = [[0] * 7]
for w, v in ((2, 3), (3, 5), (4, 6)):
    old = dp[-1]
    dp.append([max(old[c], old[c - w] + v) if c >= w else old[c] for c in range(7)])
for row in dp:
    print(*row)` },
  },
  {
    id: "w-dp-9",
    set: "exam",
    ch: "dp",
    lvl: 2,
    topic: "Which direction?",
    q: "In the knapsack with one row, `dp[c] = max(dp[c], dp[c - w] + v)`. Explain why the loop over `c` must go from large to small when each item can be used at most once, and what the program computes if it goes from small to large. Give a tiny example.",
    hints: [
      "Which values has the loop already changed when it reaches `c`?",
    ],
    a: "Going down, `dp[c - w]` was not changed yet for the current item. It speaks only about earlier items, so the item is added at most once.\nGoing up, `dp[c - w]` may already contain the current item, so the item can be added again. The program then solves the problem with unlimited copies, such as cutting a bar.\nExample: one item with weight 2 and value 10, capacity 4. Down gives 10, up gives 20.",
    ans: "Down: each item at most once. Up: unlimited copies.",
    run: { "code": String.raw`for order in (range(4, 1, -1), range(2, 5)):
    dp = [0] * 5
    for c in order:
        dp[c] = max(dp[c], dp[c - 2] + 10)
    print(dp[4])` },
  },
  {
    id: "w-dp-10",
    set: "exam",
    ch: "dp",
    lvl: 2,
    topic: "Fill a table: edit distance",
    q: "`dp[i][j]` is the fewest operations (insert, delete, replace one character) that turn the first `i` letters of `cat` into the first `j` letters of `cut`. Then do the same for `cat` and `at`. Write both tables and the two answers.",
    hints: [
      "The first row is 0, 1, 2, ... and the first column too.",
      "Equal letters copy the value from the diagonal.",
    ],
    a: "```\ncat -> cut          cat -> at\n     c u t               a t\n   0 1 2 3             0 1 2\nc  1 0 1 2          c  1 1 2\na  2 1 1 2          a  2 1 2\nt  3 2 2 1          t  3 2 1\n```\nBoth answers are 1: replace `a` with `u`, and delete `c`.",
    ans: "1 and 1",
    run: { "code": String.raw`def table(a, b):
    dp = [[i + j for j in range(len(b) + 1)] for i in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    for row in dp:
        print(*row)

table("cat", "cut")
table("cat", "at")` },
  },
  {
    id: "w-dp-11",
    set: "exam",
    ch: "dp",
    lvl: 3,
    like: "Exam models 1, 2 and 4, subject 3",
    topic: "The knight, on paper",
    q: "A knight walks on an `n x n` board, only downwards, from a given cell to the last row, and wants to meet as many pawns as possible (`board[i][j]` is 1 for a pawn). Without writing the program, give: the state, the recurrence with the four previous cells, the value for cells that cannot be reached, the order, where the answer is, and the complexity.",
    hints: [
      "Going down, the moves are `(1, -2), (1, 2), (2, -1), (2, 1)`.",
      "The previous cell is `(i - di, j - dj)`.",
    ],
    a: "**State**: `dp[i][j]` = the most pawns met on a walk from the start to `(i, j)`; `-1` if there is no such walk.\n**Recurrence**: `dp[i][j] = board[i][j] + max(dp[i-1][j+2], dp[i-1][j-2], dp[i-2][j+1], dp[i-2][j-1])`, using only cells on the board with a value other than `-1`. If there is none, `dp[i][j] = -1`.\n**Base**: `dp[xs][ys] = board[xs][ys]`; all other cells start with `-1`.\n**Order**: rows from top to bottom, because every previous cell is one or two rows higher. **Answer**: the largest value on the last row. To print the walk, store the previous cell in `prev[i][j]`.\n`n²` cells and 4 possibilities each: `O(n²)`.",
    ans: "dp[i][j] = board[i][j] + best of 4 previous cells; answer on the last row; O(n^2)",
  },
  {
    id: "w-dp-12",
    set: "exam",
    ch: "dp",
    lvl: 3,
    like: "Exam model 6, subject 3",
    topic: "Is the maximum enough?",
    q: "A cricket walks over cells that give seeds (positive) or take seeds (negative). It may enter a negative cell only if it has enough seeds to pay. In the table we keep, for each cell, only the **largest** number of seeds possible there. Why is it correct to forget all other walks to that cell?",
    hints: [
      "Compare two crickets in the same cell, one with more seeds than the other.",
    ],
    a: "Suppose two walks reach the same cell, one with `a` seeds and one with `b <= a`. Every continuation that is possible with `b` seeds is also possible with `a`: at each step the first cricket still has at least as many seeds, so it can pay whenever the second one can. At the end it has at least as many seeds.\nSo a walk with fewer seeds in a cell can always be replaced by the best walk to that cell. Keeping the maximum loses nothing.\nThis is the optimal substructure of the problem. If more seeds could be a **disadvantage** (for example, a cell that only lets you pass with at most 10), the argument would fail and the state would need the number of seeds too.",
    ans: "More seeds allow the same continuations and never end worse",
  },
  {
    id: "w-dp-13",
    set: "exam",
    ch: "dp",
    lvl: 2,
    topic: "Count the complexity",
    q: "State the time complexity of each table, and say how you count it.\na) `dp[i]` for `i <= n`, and each value looks at all `j < i`.\nb) `dp[i][j]` for `i <= m`, `j <= n`, and each value looks at 3 neighbours.\nc) `dp[x]` for `x <= L`, and each value tries `k` lengths.\nd) as in a), but each value is computed with `max(dp[:i])` inside a loop over `j < i`.",
    hints: [
      "Number of states times the work for each state.",
      "A slice and `max` each need a number of steps equal to the length.",
    ],
    a: "a) `0 + 1 + ... + (n-1) = n(n-1)/2` steps: `O(n²)`.\nb) `m·n` states, constant work: `O(m·n)`.\nc) `L` states with `k` tries: `O(k·L)`.\nd) For each pair `(i, j)` the slice costs `O(i)`: `O(n³)`. Hidden costs like this can lose the points for complexity.",
    ans: "a) O(n^2)  b) O(mn)  c) O(kL)  d) O(n^3)",
  },
  {
    id: "w-dp-14",
    set: "exam",
    ch: "dp",
    lvl: 3,
    topic: "Find the mistake",
    q: "This program should print the largest sum of numbers from the list `a` (natural numbers) such that no two chosen numbers are neighbours in the list. For `[9, 1, 1, 9]` it prints 10. What should it print? Where is the mistake, and how do you correct it?\n```\nn = len(a)\ndp = a[:]\nfor i in range(2, n):\n    dp[i] = a[i] + dp[i - 2]\nprint(max(dp))\n```",
    hints: [
      "Say in words what `dp[i]` means in this program.",
      "Must the number chosen before `a[i]` be exactly two places earlier?",
    ],
    a: "The right answer is `9 + 9 = 18`. The program assumes that the number chosen before `a[i]` is exactly `a[i-2]`. It can also be three places earlier, as here.\nCorrect recurrence: `dp[i] = max(dp[i-1], dp[i-2] + a[i])`, with `dp[0] = a[0]` and `dp[1] = max(a[0], a[1])`. Now `dp[i]` means \"the largest sum using only the first `i + 1` numbers\", and the answer is `dp[n-1]`.\nIf you want to keep the meaning \"`a[i]` is chosen\", use `dp[i] = a[i] + max(dp[i-2], dp[i-3])`, with a special case for `i = 2`.",
    ans: "18; use dp[i] = max(dp[i-1], dp[i-2] + a[i])",
    run: { "code": String.raw`a = [9, 1, 1, 9]
dp = [a[0], max(a[0], a[1])]
for i in range(2, len(a)):
    dp.append(max(dp[i - 1], dp[i - 2] + a[i]))
print(dp[-1])` },
  },
  {
    id: "w-back-1",
    set: "exam",
    ch: "back",
    lvl: 1,
    like: "Exam model 2023, subject 4",
    topic: "Describe a solution",
    q: "You must print all permutations of `1, 2, ..., n`. Before any code, write the four decisions of the backtracking template: the meaning of `sol[k]`, its values, the validity test and the solution test.",
    hints: [
      "What stands on place `k`? What must not happen with the earlier places?",
    ],
    a: "`sol[k]` = the number on position `k` of the permutation.\nValues: `1, 2, ..., n`.\nValid: `sol[k]` is different from `sol[1], ..., sol[k-1]`.\nSolution: `k == n`.\n```\ndef back(k):\n    for v in range(1, n + 1):\n        sol[k] = v\n        if v not in sol[1:k]:\n            if k == n:\n                print(*sol[1:])\n            else:\n                back(k + 1)\n```",
    ans: "sol[k] = k-th number; 1..n; not in sol[1:k]; k == n",
  },
  {
    id: "w-back-2",
    set: "exam",
    ch: "back",
    lvl: 1,
    topic: "How many solutions",
    q: "How many lines does each program print, for `n = 5`?\na) all permutations of `1..n`; b) all subsets of `{1..n}`, the empty one included; c) all combinations of 2 numbers from `1..n`; d) all arrangements of 2 different numbers from `1..n` (order matters).",
    hints: [
      "Each formula is a product or a power.",
    ],
    a: "a) `5! = 120`. b) `2^5 = 32`. c) `5·4/2 = 10`. d) `5·4 = 20`.",
    ans: "120, 32, 10, 20",
    run: { "code": String.raw`from itertools import permutations, combinations
print(len(list(permutations(range(5)))), 2 ** 5, len(list(combinations(range(5), 2))), len(list(permutations(range(5), 2))))` },
  },
  {
    id: "w-back-3",
    set: "exam",
    ch: "back",
    lvl: 1,
    like: "Seminar 7, problem 4",
    topic: "Start of the range",
    q: "We write `n` as a sum of natural numbers `>= 1`. For each case, write the first value of the `for` loop for `sol[k]` (with `sol[0] = 0`), and any test that is needed.\na) order matters, terms may repeat; b) order does not matter, terms may repeat; c) order does not matter, terms are different; d) order matters, terms are different.",
    hints: [
      "Order does not matter: force an increasing order.",
    ],
    a: "a) Start from 1, no test.\nb) Start from `sol[k-1]`, but from 1 when `k == 1` (`max(1, sol[k-1])` does both).\nc) Start from `sol[k-1] + 1`, no test.\nd) Start from 1, with the test `v not in sol[1:k]`.\nIn all cases the last value is `n - s`, where `s` is the sum so far.",
    ans: "1; max(1, sol[k-1]); sol[k-1]+1; 1 with a test",
  },
  {
    id: "w-back-4",
    set: "exam",
    ch: "back",
    lvl: 2,
    topic: "Trace the calls",
    q: "What does this program print, in this order?\n```\ndef back(k, s):\n    for v in range(sol[k - 1], n - s + 1):\n        sol[k] = v\n        if s + v == n:\n            print(sol[1:k + 1])\n        else:\n            back(k + 1, s + v)\n\nn = 5\nsol = [2] + [0] * n\nback(1, 0)\n```",
    hints: [
      "`sol[0]` is 2, so what is the smallest first term?",
      "After 2, what is still missing, and from which value may the next term start?",
    ],
    a: "The terms are at least 2 and do not decrease. `v = 2`: missing 3, the next term starts from 2. With 2, the sum is 4 and 1 is missing: the loop `range(2, 2)` is empty. With 3, the sum is 5: print `[2, 3]`.\n`v = 3`: missing 2, but the next term starts from 3: nothing. `v = 4`: nothing. `v = 5`: print `[5]`.",
    ans: "[2, 3] then [5]",
    run: { "code": String.raw`def back(k, s):
    for v in range(sol[k - 1], n - s + 1):
        sol[k] = v
        if s + v == n:
            print(sol[1:k + 1])
        else:
            back(k + 1, s + v)

n = 5
sol = [2] + [0] * n
back(1, 0)` },
  },
  {
    id: "w-back-5",
    set: "exam",
    ch: "back",
    lvl: 2,
    like: "Exam models 1 to 4, subject 4b",
    topic: "One change: a bag of 1 kg",
    q: "A program prints all ways to split `G` kilograms into `n` bags whose weights differ by at most `D`. Its last lines are:\n```\nif all(abs(v - sol[i]) <= D for i in range(1, k)):\n    if k == n:\n        if s + v == G:\n            print(*sol[1:], sep=\" + \")\n    else:\n        back(k + 1, s + v)\n```\nChange **one** instruction so that only the ways with a bag of exactly 1 kg are printed. Why is the validity test (the first line) the wrong place?",
    hints: [
      "The property must be true for the finished solution.",
    ],
    a: "Change the line before the printing to `if s + v == G and 1 in sol[1:n + 1]:`.\nIn the validity test, the condition `1 in sol[1:k + 1]` would be asked already for the first bag. The solution `4 + 1 + 5` would be lost, because after the first bag there is no 1 yet.",
    ans: "if s + v == G and 1 in sol[1:n + 1]:",
  },
  {
    id: "w-back-6",
    set: "exam",
    ch: "back",
    lvl: 2,
    like: "Exam model 5, subject 4b",
    topic: "One more line: two kinds of pieces",
    q: "A program prints all the ways to cut a pipe of length `p` into pieces. When a way is complete, the lengths are in `sol[1], ..., sol[k]`, and the instruction `print(*sol[1:k + 1], sep=\"+\")` is executed. Add **one** instruction so that only the ways with exactly two different lengths are printed.",
    hints: [
      "Which data structure forgets repeated values?",
    ],
    a: "Put `if len(set(sol[1:k + 1])) == 2:` before the printing, and indent the `print` under it.\nA set keeps each value once, so its length is the number of different lengths. Use `sol[1:k + 1]`, not the whole `sol`: the other places contain 0 or old values.\nIf the program also counts the ways, the counting must be under the same `if`.",
    ans: "if len(set(sol[1:k + 1])) == 2:",
  },
  {
    id: "w-back-7",
    set: "exam",
    ch: "back",
    lvl: 2,
    topic: "Queens on one diagonal",
    q: "`sol[k]` is the column of the queen in row `k`. Write the condition for two queens in rows `i < k` to attack each other. Is `sol = 2 5 1 4` (rows 1 to 4, on a board with 5 columns) a valid partial solution? Which columns are possible in row 5?",
    hints: [
      "On a diagonal, going down `d` rows moves you by `d` columns.",
      "Test each column 1 to 5 against all four rows.",
    ],
    a: "They attack if `sol[i] == sol[k]` or `abs(sol[k] - sol[i]) == k - i`.\nCheck the pairs: 2-5: 3 and 1; 2-1: 1 and 2; 2-4: 2 and 3; 5-1: 4 and 1; 5-4: 1 and 2; 1-4: 3 and 1. The distances are never equal, so it is valid.\nIn row 5 only column 3 is not used yet. Distances: to row 1: `|3-2| = 1` and 4 rows; row 2: 2 and 3; row 3: 2 and 2, equal! So column 3 is attacked by the queen in row 3, and row 5 has no possible column. The program goes back and changes row 4.",
    ans: "Same column or |column distance| = row distance; valid; no column is possible in row 5",
    run: { "code": String.raw`sol = [0, 2, 5, 1, 4]
ok = lambda k, v: all(sol[i] != v and abs(sol[i] - v) != k - i for i in range(1, k))
print(all(ok(k, sol[k]) for k in range(1, 5)), [v for v in range(1, 6) if ok(5, v)])` },
  },
  {
    id: "w-back-8",
    set: "exam",
    ch: "back",
    lvl: 2,
    like: "January 2025, subject 4",
    topic: "PIN codes",
    q: "A PIN of `n` non-zero digits is safe if no two neighbouring digits are equal and each digit appears at most `p` times. Write the values and the validity test for `sol[k]`. Then compute how many safe PINs there are for `n = 3`, `p = 2`, without a program.",
    hints: [
      "When can a digit appear three times in a PIN of 3 digits?",
    ],
    a: "Values: 1 to 9. Valid: `sol[k] != sol[k-1] and sol[1:k+1].count(sol[k]) <= p`. With `sol[0] = 0` the first digit needs no special case.\nFor `n = 3`, a digit that appears 3 times would have equal neighbours, so for `p = 2` the second condition is automatic. There are 9 choices for the first digit, 8 for the second (not the first), 8 for the third (not the second): `9·8·8 = 576`.",
    ans: "576",
    run: { "code": String.raw`from itertools import product
print(sum(a != b and b != c for a, b, c in product(range(1, 10), repeat=3)))` },
  },
  {
    id: "w-back-9",
    set: "exam",
    ch: "back",
    lvl: 2,
    like: "February 2020, subject 4",
    topic: "Values that depend on k",
    q: "At test `i` of an exam a candidate can get from 0 to `M[i]` points. All lists of scores with a total of at least `R` are required. Write the values of `sol[k]`, the solution test, and a pruning condition that stops a branch which cannot reach `R` any more.",
    hints: [
      "What is the best that can still happen after test `k`?",
    ],
    a: "Values: `range(0, M[k] + 1)`. Solution: `k == n` and the total is at least `R`.\nLet `s` be the points before test `k` and `rest[k+1] = M[k+1] + ... + M[n]`. Continue only if `s + v + rest[k+1] >= R`: even with full marks at all later tests, a smaller value can never reach `R`.\nFor `k == n`, `rest[n+1] = 0`, so this condition is the same as the test of the total.",
    ans: "0..M[k]; continue only if s + v + rest[k+1] >= R",
  },
  {
    id: "w-back-10",
    set: "exam",
    ch: "back",
    lvl: 2,
    like: "Exam model 7, subject 4",
    topic: "Password with a pattern",
    q: "A pattern such as `lsl` says where a password has a letter from the list `L` and where a symbol from the list `S`. Nothing may be used twice. Write the function `back(k)`. How many passwords are there for `lslsll`, with 4 letters and 2 symbols?",
    hints: [
      "Only the list of values changes with `k`.",
    ],
    a: "```\ndef back(k):\n    values = L if pattern[k - 1] == \"l\" else S\n    for v in values:\n        sol[k] = v\n        if v not in sol[1:k]:\n            if k == n:\n                print(\"\".join(sol[1:]))\n            else:\n                back(k + 1)\n```\nThere are 4 letter places for 4 letters, `4! = 24` ways, and 2 symbol places for 2 symbols, `2! = 2` ways. Together `24·2 = 48`.",
    ans: "48",
  },
  {
    id: "w-back-11",
    set: "exam",
    ch: "back",
    lvl: 3,
    topic: "A crash after a small change",
    q: "A correct program for permutations was changed to print only those that end with `n`:\n```\ndef back(k):\n    for v in range(1, n + 1):\n        sol[k] = v\n        if v not in sol[1:k]:\n            if k == n and sol[n] == n:\n                print(*sol[1:])\n            else:\n                back(k + 1)\n```\nNow it stops with an `IndexError`. Why? Give a correct version, and one that also prunes.",
    hints: [
      "What happens to a complete permutation that does not end with `n`?",
    ],
    a: "A complete permutation with `sol[n] != n` makes the condition false, so the `else` calls `back(n + 1)`, which writes to `sol[n + 1]`. That place does not exist.\nCorrect: keep `if k == n:` and put `if sol[n] == n:` inside it, before the `print`.\nWith pruning: the value `n` may stand only on the last place, so change the validity test to `if v not in sol[1:k] and (v != n or k == n):`. Then every complete permutation ends with `n`, because all other numbers were used before.",
    ans: "The else is reached for k == n; nest the condition inside if k == n",
    run: { "code": String.raw`def back(k):
    for v in range(1, n + 1):
        sol[k] = v
        if v not in sol[1:k] and (v != n or k == n):
            if k == n:
                print(*sol[1:])
            else:
                back(k + 1)

n = 3
sol = [0] * (n + 1)
back(1)` },
  },
  {
    id: "w-back-12",
    set: "exam",
    ch: "back",
    lvl: 3,
    topic: "Prune the range",
    q: "We split `G` kilograms into exactly `n` bags of at least 1 kg. Bag `k` is chosen now, and the earlier bags weigh `s` together. What is the largest value worth trying? Compare the numbers of values tried for the **first** bag, with and without this idea, for `G = 10` and `n = 8`.",
    hints: [
      "The bags `k+1, ..., n` need at least 1 kg each.",
    ],
    a: "There are `n - k` later bags, so at least `n - k` kilograms must remain: `v <= G - s - (n - k)`.\nFor the first bag: without the idea, `v` goes from 1 to 10, which is 10 values. With it, up to `10 - 0 - 7 = 3`, which is 3 values. For `v >= 4` no solution exists, but the simple program would discover it only much deeper in the tree.",
    ans: "G - s - (n - k); 3 values instead of 10",
  },
  {
    id: "w-back-13",
    set: "exam",
    ch: "back",
    lvl: 2,
    topic: "Backtracking or Dynamic Programming?",
    q: "For each task choose the method and give the reason in one sentence.\na) Print all the ways to pay an amount with given coins. b) Find in how many ways it can be paid. c) Find the fewest coins. d) Print all the sets of items that fit in a bag and have exactly the value `V`.",
    hints: [
      "Does the task ask for all solutions, or for one number or one best solution?",
    ],
    a: "a) Backtracking: every solution must be listed, and the number of solutions can be exponential.\nb) DP: only the number is needed, and ways for smaller amounts can be stored and added: `O(S·k)`.\nc) DP: one best value with optimal substructure. Backtracking would be correct but far too slow.\nd) Backtracking: all the sets are required.",
    ans: "a) backtracking  b) DP  c) DP  d) backtracking",
  },
  {
    id: "w-back-14",
    set: "exam",
    ch: "back",
    lvl: 3,
    topic: "Write a full answer",
    q: "Print all numbers with exactly `n` digits (`n >= 2`) in which any two neighbouring digits differ by exactly 1. The first digit is not 0. Write the complete exam answer: a description with the four decisions, the program with comments, and a remark on the time. For `n = 2`, how many such numbers are there?",
    hints: [
      "`sol[k]` = the k-th digit. The first digit has other values than the rest.",
      "A smarter choice of values: only `sol[k-1] - 1` and `sol[k-1] + 1`.",
    ],
    a: "All solutions are required, and each one can be built digit by digit, so I use backtracking. `sol[k]` is the k-th digit. Values: 1 to 9 for `k = 1`, and 0 to 9 for the others. The partial solution is valid if `k == 1` or `abs(sol[k] - sol[k-1]) == 1`; earlier pairs were already checked. It is complete when `k == n`.\n```\ndef back(k):\n    first = 1 if k == 1 else 0            # a number does not start with 0\n    for v in range(first, 10):\n        sol[k] = v\n        if k == 1 or abs(v - sol[k - 1]) == 1:\n            if k == n:\n                print(*sol[1:], sep=\"\")\n            else:\n                back(k + 1)\n\nn = int(input())\nsol = [0] * (n + 1)                       # sol[k] = the k-th digit\nback(1)\n```\nEach digit has at most 2 good continuations, so there are at most `9·2^(n-1)` solutions: the time is exponential in `n`, as expected when all solutions are listed.\nFor `n = 2`: the digits 1 to 8 have two continuations each and 9 has only one, `8·2 + 1 = 17` numbers.",
    ans: "17 numbers for n = 2",
    run: { "code": "print(sum(abs(x // 10 - x % 10) == 1 for x in range(10, 100)))" },
  },
]);
