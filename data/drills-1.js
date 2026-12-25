// "What does it print?" drills for lessons l01-l08. Outputs are checked by tools/py-check.js.
window.PY_DRILLS = (window.PY_DRILLS || []).concat([
  { id: "d-l01-1", lvl: 1, lesson: "l01", topic: "input gives text", stdin: "5\n3\n",
    code: String.raw`a = input()
b = input()
print(a + b)
print(int(a) + int(b))
print(a * 3)`,
    out: String.raw`53
8
555`,
    why: [
      "The input lines are `5` and `3`, read as strings.",
      "Between strings `+` glues, so the first line is `53`.",
      "A string times a number is repeated, so `\"5\" * 3` is `555`, not 15.",
    ] },
  { id: "d-l01-2", lvl: 1, lesson: "l01", topic: "sep and end",
    code: String.raw`print(1, 2, sep="-", end="!")
print(3, 4)
print()
print("a", "b", sep="")`,
    out: String.raw`1-2!3 4

ab`,
    why: [
      "`end=\"!\"` replaces the line break, so the second `print` continues on the same line.",
      "`sep` was changed only for the first call. The second one uses a space again.",
      "`print()` prints an empty line.",
    ] },
  { id: "d-l01-3", lvl: 2, lesson: "l01", topic: "names point to objects",
    code: String.raw`x = 10
y = x
x = x + 5
z = x
x = 0
print(x, y, z)`,
    out: String.raw`0 10 15`,
    why: [
      "`y` points to 10 and stays there when `x` moves to 15.",
      "`z` takes the value that `x` has at that moment, 15. The later change of `x` does not affect it.",
    ] },
  { id: "d-l01-4", lvl: 2, lesson: "l01", topic: "error in the middle",
    code: String.raw`total = 10
print("start")
print(Total)
print("end")`,
    out: String.raw`start
NameError`,
    why: [
      "Names are case sensitive: `Total` was never created.",
      "Python runs line by line, so `start` is printed before the error. After the error nothing more runs.",
    ] },
  { id: "d-l01-5", lvl: 2, lesson: "l01", topic: "f-string or not",
    code: String.raw`n = 4
print(f"{n} + 1 = {n + 1}")
print("{n} + 1")
print(f"{n}" + "1")`,
    out: String.raw`4 + 1 = 5
{n} + 1
41`,
    why: [
      "Only the parts in braces are computed, and only if there is an `f` before the quotes.",
      "The second string has no `f`, so it is printed as it is.",
      "`f\"{n}\"` is a string, so `+` glues.",
    ] },
  { id: "d-l01-6", lvl: 3, lesson: "l01", topic: "swap or lose",
    code: String.raw`a, b = 1, 2
a = b
b = a
print(a, b)
c, d = 1, 2
c, d = d, c + d
print(c, d)`,
    out: String.raw`2 2
2 3`,
    why: [
      "After `a = b` the old value 1 is lost, so both are 2.",
      "In `c, d = d, c + d` the right side uses the old values: 2 and 1 + 2.",
    ] },
  { id: "d-l02-1", lvl: 1, lesson: "l02", topic: "three divisions",
    code: String.raw`print(9 / 3)
print(9 // 2)
print(9 % 2)
print(9.0 // 2)`,
    out: String.raw`3.0
4
1
4.0`,
    why: [
      "`/` always gives a float, even for an exact division.",
      "`//` rounds down. If one of the numbers is a float, the result is a float with a whole value.",
    ] },
  { id: "d-l02-2", lvl: 2, lesson: "l02", topic: "negative division",
    code: String.raw`print(-9 // 2)
print(-9 % 2)
print(9 % -4)
print(int(-4.5))`,
    out: String.raw`-5
1
-3
-4`,
    why: [
      "`//` goes down: -4.5 becomes -5.",
      "`-9 - 2 * (-5)` is 1. The remainder has the sign of the divisor, so `9 % -4` is negative: `9 - (-4) * (-3)` is -3.",
      "`int` cuts the decimals, so it goes towards zero.",
    ] },
  { id: "d-l02-3", lvl: 2, lesson: "l02", topic: "and, or return values",
    code: String.raw`print(3 and 0)
print(0 or "x")
print(2 or 1 / 0)
print("" and 5, "end")`,
    out: String.raw`0
x
2
 end`,
    why: [
      "`3` is true, so `and` gives the second value, 0.",
      "`2 or ...` already has its answer. Short circuit: the division by zero is never done.",
      "`\"\" and 5` gives the empty string. `print` shows nothing for it, then a space, then `end`.",
    ] },
  { id: "d-l02-4", lvl: 2, lesson: "l02", topic: "priorities of the power",
    code: String.raw`print(-3 ** 2)
print((-3) ** 2)
print(2 ** 2 ** 3)
print(2 * 3 ** 2)`,
    out: String.raw`-9
9
256
18`,
    why: [
      "`**` goes before the minus in front, so the first is `-(3 ** 2)`.",
      "`**` goes from right to left: `2 ** (2 ** 3)` is `2 ** 8`.",
    ] },
  { id: "d-l02-5", lvl: 3, lesson: "l02", topic: "always true",
    code: String.raw`x = 7
print(x == 1 or 2)
print(bool(x == 1 or 2))
print(x == 1 or x == 2)
print(1 < x < 5)`,
    out: String.raw`2
True
False
False`,
    why: [
      "`x == 1 or 2` means `(x == 1) or 2`. The first part is `False`, so the result is 2, which counts as true.",
      "This is why `if x == 1 or 2:` always runs. Write both comparisons.",
      "`1 < x < 5` means `1 < x and x < 5`.",
    ] },
  { id: "d-l02-6", lvl: 2, lesson: "l02", topic: "real numbers",
    code: String.raw`a = 0.1 + 0.2
print(a == 0.3)
print(abs(a - 0.3) < 1e-9)
print(0.5 + 0.25 == 0.75)`,
    out: String.raw`False
True
True`,
    why: [
      "0.1, 0.2 and 0.3 have no exact form in base 2, so small errors appear.",
      "0.5 and 0.25 are powers of 2, so they are stored exactly. You cannot count on this in general.",
    ] },
  { id: "d-l03-1", lvl: 1, lesson: "l03", topic: "the three operators",
    code: String.raw`a = 12
b = 5
print(a & b)
print(a | b)
print(a ^ b)`,
    out: String.raw`4
13
9`,
    why: [
      "12 is `1100`, 5 is `0101`.",
      "Both 1: `0100` = 4. At least one 1: `1101` = 13. Different: `1001` = 9.",
    ] },
  { id: "d-l03-2", lvl: 2, lesson: "l03", topic: "shifts and plus",
    code: String.raw`print(1 << 4)
print(1 + 1 << 3)
print(1 + (1 << 3))
print(100 >> 3)
print(-5 >> 1)`,
    out: String.raw`16
16
9
12
-3`,
    why: [
      "`+` goes before `<<`, so `1 + 1 << 3` is `2 << 3`.",
      "`100 >> 3` is `100 // 8`, which is 12. `-5 >> 1` is `-5 // 2`, rounded down to -3.",
    ] },
  { id: "d-l03-3", lvl: 2, lesson: "l03", topic: "n and n - 1",
    code: String.raw`n = 44
while n != 0:
    print(n, end=" ")
    n = n & (n - 1)
print()`,
    out: String.raw`44 40 32`,
    why: [
      "44 is `101100`. Each step removes the last 1 bit: `101100`, `101000`, `100000`, then 0.",
      "Three rounds, because 44 has three 1 bits.",
    ] },
  { id: "d-l03-4", lvl: 2, lesson: "l03", topic: "xor and pairs",
    code: String.raw`x = 0
for v in [6, 9, 6, 4, 9]:
    x = x ^ v
print(x)
print(7 ^ 7 ^ 7)
print(2 ^ 3)`,
    out: String.raw`4
7
1`,
    why: [
      "6 and 9 appear twice and disappear. Only 4 remains.",
      "Three equal values: one pair disappears, one value remains.",
      "`^` is not power: `10` xor `11` is `01`.",
    ] },
  { id: "d-l03-5", lvl: 3, lesson: "l03", topic: "not and masks",
    code: String.raw`x = 10
print(~x)
print(x & ~2)
print(x | 1)
print(x & 1 == 0)`,
    out: String.raw`-11
8
11
True`,
    why: [
      "`~x` is `-x - 1`.",
      "10 is `1010`. `& ~2` clears the bit of value 2, `| 1` sets the last bit.",
      "`&` goes before `==` in Python, so the last line tests if the last bit is 0.",
    ] },
  { id: "d-l04-1", lvl: 1, lesson: "l04", topic: "only one branch",
    code: String.raw`x = 15
if x > 5:
    print("A")
elif x > 10:
    print("B")
else:
    print("C")
if x > 10:
    print("D")`,
    out: String.raw`A
D`,
    why: [
      "The first true condition wins, and the `elif` is not even tested, although 15 > 10.",
      "The second `if` is a new, separate decision.",
    ] },
  { id: "d-l04-2", lvl: 1, lesson: "l04", topic: "digits with while",
    code: String.raw`n = 3072
s = 0
while n > 0:
    s = s + n % 10
    n = n // 10
    print(s, end=" ")
print()
print(n)`,
    out: String.raw`2 9 9 12
0`,
    why: [
      "The digits come from the right: 2, 7, 0, 3. The sums are 2, 9, 9, 12.",
      "The loop worked on `n` itself, so at the end `n` is 0.",
    ] },
  { id: "d-l04-3", lvl: 2, lesson: "l04", topic: "when the loop stops",
    code: String.raw`x = 1
while x < 20:
    x = x * 3
print(x)
while x < 20:
    x = 0
print(x)`,
    out: String.raw`27
27`,
    why: [
      "The values are 1, 3, 9, 27. The condition is tested only at the start of each round, so `x` can go past 20.",
      "For the second loop the condition is false from the beginning. It runs zero times.",
    ] },
  { id: "d-l04-4", lvl: 2, lesson: "l04", topic: "read until 0", stdin: "4\n7\n0\n9\n",
    code: String.raw`total = 0
x = int(input())
while x != 0:
    x = int(input())
    total += x
print(total)`,
    out: String.raw`7`,
    why: [
      "The next number is read before the current one is added, so the first number, 4, is lost.",
      "The final 0 is added as well, which does no harm to a sum. Add first, then read the next one.",
    ] },
  { id: "d-l04-5", lvl: 3, lesson: "l04", topic: "augmented assignment",
    code: String.raw`x = 10
x -= 3 - 1
print(x)
x *= 2 + 1
print(x)
x //= 5
x %= 3
print(x)`,
    out: String.raw`8
24
1`,
    why: [
      "The right side is computed first: `x -= 2`, then `x *= 3`.",
      "24 // 5 is 4, and 4 % 3 is 1.",
    ] },
  { id: "d-l05-1", lvl: 1, lesson: "l05", topic: "range limits",
    code: String.raw`for i in range(3):
    print(i, end=" ")
for i in range(3, 0, -1):
    print(i, end=" ")
for i in range(5, 3):
    print("never", end=" ")
print("end")`,
    out: String.raw`0 1 2 3 2 1 end`,
    why: [
      "The stop value is never included: neither 3 in the first range nor 0 in the second.",
      "Without a negative step, `range(5, 3)` is empty.",
    ] },
  { id: "d-l05-2", lvl: 2, lesson: "l05", topic: "break and continue",
    code: String.raw`for i in range(1, 8):
    if i % 3 == 0:
        continue
    if i == 5:
        break
    print(i, end=" ")
print("last", i)`,
    out: String.raw`1 2 4 last 5`,
    why: [
      "3 is skipped by `continue`. At 5 the loop is stopped before the `print`.",
      "After the loop the variable `i` keeps its last value, 5.",
    ] },
  { id: "d-l05-3", lvl: 2, lesson: "l05", topic: "else of a loop",
    code: String.raw`for x in [4, 6, 9]:
    if x % 2 == 1:
        print("odd", x)
        break
else:
    print("all even")
for x in [4, 6]:
    if x % 2 == 1:
        print("odd", x)
        break
else:
    print("all even")`,
    out: String.raw`odd 9
all even`,
    why: [
      "In the first loop `break` was used, so its `else` is skipped.",
      "In the second loop there was no `break`, so the `else` runs.",
    ] },
  { id: "d-l05-4", lvl: 2, lesson: "l05", topic: "nested loops",
    code: String.raw`count = 0
for i in range(4):
    for j in range(i):
        count += 1
    print(i, count)`,
    out: String.raw`0 0
1 1
2 3
3 6`,
    why: [
      "The inner loop runs `i` times: 0, 1, 2, 3 times. In total 0 + 1 + 2 + 3 = 6.",
      "The `print` belongs to the outer loop, so there are 4 lines.",
    ] },
  { id: "d-l05-5", lvl: 3, lesson: "l05", topic: "else in the wrong place",
    code: String.raw`x = 9
for d in range(2, 5):
    if x % d == 0:
        print("divisible by", d)
    else:
        print("prime?", d)`,
    out: String.raw`prime? 2
divisible by 3
prime? 4`,
    why: [
      "Here the `else` belongs to the `if`, so it runs for every `d` that does not divide.",
      "One divisor that fails proves nothing. For a prime test the `else` must stand under `for`, and the `if` needs a `break`.",
    ] },
  { id: "d-l05-6", lvl: 3, lesson: "l05", topic: "changing i in a for",
    code: String.raw`for i in range(5):
    print(i, end=" ")
    i = i + 10
print()
print(i)`,
    out: String.raw`0 1 2 3 4
14`,
    why: [
      "At each round `for` takes the next value of the range and overwrites `i`, so the change has no effect on the loop.",
      "After the last round nothing overwrites it, so `i` stays 14.",
    ] },
  { id: "d-l06-1", lvl: 1, lesson: "l06", topic: "slices",
    code: String.raw`s = "faculty"
print(s[0], s[-1])
print(s[1:4])
print(s[:2] + s[-2:])
print(s[4:50])`,
    out: String.raw`f y
acu
faty
lty`,
    why: [
      "`s[1:4]` has the positions 1, 2, 3.",
      "`s[:2]` is the first two characters, `s[-2:]` the last two.",
      "A slice that goes past the end simply stops there.",
    ] },
  { id: "d-l06-2", lvl: 2, lesson: "l06", topic: "a string does not change",
    code: String.raw`s = "abc"
t = s
s = s + "d"
print(s, t)
t[0] = "x"
print(t)`,
    out: String.raw`abcd abc
TypeError`,
    why: [
      "`s + \"d\"` is a new string. `t` still refers to the old one.",
      "Strings are immutable, so `t[0] = \"x\"` stops the program and the last line does not run.",
    ] },
  { id: "d-l06-3", lvl: 2, lesson: "l06", topic: "backwards",
    code: String.raw`s = "abcdef"
print(s[::-1])
print(s[::2])
print(s[4:1:-1])
print("[" + s[1:4:-1] + "]")`,
    out: String.raw`fedcba
ace
edc
[]`,
    why: [
      "With step -1 the walk goes to the left, from position 4 down to 2. Position 1 is not included.",
      "From 1 you cannot reach 4 by walking to the left, so the last slice is empty.",
    ] },
  { id: "d-l06-4", lvl: 2, lesson: "l06", topic: "order of strings",
    code: String.raw`print("cat" < "dog")
print("cat" < "Cat")
print("100" < "20")
print("car" < "carpet")`,
    out: String.raw`True
False
True
True`,
    why: [
      "Uppercase letters have smaller codes than lowercase ones, so `\"Cat\"` comes first.",
      "`\"1\"` comes before `\"2\"`, and the length does not matter.",
      "If one string is the beginning of the other, the shorter one is smaller.",
    ] },
  { id: "d-l06-5", lvl: 3, lesson: "l06", topic: "position outside",
    code: String.raw`s = "hey"
print(len(s))
print(s[1:len(s)])
print(s[-3])
print(s[len(s)])`,
    out: String.raw`3
ey
h
IndexError`,
    why: [
      "The valid positions are 0, 1, 2. As the end of a slice `len(s)` is fine, but as a position it is outside.",
      "`s[-3]` is the first character of a string of length 3.",
    ] },
  { id: "d-l06-6", lvl: 2, lesson: "l06", topic: "one character or a number",
    code: String.raw`c = "7"
print(ord("b") - ord("a"))
print(chr(ord("A") + 2))
print(c * 2)
print(int(c) * 2)`,
    out: String.raw`1
C
77
14`,
    why: [
      "Letters have consecutive codes, so the difference is the place in the alphabet.",
      "`\"7\"` is text. Repeated twice it is `77`. Only after `int` it is a number.",
    ] },
  { id: "d-l07-1", lvl: 1, lesson: "l07", topic: "result not stored",
    code: String.raw`s = " Ana "
s.strip()
print("[" + s + "]")
s = s.strip()
print("[" + s + "]")
print(s.lower().count("a"))`,
    out: String.raw`[ Ana ]
[Ana]
2`,
    why: [
      "Methods return a new string. In line 2 the result is thrown away.",
      "`lower()` gives `ana`, which has two `a`.",
    ] },
  { id: "d-l07-2", lvl: 2, lesson: "l07", topic: "split with and without argument",
    code: String.raw`s = "a b  c"
print(len(s.split()))
print(len(s.split(" ")))
print("1,2,,3".split(","))`,
    out: String.raw`3
4
['1', '2', '', '3']`,
    why: [
      "`split()` cuts at any run of spaces.",
      "With a given separator every separator cuts, so two in a row give an empty string.",
    ] },
  { id: "d-l07-3", lvl: 2, lesson: "l07", topic: "find and its -1",
    code: String.raw`s = "banana"
print(s.find("an"))
print(s.find("an", 2))
print(s.find("x"))
if s.find("ban"):
    print("yes")
else:
    print("no")`,
    out: String.raw`1
3
-1
no`,
    why: [
      "The word starts with `ban`, so `find` gives 0. In a condition 0 counts as false, and the program says `no`.",
      "Write `if \"ban\" in s:`.",
    ] },
  { id: "d-l07-4", lvl: 2, lesson: "l07", topic: "replace knows no words",
    code: String.raw`s = "is this his?"
print(s.replace("is", "IS"))
print(s.replace("is", "IS", 1))
print(s.count("is"))`,
    out: String.raw`IS thIS hIS?
IS this his?
3`,
    why: [
      "`replace` and `count` look for pieces of text, also inside words.",
      "The third argument limits the number of replacements, from left to right.",
    ] },
  { id: "d-l07-5", lvl: 2, lesson: "l07", topic: "join",
    code: String.raw`w = "one two three".split()
print("+".join(w))
print("".join(w))
print("-".join("abc"))`,
    out: String.raw`one+two+three
onetwothree
a-b-c`,
    why: [
      "The separator stands only between the elements.",
      "A string is also a sequence, so `join` puts the separator between its characters.",
    ] },
  { id: "d-l07-6", lvl: 3, lesson: "l07", topic: "strip removes characters",
    code: String.raw`print("banana".strip("ab"))
print("report.txt".strip(".txt"))
print("SHORT1!".isupper(), "123".isupper())`,
    out: String.raw`nan
repor
True False`,
    why: [
      "`strip` removes any of the given characters from both ends, not a fixed word.",
      "In the second line the `t` at the end of `report` is also in the list, so it disappears too.",
      "`isupper` ignores digits and marks, but needs at least one letter.",
    ] },
  { id: "d-l07-7", lvl: 3, lesson: "l07", topic: "join needs strings",
    code: String.raw`print(",".join(["1", "2"]))
print(",".join([1, 2]))`,
    out: String.raw`1,2
TypeError`,
    why: [
      "All the elements must be strings. Convert first, for example `\",\".join(str(x) for x in [1, 2])`.",
    ] },
  { id: "d-l08-1", lvl: 1, lesson: "l08", topic: "decimals",
    code: String.raw`x = 7
print(f"{x / 2}")
print(f"{x / 2:.2f}")
print(f"{x:.1f}")
print(f"{x:03d}")`,
    out: String.raw`3.5
3.50
7.0
007`,
    why: [
      "`.2f` always shows two decimals, also when they are zeros, and it works for whole numbers too.",
      "`03d` fills with zeros up to 3 places.",
    ] },
  { id: "d-l08-2", lvl: 2, lesson: "l08", topic: "width",
    code: String.raw`print(f"[{'ab':5}]")
print(f"[{12:5}]")
print(f"[{'ab':>5}]")
print(f"[{'abcdef':3}]")`,
    out: String.raw`[ab   ]
[   12]
[   ab]
[abcdef]`,
    why: [
      "Without a sign, text goes to the left and numbers go to the right.",
      "The width is a minimum. Longer text is not cut.",
    ] },
  { id: "d-l08-3", lvl: 2, lesson: "l08", topic: "format and %",
    code: String.raw`print("{1}{0}{1}".format("a", "b"))
print("%d%%" % 50)
print("%.1f" % 2.25)
print("%s and %s" % (1, "x"))`,
    out: String.raw`bab
50%
2.2
1 and x`,
    why: [
      "The numbers in braces choose the arguments, and an argument can be used twice.",
      "`%%` prints one percent sign.",
      "2.25 is exactly in the middle, and Python rounds it to the even digit: 2.2.",
    ] },
  { id: "d-l08-4", lvl: 2, lesson: "l08", topic: "round or format",
    code: String.raw`print(round(3.14159, 2))
print(round(2.5), round(3.5))
print(round(4.0, 2))
print(f"{4.0:.2f}")`,
    out: String.raw`3.14
2 4
4.0
4.00`,
    why: [
      "`round` gives a number, and numbers have no zeros at the end. The format gives text with exactly 2 decimals.",
      "A value exactly in the middle is rounded to the even neighbour.",
    ] },
  { id: "d-l08-5", lvl: 2, lesson: "l08", topic: "end in a loop",
    code: String.raw`for i in range(1, 4):
    print(i, end=",")
print("x")
print("a", "b", end="", sep="")
print("c")`,
    out: String.raw`1,2,3,x
abc`,
    why: [
      "There is no line break after the loop, so `x` comes on the same line.",
      "To avoid the last comma use `\",\".join(...)`.",
    ] },
]);
