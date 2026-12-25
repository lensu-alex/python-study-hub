// What does it print? Lessons 15-21.
window.PY_DRILLS = (window.PY_DRILLS || []).concat([
{ id: "d-l15-1", lvl: 1, lesson: "l15", topic: "add or update",
  code: String.raw`s = {1}
s.add((2, 3))
s.update((2, 3))
print(len(s))
`,
  out: "4",
  why: [
    "`add` puts in the tuple `(2, 3)` as one element. `update` adds 2 and 3 separately.",
    "The set has 1, (2, 3), 2 and 3.",
  ] },
{ id: "d-l15-2", lvl: 1, lesson: "l15", topic: "sets are not compared by size",
  code: String.raw`A = {1, 2}
B = {2, 3, 4}
print(A < B, B > A)
print(A - B, len(A | B))
`,
  out: String.raw`False False
{1} 4`,
  why: [
    "`<` asks whether A is included in B. The 1 is not in B, so both answers are `False`.",
    "`A - B` keeps what is only in A. The union is {1, 2, 3, 4}.",
  ] },
{ id: "d-l15-3", lvl: 2, lesson: "l15", topic: "methods that return None",
  code: String.raw`s = {3, 4}
t = s.add(5)
print(t)
print(sorted(s))
`,
  out: String.raw`None
[3, 4, 5]`,
  why: [
    "`add` changes the set and returns `None`. So `t` is `None`, but `s` has the new element.",
  ] },
{ id: "d-l15-4", lvl: 2, lesson: "l15", topic: "what can be an element",
  code: String.raw`s = set()
s.add("ab")
s.add(("a", "b"))
print(len(s))
s.add(["a", "b"])
print(len(s))
`,
  out: String.raw`2
TypeError`,
  why: [
    "A string and a tuple are immutable, so they are fine. A list is not, and `add` raises `TypeError`.",
    "The last `print` is never reached.",
  ] },
{ id: "d-l15-5", lvl: 2, lesson: "l15", topic: "equal values, one element",
  code: String.raw`s = {1, 1.0, True, "1"}
print(len(s))
print(2 in {2.0, 3})
`,
  out: String.raw`2
True`,
  why: [
    "`1 == 1.0 == True`, and equal objects have equal hashes, so the set keeps only one of them. The string `\"1\"` is different.",
    "For the same reason 2 is found in `{2.0, 3}`.",
  ] },
{ id: "d-l16-1", lvl: 1, lesson: "l16", topic: "in looks at keys",
  code: String.raw`d = {"a": 1, "b": 2}
print(1 in d, "a" in d, 2 in d.values())
`,
  out: "False True True",
  why: [
    "`in d` tests only the keys, and 1 is a value. For the values you need `d.values()`.",
  ] },
{ id: "d-l16-2", lvl: 1, lesson: "l16", topic: "counting with get",
  code: String.raw`d = {}
for c in "abca":
    d[c] = d.get(c, 0) + 1
print(d)
print(d.get("z"), len(d))
`,
  out: String.raw`{'a': 2, 'b': 1, 'c': 1}
None 3`,
  why: [
    "`get(c, 0)` gives 0 for a letter not seen yet. The keys stay in the order of their first appearance.",
    "`d.get(\"z\")` returns `None` and does not add the key, so the length is still 3.",
  ] },
{ id: "d-l16-3", lvl: 2, lesson: "l16", topic: "the missing key",
  code: String.raw`d = {"x": 5}
d["y"] = 1
print(d)
d["z"] += 1
print(d)
`,
  out: String.raw`{'x': 5, 'y': 1}
KeyError`,
  why: [
    "Assigning to a new key inserts it. But `d[\"z\"] += 1` first **reads** `d[\"z\"]`, and this raises `KeyError`.",
  ] },
{ id: "d-l16-4", lvl: 2, lesson: "l16", topic: "max of a dictionary",
  code: String.raw`d = {"b": 1, "a": 7, "c": 3}
print(max(d), max(d.values()), max(d, key=d.get))
print(sorted(d))
`,
  out: String.raw`c 7 a
['a', 'b', 'c']`,
  why: [
    "`max(d)` is the largest key. `max(d, key=d.get)` is the key with the largest value.",
    "`sorted(d)` gives the sorted keys.",
  ] },
{ id: "d-l16-5", lvl: 3, lesson: "l16", topic: "deleting during the loop",
  code: String.raw`d = {"a": 0, "b": 1, "c": 0}
for k in d:
    if d[k] == 0:
        del d[k]
print(d)
`,
  out: "RuntimeError",
  why: [
    "The first key is deleted, and then the loop notices that the size has changed: `RuntimeError`.",
    "Go over a copy of the keys: `for k in list(d)`.",
  ] },
{ id: "d-l17-1", lvl: 1, lesson: "l17", topic: "two levels",
  code: String.raw`p = {"Rex": {"Up": [10, 12]}, "Lux": {}}
p["Lux"]["Dune"] = [20]
p["Rex"]["Up"].append(14)
print(p)
print(len(p), len(p["Rex"]["Up"]))
`,
  out: String.raw`{'Rex': {'Up': [10, 12, 14]}, 'Lux': {'Dune': [20]}}
2 3`,
  why: [
    "`p[\"Lux\"]` is the inner dictionary, so the assignment inserts a movie there. `p[\"Rex\"][\"Up\"]` is a list.",
    "`len(p)` counts only the keys of the outer dictionary.",
  ] },
{ id: "d-l17-2", lvl: 2, lesson: "l17", topic: "splitting a line",
  code: String.raw`line = "Ana Pop : 10 9\n"
a, b = line.split(":")
print("[" + a + "]")
print([int(x) for x in b.split()])
a, b = line.strip().split(" : ")
print("[" + a + "]")
`,
  out: String.raw`[Ana Pop ]
[10, 9]
[Ana Pop]`,
  why: [
    "Splitting at `\":\"` leaves a space at the end of the name. That space would become part of the key.",
    "`split()` without arguments removes all the spaces and the end of the line around the grades.",
  ] },
{ id: "d-l17-3", lvl: 2, lesson: "l17", topic: "a test that is missing",
  code: String.raw`lines = ["Rex-Up", "Rex-Dune", "Lux-Up"]
p = {}
for line in lines:
    cinema, movie = line.split("-")
    p[cinema] = {}
    p[cinema][movie] = 1
print(p)
`,
  out: "{'Rex': {'Dune': 1}, 'Lux': {'Up': 1}}",
  why: [
    "`p[cinema] = {}` runs for every line, so at the second line it erases the movie `Up` of Rex.",
    "It must run only for a new cinema: `if cinema not in p`.",
  ] },
{ id: "d-l17-4", lvl: 2, lesson: "l17", topic: "the same list twice",
  code: String.raw`grades = [9]
d = {"Ana": grades, "Dan": grades}
d["Ana"].append(10)
print(d["Dan"])
d["Dan"] = [5]
print(d["Ana"])
`,
  out: String.raw`[9, 10]
[9, 10]`,
  why: [
    "Both keys lead to the **same** list, so the 10 is visible in both places.",
    "The assignment gives Dan another list. Ana's list is not touched.",
  ] },
{ id: "d-l17-5", lvl: 3, lesson: "l17", topic: "the current section",
  code: String.raw`d = {}
for line in open("t.txt"):
    w = line.split()
    if w[0] == "Team":
        team = w[1]
        d[team] = 0
    else:
        d[team] += int(w[1])
print(d)
`,
  files: { "t.txt": String.raw`Team A
Ana 5
Team B
Dan 7
Eva 9
` },
  out: "{'A': 5, 'B': 16}",
  why: [
    "`team` keeps the last header seen. Each player's score is added to the total of that team.",
  ] },
{ id: "d-l18-1", lvl: 1, lesson: "l18", topic: "print is not return",
  code: String.raw`def f(x):
    print(x * 2)
y = f(4)
print(y)
`,
  out: String.raw`8
None`,
  why: [
    "`f` prints 8 but returns nothing, so `y` is `None`.",
  ] },
{ id: "d-l18-2", lvl: 1, lesson: "l18", topic: "*args is a tuple",
  code: String.raw`def f(*v):
    return len(v)
L = [1, 2, 3]
print(f(L), f(*L), f())
`,
  out: "1 3 0",
  why: [
    "`f(L)` gets one argument, the list. `f(*L)` gets its three elements. With no arguments, the tuple is empty.",
  ] },
{ id: "d-l18-3", lvl: 2, lesson: "l18", topic: "the default list",
  code: String.raw`def f(x, L=[]):
    L.append(x)
    return len(L)
print(f(1), f(2), f(3, []), f(4))
`,
  out: "1 2 1 3",
  why: [
    "The default list is created once and shared by the calls that do not give `L`. It has 1, 2 and then 3 elements.",
    "The call `f(3, [])` uses its own list, so it gives 1.",
  ] },
{ id: "d-l18-4", lvl: 2, lesson: "l18", topic: "change or replace",
  code: String.raw`def f(A, B):
    A.append(9)
    B = B + [9]
x = [1]
y = [1]
f(x, y)
print(x, y)
`,
  out: "[1, 9] [1]",
  why: [
    "`append` changes the caller's list. `B + [9]` is a new list, and only the local name `B` leads to it.",
  ] },
{ id: "d-l18-5", lvl: 3, lesson: "l18", topic: "local in the whole function",
  code: String.raw`x = 10
def f():
    print("in f")
    print(x)
    x = 20
f()
`,
  out: String.raw`in f
UnboundLocalError`,
  why: [
    "Because `x` is assigned in `f`, it is local everywhere in `f`, also on the line before the assignment. Reading it there raises `UnboundLocalError`.",
  ] },
{ id: "d-l19-1", lvl: 1, lesson: "l19", topic: "sort returns None",
  code: String.raw`L = [3, 1, 2]
M = L.sort()
print(L, M)
print(sorted((2, 1)))
`,
  out: String.raw`[1, 2, 3] None
[1, 2]`,
  why: [
    "`sort` changes the list and returns `None`. `sorted` accepts a tuple too, but the result is always a list.",
  ] },
{ id: "d-l19-2", lvl: 1, lesson: "l19", topic: "ties keep their order",
  code: String.raw`W = ["pere", "ana", "mere", "are"]
print(sorted(W, key=len))
`,
  out: "['ana', 'are', 'pere', 'mere']",
  why: [
    "Only the lengths are compared. The sort is stable, so words of the same length stay in their original order.",
  ] },
{ id: "d-l19-3", lvl: 2, lesson: "l19", topic: "minus in the key",
  code: String.raw`L = [("a", 2), ("c", 3), ("b", 3)]
print(sorted(L, key=lambda t: (-t[1], t[0])))
print(sorted(L, key=lambda t: t[1], reverse=True))
`,
  out: String.raw`[('b', 3), ('c', 3), ('a', 2)]
[('c', 3), ('b', 3), ('a', 2)]`,
  why: [
    "In the first line equal numbers are sorted by letter, so b comes before c.",
    "In the second line there is no second criterion. Equal elements keep their original order, even with `reverse=True`, so c stays before b.",
  ] },
{ id: "d-l19-4", lvl: 2, lesson: "l19", topic: "numbers as strings",
  code: String.raw`L = [9, 10, 100, 25]
print(sorted(L, key=str))
print(max(L, key=lambda x: str(x)[-1]))
`,
  out: String.raw`[10, 100, 25, 9]
9`,
  why: [
    "Strings are compared character by character, so `\"9\"` is the largest.",
    "In the second line the last digits are 9, 0, 0, 5. The largest belongs to 9.",
  ] },
{ id: "d-l19-5", lvl: 3, lesson: "l19", topic: "True and False in a key",
  code: String.raw`L = [4, 1, 3, 2]
print(sorted(L, key=lambda x: x % 2 == 0))
print(sorted(L, key=lambda x: (x > 2, -x)))
`,
  out: String.raw`[1, 3, 4, 2]
[2, 1, 4, 3]`,
  why: [
    "`False` comes before `True`, so the odd numbers are first, in their original order.",
    "In the second line the group with `x > 2` false is first: 2, 1 in descending order. Then come 4 and 3.",
  ] },
{ id: "d-l20-1", lvl: 1, lesson: "l20", topic: "before and after the call",
  code: String.raw`def f(n):
    if n > 0:
        print(n, end=" ")
        f(n - 1)
        print(n, end=" ")
f(3)
`,
  out: "3 2 1 1 2 3",
  why: [
    "The first `print` works on the way down: 3 2 1. The second one waits until the inner call has ended, so it prints 1 2 3.",
  ] },
{ id: "d-l20-2", lvl: 1, lesson: "l20", topic: "digits",
  code: String.raw`def f(n):
    if n < 10:
        return n
    return max(n % 10, f(n // 10))
print(f(2857), f(6))
`,
  out: "8 6",
  why: [
    "The function compares the last digit with the largest digit of the rest, so it returns the largest digit.",
  ] },
{ id: "d-l20-3", lvl: 2, lesson: "l20", topic: "the lost return",
  code: String.raw`def f(n):
    if n == 1:
        return 1
    n * f(n - 1)
print(f(1))
print(f(2))
`,
  out: String.raw`1
None`,
  why: [
    "For n = 1 the function returns 1. For n = 2 the product is computed, but there is no `return`, so the result is `None`.",
  ] },
{ id: "d-l20-4", lvl: 2, lesson: "l20", topic: "a condition that is jumped over",
  code: String.raw`def f(n):
    if n == 0:
        return "stop"
    return f(n - 2)
print(f(6))
print(f(5))
`,
  out: String.raw`stop
RecursionError`,
  why: [
    "From 6 the calls go 4, 2, 0 and stop. From 5 they go 3, 1, -1, -3 and never meet 0, so Python raises `RecursionError`.",
    "The safe condition is `n <= 0`.",
  ] },
{ id: "d-l20-5", lvl: 3, lesson: "l20", topic: "counting calls",
  code: String.raw`calls = 0
def f(n):
    global calls
    calls += 1
    if n <= 1:
        return 1
    return f(n // 2) + f(n // 2)
print(f(8), calls)
`,
  out: "8 15",
  why: [
    "Each call makes two calls with half of n: 1 call for 8, 2 for 4, 4 for 2, 8 for 1. Together 15.",
    "The result counts the calls with n = 1, so it is 8. This function is O(n), not O(log n).",
  ] },
{ id: "d-l21-1", lvl: 1, lesson: "l21", topic: "nothing runs at the call",
  code: String.raw`def g():
    print("A")
    yield 1
    print("B")
x = g()
print("C")
print(next(x))
`,
  out: String.raw`C
A
1`,
  why: [
    "Calling `g()` only creates the generator. The body starts at `next`, prints A and stops at the `yield`. B is never printed.",
  ] },
{ id: "d-l21-2", lvl: 1, lesson: "l21", topic: "only one pass",
  code: String.raw`g = (x * x for x in [1, 2, 3])
print(sum(g))
print(sum(g))
`,
  out: String.raw`14
0`,
  why: [
    "The first `sum` takes all the values. The generator is then empty, and the sum of nothing is 0.",
  ] },
{ id: "d-l21-3", lvl: 2, lesson: "l21", topic: "it goes on after a break",
  code: String.raw`def g():
    n = 1
    while True:
        yield n
        n += 1
a = g()
for x in a:
    if x == 3:
        break
print(next(a), next(g()))
`,
  out: "4 1",
  why: [
    "After the `break` the generator `a` is paused after giving 3, so the next value is 4.",
    "`g()` makes a new generator, which starts from 1.",
  ] },
{ id: "d-l21-4", lvl: 2, lesson: "l21", topic: "no more values",
  code: String.raw`def g():
    yield 5
    return
    yield 6
a = g()
print(next(a, 0), next(a, 0))
b = g()
next(b)
next(b)
`,
  out: String.raw`5 0
StopIteration`,
  why: [
    "`return` ends the generator, so 6 is never given. `next(a, 0)` then returns the default 0.",
    "Without a default, asking for one more value raises `StopIteration`.",
  ] },
{ id: "d-l21-5", lvl: 3, lesson: "l21", topic: "in and generators",
  code: String.raw`g = (x for x in range(10))
print(4 in g)
print(next(g))
print(4 in g)
print(list(g))
`,
  out: String.raw`True
5
False
[]`,
  why: [
    "`4 in g` takes the values 0, 1, 2, 3, 4 and stops. The next one is 5.",
    "The second search takes all the rest and finds no 4, so nothing is left for `list`.",
  ] },
]);
