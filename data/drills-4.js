// "What does it print?" for lessons l23-l29.
window.PY_DRILLS = (window.PY_DRILLS || []).concat([
  { id: "d-l23-1", lvl: 1, lesson: "l23", topic: "triangular loops", code: String.raw`steps = 0
for i in range(5):
    for j in range(i):
        steps += 1
print(steps)`, out: "10", why: ["The inner loop runs 0, 1, 2, 3, 4 times. The sum is 10 = 5·4/2.", "A triangle of steps is n(n-1)/2, still `O(n²)`."] },
  { id: "d-l23-2", lvl: 1, lesson: "l23", topic: "doubling", code: String.raw`n = 100
i = 1
steps = 0
while i < n:
    i = i * 2
    steps += 1
print(steps, i)`, out: "7 128", why: ["i becomes 2, 4, 8, 16, 32, 64, 128: seven doublings.", "`log2 100` is about 6.6, and the loop needs the next whole number."] },
  { id: "d-l23-3", lvl: 2, lesson: "l23", topic: "work that doubles", code: String.raw`p = 1
printed = 0
for i in range(5):
    for j in range(p):
        printed += 1
    p = p * 2
print(printed)`, out: "31", why: ["The inner loop runs 1 + 2 + 4 + 8 + 16 = 31 times, which is 2^5 - 1.", "Two nested loops, but the cost is exponential, because the number of repetitions doubles."] },
  { id: "d-l23-4", lvl: 2, lesson: "l23", topic: "two pointers", code: String.raw`L = [1, 3, 4, 6, 9]
i, j = 0, len(L) - 1
steps = 0
while i < j:
    steps += 1
    s = L[i] + L[j]
    if s == 10:
        print(L[i], L[j])
    if s < 10:
        i += 1
    else:
        j -= 1
print(steps)`, out: "1 9\n4 6\n4", why: ["Steps: (1,9) equal, j moves; (1,6) too small; (3,6) too small; (4,6) equal, j moves; now i = j and the loop ends.", "4 steps for 5 elements: at most n - 1."] },
  { id: "d-l23-5", lvl: 2, lesson: "l23", topic: "what is halved?", code: String.raw`n = 64
a = 0
for i in range(n // 2):
    a += 1
b = 0
while n > 1:
    n = n // 2
    b += 1
print(a, b)`, out: "32 6", why: ["`range(n // 2)` still has n/2 steps: linear.", "Halving n again and again takes log2 64 = 6 steps."] },

  { id: "d-l24-1", lvl: 1, lesson: "l24", topic: "number of calls", code: String.raw`calls = 0

def f(n):
    global calls
    calls += 1
    if n > 1:
        f(n // 2)
        f(n // 2)

f(8)
print(calls)`, out: "15", why: ["The levels have 1, 2, 4 and 8 calls: 15 in total.", "`T(n) = 2T(n/2) + O(1) = O(n)`, although n is halved."] },
  { id: "d-l24-2", lvl: 1, lesson: "l24", topic: "one call", code: String.raw`calls = 0

def f(n):
    global calls
    calls += 1
    if n > 1:
        f(n // 2)

f(8)
f(8)
print(calls)`, out: "8", why: ["One `f(8)` makes 4 calls: 8, 4, 2, 1. Two of them give 8.", "`T(n) = T(n/2) + O(1) = O(log n)`."] },
  { id: "d-l24-3", lvl: 2, lesson: "l24", topic: "only one branch runs", code: String.raw`def f(s):
    if len(s) <= 1:
        return s
    m = len(s) // 2
    if s[m] == "a":
        return f(s[:m]) + "-"
    else:
        return "+" + f(s[m:])

print(f("banana"))`, out: "b--", why: ["`banana`: m = 3, s[3] is `a`, so the result is `f(\"ban\") + \"-\"`. The `else` branch does not run.", "`ban`: m = 1, s[1] is `a`, so `f(\"b\") + \"-\"`, which gives `b-`. In the end `b--`. One call per level: a = 1, not 2."] },
  { id: "d-l24-4", lvl: 2, lesson: "l24", topic: "Hanoi count", code: String.raw`def moves(n):
    if n == 0:
        return 0
    return 2 * moves(n - 1) + 1

print([moves(n) for n in range(6)])`, out: "[0, 1, 3, 7, 15, 31]", why: ["Each value is twice the previous one plus 1: `2^n - 1`.", "The recurrence `T(n) = 2T(n-1) + 1` is exponential. The Master Theorem does not apply, because n is not divided."] },

  { id: "d-l25-1", lvl: 1, lesson: "l25", topic: "sort by the end", code: String.raw`shows = [(1, 6), (2, 4), (4, 5), (5, 8)]
last = 0
for s, e in sorted(shows, key=lambda t: t[1]):
    if s >= last:
        print(s, e)
        last = e`, out: "2 4\n4 5\n5 8", why: ["Order by end: (2,4), (4,5), (1,6), (5,8).", "(4,5) starts exactly when (2,4) ends, and `>=` allows it. (1,6) starts before 5, so it is skipped."] },
  { id: "d-l25-2", lvl: 1, lesson: "l25", topic: "largest coin first", code: String.raw`S = 86
for c in [50, 20, 10, 5, 1]:
    if S // c > 0:
        print(c, S // c)
    S %= c`, out: "50 1\n20 1\n10 1\n5 1\n1 1", why: ["86 = 50 + 20 + 10 + 5 + 1. The remainders are 36, 16, 6, 1, 0.", "`S // c` says how many coins, `S %= c` keeps the rest."] },
  { id: "d-l25-3", lvl: 2, lesson: "l25", topic: "tuple keys", code: String.raw`L = [(2, 5), (1, 3), (2, 9), (1, 4)]
print(sorted(L))
print(sorted(L, key=lambda t: (t[0], -t[1])))`, out: "[(1, 3), (1, 4), (2, 5), (2, 9)]\n[(1, 4), (1, 3), (2, 9), (2, 5)]", why: ["Tuples are compared by the first item, then by the second.", "The key `(t[0], -t[1])` keeps the first item increasing and makes the second decreasing. Seminar 5 uses it for the union of intervals."] },
  { id: "d-l25-4", lvl: 2, lesson: "l25", topic: "joining intervals", code: String.raw`intervals = [(1, 4), (2, 3), (6, 8), (8, 9)]
low, high = intervals[0]
for a, b in intervals[1:]:
    if a <= high:
        high = b
    else:
        print(low, high)
        low, high = a, b
print(low, high)`, out: "1 3\n6 9", why: ["There is a bug: `high = b` instead of `high = max(high, b)`. The interval (2, 3) lies inside (1, 4) and wrongly shrinks it.", "The correct output is `1 4` and `6 9`. Always test one interval inside another."] },

  { id: "d-l26-1", lvl: 1, lesson: "l26", topic: "Greedy can fail", code: String.raw`S = 8
coins = [6, 4, 1]
count = 0
for c in coins:
    count += S // c
    S = S % c
print(count)`, out: "3", why: ["Greedy pays 6 + 1 + 1: three coins.", "The best is 4 + 4: two coins. So S = 8 with the coins 6, 4, 1 is a counterexample."] },
  { id: "d-l26-2", lvl: 2, lesson: "l26", topic: "swap two neighbours", code: String.raw`def waiting(t):
    total = elapsed = 0
    for x in t:
        total += elapsed
        elapsed += x
    return total

print(waiting([2, 9, 4]), waiting([2, 4, 9]))`, out: "13 8", why: ["[2, 9, 4]: waits 0 + 2 + 11 = 13. [2, 4, 9]: waits 0 + 2 + 6 = 8.", "Swapping the neighbours 9 and 4 changes the total by 4 - 9 = -5. This is the exchange argument in numbers."] },
  { id: "d-l26-3", lvl: 2, lesson: "l26", topic: "knapsack without cutting", code: String.raw`G = 10
value = 0
objects = [(6, 30), (5, 24), (5, 24)]
for w, v in sorted(objects, key=lambda t: t[1] / t[0], reverse=True):
    if w <= G:
        G -= w
        value += v
print(value, G)`, out: "30 4", why: ["The best value per kilogram is 30/6 = 5, so the first object is taken. Then 4 kg are left and nothing fits.", "The two objects of 5 kg are worth 48. If objects cannot be cut, the rule fails."] },
  { id: "d-l26-4", lvl: 3, lesson: "l26", topic: "parity strategy", code: String.raw`a = [4, 1, 2, 8]
left, right = 0, 3
parity = 0 if sum(a[0::2]) >= sum(a[1::2]) else 1
s1 = s2 = 0
while left < right:
    if left % 2 == parity:
        s1 += a[left]; left += 1
    else:
        s1 += a[right]; right -= 1
    if a[left] > a[right]:
        s2 += a[left]; left += 1
    else:
        s2 += a[right]; right -= 1
print(s1, s2)`, out: "9 6", why: ["Even positions: 4 + 2 = 6. Odd positions: 1 + 8 = 9. Player 1 goes for the odd positions.", "Player 1 takes 8. Player 2 takes the larger end, 4. Player 1 takes 1 on position 1, and player 2 gets 2."] },

  { id: "d-l27-1", lvl: 1, lesson: "l27", topic: "heappop", code: String.raw`import heapq
h = []
for x in [5, 2, 8, 1]:
    heapq.heappush(h, x)
heapq.heappop(h)
heapq.heappush(h, 3)
print(heapq.heappop(h), heapq.heappop(h), len(h))`, out: "2 3 2", why: ["The first pop removes 1. After pushing 3, the heap has 2, 3, 5, 8.", "The next two pops give 2 and 3. Two elements remain."] },
  { id: "d-l27-2", lvl: 2, lesson: "l27", topic: "a heap is not sorted", code: String.raw`import heapq
h = [1, 5, 2]
heapq.heapify(h)
print(h)
print(h == sorted(h), h[0] == min(h))`, out: "[1, 5, 2]\nFalse True", why: ["[1, 5, 2] is already a heap: the parent 1 is not larger than its children 5 and 2. So `heapify` changes nothing.", "Only `h[0]` is guaranteed to be the minimum."] },
  { id: "d-l27-3", lvl: 2, lesson: "l27", topic: "negative values for a maximum", code: String.raw`import heapq
h = [-x for x in [4, 9, 7]]
heapq.heapify(h)
a = heapq.heappop(h)
b = -heapq.heappop(h)
print(a, b)`, out: "-9 7", why: ["The smallest negative value is -9, so the maximum comes out first.", "For `a` the minus sign was forgotten when reading. For `b` it was not."] },
  { id: "d-l27-4", lvl: 2, lesson: "l27", topic: "ties in tuples", code: String.raw`from queue import PriorityQueue
pq = PriorityQueue()
pq.put((2, "zoe"))
pq.put((2, "adam"))
pq.put((1, "mike"))
while not pq.empty():
    print(pq.get()[1], end=" ")
print()`, out: "mike adam zoe", why: ["Priority 1 comes first. For equal priorities the second items are compared, so `adam` comes before `zoe`, although zoe arrived first.", "To keep the order of arrival, put a counter between them: `(2, 0, \"zoe\")`."] },
  { id: "d-l27-5", lvl: 1, lesson: "l27", topic: "optimal merging", code: String.raw`import heapq
h = [4, 1, 3, 2]
heapq.heapify(h)
total = 0
while len(h) > 1:
    s = heapq.heappop(h) + heapq.heappop(h)
    total += s
    heapq.heappush(h, s)
print(total, h)`, out: "19 [10]", why: ["1 + 2 = 3, then 3 + 3 = 6, then 4 + 6 = 10. The total is 19.", "The last element is always the sum of all lengths."] },

  { id: "d-l28-1", lvl: 1, lesson: "l28", topic: "steps of a binary search", code: String.raw`L = [2, 4, 6, 8, 10, 12, 14]
x = 12
low, high = 0, 6
while low <= high:
    mid = (low + high) // 2
    print(L[mid], end=" ")
    if L[mid] == x:
        break
    if L[mid] < x:
        low = mid + 1
    else:
        high = mid - 1
print()`, out: "8 12", why: ["mid = 3 gives 8, too small, so low = 4. Then mid = 5 gives 12: found."] },
  { id: "d-l28-2", lvl: 2, lesson: "l28", topic: "first position with a value >= x", code: String.raw`def g(L, x):
    low, high = 0, len(L)
    while low < high:
        mid = (low + high) // 2
        if L[mid] >= x:
            high = mid
        else:
            low = mid + 1
    return low

L = [1, 3, 3, 3, 7]
print(g(L, 3), g(L, 4), g(L, 8))`, out: "1 4 5", why: ["The first value >= 3 is on position 1. The first value >= 4 is 7, on position 4.", "No value is >= 8, so the result is `len(L)` = 5."] },
  { id: "d-l28-3", lvl: 2, lesson: "l28", topic: "unsorted list", code: String.raw`def search(L, x):
    low, high = 0, len(L) - 1
    while low <= high:
        mid = (low + high) // 2
        if L[mid] == x:
            return mid
        if L[mid] < x:
            low = mid + 1
        else:
            high = mid - 1
    return -1

L = [9, 1, 5, 3, 7]
print(search(L, 9), search(sorted(L), 9))`, out: "-1 4", why: ["In the unsorted list the middle is 5 < 9, so the search goes right and never sees the 9 on position 0.", "There is no error message. Binary search simply gives a wrong answer when the list is not sorted."] },
  { id: "d-l28-4", lvl: 2, lesson: "l28", topic: "the peak", code: String.raw`def f(a, p, u):
    if p == u:
        return p
    m = (p + u) // 2
    print(m, end=" ")
    if a[m] < a[m + 1]:
        return f(a, m + 1, u)
    return f(a, p, m)

print(f([1, 4, 8, 9, 6, 2], 0, 5))`, out: "2 4 3 3", why: ["m = 2: 8 < 9, go right (3..5). m = 4: 6 > 2, go left (3..4). m = 3: 9 > 6, go left (3..3).", "The function returns the position 3. The numbers before it are the middles."] },

  { id: "d-l29-1", lvl: 1, lesson: "l29", topic: "order of the recursive calls", code: String.raw`def f(L):
    if len(L) == 1:
        print(L[0], end=" ")
        return
    m = len(L) // 2
    f(L[m:])
    f(L[:m])

f([1, 2, 3, 4, 5])
print()`, out: "5 4 3 2 1", why: ["The right part is always processed before the left part, so the list is printed in reverse.", "The slices cost `O(n)`, so this is `O(n log n)`. A simple loop would be `O(n)`."] },
  { id: "d-l29-2", lvl: 2, lesson: "l29", topic: "merge", code: String.raw`a, b = [2, 5, 9], [1, 5, 6]
i = j = count = 0
while i < len(a) and j < len(b):
    if a[i] <= b[j]:
        i += 1
    else:
        count += len(a) - i
        j += 1
print(count, a[i:], b[j:])`, out: "5 [9] []", why: ["1 is smaller than 2, 5 and 9: +3. The 5 in a goes first, because 5 <= 5 holds, so the equal pair is not counted. Then 5 and 6 from b are each smaller than 9: +1 and +1.", "The loop ends when b is finished. The rest of a would be copied to the result."] },
  { id: "d-l29-3", lvl: 2, lesson: "l29", topic: "missing return", code: String.raw`def largest(L, p, u):
    if p == u:
        return L[p]
    m = (p + u) // 2
    a = largest(L, p, m)
    b = largest(L, m + 1, u)
    max(a, b)

print(largest([4], 0, 0), largest([4, 7], 0, 1))`, out: "4 None", why: ["The last line computes the maximum and throws it away. Without `return` the function gives `None`.", "With a longer list the program would crash, because it would compare `None` with a number."] },
  { id: "d-l29-4", lvl: 3, lesson: "l29", topic: "quadrants", code: String.raw`def f(r, c, s):
    if s == 1:
        print((r, c), end=" ")
        return
    h = s // 2
    f(r, c + h, h)
    f(r + h, c, h)

f(0, 0, 4)
print()`, out: "(0, 3) (1, 2) (2, 1) (3, 0)", why: ["Only the top-right and the bottom-left quadrants are visited, so we walk along the secondary diagonal.", "`T(s) = 2T(s/2) + O(1) = O(s)`: s cells are visited."] },
]);
