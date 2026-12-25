// What does it print? Lessons 30-37
window.PY_DRILLS = (window.PY_DRILLS || []).concat([
  {
    id: "d-l30-1",
    lvl: 1,
    lesson: "l30",
    topic: "counting calls",
    code: String.raw`calls = 0

def f(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return f(n - 1) + f(n - 2)

print(f(5), calls)`,
    out: "5 15",
    why: [
      "`f(5)` is the 5th Fibonacci number, 5. The number of calls is `1 + calls(4) + calls(3) = 1 + 9 + 5 = 15`.",
      "There are only 6 different questions, `f(0)` to `f(5)`. The other 9 calls repeat work.",
    ],
  },
  {
    id: "d-l30-2",
    lvl: 2,
    lesson: "l30",
    topic: "memoization",
    code: String.raw`memo = {}

def f(n):
    if n < 2:
        return n
    if n not in memo:
        print("compute", n)
        memo[n] = f(n - 1) + f(n - 2)
    return memo[n]

print(f(4))
print(f(5))`,
    out: String.raw`compute 4
compute 3
compute 2
3
compute 5
5`,
    why: [
      "`compute` is printed **before** the recursive calls, so 4 comes first, then 3, then 2.",
      "When `f(4)` asks for `f(2)` again, it is already stored.",
      "The second call `f(5)` finds `f(4)` and `f(3)` in the dictionary, so it computes only 5.",
    ],
  },
  {
    id: "d-l30-3",
    lvl: 2,
    lesson: "l30",
    topic: "filling a table",
    code: String.raw`cost = [0, 3, 1, 5, 2]
dp = [0] * 5
dp[1] = cost[1]
for i in range(2, 5):
    dp[i] = cost[i] + min(dp[i - 1], dp[i - 2])
print(dp)`,
    out: "[0, 3, 1, 6, 3]",
    why: [
      "`dp[2] = 1 + min(3, 0) = 1`, `dp[3] = 5 + min(1, 3) = 6`, `dp[4] = 2 + min(6, 1) = 3`.",
    ],
  },
  {
    id: "d-l30-4",
    lvl: 3,
    lesson: "l30",
    topic: "wrong order",
    code: String.raw`n = 5
dp = [0] * (n + 1)
dp[1] = 1
for i in range(n, 1, -1):
    dp[i] = dp[i - 1] + dp[i - 2]
print(dp)`,
    out: "[0, 1, 1, 1, 0, 0]",
    why: [
      "The loop goes from large to small, so `dp[4]` and `dp[3]` are still 0 when `dp[5]` needs them. Only `dp[3]` and `dp[2]` can add the 1 from `dp[1]`.",
      "Python gives no error. A wrong order simply gives wrong numbers.",
    ],
  },
  {
    id: "d-l31-1",
    lvl: 1,
    lesson: "l31",
    topic: "house robber",
    code: String.raw`a = [5, 1, 2, 10]
prev, cur = 0, 0
for x in a:
    prev, cur = cur, max(cur, prev + x)
    print(cur, end=" ")`,
    out: "5 5 7 15",
    why: [
      "`cur` is the best amount so far, `prev` the best without the last house.",
      "After 5: 5. After 1: max(5, 0+1) = 5. After 2: max(5, 5+2) = 7. After 10: max(7, 5+10) = 15.",
    ],
  },
  {
    id: "d-l31-2",
    lvl: 2,
    lesson: "l31",
    topic: "Kadane",
    code: String.raw`a = [2, -5, 4, -1, 3]
dp = [a[0]]
for i in range(1, len(a)):
    dp.append(max(a[i], dp[i - 1] + a[i]))
print(dp)
print(max(dp), dp[-1])`,
    out: String.raw`[2, -3, 4, 3, 6]
6 6`,
    why: [
      "`dp[i]` is the best sum of a block that ends at `i`. At index 1: max(-5, 2-5) = -3. At index 2 it is better to start again: max(4, -3+4) = 4.",
      "Here the maximum is at the end, so both numbers are 6. That is luck: in general the answer is `max(dp)`.",
    ],
  },
  {
    id: "d-l31-3",
    lvl: 2,
    lesson: "l31",
    topic: "order of the loops",
    code: String.raw`S = 3
one = [1] + [0] * S
for c in [1, 2]:
    for s in range(c, S + 1):
        one[s] += one[s - c]

two = [1] + [0] * S
for s in range(1, S + 1):
    for c in [1, 2]:
        if c <= s:
            two[s] += two[s - c]
print(one[S], two[S])`,
    out: "2 3",
    why: [
      "With the coins outside, each way is counted once: 1+1+1 and 1+2.",
      "With the amounts outside, order counts: 1+1+1, 1+2 and 2+1.",
    ],
  },
  {
    id: "d-l31-4",
    lvl: 2,
    lesson: "l31",
    topic: "dp and prev",
    code: String.raw`a = [4, 2, 5, 3, 6]
dp = [1] * 5
prev = [-1] * 5
for i in range(5):
    for j in range(i):
        if a[j] < a[i] and dp[j] + 1 > dp[i]:
            dp[i] = dp[j] + 1
            prev[i] = j
print(dp)
print(prev)`,
    out: String.raw`[1, 1, 2, 2, 3]
[-1, -1, 0, 1, 2]`,
    why: [
      "5 can follow 4 or 2. With the test `>`, the first good one (index 0) stays, because 2 gives the same length, not a larger one.",
      "6 can follow 5 (index 2) or 3 (index 3). Again the first one is kept.",
      "So the rebuilt subsequence is 4, 5, 6.",
    ],
  },
  {
    id: "d-l32-1",
    lvl: 1,
    lesson: "l32",
    topic: "two-dimensional lists",
    code: String.raw`a = [[0] * 2] * 3
b = [[0] * 2 for _ in range(3)]
a[1][0] = 5
b[1][0] = 5
print(a)
print(b)`,
    out: String.raw`[[5, 0], [5, 0], [5, 0]]
[[0, 0], [5, 0], [0, 0]]`,
    why: [
      "`* 3` repeats the **same** inner list three times, so all rows change together. The comprehension creates three separate rows.",
    ],
  },
  {
    id: "d-l32-2",
    lvl: 2,
    lesson: "l32",
    topic: "index -1",
    code: String.raw`a = [[1, 2], [3, 4]]
dp = [[0] * 2 for _ in range(2)]
for i in range(2):
    for j in range(2):
        dp[i][j] = a[i][j] + dp[i - 1][j]
print(dp)`,
    out: "[[1, 2], [4, 6]]",
    why: [
      "For `i = 0`, `dp[-1]` is the **last** row. It is still full of zeros, so the result happens to be right: column sums.",
      "It works only by luck. If the table started with other values, or a move used a filled row, the result would be wrong without any error.",
    ],
  },
  {
    id: "d-l32-3",
    lvl: 2,
    lesson: "l32",
    topic: "a best path table",
    code: String.raw`a = [[1, 5], [2, 1]]
dp = [[0] * 2 for _ in range(2)]
for i in range(2):
    for j in range(2):
        up = dp[i - 1][j] if i > 0 else 0
        left = dp[i][j - 1] if j > 0 else 0
        dp[i][j] = a[i][j] + max(up, left)
for row in dp:
    print(*row)`,
    out: String.raw`1 6
3 7`,
    why: [
      "First row: 1 and 1+5 = 6. Second row: 2+1 = 3, then 1 + max(6, 3) = 7. The best path is 1, 5, 1.",
    ],
  },
  {
    id: "d-l32-4",
    lvl: 2,
    lesson: "l32",
    topic: "walking back",
    code: String.raw`prev = {(2, 2): (1, 0), (1, 0): (0, 2), (0, 2): None, (2, 1): (0, 2)}
cell = (2, 2)
path = []
while cell is not None:
    path.append(cell)
    cell = prev[cell]
print(path)
print(path[::-1])`,
    out: String.raw`[(2, 2), (1, 0), (0, 2)]
[(0, 2), (1, 0), (2, 2)]`,
    why: [
      "Starting from the end cell, we follow the previous cells until `None`. The path comes out backwards, so it must be reversed.",
      "The cell `(2, 1)` belongs to another path and is never visited.",
    ],
  },
  {
    id: "d-l33-1",
    lvl: 2,
    lesson: "l33",
    topic: "knapsack, down",
    code: String.raw`dp = [0] * 6
for w, v in [(2, 3), (3, 4)]:
    for c in range(5, w - 1, -1):
        dp[c] = max(dp[c], dp[c - w] + v)
    print(dp)`,
    out: String.raw`[0, 0, 3, 3, 3, 3]
[0, 0, 3, 4, 4, 7]`,
    why: [
      "After the item (2, 3): every capacity from 2 up can hold it once, value 3.",
      "After the item (3, 4): capacity 3 and 4 prefer value 4, and capacity 5 holds both items, 3 + 4 = 7.",
    ],
  },
  {
    id: "d-l33-2",
    lvl: 2,
    lesson: "l33",
    topic: "knapsack, up",
    code: String.raw`dp = [0] * 6
for w, v in [(2, 3)]:
    for c in range(w, 6):
        dp[c] = max(dp[c], dp[c - w] + v)
print(dp)`,
    out: "[0, 0, 3, 3, 6, 6]",
    why: [
      "The capacities go up, so `dp[4]` uses `dp[2]`, which already contains the item. The item is taken twice: value 6.",
      "This is right for unlimited pieces and wrong for the 0/1 knapsack.",
    ],
  },
  {
    id: "d-l33-3",
    lvl: 2,
    lesson: "l33",
    topic: "common subsequence",
    code: String.raw`a, b = "ACB", "AB"
dp = [[0] * 3 for _ in range(4)]
for i in range(1, 4):
    for j in range(1, 3):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1] + 1
        else:
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
for row in dp:
    print(*row)`,
    out: String.raw`0 0 0
0 1 1
0 1 1
0 1 2`,
    why: [
      "Row `i` is about the first `i` letters of `ACB`. The letter `A` matches in row 1. `C` matches nothing, so row 2 copies row 1. `B` matches in the last corner: 1 + 1 = 2.",
    ],
  },
  {
    id: "d-l33-4",
    lvl: 3,
    lesson: "l33",
    topic: "subset sums",
    code: String.raw`dp = [True] + [False] * 7
for x in [2, 5]:
    for s in range(7, x - 1, -1):
        dp[s] = dp[s] or dp[s - x]
print([s for s in range(8) if dp[s]])`,
    out: "[0, 2, 5, 7]",
    why: [
      "The possible sums are 0, 2, 5 and 2 + 5 = 7. The sum 4 = 2 + 2 is missing, because going down uses each number once.",
    ],
  },
  {
    id: "d-l34-1",
    lvl: 2,
    lesson: "l34",
    topic: "cutting a bar",
    code: String.raw`price = {1: 2, 2: 5, 3: 6}
dp = [0] * 5
cut = [0] * 5
for x in range(1, 5):
    for y in price:
        if y <= x and dp[x - y] + price[y] > dp[x]:
            dp[x] = dp[x - y] + price[y]
            cut[x] = y
print(dp)
print(cut)`,
    out: String.raw`[0, 2, 5, 7, 10]
[0, 1, 2, 1, 2]`,
    why: [
      "`dp[1] = 2`, `dp[2] = max(2+2, 5) = 5`, `dp[3] = max(5+2, 2+5, 6) = 7`, `dp[4] = max(7+2, 5+5, 2+6) = 10`.",
      "For length 3, piece 1 gives 7 first. Piece 2 also gives 7, but not **more**, so `cut[3]` stays 1.",
    ],
  },
  {
    id: "d-l34-2",
    lvl: 2,
    lesson: "l34",
    topic: "walking back through cut",
    code: String.raw`cut = [0, 1, 2, 1, 2, 2]
x = 5
pieces = []
while x > 0:
    pieces.append(cut[x])
    x -= cut[x]
print(pieces, sorted(pieces))`,
    out: "[2, 1, 2] [1, 2, 2]",
    why: [
      "From 5 cut 2, 3 remain. From 3 cut 1, 2 remain. From 2 cut 2, nothing remains.",
    ],
  },
  {
    id: "d-l34-3",
    lvl: 3,
    lesson: "l34",
    topic: "counting the work",
    code: String.raw`def work(n):
    steps = 0
    for x in range(1, n + 1):
        for y in range(1, x + 1):
            steps += 1
    return steps

print(work(4), work(10), work(20))`,
    out: "10 55 210",
    why: [
      "The inner loop makes 1, 2, ..., n steps, so the total is `n(n+1)/2`: 10, 55, 210.",
      "When `n` doubles, the work grows about 4 times. That is `O(n²)`.",
    ],
  },
  {
    id: "d-l34-4",
    lvl: 3,
    lesson: "l34",
    topic: "saving the same list",
    code: String.raw`best = []
path = [1]
for x in [2, 3]:
    path.append(x)
    best.append(path)
print(best)`,
    out: "[[1, 2, 3], [1, 2, 3]]",
    why: [
      "`best` contains the same list twice, so both entries show its final content. `best.append(path[:])` would save copies.",
      "In DP, store only the previous index. Copying whole paths costs memory and time.",
    ],
  },
  {
    id: "d-l35-1",
    lvl: 1,
    lesson: "l35",
    topic: "values of a slice",
    code: String.raw`sol = [0, 3, 1, 2]
k = 3
print(sol[1:k], sol[1:k + 1])
print(sol[k] in sol[1:k], sol[k] in sol[1:k + 1])`,
    out: String.raw`[3, 1] [3, 1, 2]
False True`,
    why: [
      "`sol[1:k]` stops before place `k`, so it has the elements **before** `sol[k]`. With `k + 1`, the element is compared with itself and is always found.",
    ],
  },
  {
    id: "d-l35-2",
    lvl: 2,
    lesson: "l35",
    topic: "combinations",
    code: String.raw`def back(k):
    for v in range(sol[k - 1] + 1, n + 1):
        sol[k] = v
        if k == m:
            print(sol[1:], end=" ")
        else:
            back(k + 1)

n, m = 4, 3
sol = [0] * (m + 1)
back(1)`,
    out: "[1, 2, 3] [1, 2, 4] [1, 3, 4] [2, 3, 4]",
    why: [
      "Each value is larger than the one before it, so each group of 3 numbers appears once, in increasing order. There are 4 such groups.",
    ],
  },
  {
    id: "d-l35-3",
    lvl: 2,
    lesson: "l35",
    topic: "no else",
    code: String.raw`def back(k):
    for v in range(sol[k - 1] + 1, n + 1):
        sol[k] = v
        print(sol[1:k + 1], end=" ")
        back(k + 1)

n = 3
sol = [0] * (n + 1)
back(1)`,
    out: "[1] [1, 2] [1, 2, 3] [1, 3] [2] [2, 3] [3]",
    why: [
      "Every partial solution is printed, so we get all non-empty subsets.",
      "The order follows the tree: first everything that starts with 1, and `[1, 2, 3]` comes before `[1, 3]`.",
    ],
  },
  {
    id: "d-l35-4",
    lvl: 3,
    lesson: "l35",
    topic: "forgetting to copy",
    code: String.raw`def back(k):
    for v in (0, 1):
        sol[k] = v
        if k == n:
            found.append(sol)
        else:
            back(k + 1)

n = 2
sol = [0] * (n + 1)
found = []
back(1)
print(len(found), found[0])`,
    out: "4 [0, 1, 1]",
    why: [
      "Four solutions are added, but each time it is the **same** list `sol`. At the end it contains the last values, 1 and 1, and the unused place 0.",
      "Use `found.append(sol[1:])`, which makes a copy.",
    ],
  },
  {
    id: "d-l36-1",
    lvl: 2,
    lesson: "l36",
    topic: "sums in increasing order",
    code: String.raw`def back(k, s):
    for v in range(sol[k - 1] + 1, n - s + 1):
        sol[k] = v
        if s + v == n:
            print(*sol[1:k + 1], sep="+")
        else:
            back(k + 1, s + v)

n = 6
sol = [0] * (n + 1)
back(1, 0)`,
    out: String.raw`1+2+3
1+5
2+4
6`,
    why: [
      "Each term is larger than the one before, so terms are different and the order does not count.",
      "After 1+4 only 1 is missing, and the next term would start from 5: the loop is empty, and nothing is printed.",
    ],
  },
  {
    id: "d-l36-2",
    lvl: 2,
    lesson: "l36",
    topic: "exactly p terms",
    code: String.raw`def back(k, s):
    for v in range(1, n - s + 1):
        sol[k] = v
        if k == p:
            if s + v == n:
                print(sol[1:], end=" ")
        else:
            back(k + 1, s + v)

n, p = 4, 2
sol = [0] * (p + 1)
back(1, 0)`,
    out: "[1, 3] [2, 2] [3, 1]",
    why: [
      "The order matters, so `[1, 3]` and `[3, 1]` both appear. `4` alone has only one term and is not a solution.",
    ],
  },
  {
    id: "d-l36-3",
    lvl: 3,
    lesson: "l36",
    topic: "changing s in the loop",
    code: String.raw`def back(k, s):
    for v in range(1, n - s + 1):
        sol[k] = v
        s += v
        if s == n:
            print(sol[1:k + 1])
        elif s < n:
            back(k + 1, s)

n = 3
sol = [0] * (n + 1)
back(1, 0)`,
    out: String.raw`[1, 1, 1]
[2]`,
    why: [
      "`s += v` is never undone, so the next value starts from a wrong sum.",
      "At the first level, after `v = 1` the sum is 1. Then `v = 2` makes it 3, and `[2]` is printed, although 2 is not 3. Pass `s + v` and do not change `s`.",
      "Inside, `1+1+1` is found, but `1+2` is lost for the same reason.",
    ],
  },
  {
    id: "d-l36-4",
    lvl: 2,
    lesson: "l36",
    topic: "all() with nothing to test",
    code: String.raw`sol = [0, 4, 6, 1]
D = 3
for k in range(1, 4):
    print(k, all(abs(sol[k] - sol[i]) <= D for i in range(1, k)))`,
    out: String.raw`1 True
2 True
3 False`,
    why: [
      "For `k = 1` there is nothing to test, and `all` of nothing is `True`.",
      "6 and 4 differ by 2: fine. 1 and 4 differ by 3, but 1 and 6 differ by 5, which is too much.",
    ],
  },
  {
    id: "d-l37-1",
    lvl: 2,
    lesson: "l37",
    topic: "attacking queens",
    code: String.raw`sol = [0, 2, 4, 1, 3]
for k in range(2, 5):
    print(k, [abs(sol[k] - sol[i]) - (k - i) for i in range(1, k)])`,
    out: String.raw`2 [1]
3 [-1, 2]
4 [-2, -1, 1]`,
    why: [
      "A 0 would mean two queens on the same diagonal: the distance between columns equals the distance between rows. There is no 0, and all columns are different, so `2 4 1 3` is a solution for 4 queens.",
    ],
  },
  {
    id: "d-l37-2",
    lvl: 2,
    lesson: "l37",
    topic: "old values",
    code: String.raw`sol = [0, 1, 2, 1, 1]
k = 2
v = 1
sol[k] = v
print(sol.count(v), sol[1:k + 1].count(v))`,
    out: "4 2",
    why: [
      "`sol` still contains values from earlier attempts after place `k`. Counting in the whole list gives 4, but the partial solution is only `1 1`, with two copies.",
      "Always work with `sol[1:k + 1]`.",
    ],
  },
  {
    id: "d-l37-3",
    lvl: 3,
    lesson: "l37",
    topic: "condition in the wrong place",
    code: String.raw`def back(k):
    for v in range(1, n + 1):
        sol[k] = v
        if v not in sol[1:k]:
            if k == n and sol[1] == 1:
                print(sol[1:])
            else:
                back(k + 1)

n = 2
sol = [0] * (n + 1)
back(1)`,
    out: String.raw`[1, 2]
IndexError`,
    why: [
      "`[1, 2]` is printed. Then for `[2, 1]` we have `k == n`, but `sol[1]` is not 1, so the `else` calls `back(3)`, and `sol[3]` does not exist.",
      "Put the new condition in a separate `if` inside `if k == n:`.",
    ],
  },
  {
    id: "d-l37-4",
    lvl: 2,
    lesson: "l37",
    topic: "missing global",
    code: String.raw`def back(k):
    for v in (0, 1):
        sol[k] = v
        if k == n:
            count += 1
        else:
            back(k + 1)

n = 2
sol = [0] * (n + 1)
count = 0
back(1)
print(count)`,
    out: "UnboundLocalError",
    why: [
      "`count += 1` makes `count` a local variable of `back`, and it has no value yet. `global count` is needed.",
      "`sol[k] = v` works without `global`, because it changes the content of the list, not the name `sol`.",
    ],
  },
]);
