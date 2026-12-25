// Exercises for lessons l01-l08: labs 1-3, seminars 1-2 and new ones. Every solution is run by tools/py-check.js.
window.PY_EX = (window.PY_EX || []).concat([
  { id: "n01-1", title: "Say hello", lvl: 1, lesson: "l01",
    task: [
      "Read a name from the first line and an age (whole number) from the second line.",
      "Print one line of the form `Hello, NAME! Next year you will be X.` where X is the age plus 1.",
      "Example: for `Ana` and `19` print `Hello, Ana! Next year you will be 20.`",
    ],
    stdin: "Ana\n19\n",
    starter: String.raw`name = input()
age = int(input())
# your code
`,
    solution: String.raw`name = input()
age = int(input())
print(f"Hello, {name}! Next year you will be {age + 1}.")
`,
    hints: [
      "An f-string can hold a calculation inside the braces: `{age + 1}`.",
      "With commas in `print` you get an extra space before `!`. An f-string gives you full control.",
    ],
    explain: [
      "The age must go through `int()`, because `input()` returns text and `\"19\" + 1` is an error.",
      "The name stays a string, so it needs no conversion.",
    ],
    tests: [
      { name: "example", stdin: "Ana\n19\n", stdout: "Hello, Ana! Next year you will be 20." },
      { name: "two words in the name", stdin: "Ion Pop\n0\n", stdout: "Hello, Ion Pop! Next year you will be 1." },
      { name: "three digits", stdin: "Maria\n99\n", stdout: "Hello, Maria! Next year you will be 100." },
    ] },
  { id: "n01-2", title: "Area and perimeter", lvl: 1, lesson: "l01",
    task: [
      "Read the two sides of a rectangle, whole numbers, one per line.",
      "Print the area on the first line and the perimeter on the second line.",
    ],
    stdin: "4\n7\n",
    starter: String.raw`a = int(input())
b = int(input())
# your code
`,
    solution: String.raw`a = int(input())
b = int(input())
print(a * b)
print(2 * (a + b))
`,
    hints: [
      "Area is `a * b`. Perimeter is twice the sum of the sides.",
      "Each `print` moves to a new line by itself.",
    ],
    explain: [
      "The brackets in `2 * (a + b)` matter: without them only `a` would be doubled.",
    ],
    tests: [
      { name: "example", stdin: "4\n7\n", stdout: "28\n22" },
      { name: "square", stdin: "5\n5\n", stdout: "25\n20" },
      { name: "large", stdin: "1000\n1\n", stdout: "1000\n2002" },
    ] },
  { id: "n01-3", title: "One date, three forms", lvl: 1, lesson: "l01",
    task: [
      "A line contains three whole numbers separated by spaces: day, month, year.",
      "Print the date three times, each on its own line: with `.` between the numbers, with `/` between them, and in the order year-month-day with `-` between them.",
      "Do not add zeros in front. For `5 3 2026`:",
      "- `5.3.2026`",
      "- `5/3/2026`",
      "- `2026-3-5`",
    ],
    stdin: "5 3 2026\n",
    starter: String.raw`d, m, y = input().split()
# your code
`,
    solution: String.raw`d, m, y = input().split()
print(d, m, y, sep=".")
print(d, m, y, sep="/")
print(y, m, d, sep="-")
`,
    hints: [
      "The parameter `sep` of `print` decides what stands between the values.",
    ],
    explain: [
      "No conversion to `int` is needed, because nothing is calculated. Text is enough for printing.",
      "The change made by `sep` is valid only for that one `print`.",
    ],
    tests: [
      { name: "example", stdin: "5 3 2026\n", stdout: "5.3.2026\n5/3/2026\n2026-3-5" },
      { name: "end of year", stdin: "31 12 1999\n", stdout: "31.12.1999\n31/12/1999\n1999-12-31" },
      { name: "ones", stdin: "1 1 1\n", stdout: "1.1.1\n1/1/1\n1-1-1" },
    ] },
  { id: "n01-4", title: "Change places", lvl: 2, lesson: "l01",
    task: [
      "A line contains three words separated by spaces. The first and the last one change places.",
      "Print the new line, words separated by one space.",
      "Do it by changing the variables (a real swap), then print them in the order `a b c`.",
    ],
    stdin: "red 15 blue\n",
    starter: String.raw`a, b, c = input().split()
# swap a and c here
print(a, b, c)
`,
    solution: String.raw`a, b, c = input().split()
a, c = c, a
print(a, b, c)
`,
    hints: [
      "`a = c` followed by `c = a` loses the old value of `a`. Why?",
      "Python computes the whole right side first: `a, c = c, a`.",
    ],
    explain: [
      "In `a, c = c, a` both old values are taken before anything is stored, so nothing is lost.",
      "In other languages you need a helper: `t = a`, `a = c`, `c = t`.",
    ],
    tests: [
      { name: "example", stdin: "red 15 blue\n", stdout: "blue 15 red" },
      { name: "numbers", stdin: "1 2 3\n", stdout: "3 2 1" },
      { name: "same words", stdin: "x y x\n", stdout: "x y x" },
      { name: "words in place", stdin: "one two three\n", stdout: "three two one" },
    ] },
  { id: "lab1-1", title: "Sum and product, printed in many ways", lvl: 1, lesson: "l01", src: "Lab 1 · problem 1", doc: "lab1", p: 1,
    task: [
      "Two whole numbers `a` and `b` are on one line, separated by a space. Let `s` be their sum and `p` their product.",
      "Print exactly these five lines:",
      "- `s` and `p` separated by a space",
      "- `s` and `p` separated by a comma and a space",
      "- `s` alone",
      "- `p` alone",
      "- `The sum of the numbers a and b is s, and the product is p` (with the values in place of the letters)",
    ],
    stdin: "3 4\n",
    starter: String.raw`a, b = input().split()
a, b = int(a), int(b)
# your code
`,
    solution: String.raw`a, b = input().split()
a, b = int(a), int(b)
s = a + b
p = a * b
print(s, p)
print(s, p, sep=", ")
print(s, p, sep="\n")
print(f"The sum of the numbers {a} and {b} is {s}, and the product is {p}")
`,
    hints: [
      "The separator can be a line break: `sep=\"\\n\"`.",
      "For the last line use an f-string.",
    ],
    explain: [
      "`print(s, p, sep=\"\\n\")` prints two lines with one call.",
      "The last line can be written in two older ways too: `\"... {} and {} ...\".format(a, b)` and `\"... %d and %d ...\" % (a, b)`.",
      "If the numbers come one per line, read them with `a = int(input())` and `b = int(input())`.",
    ],
    tests: [
      { name: "example", stdin: "3 4\n", stdout: "7 12\n7, 12\n7\n12\nThe sum of the numbers 3 and 4 is 7, and the product is 12" },
      { name: "negative", stdin: "-5 2\n", stdout: "-3 -10\n-3, -10\n-3\n-10\nThe sum of the numbers -5 and 2 is -3, and the product is -10" },
      { name: "zero", stdin: "0 9\n", stdout: "9 0\n9, 0\n9\n0\nThe sum of the numbers 0 and 9 is 9, and the product is 0" },
    ] },
  { id: "lab1-5", title: "Two integers, two reals, two characters", lvl: 1, lesson: "l01", src: "Lab 1 · problem 5", doc: "lab1", p: 1,
    task: [
      "One line contains, separated by spaces: two integers `i1 i2`, two real numbers `r1 r2` and two characters `c1 c2`.",
      "Convert the numbers to `int` and `float`, then print:",
      "- all six on one line, in the order they were read",
      "- on one line: `i1 r1 c1 i2 r2 c2`",
      "- each value on its own line, in the order they were read",
      "- two per line: the integers, the reals, the characters",
    ],
    stdin: "3 7 2.5 1.75 a b\n",
    starter: String.raw`i1, i2, r1, r2, c1, c2 = input().split()
i1, i2 = int(i1), int(i2)
r1, r2 = float(r1), float(r2)
# your code
`,
    solution: String.raw`i1, i2, r1, r2, c1, c2 = input().split()
i1, i2 = int(i1), int(i2)
r1, r2 = float(r1), float(r2)
print(i1, i2, r1, r2, c1, c2)
print(i1, r1, c1, i2, r2, c2)
print(i1, i2, r1, r2, c1, c2, sep="\n")
print(i1, i2)
print(r1, r2)
print(c1, c2)
`,
    hints: [
      "Only the order of the arguments changes between the first two lines.",
      "For \"each on its own line\" one `print` with `sep=\"\\n\"` is enough.",
    ],
    explain: [
      "`print` accepts values of different types in one call and turns each into text.",
      "A `float` is always printed with a decimal point: `4` read as a real number appears as `4.0`.",
      "If the values come two per line, read three lines and split each of them.",
    ],
    tests: [
      { name: "example", stdin: "3 7 2.5 1.75 a b\n", stdout: "3 7 2.5 1.75 a b\n3 2.5 a 7 1.75 b\n3\n7\n2.5\n1.75\na\nb\n3 7\n2.5 1.75\na b" },
      { name: "reals without a point", stdin: "1 2 4 5 x y\n", stdout: "1 2 4.0 5.0 x y\n1 4.0 x 2 5.0 y\n1\n2\n4.0\n5.0\nx\ny\n1 2\n4.0 5.0\nx y" },
      { name: "negative", stdin: "-1 0 -0.5 10.25 * #\n", stdout: "-1 0 -0.5 10.25 * #\n-1 -0.5 * 0 10.25 #\n-1\n0\n-0.5\n10.25\n*\n#\n-1 0\n-0.5 10.25\n* #" },
    ] },
  { id: "n02-1", title: "Digits of a three-digit number", lvl: 1, lesson: "l02",
    task: [
      "Read a natural number with exactly three digits. Without loops and without strings, print on one line, separated by spaces: the hundreds digit, the tens digit, the units digit, and their sum.",
      "For `582` print `5 8 2 15`.",
    ],
    stdin: "582\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
h = n // 100
t = n // 10 % 10
u = n % 10
print(h, t, u, h + t + u)
`,
    hints: [
      "`n % 10` is the last digit.",
      "`n // 10` removes the last digit. Then the tens digit is the last one.",
    ],
    explain: [
      "`//` and `%` have the same priority and go from left to right, so `n // 10 % 10` first cuts the last digit, then takes the new last digit.",
    ],
    tests: [
      { name: "example", stdin: "582\n", stdout: "5 8 2 15" },
      { name: "zeros", stdin: "100\n", stdout: "1 0 0 1" },
      { name: "largest", stdin: "999\n", stdout: "9 9 9 27" },
      { name: "middle zero", stdin: "307\n", stdout: "3 0 7 10" },
    ] },
  { id: "n02-2", title: "Seconds into hours, minutes, seconds", lvl: 1, lesson: "l02",
    task: [
      "Read a number of seconds `t`, with `0 <= t < 86400`. Print the hours, minutes and seconds it represents, separated by spaces.",
      "For `45296` print `12 34 56`.",
    ],
    stdin: "45296\n",
    starter: String.raw`t = int(input())
# your code
`,
    solution: String.raw`t = int(input())
h = t // 3600
m = t % 3600 // 60
s = t % 60
print(h, m, s)
`,
    hints: [
      "One hour has 3600 seconds. How many full hours fit in `t`?",
      "`t % 3600` is what is left after the full hours.",
    ],
    explain: [
      "`//` tells how many full groups there are, `%` tells what is left over. This pair solves every \"convert the units\" problem.",
    ],
    tests: [
      { name: "example", stdin: "45296\n", stdout: "12 34 56" },
      { name: "zero", stdin: "0\n", stdout: "0 0 0" },
      { name: "last second", stdin: "86399\n", stdout: "23 59 59" },
      { name: "exactly one hour", stdin: "3600\n", stdout: "1 0 0" },
    ] },
  { id: "n02-3", title: "How many buses?", lvl: 2, lesson: "l02",
    task: [
      "`n` people must travel and one bus has `k` seats. Both numbers are on one line, `n >= 0` and `k >= 1`.",
      "Print the smallest number of buses that is enough. Do not use `if` and do not use real numbers.",
      "For `101 50` print `3`.",
    ],
    stdin: "101 50\n",
    starter: String.raw`n, k = input().split()
n, k = int(n), int(k)
# your code
`,
    solution: String.raw`n, k = input().split()
n, k = int(n), int(k)
print((n + k - 1) // k)
`,
    hints: [
      "`n // k` counts only full buses. When does one more bus have to come?",
      "Add something to `n` so that any remainder pushes the result up by one, and no remainder does not.",
    ],
    explain: [
      "Adding `k - 1` changes nothing when `n` divides exactly, and reaches the next multiple in every other case.",
      "Another form is `-(-n // k)`: since `//` rounds down, two minus signs make it round up.",
    ],
    tests: [
      { name: "example", stdin: "101 50\n", stdout: "3" },
      { name: "exact", stdin: "100 50\n", stdout: "2" },
      { name: "nobody", stdin: "0 50\n", stdout: "0" },
      { name: "one", stdin: "1 50\n", stdout: "1" },
      { name: "one seat", stdin: "7 1\n", stdout: "7" },
    ] },
  { id: "n02-4", title: "Leap year in one expression", lvl: 2, lesson: "l02",
    task: [
      "A year is a leap year if it is divisible by 4 and not by 100, or if it is divisible by 400.",
      "Read a year and print `True` or `False`, without using `if`.",
    ],
    stdin: "2024\n",
    starter: String.raw`y = int(input())
# your code
`,
    solution: String.raw`y = int(input())
print((y % 4 == 0 and y % 100 != 0) or y % 400 == 0)
`,
    hints: [
      "\"Divisible by 4\" is `y % 4 == 0`.",
      "A comparison is already `True` or `False`, so you can print it directly.",
    ],
    explain: [
      "The brackets are not required, since `and` goes before `or`, but they make the rule easy to read.",
      "1900 is divisible by 100 and not by 400, so it was not a leap year. 2000 was.",
    ],
    tests: [
      { name: "usual leap year", stdin: "2024\n", stdout: "True" },
      { name: "usual year", stdin: "2025\n", stdout: "False" },
      { name: "century", stdin: "1900\n", stdout: "False" },
      { name: "divisible by 400", stdin: "2000\n", stdout: "True" },
    ] },
  { id: "n02-5", title: "Comparing real numbers safely", lvl: 2, lesson: "l02",
    task: [
      "Three real numbers `a b c` are on one line. Print `True` if `a + b` equals `c`, allowing an error of at most `0.000000001` (`1e-9`), and `False` otherwise.",
    ],
    stdin: "0.1 0.2 0.3\n",
    starter: String.raw`a, b, c = input().split()
a, b, c = float(a), float(b), float(c)
# your code
`,
    solution: String.raw`a, b, c = input().split()
a, b, c = float(a), float(b), float(c)
print(abs(a + b - c) <= 1e-9)
`,
    hints: [
      "`0.1 + 0.2 == 0.3` is `False` in Python. Print `0.1 + 0.2` to see why.",
      "Two numbers are close when the absolute value (`abs`) of their difference is small.",
    ],
    explain: [
      "Real numbers are stored in base 2 with limited precision, so results carry tiny errors. The test asks \"close enough?\" instead of \"identical?\".",
      "`abs` is needed because the difference may be negative.",
    ],
    tests: [
      { name: "classic", stdin: "0.1 0.2 0.3\n", stdout: "True" },
      { name: "from the lecture", stdin: "1.1 2.2 3.3\n", stdout: "True" },
      { name: "different", stdin: "1 2 3.1\n", stdout: "False" },
      { name: "difference is negative", stdin: "1 1 5\n", stdout: "False" },
    ] },
  { id: "lab2-12b", title: "Check digit with a formula", lvl: 2, lesson: "l02", src: "Lab 2 · problem 12 (without loops)", doc: "lab2", p: 2,
    task: [
      "Add the digits of a natural number `n`, then the digits of the result, and so on until one digit is left. This is the **check digit**. For 98765: 35, then 8.",
      "Read `n` (`n >= 0`) and print its check digit, without any loop.",
    ],
    stdin: "98765\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
print(0 if n == 0 else 1 + (n - 1) % 9)
`,
    hints: [
      "A number and the sum of its digits give the same remainder when divided by 9.",
      "`n % 9` is almost the answer. For which numbers is it wrong?",
    ],
    explain: [
      "10, 100, 1000 all leave remainder 1 at division by 9, so replacing each digit's place value by 1 does not change the remainder.",
      "So the check digit has the same remainder as `n`. Remainder 0 means check digit 9 (for example 18), except for `n = 0`.",
      "`1 + (n - 1) % 9` moves the values from 0..8 to 1..9 and gives 9 where `n % 9` would give 0.",
    ],
    tests: [
      { name: "example", stdin: "98765\n", stdout: "8" },
      { name: "zero", stdin: "0\n", stdout: "0" },
      { name: "multiple of 9", stdin: "18\n", stdout: "9" },
      { name: "one digit", stdin: "7\n", stdout: "7" },
      { name: "large", stdin: "999999999999\n", stdout: "9" },
    ] },
  { id: "s1b-1", title: "Divide by 4 and multiply by 6 with bits", lvl: 1, lesson: "l03", src: "Seminar 1 slides · x div 4 and x * 6", doc: "s1b", p: 31,
    task: [
      "Read a natural number `x`. Using only the operators `<<`, `>>` and `+`, print on one line `x` divided by 4 (whole part) and `x` multiplied by 6.",
      "For `11` print `2 66`.",
    ],
    stdin: "11\n",
    starter: String.raw`x = int(input())
# your code
`,
    solution: String.raw`x = int(input())
print(x >> 2, (x << 2) + (x << 1))
`,
    hints: [
      "4 is `2**2`, so dividing by 4 means dropping two bits.",
      "6 = 4 + 2.",
    ],
    explain: [
      "`x << 2` is `4 * x` and `x << 1` is `2 * x`. Together they are `6 * x`.",
      "Without brackets, `x << 2 + x << 1` would mean `(x << (2 + x)) << 1`, because `+` goes before `<<`.",
    ],
    tests: [
      { name: "example", stdin: "11\n", stdout: "2 66" },
      { name: "zero", stdin: "0\n", stdout: "0 0" },
      { name: "small", stdin: "3\n", stdout: "0 18" },
      { name: "power of 2", stdin: "64\n", stdout: "16 384" },
    ] },
  { id: "s1b-2", title: "Even or odd with bits", lvl: 1, lesson: "l03", src: "Seminar 1 slides · even or odd", doc: "s1b", p: 35,
    task: [
      "Read an integer `x` (it may be negative). Print `even` or `odd`, using a bitwise operator, not `%`.",
    ],
    stdin: "7\n",
    starter: String.raw`x = int(input())
# your code
`,
    solution: String.raw`x = int(input())
print("odd" if x & 1 else "even")
`,
    hints: [
      "Only the last bit decides whether a number is even.",
      "`x & 1` is the last bit.",
    ],
    explain: [
      "All powers of 2 except `2**0` are even, so a number is odd exactly when its last bit is 1.",
      "It works for negative numbers too, because Python uses two's complement for `&`.",
    ],
    tests: [
      { name: "odd", stdin: "7\n", stdout: "odd" },
      { name: "even", stdin: "12\n", stdout: "even" },
      { name: "zero", stdin: "0\n", stdout: "even" },
      { name: "negative odd", stdin: "-3\n", stdout: "odd" },
    ] },
  { id: "s1b-3", title: "The k-th bit from the right", lvl: 1, lesson: "l03", src: "Seminar 1 slides · the k-th bit", doc: "s1b", p: 37,
    task: [
      "Two natural numbers `x` and `k` are on one line. Bits are counted from the right, starting with **1**.",
      "Print the value of bit number `k` of `x` (0 or 1). For `45 3` print `1`, because 45 is `101101`.",
    ],
    stdin: "45 3\n",
    starter: String.raw`x, k = input().split()
x, k = int(x), int(k)
# your code
`,
    solution: String.raw`x, k = input().split()
x, k = int(x), int(k)
print((x >> (k - 1)) & 1)
`,
    hints: [
      "Move the wanted bit to the last place, then keep only the last bit.",
      "To bring bit number `k` to the last place, how many bits must be dropped?",
    ],
    explain: [
      "After the shift by `k - 1` the wanted bit is the last one, and `& 1` removes all the others.",
      "If bits are counted from 0, as in the seminar text, the shift is by `k`.",
    ],
    tests: [
      { name: "example", stdin: "45 3\n", stdout: "1" },
      { name: "second bit", stdin: "45 2\n", stdout: "0" },
      { name: "last bit", stdin: "45 1\n", stdout: "1" },
      { name: "beyond the number", stdin: "5 10\n", stdout: "0" },
    ] },
  { id: "s1b-4", title: "Set, clear and flip a bit", lvl: 2, lesson: "l03", src: "Seminar 1 slides · set, clear, flip", doc: "s1b", p: 50,
    task: [
      "Two natural numbers `x` and `k` are on one line. Bits are counted from the right, starting with **1**.",
      "Print three numbers on one line: `x` with bit `k` set to 1, `x` with bit `k` set to 0, `x` with bit `k` flipped. Each time start from the original `x`.",
      "For `45 2` print `47 45 47`.",
    ],
    stdin: "45 2\n",
    starter: String.raw`x, k = input().split()
x, k = int(x), int(k)
# your code
`,
    solution: String.raw`x, k = input().split()
x, k = int(x), int(k)
mask = 1 << (k - 1)
print(x | mask, x & ~mask, x ^ mask)
`,
    hints: [
      "First build a mask: a number that has a single 1, at place `k`.",
      "Which of `|`, `&`, `^` sets a bit, which one clears it, which one flips it?",
    ],
    explain: [
      "`|` with 1 always gives 1 and with 0 changes nothing. `^` with 1 gives the opposite and with 0 changes nothing.",
      "To clear, the mask is reversed: `~mask` has 1 everywhere except at place `k`, and `&` with 1 changes nothing.",
    ],
    tests: [
      { name: "bit is 0", stdin: "45 2\n", stdout: "47 45 47" },
      { name: "bit is 1", stdin: "45 3\n", stdout: "45 41 41" },
      { name: "from zero", stdin: "0 5\n", stdout: "16 0 16" },
      { name: "last bit", stdin: "7 1\n", stdout: "7 6 6" },
    ] },
  { id: "s1b-5", title: "Delete a bit", lvl: 3, lesson: "l03", src: "Seminar 1 slides · homework: delete bit k", doc: "s1b", p: 50,
    task: [
      "Two natural numbers `x` and `k` are on one line. Bits are counted from the right, starting with **1**.",
      "Delete bit number `k` of `x`: the bits on its left move one place to the right. Print the new number.",
      "For `45 3`: 45 is `101101`, without its third bit from the right it is `10101`, so print `21`.",
    ],
    stdin: "45 3\n",
    starter: String.raw`x, k = input().split()
x, k = int(x), int(k)
# your code
`,
    solution: String.raw`x, k = input().split()
x, k = int(x), int(k)
left = x >> k
right = x & ((1 << (k - 1)) - 1)
print((left << (k - 1)) | right)
`,
    hints: [
      "Cut the number into two pieces: the bits on the left of bit `k`, and the bits on its right.",
      "`(1 << m) - 1` is a number made of `m` ones. With `&` it keeps the last `m` bits.",
      "Glue the pieces: move the left piece to the left by the length of the right piece.",
    ],
    explain: [
      "`x >> k` drops bit `k` and everything after it. The mask `(1 << (k - 1)) - 1` keeps the `k - 1` bits after it.",
      "Shifting the left piece by `k - 1` leaves exactly enough zeros for the right piece, so `|` puts them together.",
    ],
    tests: [
      { name: "example", stdin: "45 3\n", stdout: "21" },
      { name: "last bit", stdin: "45 1\n", stdout: "22" },
      { name: "first bit", stdin: "8 4\n", stdout: "0" },
      { name: "beyond the number", stdin: "5 10\n", stdout: "5" },
    ] },
  { id: "s1b-6", title: "From base 10 to base 2", lvl: 2, lesson: "l03", src: "Seminar 1 slides · base 10 to base 2", doc: "s1b", p: 11,
    task: [
      "Read a natural number `x`. Print its binary form, without `0b` and without using `bin` or a format code. This one uses `while` (lesson 4).",
      "For `86` print `1010110`. For `0` print `0`.",
    ],
    stdin: "86\n",
    starter: String.raw`x = int(input())
result = ""
# your code
print(result)
`,
    solution: String.raw`x = int(input())
result = ""
while x > 0:
    result = str(x % 2) + result
    x = x // 2
if result == "":
    result = "0"
print(result)
`,
    hints: [
      "`x % 2` is the last binary digit and `x // 2` is the rest of the number.",
      "The digits come from right to left, so each new digit goes in front of the text you already have.",
    ],
    explain: [
      "Each step cuts one binary digit, so there are about log2(x) steps.",
      "The slide builds a decimal number that looks like the binary one. A string is simpler and has no limit.",
      "In daily work use `bin(x)[2:]` or `f\"{x:b}\"`.",
    ],
    tests: [
      { name: "example", stdin: "86\n", stdout: "1010110" },
      { name: "from the slide", stdin: "235\n", stdout: "11101011" },
      { name: "zero", stdin: "0\n", stdout: "0" },
      { name: "one", stdin: "1\n", stdout: "1" },
      { name: "power of 2", stdin: "1024\n", stdout: "10000000000" },
    ] },
  { id: "s1b-7", title: "From base 2 to base 10", lvl: 2, lesson: "l03", src: "Seminar 1 slides · homework: base 2 to base 10", doc: "s1b", p: 12,
    task: [
      "Read a line that contains only the characters `0` and `1`, a number written in base 2. Print its value in base 10, without using `int(text, 2)`. This one uses `for` (lesson 5).",
    ],
    stdin: "1010110\n",
    starter: String.raw`s = input()
value = 0
# your code
print(value)
`,
    solution: String.raw`s = input()
value = 0
for c in s:
    value = value * 2 + int(c)
print(value)
`,
    hints: [
      "Go through the characters from left to right.",
      "When a new digit is written at the end of a base 2 number, the old value is doubled.",
    ],
    explain: [
      "For `101`: 1, then 1 * 2 + 0 = 2, then 2 * 2 + 1 = 5. No powers of 2 need to be computed.",
      "The same loop with 10 instead of 2 builds a normal decimal number from its digits.",
    ],
    tests: [
      { name: "example", stdin: "1010110\n", stdout: "86" },
      { name: "zero", stdin: "0\n", stdout: "0" },
      { name: "zeros in front", stdin: "0011\n", stdout: "3" },
      { name: "all ones", stdin: "11111111\n", stdout: "255" },
    ] },
  { id: "s1-1", title: "Swap with xor", lvl: 1, lesson: "l03", src: "Seminar 1 · solved problem 1", doc: "s1", p: 1,
    task: [
      "Two integers `x` and `y` are on one line. Swap the two variables using only the operator `^` (no third variable, no tuple), then print `x` and `y`.",
      "For `5 3` print `3 5`.",
    ],
    stdin: "5 3\n",
    starter: String.raw`x, y = input().split()
x, y = int(x), int(y)
# three lines with ^ here
print(x, y)
`,
    solution: String.raw`x, y = input().split()
x, y = int(x), int(y)
x = x ^ y
y = x ^ y
x = x ^ y
print(x, y)
`,
    hints: [
      "`x ^ y` keeps the differences between the two numbers.",
      "`(x ^ y) ^ y` is `x`, and `(x ^ y) ^ x` is `y`.",
    ],
    explain: [
      "After line 1, `x` is `x ^ y`. Line 2 gives `(x ^ y) ^ y = x`, so `y` has the old `x`. Line 3 gives `(x ^ y) ^ x = y`.",
      "It works because `a ^ a = 0`, `a ^ 0 = a`, and the order does not matter.",
      "In normal programs write `x, y = y, x`.",
    ],
    tests: [
      { name: "example", stdin: "5 3\n", stdout: "3 5" },
      { name: "from the slides", stdin: "75 20\n", stdout: "20 75" },
      { name: "with zero", stdin: "0 9\n", stdout: "9 0" },
      { name: "negative", stdin: "-4 7\n", stdout: "7 -4" },
    ] },
  { id: "s1-2", title: "Is it a power of 2?", lvl: 2, lesson: "l03", src: "Seminar 1 · solved problem 2", doc: "s1", p: 1,
    task: [
      "Read a natural number `n >= 1`. If `n` is equal to 2 to the power `k`, print `k`. Otherwise print `not a power of 2`.",
      "For `512` print `9`.",
    ],
    stdin: "512\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
if n & (n - 1) == 0:
    print(n.bit_length() - 1)
else:
    print("not a power of 2")
`,
    hints: [
      "A power of 2 has a single bit equal to 1.",
      "`n & (n - 1)` removes the last 1 bit of `n`.",
      "For the exponent, count how many times you can divide by 2, or use `n.bit_length()`, the number of bits of `n`.",
    ],
    explain: [
      "If removing one bit leaves 0, there was exactly one. `2**k` has `k + 1` bits, so the exponent is the number of bits minus 1.",
      "The seminar computes the exponent with `math.log2(n)`, a real number. `bit_length()` is exact.",
      "The loop version from the seminar: while the last bit is 0, shift right and count. It takes at most log2(n) steps.",
    ],
    tests: [
      { name: "example", stdin: "512\n", stdout: "9" },
      { name: "not a power", stdin: "600\n", stdout: "not a power of 2" },
      { name: "one is 2 to the 0", stdin: "1\n", stdout: "0" },
      { name: "three", stdin: "3\n", stdout: "not a power of 2" },
      { name: "very large", stdin: "1267650600228229401496703205376\n", stdout: "100" },
    ] },
  { id: "s1-3", title: "Count the 1 bits", lvl: 2, lesson: "l03", src: "Seminar 1 · solved problem 3", doc: "s1", p: 3,
    task: [
      "Read a natural number `n`. Print how many bits equal to 1 its binary form has. Use bitwise operators, not `bin`.",
      "For `600` (`1001011000`) print `4`. This one uses `while` (lesson 4).",
    ],
    stdin: "600\n",
    starter: String.raw`n = int(input())
count = 0
# your code
print(count)
`,
    solution: String.raw`n = int(input())
count = 0
while n != 0:
    n = n & (n - 1)
    count += 1
print(count)
`,
    hints: [
      "Simple way: look at the last bit with `n & 1`, then drop it with `n >> 1`, until `n` is 0.",
      "Better way: each `n & (n - 1)` removes exactly one 1 bit.",
    ],
    explain: [
      "Every step removes one 1 bit, so the number of steps is the answer. For 600 there are 4 steps, while the simple way needs 10.",
      "In the worst case, when all bits are 1, both take about log2(n) steps.",
    ],
    tests: [
      { name: "example", stdin: "600\n", stdout: "4" },
      { name: "zero", stdin: "0\n", stdout: "0" },
      { name: "all ones", stdin: "1048575\n", stdout: "20" },
      { name: "power of 2", stdin: "4096\n", stdout: "1" },
    ] },
  { id: "s1-4", title: "The longest run of 1 bits", lvl: 3, lesson: "l03", src: "Seminar 1 · solved problem 4", doc: "s1", p: 4,
    task: [
      "Read a natural number `n`. Print the largest number of consecutive 1 bits in its binary form.",
      "For `14130` (`11011100110010`) print `3`. This one uses `while` (lesson 4).",
    ],
    stdin: "14130\n",
    starter: String.raw`n = int(input())
best = 0
# your code
print(best)
`,
    solution: String.raw`n = int(input())
best = 0
while n != 0:
    n = n & (n << 1)
    best += 1
print(best)
`,
    hints: [
      "Simple way: go through the bits, count the current run, set it back to 0 at a 0 bit, and remember the best one.",
      "Short way: what does `n & (n << 1)` do to each run of 1s?",
    ],
    explain: [
      "In `n & (n << 1)` a 1 stays only if the bit on its right was 1 as well. So the rightmost bit of each run disappears and every run becomes shorter by 1.",
      "The number becomes 0 after as many steps as the longest run has bits.",
    ],
    tests: [
      { name: "example", stdin: "14130\n", stdout: "3" },
      { name: "zero", stdin: "0\n", stdout: "0" },
      { name: "one bit", stdin: "8\n", stdout: "1" },
      { name: "all ones", stdin: "255\n", stdout: "8" },
      { name: "no neighbours", stdin: "170\n", stdout: "1" },
    ] },
  { id: "s1-5", title: "The value that appears once", lvl: 2, lesson: "l03", src: "Seminar 1 · solved problem 5", doc: "s1", p: 5,
    task: [
      "The first line contains an odd number `n`. The next `n` lines contain one integer each. Every value appears exactly twice, except for one that appears once.",
      "Print the value that appears once. Use only a few variables, no list. This one uses `for` (lesson 5).",
    ],
    stdin: "9\n100\n-7\n20\n20\n1\n-7\n1\n3\n100\n",
    starter: String.raw`n = int(input())
x = 0
# your code
print(x)
`,
    solution: String.raw`n = int(input())
x = 0
for i in range(n):
    v = int(input())
    x = x ^ v
print(x)
`,
    hints: [
      "What is `v ^ v`? What is `x ^ 0`?",
      "Combine all the values with `^`.",
    ],
    explain: [
      "Xor can be computed in any order, so equal values can be put next to each other and give 0. Only the single value remains.",
      "One pass through the data, O(n) time, and only one extra variable.",
    ],
    tests: [
      { name: "example", stdin: "9\n100\n-7\n20\n20\n1\n-7\n1\n3\n100\n", stdout: "3" },
      { name: "single", stdin: "1\n42\n", stdout: "42" },
      { name: "last one", stdin: "5\n1\n2\n2\n1\n8\n", stdout: "8" },
      { name: "the answer is 0", stdin: "3\n6\n0\n6\n", stdout: "0" },
    ] },
  { id: "s1-6", title: "Xor of all subsets of 1..n", lvl: 2, lesson: "l03", src: "Seminar 1 · solved problem 6", doc: "s1", p: 6,
    task: [
      "Take all the subsets of `{1, 2, ..., n}` except the empty one. Write down all their elements, one subset after another, and compute the xor of all these numbers.",
      "Read `n` (`n >= 1`) and print the result, without generating the subsets.",
      "For `n = 3`: `1 ^ 2 ^ 3 ^ (1^2) ^ (1^3) ^ (2^3) ^ (1^2^3)` is `0`.",
    ],
    stdin: "3\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
print(1 if n == 1 else 0)
`,
    hints: [
      "In how many subsets does the number 1 appear? Try with `n = 3`.",
      "A value that appears an even number of times disappears.",
    ],
    explain: [
      "Each element is in `2 ** (n - 1)` subsets, because each of the other `n - 1` elements can be in or out. For `n >= 2` this is an even number, so everything cancels.",
      "For `n = 1` there is only the subset `{1}`, so the result is 1.",
      "The hint in the seminar says that `k` is in `2 ** (k - 1)` subsets. This counts only the subsets in which `k` is the largest element. The final answer is still correct.",
    ],
    tests: [
      { name: "example", stdin: "3\n", stdout: "0" },
      { name: "one element", stdin: "1\n", stdout: "1" },
      { name: "two elements", stdin: "2\n", stdout: "0" },
      { name: "large", stdin: "1000000\n", stdout: "0" },
    ] },
  { id: "s1-7", title: "The missing number", lvl: 2, lesson: "l03", src: "Seminar 1 · solved problem 7", doc: "s1", p: 6,
    task: [
      "The first line contains `n` (`n >= 1`). The next `n - 1` lines contain different numbers from `1` to `n`.",
      "Print the number from `1` to `n` that is missing. Use no list. This one uses `for` (lesson 5).",
    ],
    stdin: "5\n5\n1\n4\n2\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
x = n
for k in range(1, n):
    v = int(input())
    x = x ^ v ^ k
print(x)
`,
    hints: [
      "Way 1: the sum of the numbers from 1 to n is known. What is missing from the sum you read?",
      "Way 2: xor all the numbers read with all the numbers from 1 to n.",
    ],
    explain: [
      "Every number that was read also appears among 1..n, so the pair gives 0. Only the missing number has no pair.",
      "The loop has `n - 1` rounds and gives `k` from 1 to `n - 1`. The value `n` is put into `x` at the start.",
      "With sums: `n * (n + 1) // 2` minus the sum of the numbers read. Both ways take O(n) time and O(1) memory.",
    ],
    tests: [
      { name: "example", stdin: "5\n5\n1\n4\n2\n", stdout: "3" },
      { name: "last is missing", stdin: "5\n1\n2\n3\n4\n", stdout: "5" },
      { name: "first is missing", stdin: "5\n2\n3\n4\n5\n", stdout: "1" },
      { name: "nothing to read", stdin: "1\n", stdout: "1" },
    ] },
  { id: "s1-8", title: "Two missing numbers", lvl: 3, lesson: "l03", src: "Seminar 1 · solved problem 8", doc: "s1", p: 7,
    task: [
      "The first line contains `n` (`n >= 2`). The next `n - 2` lines contain different numbers from `1` to `n`.",
      "Print the two missing numbers in increasing order, separated by a space. Try to use the xor idea from the seminar.",
    ],
    stdin: "5\n5\n1\n4\n",
    starter: String.raw`n = int(input())
v = []                      # a list, to use the numbers twice
for i in range(n - 2):
    v.append(int(input()))
# your code
`,
    solution: String.raw`n = int(input())
v = []
for i in range(n - 2):
    v.append(int(input()))

both = 0                    # xor of the two missing numbers
for t in v:
    both = both ^ t
for i in range(1, n + 1):
    both = both ^ i

mask = both & -both         # the last bit in which they differ

x = 0                       # the missing number with that bit 0
for t in v:
    if t & mask == 0:
        x = x ^ t
for i in range(1, n + 1):
    if i & mask == 0:
        x = x ^ i
y = both ^ x

if x > y:
    x, y = y, x
print(x, y)
`,
    hints: [
      "Xor of all the numbers read and all numbers from 1 to n gives `x ^ y`.",
      "Take a bit where `x ^ y` has 1. In that bit the two numbers are different.",
      "Split all the numbers by that bit. Each group misses exactly one number.",
    ],
    explain: [
      "`both & -both` keeps only the last 1 bit. It is the same as `both & ~(both - 1)` from the seminar.",
      "One missing number has this bit 0, the other has it 1. In the group with bit 0 every number has a pair, except the missing one.",
      "Time O(n). The list takes O(n) memory because the numbers are used twice.",
      "Another way: with the sum `s` and the sum of squares of the missing numbers you can solve two equations.",
    ],
    tests: [
      { name: "example", stdin: "5\n5\n1\n4\n", stdout: "2 3" },
      { name: "from the seminar", stdin: "10\n3\n7\n1\n10\n5\n8\n4\n9\n", stdout: "2 6" },
      { name: "first and last", stdin: "5\n2\n3\n4\n", stdout: "1 5" },
      { name: "nothing to read", stdin: "2\n", stdout: "1 2" },
      { name: "seminar, second example", stdin: "5\n1\n3\n5\n", stdout: "2 4" },
    ] },
  { id: "s1-p1", title: "Odd number of times", lvl: 2, lesson: "l03", src: "Seminar 1 · proposed problem 1", doc: "s1", p: 10,
    task: [
      "The first line contains `n`, the next `n` lines contain one natural number each. Every distinct value appears an **even** number of times, except for one that appears an **odd** number of times.",
      "Print the value that appears an odd number of times.",
    ],
    stdin: "7\n4\n9\n4\n9\n9\n5\n5\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
x = 0
for i in range(n):
    x ^= int(input())
print(x)
`,
    hints: [
      "Look again at \"the value that appears once\". What changes when a value appears 4 times instead of 2?",
    ],
    explain: [
      "An even number of equal values can be grouped in pairs, and each pair gives 0. From an odd number, one copy remains.",
      "So the program for \"appears once\" solves this problem with no change.",
    ],
    tests: [
      { name: "three times", stdin: "7\n4\n9\n4\n9\n9\n5\n5\n", stdout: "9" },
      { name: "once", stdin: "5\n2\n2\n2\n2\n7\n", stdout: "7" },
      { name: "only one value", stdin: "3\n6\n6\n6\n", stdout: "6" },
    ] },
  { id: "s1-p2", title: "Xor of all subsets of a set", lvl: 2, lesson: "l03", src: "Seminar 1 · proposed problem 2", doc: "s1", p: 10,
    task: [
      "The first line contains `n` (`n >= 1`), the next `n` lines contain the elements of a set of natural numbers (all different).",
      "Print the xor of all the elements of all its subsets, the empty one excluded. For `{2, 7, 18}` print `0`.",
    ],
    stdin: "3\n2\n7\n18\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
first = int(input())
if n == 1:
    print(first)
else:
    print(0)
`,
    hints: [
      "In how many of the subsets does one fixed element appear?",
      "Do you have to read all the numbers?",
    ],
    explain: [
      "Every element is in `2 ** (n - 1)` subsets. For `n >= 2` this number is even, so each element cancels with itself.",
      "Only for a set with one element is the result that element. The values do not matter otherwise, so the program may stop after the first one.",
    ],
    tests: [
      { name: "example", stdin: "3\n2\n7\n18\n", stdout: "0" },
      { name: "one element", stdin: "1\n25\n", stdout: "25" },
      { name: "two elements", stdin: "2\n5\n9\n", stdout: "0" },
    ] },
  { id: "s1-p3", title: "How many bits to flip?", lvl: 2, lesson: "l03", src: "Seminar 1 · proposed problem 3", doc: "s1", p: 11,
    task: [
      "Two natural numbers `x` and `y` are on one line. Print how many bits of `x` must be changed to obtain `y`.",
      "For `11 86` print `5`.",
    ],
    stdin: "11 86\n",
    starter: String.raw`x, y = input().split()
x, y = int(x), int(y)
# your code
`,
    solution: String.raw`x, y = input().split()
x, y = int(x), int(y)
t = x ^ y
count = 0
while t != 0:
    t = t & (t - 1)
    count += 1
print(count)
`,
    hints: [
      "Which operator gives 1 exactly where two bits are different?",
      "Then count the 1 bits of the result.",
    ],
    explain: [
      "`x ^ y` has a 1 in every place where the numbers differ. Counting these ones answers the question.",
      "11 is `0001011` and 86 is `1010110`. Their xor is `1011101`, with 5 ones.",
      "This number is called the Hamming distance.",
    ],
    tests: [
      { name: "example", stdin: "11 86\n", stdout: "5" },
      { name: "equal", stdin: "9 9\n", stdout: "0" },
      { name: "all different", stdin: "0 255\n", stdout: "8" },
      { name: "one bit", stdin: "8 0\n", stdout: "1" },
    ] },
  { id: "s1-p4", title: "The next power of 2", lvl: 2, lesson: "l03", src: "Seminar 1 · proposed problem 4", doc: "s1", p: 11,
    task: [
      "Read a natural number `n`. Print the smallest power of 2 that is greater than or equal to `n`. For `600` print `1024`.",
    ],
    stdin: "600\n",
    starter: String.raw`n = int(input())
p = 1
# your code
print(p)
`,
    solution: String.raw`n = int(input())
p = 1
while p < n:
    p = p << 1
print(p)
`,
    hints: [
      "Start from 1 and double.",
      "When exactly should you stop?",
    ],
    explain: [
      "`p << 1` doubles `p`. The loop stops at the first power that is not smaller than `n`, after about log2(n) steps.",
      "Without a loop, for `n >= 1`: `1 << (n - 1).bit_length()`.",
    ],
    tests: [
      { name: "example", stdin: "600\n", stdout: "1024" },
      { name: "already a power", stdin: "512\n", stdout: "512" },
      { name: "one", stdin: "1\n", stdout: "1" },
      { name: "zero", stdin: "0\n", stdout: "1" },
      { name: "one more than a power", stdin: "1025\n", stdout: "2048" },
    ] },
  { id: "s1-p5", title: "Count the 0 bits", lvl: 3, lesson: "l03", src: "Seminar 1 · proposed problem 5", doc: "s1", p: 11,
    task: [
      "Read a natural number `n >= 1`. Print how many bits equal to 0 its binary form has (no zeros in front). For `600` (`1001011000`) print `6`.",
    ],
    stdin: "600\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
k = n.bit_length()
flipped = n ^ ((1 << k) - 1)
count = 0
while flipped != 0:
    flipped = flipped & (flipped - 1)
    count += 1
print(count)
`,
    hints: [
      "`n.bit_length()` is the number of bits of `n`.",
      "Flip all the bits of `n` with xor and a mask made only of ones. Then the zeros became ones.",
    ],
    explain: [
      "`(1 << k) - 1` is a number with `k` bits, all 1. Xor with it flips exactly the bits of `n`.",
      "After that it is the problem \"count the 1 bits\" (solved problem 3, the seminar says 4 by mistake).",
      "The number of steps is the number of zeros. A simple loop that tests each bit with `n & 1` is also correct.",
    ],
    tests: [
      { name: "example", stdin: "600\n", stdout: "6" },
      { name: "no zeros", stdin: "7\n", stdout: "0" },
      { name: "one", stdin: "1\n", stdout: "0" },
      { name: "power of 2", stdin: "1024\n", stdout: "10" },
    ] },
  { id: "lab1-3", title: "The next day", lvl: 2, lesson: "l04", src: "Lab 1 · problem 3", doc: "lab1", p: 1,
    task: [
      "Three natural numbers on one line: day `d`, month `m`, year `y`. Print the date of the next day as `day.month.year`, without zeros in front.",
      "If the given date does not exist, print `incorrect date`.",
      "A year is a leap year if it is divisible by 4 and not by 100, or if it is divisible by 400. In a leap year February has 29 days.",
    ],
    stdin: "28 2 2024\n",
    starter: String.raw`d, m, y = input().split()
d, m, y = int(d), int(m), int(y)
# your code
`,
    solution: String.raw`d, m, y = input().split()
d, m, y = int(d), int(m), int(y)

leap = (y % 4 == 0 and y % 100 != 0) or y % 400 == 0
if m == 2:
    days = 29 if leap else 28
elif m in (4, 6, 9, 11):
    days = 30
else:
    days = 31

if m < 1 or m > 12 or d < 1 or d > days:
    print("incorrect date")
else:
    d += 1
    if d > days:
        d = 1
        m += 1
    if m > 12:
        m = 1
        y += 1
    print(d, m, y, sep=".")
`,
    hints: [
      "First find how many days the month has: 31, 30, 28 or 29.",
      "Add 1 to the day. If it is too large, go to day 1 of the next month.",
      "If the month becomes 13, go to month 1 of the next year.",
    ],
    explain: [
      "The program finds the length of the month, checks the date, then moves one day forward and repairs what became too large.",
      "The last line can also be `print(f\"{d}.{m}.{y}\")`. With zeros in front: `print(f\"{d:02d}.{m:02d}.{y}\")`.",
    ],
    tests: [
      { name: "29 February exists", stdin: "28 2 2024\n", stdout: "29.2.2024" },
      { name: "end of February", stdin: "28 2 2023\n", stdout: "1.3.2023" },
      { name: "end of the year", stdin: "31 12 2025\n", stdout: "1.1.2026" },
      { name: "30 days", stdin: "30 4 2026\n", stdout: "1.5.2026" },
      { name: "usual day", stdin: "5 3 2026\n", stdout: "6.3.2026" },
      { name: "does not exist", stdin: "31 6 2026\n", stdout: "incorrect date" },
      { name: "bad month", stdin: "10 13 2026\n", stdout: "incorrect date" },
      { name: "1900 was not a leap year", stdin: "29 2 1900\n", stdout: "incorrect date" },
    ] },
  { id: "lab1-7", title: "The piggy bank", lvl: 2, lesson: "l04", src: "Lab 1 · problem 7", doc: "lab1", p: 2,
    task: [
      "Gigel wants a toy that costs `s` lei. Every day he puts some money in his piggy bank and stops when he has at least `s`.",
      "The first line contains `s` (`s >= 1`). Each of the next lines contains the sum for one day. There may be more lines than he needs.",
      "Print three lines: the number of days, the average daily sum with 3 decimals, and the money left after he buys the toy.",
    ],
    stdin: "100\n30\n25\n60\n10\n",
    starter: String.raw`s = int(input())
total = 0
days = 0
# your code
`,
    solution: String.raw`s = int(input())
total = 0
days = 0
while total < s:
    total += int(input())
    days += 1
print(days)
print(f"{total / days:.3f}")
print(total - s)
`,
    hints: [
      "You do not know the number of days, so use `while`.",
      "Continue as long as the total is smaller than the price.",
      "`f\"{x:.3f}\"` prints `x` with 3 decimals.",
    ],
    explain: [
      "The loop reads exactly as many sums as are needed. The other lines are never read.",
      "`days` cannot be 0 at the division, because `s >= 1` forces at least one round.",
    ],
    tests: [
      { name: "example", stdin: "100\n30\n25\n60\n10\n", stdout: "3\n38.333\n15" },
      { name: "exactly enough", stdin: "50\n20\n30\n", stdout: "2\n25.000\n0" },
      { name: "first day", stdin: "5\n12\n1\n", stdout: "1\n12.000\n7" },
    ] },
  { id: "lab1-8", title: "Largest minus smallest", lvl: 1, lesson: "l04", src: "Lab 1 · problem 8", doc: "lab1", p: 2,
    task: [
      "Three natural numbers are on one line. Print the difference between the largest and the smallest. Do it with `if`, without `max` and `min`.",
    ],
    stdin: "5 1 3\n",
    starter: String.raw`a, b, c = input().split()
a, b, c = int(a), int(b), int(c)
# your code
`,
    solution: String.raw`a, b, c = input().split()
a, b, c = int(a), int(b), int(c)
big = a
if b > big:
    big = b
if c > big:
    big = c
small = a
if b < small:
    small = b
if c < small:
    small = c
print(big - small)
`,
    hints: [
      "Suppose the first number is the largest. Compare it with the others and correct it.",
      "Do the same for the smallest.",
    ],
    explain: [
      "The official solution writes `if b < minimum: b = minimum`. This changes `b`, not `minimum`, and gives 0 for `5 1 3`. The variable on the left of `=` is the one that changes.",
      "With built-in functions: `max(a, b, c) - min(a, b, c)`.",
    ],
    tests: [
      { name: "the smallest is in the middle", stdin: "5 1 3\n", stdout: "4" },
      { name: "increasing", stdin: "1 2 10\n", stdout: "9" },
      { name: "all equal", stdin: "7 7 7\n", stdout: "0" },
      { name: "the smallest is last", stdin: "6 8 2\n", stdout: "6" },
    ] },
  { id: "lab1-9", title: "Three numbers in order", lvl: 2, lesson: "l04", src: "Lab 1 · problem 9", doc: "lab1", p: 2,
    task: [
      "Three different natural numbers are on one line. Print them in increasing order, separated by spaces. Do it with `if` and swaps, without `sorted`.",
    ],
    stdin: "9 5 2\n",
    starter: String.raw`a, b, c = input().split()
a, b, c = int(a), int(b), int(c)
# your code
print(a, b, c)
`,
    solution: String.raw`a, b, c = input().split()
a, b, c = int(a), int(b), int(c)
if a > b:
    a, b = b, a
if b > c:
    b, c = c, b
if a > b:
    a, b = b, a
print(a, b, c)
`,
    hints: [
      "`a, b = b, a` swaps two variables.",
      "Compare neighbours: first `a` with `b`, then `b` with `c`. Is the order right now?",
    ],
    explain: [
      "After the first two steps the largest number is in `c`. The first two may still be in the wrong order, so the first comparison is repeated.",
      "With a list: `print(*sorted([a, b, c]))`.",
    ],
    tests: [
      { name: "decreasing", stdin: "9 5 2\n", stdout: "2 5 9" },
      { name: "already in order", stdin: "1 2 3\n", stdout: "1 2 3" },
      { name: "smallest is last", stdin: "5 9 2\n", stdout: "2 5 9" },
      { name: "largest is first", stdin: "30 4 11\n", stdout: "4 11 30" },
      { name: "only the first two", stdin: "8 3 10\n", stdout: "3 8 10" },
    ] },
  { id: "n04-1", title: "Grade in words", lvl: 1, lesson: "l04",
    task: [
      "Read a grade, a whole number. Print:",
      "- `invalid` if it is not between 1 and 10",
      "- `failed` for 1 to 4",
      "- `passed` for 5 to 8",
      "- `excellent` for 9 and 10",
    ],
    stdin: "7\n",
    starter: String.raw`g = int(input())
# your code
`,
    solution: String.raw`g = int(input())
if g < 1 or g > 10:
    print("invalid")
elif g < 5:
    print("failed")
elif g < 9:
    print("passed")
else:
    print("excellent")
`,
    hints: [
      "Use `if`, `elif`, `elif`, `else`.",
      "If you test the wrong values first, the other tests become shorter.",
    ],
    explain: [
      "A branch is reached only when all the tests above it were false. So at `elif g < 5` we already know that `g` is at least 1.",
    ],
    tests: [
      { name: "passed", stdin: "7\n", stdout: "passed" },
      { name: "limit 5", stdin: "5\n", stdout: "passed" },
      { name: "limit 4", stdin: "4\n", stdout: "failed" },
      { name: "excellent", stdin: "9\n", stdout: "excellent" },
      { name: "too large", stdin: "11\n", stdout: "invalid" },
      { name: "zero", stdin: "0\n", stdout: "invalid" },
    ] },
  { id: "n04-2", title: "Sum of digits and number of digits", lvl: 1, lesson: "l04",
    task: [
      "Read a natural number `n`. Print on one line the sum of its digits and the number of its digits. Use a loop, not strings.",
      "For `98765` print `35 5`. For `0` print `0 1`.",
    ],
    stdin: "98765\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
total = n % 10
count = 1
n //= 10
while n > 0:
    total += n % 10
    count += 1
    n //= 10
print(total, count)
`,
    hints: [
      "`n % 10` is the last digit, `n //= 10` removes it.",
      "Check the case `n = 0`: a loop `while n > 0` does not run at all.",
    ],
    explain: [
      "The first digit is handled before the loop, because every number has at least one digit. This makes 0 work without a special `if`.",
      "The number of steps is the number of digits, about log10(n).",
    ],
    tests: [
      { name: "example", stdin: "98765\n", stdout: "35 5" },
      { name: "zero", stdin: "0\n", stdout: "0 1" },
      { name: "zeros inside", stdin: "1000\n", stdout: "1 4" },
      { name: "one digit", stdin: "8\n", stdout: "8 1" },
    ] },
  { id: "n04-3", title: "Read until 0", lvl: 2, lesson: "l04", src: "Python basics tutorial · read until 0",
    task: [
      "Integers are given one per line. The last one is `0`, which only marks the end and is not part of the data.",
      "Print on one line how many numbers there are and what their product is. If there are none, print `no numbers`.",
      "For 5, 12, -3, 7, 0 print `4 -1260`.",
    ],
    stdin: "5\n12\n-3\n7\n0\n",
    starter: String.raw`count = 0
product = 1
# your code
`,
    solution: String.raw`count = 0
product = 1
x = int(input())
while x != 0:
    count += 1
    product *= x
    x = int(input())
if count == 0:
    print("no numbers")
else:
    print(count, product)
`,
    hints: [
      "Read the first number before the loop and the next one at the end of each round.",
      "Where must the multiplication stand so that 0 is never used?",
    ],
    explain: [
      "The test is done before the number is used, so 0 never reaches the product.",
      "The same with `break`: `while True:`, read `x`, `if x == 0: break`, then use `x`.",
      "For a sum the order does not matter, because adding 0 changes nothing. For a product one 0 destroys the result.",
    ],
    tests: [
      { name: "example", stdin: "5\n12\n-3\n7\n0\n", stdout: "4 -1260" },
      { name: "nothing", stdin: "0\n", stdout: "no numbers" },
      { name: "one number", stdin: "9\n0\n", stdout: "1 9" },
      { name: "numbers after the 0 are ignored", stdin: "2\n3\n0\n100\n", stdout: "2 6" },
    ] },
  { id: "lab2-1", title: "Palindrome number", lvl: 1, lesson: "l04", src: "Lab 2 · problem 1", doc: "lab2", p: 1,
    task: [
      "A palindrome is a number that reads the same from left to right and from right to left.",
      "Read a natural number `n` and print `palindrome` or `not a palindrome`. Build the reversed number with a loop.",
    ],
    stdin: "12321\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
aux = n
rev = 0
while aux > 0:
    rev = rev * 10 + aux % 10
    aux //= 10
if rev == n:
    print("palindrome")
else:
    print("not a palindrome")
`,
    hints: [
      "Keep `n` for the comparison and work on a copy.",
      "Adding a digit `c` at the end of `rev` is `rev * 10 + c`.",
    ],
    explain: [
      "The last digit of `n` is taken first, so it becomes the first digit of `rev`.",
      "If the loop used `n` itself, `n` would be 0 at the comparison.",
      "Short version with strings: `s == s[::-1]` (lesson 6).",
    ],
    tests: [
      { name: "odd length", stdin: "12321\n", stdout: "palindrome" },
      { name: "even length", stdin: "4554\n", stdout: "palindrome" },
      { name: "not one", stdin: "1231\n", stdout: "not a palindrome" },
      { name: "ends in 0", stdin: "10\n", stdout: "not a palindrome" },
      { name: "zero", stdin: "0\n", stdout: "palindrome" },
    ] },
  { id: "lab2-2", title: "Tiles for the kitchen", lvl: 2, lesson: "l04", src: "Lab 2 · problem 2", doc: "lab2", p: 1,
    task: [
      "A kitchen floor of `L1` by `L2` centimetres must be covered with equal square tiles. No tile may be cut, and the number of tiles must be as small as possible.",
      "`L1` and `L2` are on one line. Print the number of tiles and the side of a tile, separated by a space. For `440 280` print `77 40`.",
    ],
    stdin: "440 280\n",
    starter: String.raw`L1, L2 = input().split()
L1, L2 = int(L1), int(L2)
# your code
`,
    solution: String.raw`L1, L2 = input().split()
L1, L2 = int(L1), int(L2)
a, b = L1, L2
while b != 0:
    a, b = b, a % b
side = a
print((L1 // side) * (L2 // side), side)
`,
    hints: [
      "Few tiles means large tiles. The side must divide both `L1` and `L2`.",
      "The largest number that divides both is the greatest common divisor.",
      "Euclid: while `b` is not 0, replace `(a, b)` with `(b, a % b)`.",
    ],
    explain: [
      "The side has to divide both lengths, so the best side is their greatest common divisor.",
      "Euclid's algorithm works because `a` and `b` have the same common divisors as `b` and `a % b`. It needs only O(log n) steps.",
      "`math.gcd(L1, L2)` gives the same value.",
    ],
    tests: [
      { name: "example", stdin: "440 280\n", stdout: "77 40" },
      { name: "square", stdin: "300 300\n", stdout: "1 300" },
      { name: "only 1 fits", stdin: "7 5\n", stdout: "35 1" },
      { name: "one divides the other", stdin: "100 25\n", stdout: "4 25" },
    ] },
  { id: "lab2-3", title: "The smallest Fibonacci number in an interval", lvl: 2, lesson: "l04", src: "Lab 2 · problem 3", doc: "lab2", p: 1,
    task: [
      "The Fibonacci sequence is 0, 1, 1, 2, 3, 5, 8, 13, ... Each number is the sum of the two before it.",
      "Two natural numbers `a <= b` are on one line. Print the smallest Fibonacci number `x` with `a <= x <= b`, or `none` if there is no such number.",
    ],
    stdin: "60 100\n",
    starter: String.raw`a, b = input().split()
a, b = int(a), int(b)
f1, f2 = 0, 1
# your code
`,
    solution: String.raw`a, b = input().split()
a, b = int(a), int(b)
f1, f2 = 0, 1
while f1 < a:
    f1, f2 = f2, f1 + f2
if f1 <= b:
    print(f1)
else:
    print("none")
`,
    hints: [
      "Keep two neighbours of the sequence, `f1` and `f2`.",
      "Move forward until `f1` is at least `a`. Then only one test is left.",
    ],
    explain: [
      "`f1, f2 = f2, f1 + f2` computes both new values from the old ones. With two separate lines `f1` would already be changed when the sum is computed.",
      "The loop stops at the first Fibonacci number that is at least `a`. If it is larger than `b`, the interval contains none.",
    ],
    tests: [
      { name: "example", stdin: "60 100\n", stdout: "89" },
      { name: "the limit counts", stdin: "13 20\n", stdout: "13" },
      { name: "none", stdin: "14 20\n", stdout: "none" },
      { name: "from zero", stdin: "0 5\n", stdout: "0" },
      { name: "one number", stdin: "4 5\n", stdout: "5" },
    ] },
  { id: "lab2-9", title: "Powers of 2 in an interval", lvl: 1, lesson: "l04", src: "Lab 2 · problem 9", doc: "lab2", p: 1,
    task: [
      "Two natural numbers `a <= b` are on one line. Print all the powers of 2 in the interval `[a, b]`, on one line, separated by spaces. If there are none, print `none`.",
      "For `10 100` print `16 32 64`. Remember that 1 is a power of 2.",
    ],
    stdin: "10 100\n",
    starter: String.raw`a, b = input().split()
a, b = int(a), int(b)
p = 1
# your code
`,
    solution: String.raw`a, b = input().split()
a, b = int(a), int(b)
p = 1
while p < a:
    p *= 2
if p > b:
    print("none")
else:
    while p <= b:
        print(p, end=" ")
        p *= 2
    print()
`,
    hints: [
      "First skip the powers smaller than `a`.",
      "Then print and double while the power is at most `b`.",
    ],
    explain: [
      "Two loops, one after the other: skip, then print. The value of `p` goes from the first to the second.",
      "It takes about log2(b) steps, not `b` steps. Testing each number of the interval would be far slower.",
    ],
    tests: [
      { name: "example", stdin: "10 100\n", stdout: "16 32 64" },
      { name: "both limits count", stdin: "1 8\n", stdout: "1 2 4 8" },
      { name: "none", stdin: "33 63\n", stdout: "none" },
      { name: "from zero", stdin: "0 1\n", stdout: "1" },
    ] },
  { id: "lab2-12a", title: "Check digit with loops", lvl: 2, lesson: "l04", src: "Lab 2 · problem 12 (with loops)", doc: "lab2", p: 2,
    task: [
      "Add the digits of a natural number `n`, then the digits of the result, and so on until one digit is left. Print that digit.",
      "For `98765`: 9+8+7+6+5 = 35, 3+5 = 8, so print `8`. Use loops, not the formula.",
    ],
    stdin: "98765\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
while n > 9:
    s = 0
    while n > 0:
        s += n % 10
        n //= 10
    n = s
print(n)
`,
    hints: [
      "You know how to add the digits once. Put that inside another loop.",
      "The outer loop continues while the number has more than one digit.",
    ],
    explain: [
      "The inner loop replaces the number by the sum of its digits. The outer one repeats this until the result is below 10.",
      "`s = 0` must stand inside the outer loop, so that every sum starts from 0.",
      "The version with a formula is a separate exercise in lesson 2.",
    ],
    tests: [
      { name: "example", stdin: "98765\n", stdout: "8" },
      { name: "one digit", stdin: "7\n", stdout: "7" },
      { name: "zero", stdin: "0\n", stdout: "0" },
      { name: "three rounds", stdin: "199\n", stdout: "1" },
    ] },
  { id: "lab2-13", title: "Walk a sequence backwards", lvl: 3, lesson: "l04", src: "Lab 2 · problem 13 (pbinfo 806)", doc: "lab2", p: 2,
    task: [
      "A sequence is built like this: `f(1) = 1`. For even `n`, `f(n) = f(n-1) + 1`. For odd `n >= 3`, `f(n) = 2 * f(n-2) + 1`.",
      "Its first terms are 1, 2, 3, 4, 7, 8, 15, 16, 31, 32.",
      "Read a number `x` that is a term of the sequence. Print all the terms from `x` down to 1, separated by spaces, without using a list.",
      "For `16` print `16 15 8 7 4 3 2 1`.",
    ],
    stdin: "16\n",
    starter: String.raw`x = int(input())
# your code
`,
    solution: String.raw`x = int(input())
while x > 1:
    print(x, end=" ")
    if x % 2 == 0:
        x = x - 1
    else:
        x = (x - 1) // 2 + 1
print(1)
`,
    hints: [
      "From an even term, the previous term is one smaller.",
      "From an odd term: `x = 2 * f(n-2) + 1`. First find `f(n-2)`, then `f(n-1) = f(n-2) + 1`.",
    ],
    explain: [
      "The terms with an odd index are odd numbers and those with an even index are even, so the parity of `x` tells which rule produced it.",
      "For odd `x`, `f(n-2)` is `(x - 1) // 2`, and the term just before `x` is one larger than that.",
    ],
    tests: [
      { name: "example", stdin: "16\n", stdout: "16 15 8 7 4 3 2 1" },
      { name: "odd start", stdin: "15\n", stdout: "15 8 7 4 3 2 1" },
      { name: "only one", stdin: "1\n", stdout: "1" },
      { name: "larger", stdin: "31\n", stdout: "31 16 15 8 7 4 3 2 1" },
    ] },
  { id: "lab2-18", title: "Zeros at the end of n!", lvl: 2, lesson: "l04", src: "Lab 2 · problem 18 (LeetCode 172)", doc: "lab2", p: 2,
    task: [
      "`n!` is `1 * 2 * 3 * ... * n`. Read a natural number `n` and print how many zeros stand at the end of `n!`, without computing `n!`.",
      "For `25` print `6`.",
    ],
    stdin: "25\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
zeros = 0
while n > 0:
    n //= 5
    zeros += n
print(zeros)
`,
    hints: [
      "A zero at the end comes from a factor 10 = 2 * 5. Are there more factors 2 or more factors 5?",
      "Every multiple of 5 gives one 5, every multiple of 25 gives one more, and so on.",
    ],
    explain: [
      "There are always more factors 2 than 5, so the number of 5s decides.",
      "The answer is `n // 5 + n // 25 + n // 125 + ...`. Dividing `n` by 5 again and again gives exactly these values.",
      "It takes O(log n) steps. Computing `n!` for a large `n` would give a number with millions of digits.",
    ],
    tests: [
      { name: "example", stdin: "25\n", stdout: "6" },
      { name: "small", stdin: "4\n", stdout: "0" },
      { name: "five", stdin: "5\n", stdout: "1" },
      { name: "zero", stdin: "0\n", stdout: "0" },
      { name: "hundred", stdin: "100\n", stdout: "24" },
    ] },
  { id: "n05-1", title: "Squares from 1 to n", lvl: 1, lesson: "l05", src: "Python basics tutorial · squares",
    task: [
      "Read `n` (`n >= 1`). Print the squares of the numbers from 1 to `n` on one line, separated by spaces.",
    ],
    stdin: "10\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
for i in range(1, n + 1):
    print(i * i, end=" ")
print()
`,
    hints: [
      "`range(1, n)` stops before `n`. What must you write so that `n` is included?",
      "`end=\" \"` keeps the output on the same line.",
    ],
    explain: [
      "`range(1, n + 1)` gives 1, 2, ..., n. The last `print()` ends the line.",
    ],
    tests: [
      { name: "example", stdin: "10\n", stdout: "1 4 9 16 25 36 49 64 81 100" },
      { name: "one", stdin: "1\n", stdout: "1" },
      { name: "three", stdin: "3\n", stdout: "1 4 9" },
    ] },
  { id: "n05-2", title: "Divisors of a number", lvl: 1, lesson: "l05", src: "Python basics tutorial · divisors",
    task: [
      "Read a natural number `n >= 1`. Print all its divisors in increasing order, on one line, separated by spaces.",
    ],
    stdin: "12\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
for d in range(1, n + 1):
    if n % d == 0:
        print(d, end=" ")
print()
`,
    hints: [
      "`d` is a divisor of `n` if the remainder `n % d` is 0.",
    ],
    explain: [
      "The program tries every number from 1 to `n`, so it takes O(n) steps. This is fine for one number up to a few million.",
      "No divisor except `n` itself is larger than `n // 2`, so you could stop there and print `n` at the end.",
    ],
    tests: [
      { name: "example", stdin: "12\n", stdout: "1 2 3 4 6 12" },
      { name: "prime", stdin: "13\n", stdout: "1 13" },
      { name: "one", stdin: "1\n", stdout: "1" },
      { name: "square", stdin: "36\n", stdout: "1 2 3 4 6 9 12 18 36" },
    ] },
  { id: "n05-3", title: "Were all numbers positive?", lvl: 2, lesson: "l05", src: "Lecture 2 · example a, for ... else", doc: "c2", p: 4,
    task: [
      "The first line contains `n`. The next `n` lines contain one integer each.",
      "Print `A negative number was read!` as soon as you read a negative number, and stop reading. If there is none, print `No negative numbers`.",
      "Use `for`, `break` and the `else` of the loop.",
    ],
    stdin: "4\n4\n8\n-15\n7\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
for i in range(n):
    x = int(input())
    if x < 0:
        print("A negative number was read!")
        break
else:
    print("No negative numbers")
`,
    hints: [
      "The `else` has the same indentation as `for`.",
      "It runs only when the loop was not stopped by `break`.",
    ],
    explain: [
      "Without `else` you would need a helper variable: `found = False` before the loop, `found = True` before `break`, and an `if` after the loop.",
      "The message says \"no negative numbers\" because 0 also passes the test.",
    ],
    tests: [
      { name: "one negative", stdin: "4\n4\n8\n-15\n7\n", stdout: "A negative number was read!" },
      { name: "none", stdin: "3\n4\n8\n15\n", stdout: "No negative numbers" },
      { name: "zero is not negative", stdin: "2\n0\n5\n", stdout: "No negative numbers" },
      { name: "no numbers", stdin: "0\n", stdout: "No negative numbers" },
      { name: "two negatives, one message", stdin: "3\n-1\n-2\n3\n", stdout: "A negative number was read!" },
    ] },
  { id: "n05-4", title: "The smallest prime in an interval", lvl: 3, lesson: "l05", src: "Lecture 2 · example b", doc: "c2", p: 4,
    task: [
      "Two natural numbers `a <= b` are on one line. Print the smallest prime number in the interval `[a, b]`, or `none`.",
      "A prime number is greater than 1 and is divisible only by 1 and itself.",
    ],
    stdin: "24 30\n",
    starter: String.raw`a, b = input().split()
a, b = int(a), int(b)
# your code
`,
    solution: String.raw`a, b = input().split()
a, b = int(a), int(b)
for x in range(max(a, 2), b + 1):
    d = 2
    while d * d <= x:
        if x % d == 0:
            break
        d += 1
    else:
        print(x)
        break
else:
    print("none")
`,
    hints: [
      "The outer loop tries the numbers, the inner loop looks for a divisor.",
      "If the inner loop ends without `break`, the number is prime.",
      "0 and 1 are not prime. Where should the outer loop start?",
    ],
    explain: [
      "The lecture starts at `a`, so for `a = 1` it prints 1 as a prime number. Here the start is at least 2.",
      "Divisors are tried only while `d * d <= x`. If `x` had a divisor larger than its square root, the other factor would be smaller than the square root and would have been found.",
      "Both loops use `else` with the meaning \"there was no break\".",
    ],
    tests: [
      { name: "example", stdin: "24 30\n", stdout: "29" },
      { name: "none", stdin: "24 28\n", stdout: "none" },
      { name: "1 is not prime", stdin: "1 10\n", stdout: "2" },
      { name: "0 and 1", stdin: "0 1\n", stdout: "none" },
      { name: "square of a prime", stdin: "25 26\n", stdout: "none" },
      { name: "large", stdin: "1000000 1000100\n", stdout: "1000003" },
    ] },
  { id: "n05-5", title: "All primes below n", lvl: 2, lesson: "l05", src: "Python basics tutorial · primes below 50",
    task: [
      "Read `n`. Print all the prime numbers smaller than `n`, in increasing order, on one line, separated by spaces. If there are none, print `none`.",
    ],
    stdin: "50\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
count = 0
for x in range(2, n):
    prime = True
    d = 2
    while d * d <= x:
        if x % d == 0:
            prime = False
            break
        d += 1
    if prime:
        print(x, end=" ")
        count += 1
if count == 0:
    print("none")
else:
    print()
`,
    hints: [
      "Write the test for one number first, then put it inside a loop.",
      "Set `prime = True` for every new number, inside the outer loop.",
    ],
    explain: [
      "This version uses a helper variable `prime` instead of the `else` of the loop. Both are correct, choose the one you find easier to write without mistakes.",
    ],
    tests: [
      { name: "example", stdin: "50\n", stdout: "2 3 5 7 11 13 17 19 23 29 31 37 41 43 47" },
      { name: "n is not included", stdin: "7\n", stdout: "2 3 5" },
      { name: "none", stdin: "2\n", stdout: "none" },
      { name: "three", stdin: "3\n", stdout: "2" },
    ] },
  { id: "n05-6", title: "A triangle of stars", lvl: 1, lesson: "l05",
    task: [
      "Read `n` (`n >= 1`). Print `n` rows. Row number `i` has `n - i` spaces followed by `i` stars. For 4:",
      "       *",
      "      **",
      "     ***",
      "    ****",
    ],
    stdin: "4\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
for i in range(1, n + 1):
    print(" " * (n - i) + "*" * i)
`,
    hints: [
      "A string can be multiplied: `\"*\" * 3` is `***`.",
      "How many spaces and how many stars does row `i` have?",
    ],
    explain: [
      "For drawings, find a formula for each row `i`: spaces `n - i`, stars `i`. Together always `n` characters.",
      "Without string multiplication you would need two inner loops with `end=\"\"`.",
    ],
    tests: [
      { name: "example", stdin: "4\n", stdout: "   *\n  **\n ***\n****" },
      { name: "one", stdin: "1\n", stdout: "*" },
      { name: "two", stdin: "2\n", stdout: " *\n**" },
    ] },
  { id: "lab1-6", title: "The largest increase", lvl: 2, lesson: "l05", src: "Lab 1 · problem 6", doc: "lab1", p: 1,
    task: [
      "The first line contains `n` (`n >= 2`). The next `n` lines contain the exchange rate on day 1, day 2, ..., day `n`, one real number each.",
      "Find the largest increase from one day to the next. Print the increase with 2 decimals, then the two days, separated by spaces. If the rate never increased, print `no increase`. The largest increase appears only once.",
      "For the example print `0.23 3 4`. Use no list.",
    ],
    stdin: "6\n4.25\n4.05\n4.25\n4.48\n4.30\n4.40\n",
    starter: String.raw`n = int(input())
previous = float(input())
# your code
`,
    solution: String.raw`n = int(input())
previous = float(input())
best = 0
day = 0
for i in range(2, n + 1):
    x = float(input())
    if x - previous > best:
        best = x - previous
        day = i
    previous = x
if day == 0:
    print("no increase")
else:
    print(f"{best:.2f} {day - 1} {day}")
`,
    hints: [
      "You only need today's value and yesterday's value.",
      "At the end of each round today becomes yesterday: `previous = x`.",
      "Remember the day together with the best increase.",
    ],
    explain: [
      "`best` starts from 0, so only real increases are accepted, and `day` stays 0 if there is none.",
      "Real numbers are not exact: 4.48 - 4.25 is printed as 0.23 only because of the format `.2f`.",
      "If all the rates are on one line, use `rates = input().split()` and go through that list.",
    ],
    tests: [
      { name: "example", stdin: "6\n4.25\n4.05\n4.25\n4.48\n4.30\n4.40\n", stdout: "0.23 3 4" },
      { name: "only decreases", stdin: "3\n5\n4.5\n4\n", stdout: "no increase" },
      { name: "at the start", stdin: "3\n4.10\n4.95\n5.00\n", stdout: "0.85 1 2" },
      { name: "at the end", stdin: "4\n5\n5\n5\n5.5\n", stdout: "0.50 3 4" },
    ] },
  { id: "lab2-4", title: "Multiples of 5 outside an interval", lvl: 1, lesson: "l05", src: "Lab 2 · problem 4", doc: "lab2", p: 1,
    task: [
      "Two natural numbers `a <= b`, with at most two digits, are on one line.",
      "Print all the positive numbers with at most two digits that are divisible by 5 and are **not** in the interval `[a, b]`: on the first line in increasing order, on the second line in decreasing order.",
      "For `22 81`: `5 10 15 20 85 90 95`, then `95 90 85 20 15 10 5`.",
    ],
    stdin: "22 81\n",
    starter: String.raw`a, b = input().split()
a, b = int(a), int(b)
# your code
`,
    solution: String.raw`a, b = input().split()
a, b = int(a), int(b)
for x in range(5, 100, 5):
    if x < a or x > b:
        print(x, end=" ")
print()
for x in range(95, 0, -5):
    if x < a or x > b:
        print(x, end=" ")
print()
`,
    hints: [
      "`range` can walk with step 5, and also backwards with step -5.",
      "\"Not in the interval\" means smaller than `a` or larger than `b`.",
    ],
    explain: [
      "With the step in `range` there is no need to test divisibility.",
      "The condition can also be written `not (a <= x <= b)`. Turning it around changes `and` into `or`.",
      "Backwards, the stop value is 0, because 0 itself must not be printed.",
    ],
    tests: [
      { name: "example", stdin: "22 81\n", stdout: "5 10 15 20 85 90 95\n95 90 85 20 15 10 5" },
      { name: "limits are excluded", stdin: "10 90\n", stdout: "5 95\n95 5" },
      { name: "one left", stdin: "6 99\n", stdout: "5\n5" },
      { name: "small interval", stdin: "1 80\n", stdout: "85 90 95\n95 90 85" },
    ] },
  { id: "lab2-5", title: "Pyramid of numbers", lvl: 1, lesson: "l05", src: "Lab 2 · problem 5", doc: "lab2", p: 1,
    task: [
      "Read `n` (`n >= 1`). Print `n` rows. Row `i` contains the numbers from 1 to `i`, separated by spaces.",
    ],
    stdin: "4\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
for i in range(1, n + 1):
    for j in range(1, i + 1):
        print(j, end=" ")
    print()
`,
    hints: [
      "A loop for the rows, and inside it a loop for the numbers of one row.",
      "The `print()` that ends a row belongs to the outer loop.",
    ],
    explain: [
      "For each `i` the inner loop runs `i` times, so in total 1 + 2 + ... + n numbers are printed.",
    ],
    tests: [
      { name: "example", stdin: "4\n", stdout: "1\n1 2\n1 2 3\n1 2 3 4" },
      { name: "one", stdin: "1\n", stdout: "1" },
      { name: "two", stdin: "2\n", stdout: "1\n1 2" },
    ] },
  { id: "lab2-6", title: "Smallest and largest number from the digits", lvl: 3, lesson: "l05", src: "Lab 2 · problem 6", doc: "lab2", p: 1,
    task: [
      "Read a natural number `n >= 1`. Using all of its digits, print the smallest number that can be formed on the first line, and the largest on the second line, in this form:",
      "- `min: 123388`",
      "- `max: 883321`",
      "A number may not start with 0: for `1020` the smallest is `1002`. Try it without strings and lists.",
    ],
    stdin: "812383\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())

largest = 0
for d in range(9, -1, -1):
    aux = n
    while aux > 0:
        if aux % 10 == d:
            largest = largest * 10 + d
        aux //= 10

zeros = 0
aux = n
while aux > 0:
    if aux % 10 == 0:
        zeros += 1
    aux //= 10

smallest = 0
for d in range(1, 10):
    aux = n
    while aux > 0:
        if aux % 10 == d:
            if smallest == 0:
                smallest = d * 10 ** zeros
            else:
                smallest = smallest * 10 + d
        aux //= 10

print("min:", smallest)
print("max:", largest)
`,
    hints: [
      "For the largest number, write the digits in the order 9, 8, ..., 0.",
      "For each digit `d`, go through all the digits of `n` and use those equal to `d`.",
      "For the smallest number: the smallest digit that is not 0, then all the zeros, then the others in increasing order.",
    ],
    explain: [
      "For each digit from 9 to 0 the program walks through `n` once, so there are 10 walks. The order of the digits comes from the outer loop.",
      "In the smallest number the first digit is followed directly by all the zeros: `d * 10 ** zeros` writes both at once.",
      "With strings: `digits = sorted(str(n))` puts the digits in order, and then you move the first nonzero digit to the front.",
    ],
    tests: [
      { name: "example", stdin: "812383\n", stdout: "min: 123388\nmax: 883321" },
      { name: "zeros", stdin: "1020\n", stdout: "min: 1002\nmax: 2100" },
      { name: "one digit", stdin: "7\n", stdout: "min: 7\nmax: 7" },
      { name: "only one nonzero digit", stdin: "500\n", stdout: "min: 500\nmax: 500" },
      { name: "repeated digits", stdin: "90909\n", stdout: "min: 90099\nmax: 99900" },
    ] },
  { id: "lab2-7", title: "The minimum and how often it appears", lvl: 2, lesson: "l05", src: "Lab 2 · problem 7", doc: "lab2", p: 1,
    task: [
      "The first line contains `n` (`n >= 1`). The next `n` lines contain one integer each. Print the smallest value and how many times it appears, separated by a space. Read the numbers only once and use no list.",
    ],
    stdin: "6\n4\n-3\n7\n-3\n0\n-3\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
smallest = int(input())
count = 1
for i in range(n - 1):
    x = int(input())
    if x < smallest:
        smallest = x
        count = 1
    elif x == smallest:
        count += 1
print(smallest, count)
`,
    hints: [
      "Start with the first number: it is the smallest so far and it appeared once.",
      "A smaller number starts the counting again. An equal one adds 1.",
    ],
    explain: [
      "This is the pattern \"reset when better, count when equal\". It finds the value and its count in a single pass, O(n).",
      "Starting from 0 instead of the first value would be wrong when all the numbers are positive.",
    ],
    tests: [
      { name: "example", stdin: "6\n4\n-3\n7\n-3\n0\n-3\n", stdout: "-3 3" },
      { name: "one number", stdin: "1\n5\n", stdout: "5 1" },
      { name: "all positive", stdin: "3\n8\n6\n9\n", stdout: "6 1" },
      { name: "all equal", stdin: "4\n2\n2\n2\n2\n", stdout: "2 4" },
    ] },
  { id: "lab2-8", title: "The two largest distinct values", lvl: 3, lesson: "l05", src: "Lab 2 · problem 8", doc: "lab2", p: 1,
    task: [
      "The first line contains `n` (`n >= 1`), the next `n` lines contain one natural number each.",
      "Print the two largest **different** values, the larger one first, separated by a space. If all the values are equal, print `no two distinct values`. Read the numbers only once and use no list.",
    ],
    stdin: "5\n9\n7\n9\n3\n7\n",
    starter: String.raw`n = int(input())
first = second = -1     # smaller than any natural number
# your code
`,
    solution: String.raw`n = int(input())
first = second = -1
for i in range(n):
    x = int(input())
    if x > first:
        second = first
        first = x
    elif second < x < first:
        second = x
if second == -1:
    print("no two distinct values")
else:
    print(first, second)
`,
    hints: [
      "When a new largest value appears, what happens to the old one?",
      "A value equal to the largest must not become the second one.",
    ],
    explain: [
      "A new largest value pushes the old one into second place. A value between the two replaces only the second.",
      "Values equal to `first` or to `second` fail both tests, so duplicates are ignored.",
      "The start value -1 is safe because natural numbers are at least 0. For any integers use `None` as \"no value yet\".",
    ],
    tests: [
      { name: "example", stdin: "5\n9\n7\n9\n3\n7\n", stdout: "9 7" },
      { name: "increasing", stdin: "4\n1\n2\n3\n4\n", stdout: "4 3" },
      { name: "all equal", stdin: "3\n5\n5\n5\n", stdout: "no two distinct values" },
      { name: "one number", stdin: "1\n8\n", stdout: "no two distinct values" },
      { name: "with zero", stdin: "2\n0\n6\n", stdout: "6 0" },
    ] },
  { id: "lab2-10", title: "When is everybody here?", lvl: 2, lesson: "l05", src: "Lab 2 · problem 10", doc: "lab2", p: 1,
    task: [
      "The first line contains the number of students `n` (`n >= 1`). Each of the next `n` lines contains two natural numbers `a b` with `a < b`: that student is at the faculty from `a` to `b`.",
      "Print the interval in which **all** the students are present, as two numbers separated by a space. If there is no such interval of positive length, print `none`.",
    ],
    stdin: "3\n8 14\n10 16\n9 12\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
left, right = input().split()
left, right = int(left), int(right)
for i in range(n - 1):
    a, b = input().split()
    a, b = int(a), int(b)
    if a > left:
        left = a
    if b < right:
        right = b
if left < right:
    print(left, right)
else:
    print("none")
`,
    hints: [
      "Everybody is present only after the **last** one has arrived.",
      "And only until the **first** one leaves.",
    ],
    explain: [
      "The common interval goes from the largest `a` to the smallest `b`. If the start is not smaller than the end, there is no common time.",
      "This intersection of intervals returns in the Greedy problems.",
    ],
    tests: [
      { name: "example", stdin: "3\n8 14\n10 16\n9 12\n", stdout: "10 12" },
      { name: "one student", stdin: "1\n8 10\n", stdout: "8 10" },
      { name: "nothing in common", stdin: "2\n8 10\n12 14\n", stdout: "none" },
      { name: "they only touch", stdin: "2\n8 10\n10 12\n", stdout: "none" },
      { name: "one inside the other", stdin: "2\n8 20\n10 12\n", stdout: "10 12" },
    ] },
  { id: "lab2-11", title: "Ridge vector", lvl: 3, lesson: "l05", src: "Lab 2 · problem 11", doc: "lab2", p: 2,
    task: [
      "A list of integers is on one line, at least one number. It is a **ridge** if there is a position `p` so that the values never decrease up to `p` and never increase after `p`.",
      "Print `ridge` or `not a ridge`. The starter reads the list `v`: `v[0]` is the first element and `len(v)` is the number of elements.",
    ],
    stdin: "1 3 3 7 5 2\n",
    starter: String.raw`v = [int(x) for x in input().split()]
n = len(v)
# your code
`,
    solution: String.raw`v = [int(x) for x in input().split()]
n = len(v)
i = 0
while i < n - 1 and v[i] <= v[i + 1]:
    i += 1
while i < n - 1 and v[i] >= v[i + 1]:
    i += 1
if i == n - 1:
    print("ridge")
else:
    print("not a ridge")
`,
    hints: [
      "Climb: while the next element is not smaller, move forward.",
      "From that place descend: while the next element is not larger, move forward.",
      "Where are you at the end if the list is a ridge?",
    ],
    explain: [
      "The first loop stops at the top. The second loop starts there and goes down. If something remains, the list goes up again, so it is not a ridge.",
      "The test `i < n - 1` must come first. Thanks to short circuit, `v[i + 1]` is then never read outside the list.",
      "A list that only goes up, or only goes down, is also a ridge: the top is at one end.",
    ],
    tests: [
      { name: "example", stdin: "1 3 3 7 5 2\n", stdout: "ridge" },
      { name: "goes up again", stdin: "1 5 2 6\n", stdout: "not a ridge" },
      { name: "only up", stdin: "1 2 3\n", stdout: "ridge" },
      { name: "only down", stdin: "9 4 1\n", stdout: "ridge" },
      { name: "one element", stdin: "5\n", stdout: "ridge" },
      { name: "starts with a valley", stdin: "5 1 5\n", stdout: "not a ridge" },
    ] },
  { id: "lab2-14", title: "How many divisors?", lvl: 2, lesson: "l05", src: "Lab 2 · problem 14 (pbinfo 18)", doc: "lab2", p: 2,
    task: [
      "Read a natural number `n >= 1` and print how many divisors it has. The program must be fast for `n` up to 1000000000000.",
    ],
    stdin: "36\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
count = 0
d = 1
while d * d <= n:
    if n % d == 0:
        if d * d == n:
            count += 1
        else:
            count += 2
    d += 1
print(count)
`,
    hints: [
      "Divisors come in pairs: for 36 the divisor 4 goes together with 9.",
      "One number of each pair is at most the square root of `n`.",
      "What happens with the pair 6 and 6?",
    ],
    explain: [
      "Testing only `d` with `d * d <= n` takes about the square root of `n` steps: a million for 1000000000000.",
      "For a perfect square the root is paired with itself, so it is counted once.",
      "On pbinfo the same problem reads from `nrdiv.in` and writes to `nrdiv.out`. Files come in a later lesson.",
    ],
    tests: [
      { name: "square", stdin: "36\n", stdout: "9" },
      { name: "one", stdin: "1\n", stdout: "1" },
      { name: "prime", stdin: "97\n", stdout: "2" },
      { name: "example", stdin: "12\n", stdout: "6" },
      { name: "large", stdin: "1000000000000\n", stdout: "169" },
    ] },
  { id: "lab2-15", title: "The number with the most divisors", lvl: 3, lesson: "l05", src: "Lab 2 · problem 15 (pbinfo 245)", doc: "lab2", p: 2,
    task: [
      "Read `n` (`1 <= n <= 3000`). Print the number from 1 to `n` that has the most divisors. If there are several, print the smallest of them.",
    ],
    stdin: "20\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
best = 0
answer = 0
for x in range(1, n + 1):
    count = 0
    d = 1
    while d * d <= x:
        if x % d == 0:
            count += 1 if d * d == x else 2
        d += 1
    if count > best:
        best = count
        answer = x
print(answer)
`,
    hints: [
      "Use the program that counts divisors for every number from 1 to `n`.",
      "With `>` or with `>=`: which one keeps the smallest number?",
    ],
    explain: [
      "The numbers are tried in increasing order, and `count > best` accepts only a strictly better one, so the first of the best ones remains.",
      "For a very large `n` use a list: for every `d`, add 1 to all the multiples of `d`. It takes about n * log n steps.",
    ],
    tests: [
      { name: "example", stdin: "20\n", stdout: "12" },
      { name: "one", stdin: "1\n", stdout: "1" },
      { name: "three", stdin: "3\n", stdout: "2" },
      { name: "hundred", stdin: "100\n", stdout: "60" },
      { name: "thousand", stdin: "1000\n", stdout: "840" },
    ] },
  { id: "lab2-16", title: "Exactly three divisors", lvl: 2, lesson: "l05", src: "Lab 2 · problem 16 (LeetCode 1952)", doc: "lab2", p: 2,
    task: [
      "Read a natural number `n >= 1`. Print `yes` if it has exactly three divisors, otherwise `no`.",
    ],
    stdin: "49\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
count = 0
d = 1
while d * d <= n:
    if n % d == 0:
        count += 1 if d * d == n else 2
    d += 1
print("yes" if count == 3 else "no")
`,
    hints: [
      "The simplest way: count the divisors and compare with 3.",
      "Which numbers have an odd number of divisors?",
    ],
    explain: [
      "An odd number of divisors means that `n` is a perfect square. With exactly three, 1, p and p * p, the root `p` must be prime. So the answer is `yes` for 4, 9, 25, 49, 121, ...",
      "The official solution checks this: it finds the square root and tests if it is prime.",
    ],
    tests: [
      { name: "square of a prime", stdin: "49\n", stdout: "yes" },
      { name: "square, but not of a prime", stdin: "16\n", stdout: "no" },
      { name: "prime", stdin: "7\n", stdout: "no" },
      { name: "four", stdin: "4\n", stdout: "yes" },
      { name: "one", stdin: "1\n", stdout: "no" },
    ] },
  { id: "lab2-17", title: "How many common divisors?", lvl: 2, lesson: "l05", src: "Lab 2 · problem 17 (LeetCode 2427)", doc: "lab2", p: 2,
    task: [
      "Two natural numbers `a` and `b`, at least 1, are on one line. Print how many numbers divide both of them.",
    ],
    stdin: "12 18\n",
    starter: String.raw`a, b = input().split()
a, b = int(a), int(b)
# your code
`,
    solution: String.raw`a, b = input().split()
a, b = int(a), int(b)
while b != 0:
    a, b = b, a % b
count = 0
for d in range(1, a + 1):
    if a % d == 0:
        count += 1
print(count)
`,
    hints: [
      "Simple way: try every `d` up to the smaller number.",
      "Faster: the common divisors of `a` and `b` are exactly the divisors of their greatest common divisor.",
    ],
    explain: [
      "For 12 and 18 the greatest common divisor is 6, with the divisors 1, 2, 3, 6. So the answer is 4.",
      "After Euclid's algorithm `a` holds the greatest common divisor. For large values count its divisors only up to the square root.",
    ],
    tests: [
      { name: "example", stdin: "12 18\n", stdout: "4" },
      { name: "nothing in common but 1", stdin: "7 9\n", stdout: "1" },
      { name: "equal", stdin: "12 12\n", stdout: "6" },
      { name: "one divides the other", stdin: "25 100\n", stdout: "3" },
    ] },
  { id: "lab2-19", title: "Numbers with different digits", lvl: 3, lesson: "l05", src: "Lab 2 · problem 19 (LeetCode 357)", doc: "lab2", p: 2,
    task: [
      "Read `n` (`0 <= n <= 12`). Print how many natural numbers `x`, with `0 <= x < 10**n`, have all their digits different.",
      "For `n = 2` print `91`: all the numbers from 0 to 99 except 11, 22, ..., 99.",
    ],
    stdin: "2\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
total = 1
product = 9
for length in range(1, n + 1):
    total += product
    product *= 10 - length
print(total)
`,
    hints: [
      "Count separately the numbers with 1 digit, with 2 digits, and so on.",
      "The first digit cannot be 0: 9 choices. The second can be 0 but not the first digit: 9 choices again. Then 8, 7, ...",
      "Count the number 0 separately.",
    ],
    explain: [
      "There are 9 numbers with one digit (without 0), 9 * 9 = 81 with two different digits, 9 * 9 * 8 = 648 with three, and so on.",
      "`total` starts from 1 because of the number 0.",
      "For more than 10 digits it is impossible to have all of them different. The formula handles this by itself: at length 10 the product is multiplied by 0.",
    ],
    tests: [
      { name: "example", stdin: "2\n", stdout: "91" },
      { name: "only zero", stdin: "0\n", stdout: "1" },
      { name: "one digit", stdin: "1\n", stdout: "10" },
      { name: "three digits", stdin: "3\n", stdout: "739" },
      { name: "more than ten", stdin: "12\n", stdout: "8877691" },
    ] },
  { id: "n06-1", title: "First, last and middle", lvl: 1, lesson: "l06",
    task: [
      "Read a word `s` with at least 2 characters. Print three lines: its first character, its last character, and the word without its first and last characters.",
      "For a word with 2 characters the third line is empty.",
    ],
    stdin: "python\n",
    starter: String.raw`s = input()
# your code
`,
    solution: String.raw`s = input()
print(s[0])
print(s[-1])
print(s[1:-1])
`,
    hints: [
      "Position -1 is the last character.",
      "A slice `s[a:b]` stops before `b`.",
    ],
    explain: [
      "`s[1:-1]` begins at the second character and stops before the last one. For a word with 2 characters it is the empty string, not an error.",
    ],
    tests: [
      { name: "example", stdin: "python\n", stdout: "p\nn\nytho" },
      { name: "three", stdin: "abc\n", stdout: "a\nc\nb" },
      { name: "two", stdin: "ab\n", stdout: "a\nb\n" },
    ] },
  { id: "n06-2", title: "Delete and replace a character", lvl: 2, lesson: "l06", src: "Lecture 3 · building a new string", doc: "c3", p: 4,
    task: [
      "Read three lines: a word `s`, a valid position `p` (from 0 to `len(s) - 1`) and a character `c`.",
      "Print `s` with the character at position `p` replaced by `c`, and on the next line `s` without the character at position `p`.",
      "For the example print `progradare` and `prograare`.",
    ],
    stdin: "programare\n6\nd\n",
    starter: String.raw`s = input()
p = int(input())
c = input()
# your code
`,
    solution: String.raw`s = input()
p = int(input())
c = input()
print(s[:p] + c + s[p+1:])
print(s[:p] + s[p+1:])
`,
    hints: [
      "`s[p] = c` is an error, because strings are immutable.",
      "Use the piece before `p` and the piece after `p`.",
    ],
    explain: [
      "`s[:p]` has the characters before position `p`, `s[p+1:]` those after it. The character at `p` is in neither of them.",
      "`s.replace(s[p], c)` would be wrong: it changes every character equal to `s[p]`.",
    ],
    tests: [
      { name: "example", stdin: "programare\n6\nd\n", stdout: "progradare\nprograare" },
      { name: "first", stdin: "cat\n0\nb\n", stdout: "bat\nat" },
      { name: "last", stdin: "cat\n2\nr\n", stdout: "car\nca" },
      { name: "letter that repeats", stdin: "aaaa\n1\nb\n", stdout: "abaa\naaa" },
    ] },
  { id: "n06-3", title: "Palindrome phrase", lvl: 2, lesson: "l06",
    task: [
      "Read a line of text. Print `True` if it reads the same in both directions when you ignore everything that is not a letter or a digit and ignore the difference between uppercase and lowercase. Otherwise print `False`.",
    ],
    stdin: "A man, a plan, a canal: Panama!\n",
    starter: String.raw`s = input()
# your code
`,
    solution: String.raw`s = input()
clean = ""
for c in s.lower():
    if c.isalnum():
        clean += c
print(clean == clean[::-1])
`,
    hints: [
      "First build a clean string with only the characters that matter, in lowercase.",
      "`c.isalnum()` says if `c` is a letter or a digit.",
      "The reversed string is `clean[::-1]`.",
    ],
    explain: [
      "Solve the problem in two steps: clean the text, then make the simple test.",
      "Instead of reversing, you can compare `clean[i]` with `clean[-1 - i]` for the first half.",
    ],
    tests: [
      { name: "famous phrase", stdin: "A man, a plan, a canal: Panama!\n", stdout: "True" },
      { name: "spaces", stdin: "Never odd or even\n", stdout: "True" },
      { name: "not one", stdin: "Python\n", stdout: "False" },
      { name: "digits", stdin: "1 2 3 2 1\n", stdout: "True" },
    ] },
  { id: "n06-4", title: "Rotate a word", lvl: 2, lesson: "l06",
    task: [
      "A word `s` and a natural number `k` are on one line. Move the first `k` characters of the word to its end and print the result. `k` may be larger than the length of the word: then moving continues in a circle.",
      "For `python 2` print `thonpy`.",
    ],
    stdin: "python 2\n",
    starter: String.raw`s, k = input().split()
k = int(k)
# your code
`,
    solution: String.raw`s, k = input().split()
k = int(k)
k %= len(s)
print(s[k:] + s[:k])
`,
    hints: [
      "Cut the word in two pieces at position `k` and glue them in the other order.",
      "After `len(s)` moves the word is the same as at the beginning.",
    ],
    explain: [
      "`k %= len(s)` removes the complete circles. After that one cut is enough.",
      "Moving one character `k` times also works, but it copies the whole string at every step.",
    ],
    tests: [
      { name: "example", stdin: "python 2\n", stdout: "thonpy" },
      { name: "no move", stdin: "abc 0\n", stdout: "abc" },
      { name: "full circle", stdin: "abc 3\n", stdout: "abc" },
      { name: "more than the length", stdin: "abc 7\n", stdout: "bca" },
    ] },
  { id: "lab3-2", title: "Peel the word", lvl: 1, lesson: "l06", src: "Lab 3 · problem 2", doc: "lab3", p: 1,
    task: [
      "Read a word `s` of at most 10 characters. Print the word, then the word without its first and last letters, and so on, as long as something is left. Each one is on its own line, **centered on 10 characters** with `center(10)`.",
      "For `algoritm` the lines contain `algoritm`, `lgorit`, `gori`, `or`.",
    ],
    stdin: "algoritm\n",
    starter: String.raw`s = input()
# your code
`,
    solution: String.raw`s = input()
while s != "":
    print(s.center(10))
    s = s[1:-1]
`,
    hints: [
      "`s[1:-1]` cuts both ends.",
      "What is `\"r\"[1:-1]`? When must the loop stop?",
    ],
    explain: [
      "For a word with one character `s[1:-1]` is the empty string, so the loop also stops for an odd length.",
      "The notebook of the lab shows `ori` and `r` in its example, which is wrong for `algoritm`. The PDF is right.",
      "The official solution uses `while len(t) >= 2` and forgets the middle letter of words with an odd length.",
    ],
    tests: [
      { name: "example", stdin: "algoritm\n", stdout: " algoritm\n  lgorit\n   gori\n    or" },
      { name: "odd length", stdin: "abc\n", stdout: "   abc\n    b" },
      { name: "one letter", stdin: "x\n", stdout: "    x" },
      { name: "ten letters", stdin: "programare\n", stdout: "programare\n rogramar\n  ograma\n   gram\n    ra" },
    ] },
  { id: "lab3-11", title: "Longest palindrome at the two ends", lvl: 3, lesson: "l06", src: "Lab 3 · problem 11 (pbinfo 4482)", doc: "lab3", p: 2,
    task: [
      "Read a word. Print, separated by a space, its longest prefix that is a palindrome and its longest suffix that is a palindrome.",
      "A **prefix** is a piece from the beginning of the word, a **suffix** is a piece from its end. A single letter is a palindrome, and the whole word counts as a prefix and as a suffix.",
      "For `abacdd` print `aba dd`.",
    ],
    stdin: "abacdd\n",
    starter: String.raw`s = input()
# your code
`,
    solution: String.raw`s = input()
n = len(s)
prefix = ""
for k in range(1, n + 1):
    piece = s[:k]
    if piece == piece[::-1]:
        prefix = piece
suffix = ""
for k in range(1, n + 1):
    piece = s[n-k:]
    if piece == piece[::-1]:
        suffix = piece
print(prefix, suffix)
`,
    hints: [
      "The prefix with `k` letters is `s[:k]`, the suffix with `k` letters is `s[n-k:]`.",
      "Try all the lengths and keep the longest one that works.",
    ],
    explain: [
      "The lengths grow, so the last palindrome found is the longest.",
      "If you start from the longest length you can stop at the first success with `break`.",
      "`s[-k:]` works for the suffix as well, because `k` is at least 1.",
      "Each test costs O(n), so the program is O(n²).",
    ],
    tests: [
      { name: "example", stdin: "abacdd\n", stdout: "aba dd" },
      { name: "whole word", stdin: "level\n", stdout: "level level" },
      { name: "only single letters", stdin: "abc\n", stdout: "a c" },
      { name: "one letter", stdin: "z\n", stdout: "z z" },
      { name: "overlapping", stdin: "aabaa\n", stdout: "aabaa aabaa" },
    ] },
  { id: "s2-5", title: "Made of a repeated piece", lvl: 3, lesson: "l06", src: "Seminar 2 · solved problem 5", doc: "s2", p: 4,
    task: [
      "Read a non-empty string `s` without spaces. Find the **shortest** string `t`, different from `s`, so that `s` is `t` repeated `k` times. Print `t` and `k`, separated by a space. If there is no such string, print `impossible`.",
      "For `abababab` print `ab 4`.",
    ],
    stdin: "abababab\n",
    starter: String.raw`s = input()
n = len(s)
# your code
`,
    solution: String.raw`s = input()
n = len(s)
for d in range(1, n // 2 + 1):
    if n % d == 0 and s[:d] * (n // d) == s:
        print(s[:d], n // d)
        break
else:
    print("impossible")
`,
    hints: [
      "`t` must be the beginning of `s`. Only its length is unknown.",
      "The length of `t` must divide the length of `s`.",
      "String multiplication does the check: `t * k == s`.",
    ],
    explain: [
      "Lengths are tried from small to large, so the first success is the shortest piece. For the longest one use `range(n // 2, 0, -1)`.",
      "The `else` belongs to `for` and runs when there was no `break`.",
      "A shorter yes/no test: `s in (s + s)[1:-1]`.",
    ],
    tests: [
      { name: "example", stdin: "abababab\n", stdout: "ab 4" },
      { name: "two times", stdin: "abcabc\n", stdout: "abc 2" },
      { name: "one letter repeated", stdin: "aaaa\n", stdout: "a 4" },
      { name: "impossible", stdin: "abcab\n", stdout: "impossible" },
      { name: "one letter", stdin: "a\n", stdout: "impossible" },
    ] },
  { id: "s2-1", title: "All positions of a piece of text", lvl: 2, lesson: "l07", src: "Seminar 2 · solved problem 1", doc: "s2", p: 1,
    task: [
      "Read two lines: a string `s` and a non-empty string `t`.",
      "Print on the first line the positions where `t` starts in `s` without overlapping (after a match, continue after its end). Print on the second line all the positions, overlapping ones included. Separate positions by spaces.",
      "If `t` does not appear in `s`, print only `not found`.",
    ],
    stdin: "ababababa\naba\n",
    starter: String.raw`s = input()
t = input()
# your code
`,
    solution: String.raw`s = input()
t = input()
if t not in s:
    print("not found")
else:
    p = s.find(t)
    while p != -1:
        print(p, end=" ")
        p = s.find(t, p + len(t))
    print()
    p = s.find(t)
    while p != -1:
        print(p, end=" ")
        p = s.find(t, p + 1)
    print()
`,
    hints: [
      "`s.find(t, start)` gives the first position from `start` on, or -1.",
      "The two versions differ only in the place where the search continues.",
    ],
    explain: [
      "After a match at `p`, the next search starts at `p + len(t)` or at `p + 1`.",
      "`s.count(t)` gives the number of matches without overlapping, but not their positions.",
    ],
    tests: [
      { name: "overlapping", stdin: "ababababa\naba\n", stdout: "0 4\n0 2 4 6" },
      { name: "from the seminar", stdin: "abccabcababcc\nabc\n", stdout: "0 4 9\n0 4 9" },
      { name: "not found", stdin: "abc\nxyz\n", stdout: "not found" },
      { name: "one letter", stdin: "banana\na\n", stdout: "1 3 5\n1 3 5" },
    ] },
  { id: "s2-2", title: "Rhymes", lvl: 2, lesson: "l07", src: "Seminar 2 · solved problem 2", doc: "s2", p: 1,
    task: [
      "Two words are `p`-rhymes if their last `p` characters are the same.",
      "Read: a word `w`, a number `p` (`p >= 1`), a number `n`, then `n` words, each on its own line. Print the words that are `p`-rhymes of `w`, in the order read, on one line, separated by spaces. If there are none, print `none`.",
    ],
    stdin: "reading\n3\n3\nwriting\ntests\nprogramming\n",
    starter: String.raw`w = input()
p = int(input())
n = int(input())
# your code
`,
    solution: String.raw`w = input()
p = int(input())
n = int(input())
rhyme = w[-p:]
result = ""
for i in range(n):
    word = input()
    if word.endswith(rhyme):
        result += word + " "
if result == "":
    print("none")
else:
    print(result.strip())
`,
    hints: [
      "The last `p` characters are `w[-p:]`. Compute them once, before the loop.",
      "`word.endswith(text)` tests the end of a word.",
    ],
    explain: [
      "The string `result` collects the words, and `strip()` removes the last space.",
      "`word[-p:] == rhyme` works too.",
    ],
    tests: [
      { name: "example", stdin: "reading\n3\n3\nwriting\ntests\nprogramming\n", stdout: "writing programming" },
      { name: "none", stdin: "reading\n3\n2\ncat\ndog\n", stdout: "none" },
      { name: "one letter", stdin: "cat\n1\n3\ndot\nhat\ncar\n", stdout: "dot hat" },
      { name: "word shorter than p", stdin: "reading\n4\n2\nit\nleading\n", stdout: "leading" },
    ] },
  { id: "s2-3", title: "The longest words", lvl: 2, lesson: "l07", src: "Seminar 2 · solved problem 3", doc: "s2", p: 2,
    task: [
      "Read a sentence. Words are separated by spaces and by the punctuation marks `,` `.` `:` `;` `?` `!`. There is at least one word.",
      "Print the different words of maximum length, one per line, in the order in which they first appear.",
    ],
    stdin: "Anna has plums and green pears, but buys more plums than pears!\n",
    starter: String.raw`text = input()
# your code
`,
    solution: String.raw`text = input()
for mark in ",.:;?!":
    text = text.replace(mark, " ")
best = []
for word in text.split():
    if best == [] or len(word) > len(best[0]):
        best = [word]
    elif len(word) == len(best[0]) and word not in best:
        best.append(word)
for word in best:
    print(word)
`,
    hints: [
      "Replace every punctuation mark with a space, then use `split()`.",
      "A longer word starts the result again. A word of the same length is added if it is new.",
    ],
    explain: [
      "The list `best` always holds the different words of the largest length seen so far. `best = [word]` starts again, `append` adds at the end.",
      "The seminar keeps the result in a string and searches for `\" \" + word + \" \"`, so that a word is not found inside another one. With a list this problem does not exist.",
    ],
    tests: [
      { name: "example", stdin: "Anna has plums and green pears, but buys more plums than pears!\n", stdout: "plums\ngreen\npears" },
      { name: "one word", stdin: "Hello!\n", stdout: "Hello" },
      { name: "a longer one at the end", stdin: "one two three, eleven\n", stdout: "eleven" },
      { name: "no space after the comma", stdin: "red,blue;pink\n", stdout: "blue\npink" },
    ] },
  { id: "s2-4", title: "Title style", lvl: 3, lesson: "l07", src: "Seminar 2 · solved problem 4", doc: "s2", p: 3,
    task: [
      "Read a title, at least one word, words separated by single spaces. A word may end with one of the marks `, . : ; ? !`. Rewrite it by these rules:",
      "- the first and the last word start with a capital letter",
      "- words with at least 5 letters start with a capital letter",
      "- words with at most 4 letters start with a capital letter, unless they are one of: a an by on in at to for ago the past over into onto",
      "- all the other letters are lowercase",
      "The mark at the end does not count for the length. Print the new title. For the example: `By My Side, at the Seaside`.",
    ],
    stdin: "by my SIDE, at The SeaSide\n",
    starter: String.raw`exceptions = "a an by on in at to for ago the past over into onto".split()
words = input().lower().split()
# your code
print(" ".join(words))
`,
    solution: String.raw`exceptions = "a an by on in at to for ago the past over into onto".split()
words = input().lower().split()
last = len(words) - 1
for i in range(len(words)):
    clean = words[i].strip(",.:;?!")
    if i == 0 or i == last or len(clean) >= 5 or clean not in exceptions:
        words[i] = words[i].capitalize()
print(" ".join(words))
`,
    hints: [
      "First make everything lowercase, then decide for each word if it gets a capital letter.",
      "Go through the positions `i`, because the first and the last word are special.",
      "Remove the mark with `strip(\",.:;?!\")` before you look for the word among the exceptions.",
    ],
    explain: [
      "A word stays small only if it is in the list and is neither first nor last. All the exceptions have at most 4 letters, so the length test is not even needed. It is kept because it appears in the rules.",
      "The seminar changes the string directly with positions of spaces. Splitting into words makes the program shorter.",
      "`title()` cannot be used, because it changes every word.",
    ],
    tests: [
      { name: "example", stdin: "by my SIDE, at The SeaSide\n", stdout: "By My Side, at the Seaside" },
      { name: "last word is an exception", stdin: "where are WE GOING to?\n", stdout: "Where Are We Going To?" },
      { name: "exception inside", stdin: "GOING To California By My Car\n", stdout: "Going to California by My Car" },
      { name: "from the seminar", stdin: "walking over the rainbow\n", stdout: "Walking over the Rainbow" },
      { name: "one word", stdin: "THE\n", stdout: "The" },
    ] },
  { id: "s2-p1", title: "Words as long as w", lvl: 1, lesson: "l07", src: "Seminar 2 · proposed problem 1", doc: "s2", p: 5,
    task: [
      "Read a word `w`, a number `n`, then `n` words, each on its own line. Print the different words that have the same length as `w`, in the order in which they first appear, on one line, separated by spaces. If there are none, print `none`.",
    ],
    stdin: "pear\n4\nplum\ngrapes\nlime\nplum\n",
    starter: String.raw`w = input()
n = int(input())
result = []
# your code
`,
    solution: String.raw`w = input()
n = int(input())
result = []
for i in range(n):
    word = input()
    if len(word) == len(w) and word not in result:
        result.append(word)
if result == []:
    print("none")
else:
    print(" ".join(result))
`,
    hints: [
      "`word not in result` tells if the word is new.",
      "`\" \".join(result)` glues the words of the list.",
    ],
    explain: [
      "Two conditions are needed: the right length, and not yet in the result.",
    ],
    tests: [
      { name: "example", stdin: "pear\n4\nplum\ngrapes\nlime\nplum\n", stdout: "plum lime" },
      { name: "none", stdin: "pear\n2\nfig\nbanana\n", stdout: "none" },
      { name: "w itself", stdin: "fig\n3\nfig\nnut\nfig\n", stdout: "fig nut" },
    ] },
  { id: "s2-p2", title: "Count the different words", lvl: 2, lesson: "l07", src: "Seminar 2 · proposed problem 2", doc: "s2", p: 5,
    task: [
      "Read a sentence. Words are separated by spaces and by the marks `,` `.` `:` `;` `?` `!`. Print the number of different words. `The` and `the` are different words here.",
    ],
    stdin: "Anna has plums and green pears, but buys more plums than pears!\n",
    starter: String.raw`text = input()
# your code
`,
    solution: String.raw`text = input()
for mark in ",.:;?!":
    text = text.replace(mark, " ")
different = []
for word in text.split():
    if word not in different:
        different.append(word)
print(len(different))
`,
    hints: [
      "Clean the punctuation, split, then keep each word once.",
    ],
    explain: [
      "With a set, which keeps each value once, the last part is a single line: `print(len(set(text.split())))`. Sets come in lecture 6.",
      "Searching in a list takes longer for each new word. A set does it in one step, which matters for long texts.",
    ],
    tests: [
      { name: "example", stdin: "Anna has plums and green pears, but buys more plums than pears!\n", stdout: "10" },
      { name: "capital letters matter", stdin: "The cat and the dog\n", stdout: "5" },
      { name: "same word", stdin: "no, no, no!\n", stdout: "1" },
    ] },
  { id: "s2-p3", title: "Lowercase, uppercase, punctuation", lvl: 1, lesson: "l07", src: "Seminar 2 · proposed problem 3", doc: "s2", p: 5,
    task: [
      "Read a sentence. Print on one line, separated by spaces: the number of lowercase letters, the number of uppercase letters, and the number of punctuation marks (`,` `.` `:` `;` `?` `!`).",
    ],
    stdin: "Hello, World! How ARE you?\n",
    starter: String.raw`s = input()
# your code
`,
    solution: String.raw`s = input()
low = up = marks = 0
for c in s:
    if c.islower():
        low += 1
    elif c.isupper():
        up += 1
    elif c in ",.:;?!":
        marks += 1
print(low, up, marks)
`,
    hints: [
      "Go through the characters with `for c in s:`.",
      "`c.islower()`, `c.isupper()`, `c in \",.:;?!\"`.",
    ],
    explain: [
      "Each character belongs to at most one group, so `elif` is right. Spaces and digits belong to none.",
    ],
    tests: [
      { name: "example", stdin: "Hello, World! How ARE you?\n", stdout: "13 6 3" },
      { name: "digits do not count", stdin: "Room 42: OK.\n", stdout: "3 3 2" },
      { name: "only marks", stdin: "?!...\n", stdout: "0 0 5" },
    ] },
  { id: "s2-p4", title: "Caesar cipher in both directions", lvl: 2, lesson: "l07", src: "Seminar 2 · proposed problem 4", doc: "s2", p: 5,
    task: [
      "Read two lines: a sentence and an integer `k` (it may be negative). Print the sentence with every English letter moved `k` places in the alphabet, in a circle. The case is kept, and the other characters do not change.",
      "A positive `k` encrypts, and the same `k` with a minus decrypts.",
    ],
    stdin: "Attack at dawn!\n3\n",
    starter: String.raw`s = input()
k = int(input())
result = ""
# your code
print(result)
`,
    solution: String.raw`s = input()
k = int(input())
result = ""
for c in s:
    if "a" <= c <= "z":
        result += chr((ord(c) - ord("a") + k) % 26 + ord("a"))
    elif "A" <= c <= "Z":
        result += chr((ord(c) - ord("A") + k) % 26 + ord("A"))
    else:
        result += c
print(result)
`,
    hints: [
      "`ord(c) - ord(\"a\")` is the place of a lowercase letter, from 0 to 25.",
      "`% 26` brings the place back into the alphabet, also for negative numbers.",
    ],
    explain: [
      "Letter to number, add `k`, `% 26`, number back to letter.",
      "In Python `-1 % 26` is 25, so moving to the left past `a` gives `z` with no special case. In C this would need a correction.",
    ],
    tests: [
      { name: "encrypt", stdin: "Attack at dawn!\n3\n", stdout: "Dwwdfn dw gdzq!" },
      { name: "decrypt", stdin: "Dwwdfn dw gdzq!\n-3\n", stdout: "Attack at dawn!" },
      { name: "past z", stdin: "xyz XYZ\n3\n", stdout: "abc ABC" },
      { name: "full circle", stdin: "Same text.\n26\n", stdout: "Same text." },
    ] },
  { id: "lab3-1", title: "Four methods", lvl: 1, lesson: "l07", src: "Lab 3 · problem 1", doc: "lab3", p: 1,
    task: [
      "Read a line of text `s`. Print four lines:",
      "- `s` with every `aba` replaced by `#`",
      "- `s` in uppercase",
      "- `True` if `s.isupper()` is true, otherwise `False`",
      "- `s` centered on 20 characters, filled with `*`",
    ],
    stdin: "abaaba\n",
    starter: String.raw`s = input()
# your code
`,
    solution: String.raw`s = input()
print(s.replace("aba", "#"))
print(s.upper())
print(s.isupper())
print(s.center(20, "*"))
`,
    hints: [
      "The methods are `replace`, `upper`, `isupper`, `center`.",
      "`center` has an optional second argument, the character used for filling.",
    ],
    explain: [
      "All four work on the original `s`, because no method changes the string.",
      "`isupper()` ignores digits and marks, but needs at least one letter: `\"123\".isupper()` is `False`.",
    ],
    tests: [
      { name: "example", stdin: "abaaba\n", stdout: "##\nABAABA\nFalse\n*******abaaba*******" },
      { name: "uppercase with a mark", stdin: "ABC!\n", stdout: "ABC!\nABC!\nTrue\n********ABC!********" },
      { name: "no letters", stdin: "12\n", stdout: "12\n12\nFalse\n*********12*********" },
    ] },
  { id: "lab3-3", title: "Find the positions", lvl: 2, lesson: "l07", src: "Lab 3 · problem 3", doc: "lab3", p: 1,
    task: [
      "Read two lines: a string `s` and a non-empty string `t`. Print the positions where `t` starts in `s`, without overlapping, on one line, separated by a comma and a space. If `t` does not appear, print `not found`.",
      "For the example print `0, 4, 9`. Solve it with `find`. Then try it with `index` (see the solution).",
    ],
    stdin: "abccabcababcc\nabc\n",
    starter: String.raw`s = input()
t = input()
# your code
`,
    solution: String.raw`s = input()
t = input()
positions = []
p = s.find(t)
while p != -1:
    positions.append(str(p))
    p = s.find(t, p + len(t))
if positions == []:
    print("not found")
else:
    print(", ".join(positions))
`,
    hints: [
      "Collect the positions as strings in a list, then use `join`.",
      "After a match at `p`, continue from `p + len(t)`.",
    ],
    explain: [
      "`join` accepts only strings, so each position goes through `str`.",
      "With `index` the search ends with an error instead of -1. You must catch it:",
      "    try:",
      "        while True:",
      "            p = s.index(t, start)",
      "            positions.append(str(p))",
      "            start = p + len(t)",
      "    except ValueError:",
      "        pass",
      "Another way is to test `t in s[start:]` before each call of `index`.",
    ],
    tests: [
      { name: "example", stdin: "abccabcababcc\nabc\n", stdout: "0, 4, 9" },
      { name: "not found", stdin: "abc\nd\n", stdout: "not found" },
      { name: "no overlapping", stdin: "aaaaa\naa\n", stdout: "0, 2" },
      { name: "whole string", stdin: "abc\nabc\n", stdout: "0" },
    ] },
  { id: "lab3-4a", title: "Correct the spelling", lvl: 1, lesson: "l07", src: "Lab 3 · problem 4 a", doc: "lab3", p: 1,
    task: [
      "In a sentence the same spelling mistake was made, maybe several times. Read three lines: the sentence, the correct form `s`, the wrong form `t`.",
      "Print the sentence with every `t` replaced by `s`.",
    ],
    stdin: "Problemele cu siruri de caracteger nu sunt ggerle!\nre\nger\n",
    starter: String.raw`sentence = input()
s = input()
t = input()
# your code
`,
    solution: String.raw`sentence = input()
s = input()
t = input()
print(sentence.replace(t, s))
`,
    hints: [
      "Careful with the order: `replace(old, new)`.",
    ],
    explain: [
      "`replace` changes all occurrences, from left to right. The result must be printed or stored, because the original does not change.",
    ],
    tests: [
      { name: "example", stdin: "Problemele cu siruri de caracteger nu sunt ggerle!\nre\nger\n", stdout: "Problemele cu siruri de caractere nu sunt grele!" },
      { name: "no mistake", stdin: "All good.\nthe\nteh\n", stdout: "All good." },
      { name: "three mistakes", stdin: "teh cat and teh dog and teh end\nthe\nteh\n", stdout: "the cat and the dog and the end" },
    ] },
  { id: "lab3-4b", title: "Correct at most p mistakes", lvl: 2, lesson: "l07", src: "Lab 3 · problem 4 b", doc: "lab3", p: 1,
    task: [
      "Read four lines: a sentence, the correct form `s`, the wrong form `t`, a natural number `p`.",
      "Correct only the first `p` mistakes and print the sentence. If there were more than `p` mistakes, print on a second line `the text contains too many mistakes, only p were corrected`, with the value of `p`.",
    ],
    stdin: "teh cat and teh dog and teh end\nthe\nteh\n2\n",
    starter: String.raw`sentence = input()
s = input()
t = input()
p = int(input())
# your code
`,
    solution: String.raw`sentence = input()
s = input()
t = input()
p = int(input())
total = sentence.count(t)
print(sentence.replace(t, s, p))
if total > p:
    print(f"the text contains too many mistakes, only {p} were corrected")
`,
    hints: [
      "`replace` has an optional third argument.",
      "`count` tells how many mistakes there are.",
    ],
    explain: [
      "`count` and `replace` both work without overlapping, so the two numbers agree.",
      "Count in the original sentence. After the correction, the new text could contain `t` again by accident.",
    ],
    tests: [
      { name: "too many", stdin: "teh cat and teh dog and teh end\nthe\nteh\n2\n", stdout: "the cat and the dog and teh end\nthe text contains too many mistakes, only 2 were corrected" },
      { name: "exactly p", stdin: "teh cat and teh dog\nthe\nteh\n2\n", stdout: "the cat and the dog" },
      { name: "fewer than p", stdin: "teh cat\nthe\nteh\n5\n", stdout: "the cat" },
      { name: "p is 0", stdin: "teh cat\nthe\nteh\n0\n", stdout: "teh cat\nthe text contains too many mistakes, only 0 were corrected" },
    ] },
  { id: "lab3-5a", title: "Replace a whole word", lvl: 2, lesson: "l07", src: "Lab 3 · problem 5 a", doc: "lab3", p: 1,
    task: [
      "Read three lines: a sentence, a word `s`, a word `t`. Words in the sentence are separated by one or more spaces.",
      "Print the sentence with every **word** equal to `s` replaced by `t`. Pieces of longer words must not change, and the spaces stay exactly as they were.",
      "For the example print `a cat is on a  other table` (two spaces before `other`).",
    ],
    stdin: "the cat is on the  other table\nthe\na\n",
    starter: String.raw`sentence = input()
s = input()
t = input()
# your code
`,
    solution: String.raw`sentence = input()
s = input()
t = input()
words = sentence.split(" ")
for i in range(len(words)):
    if words[i] == s:
        words[i] = t
print(" ".join(words))
`,
    hints: [
      "`replace` would also change `other`, because it contains `the`.",
      "`split(\" \")` with a space keeps empty strings for double spaces. What does `\" \".join` do with them?",
    ],
    explain: [
      "`split(\" \")` and `\" \".join` are exact opposites, so the spacing is preserved. `split()` would lose the double spaces.",
      "To change an element of a list you need its position, so the loop goes over `range(len(words))`.",
      "The official solution uses a regular expression, a topic of lecture 8.",
    ],
    tests: [
      { name: "example", stdin: "the cat is on the  other table\nthe\na\n", stdout: "a cat is on a  other table" },
      { name: "part of a word", stdin: "cat concat cats\ncat\ndog\n", stdout: "dog concat cats" },
      { name: "two in a row", stdin: "no no no\nno\nyes\n", stdout: "yes yes yes" },
      { name: "not there", stdin: "one two\nthree\nfour\n", stdout: "one two" },
    ] },
  { id: "lab3-5b", title: "Replace a whole word, with punctuation", lvl: 3, lesson: "l07", src: "Lab 3 · problem 5 b", doc: "lab3", p: 1,
    task: [
      "Same as the previous problem, but words are separated by spaces **and** by the marks `,` `.` `:` `;` `?` `!`. Everything that is not a replaced word stays the same.",
      "For the example print `The dog, the other dog; and a concat: dog!`",
    ],
    stdin: "The cat, the other cat; and a concat: cat!\ncat\ndog\n",
    starter: String.raw`sentence = input()
s = input()
t = input()
separators = " ,.:;?!"
# your code
`,
    solution: String.raw`sentence = input()
s = input()
t = input()
separators = " ,.:;?!"
result = ""
word = ""
for c in sentence + " ":
    if c in separators:
        if word == s:
            word = t
        result += word + c
        word = ""
    else:
        word += c
print(result[:-1])
`,
    hints: [
      "Go through the sentence character by character and collect the letters of the current word.",
      "At a separator the word is finished: compare it with `s`, add it to the result, then add the separator.",
      "What happens with a word that stands at the very end of the sentence?",
    ],
    explain: [
      "The extra space at the end makes sure that the last word is also finished. It is removed at the end with `result[:-1]`.",
      "The pattern \"collect until a separator comes\" is useful whenever `split` is not enough.",
    ],
    tests: [
      { name: "example", stdin: "The cat, the other cat; and a concat: cat!\ncat\ndog\n", stdout: "The dog, the other dog; and a concat: dog!" },
      { name: "last word, no mark", stdin: "I see a cat\ncat\ndog\n", stdout: "I see a dog" },
      { name: "no space after the comma", stdin: "cat,cat,cats\ncat\ndog\n", stdout: "dog,dog,cats" },
      { name: "several marks", stdin: "cat?! Yes, cat...\ncat\ndog\n", stdout: "dog?! Yes, dog..." },
    ] },
  { id: "lab3-6a", title: "Caesar cipher: encrypt", lvl: 2, lesson: "l07", src: "Lab 3 · problem 6 a", doc: "lab3", p: 1,
    task: [
      "Read two lines: a text and a natural number `k`. Print the text encrypted with the Caesar cipher: every English letter is replaced by the letter `k` places to the right in the alphabet, in a circle. Uppercase stays uppercase. Other characters do not change.",
      "For the example print `X ir oadvxjbj!`",
    ],
    stdin: "O zi frumoasa!\n9\n",
    starter: String.raw`text = input()
k = int(input())
result = ""
# your code
print(result)
`,
    solution: String.raw`text = input()
k = int(input())
result = ""
for c in text:
    if "a" <= c <= "z":
        first = "a"
    elif "A" <= c <= "Z":
        first = "A"
    else:
        result += c
        continue
    place = (ord(c) - ord(first) + k) % 26
    result += chr(ord(first) + place)
print(result)
`,
    hints: [
      "Turn a letter into a number from 0 to 25 with `ord(c) - ord(\"a\")`.",
      "After `z` comes `a` again: use `% 26`.",
      "Uppercase letters need `ord(\"A\")`.",
    ],
    explain: [
      "`first` is the beginning of the right alphabet, so the calculation is written only once.",
      "`k` may be larger than 26, and `% 26` takes care of that as well.",
    ],
    tests: [
      { name: "example", stdin: "O zi frumoasa!\n9\n", stdout: "X ir oadvxjbj!" },
      { name: "large k", stdin: "abc\n27\n", stdout: "bcd" },
      { name: "both cases", stdin: "Hello, World! xyz\n3\n", stdout: "Khoor, Zruog! abc" },
      { name: "no letters", stdin: "12:30\n5\n", stdout: "12:30" },
    ] },
  { id: "lab3-6b", title: "Caesar cipher: decrypt", lvl: 2, lesson: "l07", src: "Lab 3 · problem 6 b", doc: "lab3", p: 1,
    task: [
      "Read two lines: the key `k`, then a text that was encrypted with the Caesar cipher with key `k`. Print the original text.",
    ],
    stdin: "9\nX ir oadvxjbj!\n",
    starter: String.raw`k = int(input())
text = input()
# your code
`,
    solution: String.raw`k = int(input())
text = input()
result = ""
for c in text:
    if "a" <= c <= "z":
        result += chr((ord(c) - ord("a") - k) % 26 + ord("a"))
    elif "A" <= c <= "Z":
        result += chr((ord(c) - ord("A") - k) % 26 + ord("A"))
    else:
        result += c
print(result)
`,
    hints: [
      "What must you change in the encryption program?",
    ],
    explain: [
      "Going back means moving `k` places to the left, so `+ k` becomes `- k`. A negative number `% 26` gives a value from 0 to 25 in Python, so the circle still works.",
    ],
    tests: [
      { name: "example", stdin: "9\nX ir oadvxjbj!\n", stdout: "O zi frumoasa!" },
      { name: "past a", stdin: "3\nabc ABC\n", stdout: "xyz XYZ" },
      { name: "key 0", stdin: "0\nHello!\n", stdout: "Hello!" },
      { name: "large key", stdin: "27\nbcd\n", stdout: "abc" },
    ] },
  { id: "lab3-7a", title: "Bird language", lvl: 1, lesson: "l07", src: "Lab 3 · problem 7 (encode)", doc: "lab3", p: 1,
    task: [
      "Read a text. After each vowel (`a e i o u`, lowercase or uppercase) add the letter `p` and then the same vowel in lowercase. Print the new text.",
      "For the example print `Apanapa aparepe meperepe.`",
    ],
    stdin: "Ana are mere.\n",
    starter: String.raw`text = input()
result = ""
# your code
print(result)
`,
    solution: String.raw`text = input()
result = ""
for c in text:
    result += c
    if c in "aeiouAEIOU":
        result += "p" + c.lower()
print(result)
`,
    hints: [
      "Every character is copied. Only after a vowel something is added.",
    ],
    explain: [
      "The character is added first, in every case. The `if` only decides about the extra two letters.",
      "Adding to a string inside a loop is fine for short texts. For very long ones collect the pieces in a list and use `\"\".join(pieces)`.",
    ],
    tests: [
      { name: "example", stdin: "Ana are mere.\n", stdout: "Apanapa aparepe meperepe." },
      { name: "no vowels", stdin: "hmm, brr!\n", stdout: "hmm, brr!" },
      { name: "two vowels together", stdin: "Ou\n", stdout: "Opoupu" },
    ] },
  { id: "lab3-7b", title: "Bird language, back again", lvl: 2, lesson: "l07", src: "Lab 3 · problem 7 (decode)", doc: "lab3", p: 1,
    task: [
      "Read a text written in bird language (after each vowel come `p` and the same vowel in lowercase). Print the original text.",
    ],
    stdin: "Apanapa aparepe meperepe.\n",
    starter: String.raw`text = input()
result = ""
# your code
print(result)
`,
    solution: String.raw`text = input()
result = ""
i = 0
while i < len(text):
    result += text[i]
    if text[i] in "aeiouAEIOU":
        i += 3
    else:
        i += 1
print(result)
`,
    hints: [
      "After you copy a vowel, how many characters must be skipped?",
      "A `for` cannot jump. Use `while` with a position `i`.",
    ],
    explain: [
      "In a correct bird text every vowel is followed by exactly two added characters, so the program copies the vowel and jumps 3 places.",
      "Replacing `apa` by `a` with `replace` is risky: the original word `papa` becomes `papapapa`, and `replace` must cut it in exactly the right places. Walking from left to right is always right.",
    ],
    tests: [
      { name: "example", stdin: "Apanapa aparepe meperepe.\n", stdout: "Ana are mere." },
      { name: "the word papa", stdin: "papapapa\n", stdout: "papa" },
      { name: "no vowels", stdin: "hmm\n", stdout: "hmm" },
      { name: "two vowels together", stdin: "Opoupu\n", stdout: "Ou" },
    ] },
  { id: "lab3-8", title: "Ana's expenses", lvl: 2, lesson: "l07", src: "Lab 3 · problem 8", doc: "lab3", p: 2,
    task: [
      "Read a sentence that contains some natural numbers. Print the sum of all the numbers in it. For the example print `80`. If there are no numbers, print `0`.",
    ],
    stdin: "Today I bought bread for 5 RON, I paid 10 RON for milk, and I bought cheese for 15 RON. I also bought myself some slippers for 50 RON!\n",
    starter: String.raw`text = input()
total = 0
# your code
print(total)
`,
    solution: String.raw`text = input()
total = 0
number = 0
for c in text:
    if c.isdigit():
        number = number * 10 + int(c)
    else:
        total += number
        number = 0
total += number
print(total)
`,
    hints: [
      "Several digits next to each other form one number.",
      "Build the number digit by digit: `number = number * 10 + int(c)`.",
      "When does a number end? What if it is at the end of the text?",
    ],
    explain: [
      "At a character that is not a digit, the current number is finished: add it and start again from 0. Adding 0 when there was no number changes nothing.",
      "The line after the loop is needed for a number that stands at the very end.",
      "Another way: replace everything that is not a digit with a space, then `split()` and add.",
    ],
    tests: [
      { name: "example", stdin: "Today I bought bread for 5 RON, I paid 10 RON for milk, and I bought cheese for 15 RON. I also bought myself some slippers for 50 RON!\n", stdout: "80" },
      { name: "number at the end", stdin: "I paid 7 and 13\n", stdout: "20" },
      { name: "no numbers", stdin: "Nothing today.\n", stdout: "0" },
      { name: "next to letters", stdin: "3apples,12pears\n", stdout: "15" },
    ] },
  { id: "lab3-9", title: "Acronym", lvl: 1, lesson: "l07", src: "Lab 3 · problem 9 (pbinfo 2828)", doc: "lab3", p: 2,
    task: [
      "Read a line with words separated by one or more spaces. Print, glued together, the first letters of the words that start with an uppercase letter.",
      "For the example print `FMI`.",
    ],
    stdin: "Facultatea de Matematica si Informatica\n",
    starter: String.raw`text = input()
# your code
`,
    solution: String.raw`text = input()
result = ""
for word in text.split():
    if word[0].isupper():
        result += word[0]
print(result)
`,
    hints: [
      "`split()` gives the words, also when there are several spaces.",
    ],
    explain: [
      "`split()` never gives empty words, so `word[0]` always exists. With `split(\" \")` a double space would give an empty string and `word[0]` would be an error.",
    ],
    tests: [
      { name: "example", stdin: "Facultatea de Matematica si Informatica\n", stdout: "FMI" },
      { name: "several spaces", stdin: "Uniunea   Europeana\n", stdout: "UE" },
      { name: "all small except one", stdin: "the city of Bucharest\n", stdout: "B" },
    ] },
  { id: "lab3-10", title: "Compare two words letter by letter", lvl: 2, lesson: "l07", src: "Lab 3 · problem 10 (pbinfo 135)", doc: "lab3", p: 2,
    task: [
      "Two words with the same number of lowercase letters are on one line. For each position print one character, all on one line without spaces:",
      "- `*` if both letters are vowels (`a e i o u`)",
      "- `#` if both letters are consonants",
      "- `?` if one is a vowel and the other a consonant",
      "For `masina castel` print `#*#???`.",
    ],
    stdin: "masina castel\n",
    starter: String.raw`a, b = input().split()
result = ""
# your code
print(result)
`,
    solution: String.raw`a, b = input().split()
result = ""
for i in range(len(a)):
    v1 = a[i] in "aeiou"
    v2 = b[i] in "aeiou"
    if v1 and v2:
        result += "*"
    elif not v1 and not v2:
        result += "#"
    else:
        result += "?"
print(result)
`,
    hints: [
      "Go through the positions with `range(len(a))`, so that you can look into both words.",
      "`x in \"aeiou\"` is `True` for a vowel.",
    ],
    explain: [
      "The two tests are stored in variables, so the conditions are easy to read. `v1 == v2` would mean \"same kind\".",
      "`for x, y in zip(a, b):` walks through both words without positions. You will meet `zip` later.",
    ],
    tests: [
      { name: "example", stdin: "masina castel\n", stdout: "#*#???" },
      { name: "same word", stdin: "ana ana\n", stdout: "*#*" },
      { name: "all different", stdin: "aba bab\n", stdout: "???" },
      { name: "one letter", stdin: "x y\n", stdout: "#" },
    ] },
  { id: "lab3-12", title: "Reverse the longest words", lvl: 3, lesson: "l07", src: "Lab 3 · problem 12 (pbinfo 2681)", doc: "lab3", p: 2,
    task: [
      "Read a line with words separated by one or more spaces. Reverse every word of maximum length. Print the line. Everything else, the spaces included, stays the same.",
      "For the example print `Ana are  erem si erep` (two spaces after `are`).",
    ],
    stdin: "Ana are  mere si pere\n",
    starter: String.raw`text = input()
# your code
`,
    solution: String.raw`text = input()
words = text.split(" ")
longest = 0
for w in words:
    if len(w) > longest:
        longest = len(w)
for i in range(len(words)):
    if len(words[i]) == longest:
        words[i] = words[i][::-1]
print(" ".join(words))
`,
    hints: [
      "You need two passes: the first finds the maximum length, the second reverses.",
      "How do you keep double spaces? Think of `split(\" \")` and `\" \".join`.",
    ],
    explain: [
      "While reading the first words you cannot know yet which length is the largest, so one pass is not enough.",
      "Empty strings from double spaces have length 0 and do not disturb the search.",
      "`longest = max(len(w) for w in words)` is the short form of the first loop.",
    ],
    tests: [
      { name: "example", stdin: "Ana are  mere si pere\n", stdout: "Ana are  erem si erep" },
      { name: "one longest", stdin: "one three two\n", stdout: "one eerht two" },
      { name: "all equal", stdin: "abc def\n", stdout: "cba fed" },
      { name: "one word", stdin: "hello\n", stdout: "olleh" },
    ] },
  { id: "lab3-13", title: "Letters as digits", lvl: 2, lesson: "l07", src: "Lab 3 · problem 13 (pbinfo 2295)", doc: "lab3", p: 2,
    task: [
      "In base 26 the letters are the digits: `a` is 0, `b` is 1, ..., `z` is 25. Read a word made of lowercase letters and print the value of this number in base 10.",
      "For `bac`: 1 * 26 * 26 + 0 * 26 + 2 = 678.",
    ],
    stdin: "bac\n",
    starter: String.raw`word = input()
value = 0
# your code
print(value)
`,
    solution: String.raw`word = input()
value = 0
for c in word:
    value = value * 26 + ord(c) - ord("a")
print(value)
`,
    hints: [
      "How do you build a decimal number from its digits, from left to right?",
      "Replace 10 by 26, and use `ord` to turn a letter into its value.",
    ],
    explain: [
      "At each new digit the old value is multiplied by the base. The powers of 26 are never computed separately.",
      "This way of computing is called Horner's scheme.",
    ],
    tests: [
      { name: "example", stdin: "bac\n", stdout: "678" },
      { name: "zero", stdin: "a\n", stdout: "0" },
      { name: "last letter", stdin: "z\n", stdout: "25" },
      { name: "zeros in front", stdin: "aab\n", stdout: "1" },
      { name: "long", stdin: "zzz\n", stdout: "17575" },
    ] },
  { id: "lab3-14", title: "Chains of words", lvl: 3, lesson: "l07", src: "Lab 3 · problem 14 (pbinfo 2739)", doc: "lab3", p: 2,
    task: [
      "Words made of lowercase letters are on one line, separated by single spaces. A **chain** is a group of at least two neighbouring words in which every word starts with the last letter of the word before it.",
      "Print the longest chain (the one with the most words). If there are several, print each of them on its own line, in order. If there is no chain, print `-1`.",
      "For the example print `ana are elefant tare`.",
    ],
    stdin: "ana are elefant tare cu\n",
    starter: String.raw`words = input().split()
# your code
`,
    solution: String.raw`words = input().split()
best = 1            # a chain needs at least 2 words
chains = []
start = 0           # where the current chain begins
for i in range(1, len(words) + 1):
    if i == len(words) or words[i - 1][-1] != words[i][0]:
        length = i - start
        if length > best:
            best = length
            chains = []
        if length == best and length >= 2:
            chains.append(" ".join(words[start:i]))
        start = i
if chains == []:
    print(-1)
else:
    for c in chains:
        print(c)
`,
    hints: [
      "Two neighbours fit together when `words[i-1][-1] == words[i][0]`.",
      "Remember where the current chain starts. When two neighbours do not fit, the chain ends there.",
      "The end of the line also ends a chain.",
    ],
    explain: [
      "This is the \"current run and best run\" pattern, with the start of the run remembered. When a longer run appears, the results collected before are thrown away.",
      "The loop goes one step past the last word, so that the last chain is also closed. The test `i == len(words)` stands first, so `words[i]` is not read there.",
    ],
    tests: [
      { name: "example", stdin: "ana are elefant tare cu\n", stdout: "ana are elefant tare" },
      { name: "two of the same length", stdin: "ab bc x yz za\n", stdout: "ab bc\nyz za" },
      { name: "none", stdin: "ab cd ef\n", stdout: "-1" },
      { name: "one word", stdin: "abc\n", stdout: "-1" },
      { name: "longest at the end", stdin: "ab bc x xy yz zt\n", stdout: "x xy yz zt" },
    ] },
  { id: "lab3-15", title: "Similar sentences", lvl: 3, lesson: "l07", src: "Lab 3 · problem 15 (LeetCode 1813)", doc: "lab3", p: 2,
    task: [
      "Read two sentences, one per line, each with at least one word. They are **similar** if you can put some words (maybe none) in **one place** of one of them, all together, and obtain the other. Uppercase and lowercase are different.",
      "Print `yes` or `no`. For the example print `yes`: put `name is` between `My` and `Haley`.",
    ],
    stdin: "My name is Haley\nMy Haley\n",
    starter: String.raw`a = input().split()
b = input().split()
# your code
`,
    solution: String.raw`a = input().split()
b = input().split()
if len(a) > len(b):
    a, b = b, a
front = 0
while front < len(a) and a[front] == b[front]:
    front += 1
back = 0
while back < len(a) - front and a[-1 - back] == b[-1 - back]:
    back += 1
print("yes" if front + back == len(a) else "no")
`,
    hints: [
      "Words can be added only to the shorter sentence.",
      "Added in the middle, they leave a beginning and an end of the shorter sentence that match the longer one.",
      "Count how many words match from the front, then from the back.",
    ],
    explain: [
      "The shorter sentence must be completely used up by a matching beginning and a matching end.",
      "The condition `back < len(a) - front` stops the same word from being used twice, once from the front and once from the back.",
      "Each word is compared at most twice, so the time is O(number of words).",
    ],
    tests: [
      { name: "middle", stdin: "My name is Haley\nMy Haley\n", stdout: "yes" },
      { name: "two places needed", stdin: "of\nA lot of words\n", stdout: "no" },
      { name: "at the end", stdin: "Eating right now\nEating\n", stdout: "yes" },
      { name: "equal", stdin: "Luky\nLuky\n", stdout: "yes" },
      { name: "same word used twice", stdin: "a b a\na a a b a\n", stdout: "yes" },
      { name: "different", stdin: "Luky\nLucccky\n", stdout: "no" },
    ] },
  { id: "n07-1", title: "Vowels and consonants", lvl: 1, lesson: "l07",
    task: [
      "Read a sentence in English. Print the number of vowels (`a e i o u`) and the number of consonants, separated by a space. Uppercase and lowercase count the same. Ignore everything that is not a letter.",
    ],
    stdin: "Programming in Python is fun!\n",
    starter: String.raw`s = input()
# your code
`,
    solution: String.raw`s = input()
vowels = consonants = 0
for c in s.lower():
    if c in "aeiou":
        vowels += 1
    elif c.isalpha():
        consonants += 1
print(vowels, consonants)
`,
    hints: [
      "With `s.lower()` you have to think only about lowercase letters.",
      "A consonant is a letter (`isalpha`) that is not a vowel.",
    ],
    explain: [
      "The vowels are tested first, so at `elif` the character is certainly not a vowel.",
    ],
    tests: [
      { name: "example", stdin: "Programming in Python is fun!\n", stdout: "7 17" },
      { name: "uppercase", stdin: "AEIOU xyz\n", stdout: "5 3" },
      { name: "no letters", stdin: "123 ?!\n", stdout: "0 0" },
    ] },
  { id: "n07-2", title: "Words in reverse order", lvl: 1, lesson: "l07",
    task: [
      "Read a sentence. Print its words in reverse order, separated by exactly one space.",
      "For the example print `jumps fox brown quick the`.",
    ],
    stdin: "the quick   brown fox jumps\n",
    starter: String.raw`s = input()
# your code
`,
    solution: String.raw`s = input()
words = s.split()
print(" ".join(words[::-1]))
`,
    hints: [
      "Lists can be sliced just like strings.",
    ],
    explain: [
      "`split` gives a list, `[::-1]` reverses it, `join` makes a string again. Because `split()` ignores extra spaces, the result has single spaces.",
    ],
    tests: [
      { name: "example", stdin: "the quick   brown fox jumps\n", stdout: "jumps fox brown quick the" },
      { name: "one word", stdin: "hello\n", stdout: "hello" },
      { name: "two words", stdin: "good morning\n", stdout: "morning good" },
    ] },
  { id: "n07-3", title: "Compress a word", lvl: 3, lesson: "l07",
    task: [
      "Read a non-empty word made of letters. Replace every group of equal neighbouring letters by the letter followed by the length of the group. Print the result.",
      "For the example print `a3b1c2d5e1`.",
    ],
    stdin: "aaabccddddde\n",
    starter: String.raw`s = input()
result = ""
# your code
print(result)
`,
    solution: String.raw`s = input()
result = ""
count = 1
for i in range(1, len(s)):
    if s[i] == s[i - 1]:
        count += 1
    else:
        result += s[i - 1] + str(count)
        count = 1
result += s[-1] + str(count)
print(result)
`,
    hints: [
      "Compare each letter with the one before it.",
      "When the letter changes, the previous group is finished.",
      "Which group is still not written when the loop ends?",
    ],
    explain: [
      "The last group is never followed by a different letter, so it must be written after the loop. Forgetting it is the classic mistake.",
      "This method is called run-length encoding.",
    ],
    tests: [
      { name: "example", stdin: "aaabccddddde\n", stdout: "a3b1c2d5e1" },
      { name: "one letter", stdin: "z\n", stdout: "z1" },
      { name: "one group", stdin: "aaaaaaaaaaaa\n", stdout: "a12" },
      { name: "the letter returns", stdin: "aba\n", stdout: "a1b1a1" },
    ] },
  { id: "lab1-2", title: "Is it a time?", lvl: 1, lesson: "l08", src: "Lab 1 · problem 2", doc: "lab1", p: 1,
    task: [
      "Three natural numbers `a b c` are on one line. If they can be hours, minutes and seconds (hours from 0 to 23, the others from 0 to 59), print them as `hh:mm:ss`, with two digits each. Otherwise print `incorrect time`.",
      "For `7 5 30` print `07:05:30`.",
    ],
    stdin: "7 5 30\n",
    starter: String.raw`a, b, c = input().split()
a, b, c = int(a), int(b), int(c)
# your code
`,
    solution: String.raw`a, b, c = input().split()
a, b, c = int(a), int(b), int(c)
if 0 <= a <= 23 and 0 <= b <= 59 and 0 <= c <= 59:
    print(f"{a:02d}:{b:02d}:{c:02d}")
else:
    print("incorrect time")
`,
    hints: [
      "Comparisons can be chained: `0 <= a <= 23`.",
      "The format `02d` means: whole number, two places, filled with zeros.",
    ],
    explain: [
      "`{a:02d}` adds a zero only when the number has one digit.",
      "The same in the older styles: `\"%02d:%02d:%02d\" % (a, b, c)`.",
    ],
    tests: [
      { name: "example", stdin: "7 5 30\n", stdout: "07:05:30" },
      { name: "last second", stdin: "23 59 59\n", stdout: "23:59:59" },
      { name: "midnight", stdin: "0 0 0\n", stdout: "00:00:00" },
      { name: "24 is too large", stdin: "24 0 0\n", stdout: "incorrect time" },
      { name: "60 minutes", stdin: "10 60 0\n", stdout: "incorrect time" },
    ] },
  { id: "lab1-4", title: "A small calculator", lvl: 2, lesson: "l08", src: "Lab 1 · problem 4", doc: "lab1", p: 1,
    task: [
      "One line has the form `x op y`: two real numbers different from 0 and an operator, separated by spaces.",
      "If `op` is one of `+ - * /`, print `x op y = r`, with `x` and `y` exactly as they were typed and the result with 3 decimals. Otherwise print `wrong operator`.",
      "For `3.5 * 2` print `3.5 * 2 = 7.000`.",
    ],
    stdin: "3.5 * 2\n",
    starter: String.raw`x, op, y = input().split()
# your code
`,
    solution: String.raw`x, op, y = input().split()
a, b = float(x), float(y)
r = None
if op == "+":
    r = a + b
elif op == "-":
    r = a - b
elif op == "*":
    r = a * b
elif op == "/":
    r = a / b
if r is None:
    print("wrong operator")
else:
    print(f"{x} {op} {y} = {r:.3f}")
`,
    hints: [
      "Keep the strings `x` and `y` for printing, and convert them into other variables for the calculation.",
      "`{r:.3f}` prints 3 decimals.",
    ],
    explain: [
      "`r = None` means \"no result yet\". If no branch matched, it is still `None` at the end.",
      "Test it with `r is None`, not with `if r:`. A result equal to 0 also counts as false.",
    ],
    tests: [
      { name: "example", stdin: "3.5 * 2\n", stdout: "3.5 * 2 = 7.000" },
      { name: "division", stdin: "1 / 3\n", stdout: "1 / 3 = 0.333" },
      { name: "result is 0", stdin: "5 - 5\n", stdout: "5 - 5 = 0.000" },
      { name: "negative", stdin: "-2.5 + 1\n", stdout: "-2.5 + 1 = -1.500" },
      { name: "unknown operator", stdin: "2 % 3\n", stdout: "wrong operator" },
    ] },
  { id: "n08-1", title: "A line of a price list", lvl: 1, lesson: "l08",
    task: [
      "The first line contains `n`. Each of the next `n` lines contains a product (one word, at most 12 letters) and a price.",
      "Print for each one a line of 20 characters: the product aligned to the left on 12 characters, then the price aligned to the right on 8 characters, with 2 decimals.",
    ],
    stdin: "3\napples 4.5\nbread 12\nchocolate 7.255\n",
    starter: String.raw`n = int(input())
for i in range(n):
    name, price = input().split()
    price = float(price)
    # your code
`,
    solution: String.raw`n = int(input())
for i in range(n):
    name, price = input().split()
    price = float(price)
    print(f"{name:<12}{price:8.2f}")
`,
    hints: [
      "Inside the braces, after `:`, come the alignment, the width and the type.",
      "`<` left, `>` right, `^` centre. Numbers go to the right by default.",
    ],
    explain: [
      "`{name:<12}` fills with spaces on the right up to 12 characters. `{price:8.2f}` uses 8 places in total, the point and the 2 decimals included.",
      "A text longer than its width is not cut, it only pushes the rest to the right.",
    ],
    tests: [
      { name: "example", stdin: "3\napples 4.5\nbread 12\nchocolate 7.255\n", stdout: "apples          4.50\nbread          12.00\nchocolate       7.25" },
      { name: "one product", stdin: "1\ntea 1000\n", stdout: "tea          1000.00" },
      { name: "full width", stdin: "1\nabcdefghijkl 0.1\n", stdout: "abcdefghijkl    0.10" },
    ] },
  { id: "n08-2", title: "Multiplication table", lvl: 2, lesson: "l08",
    task: [
      "Read `n` (`1 <= n <= 20`). Print the multiplication table from 1 to `n`: `n` rows and `n` columns, each number aligned to the right on 4 characters, with nothing else between them.",
    ],
    stdin: "5\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
for i in range(1, n + 1):
    for j in range(1, n + 1):
        print(f"{i * j:4d}", end="")
    print()
`,
    hints: [
      "Two loops, one inside the other.",
      "`end=\"\"` puts nothing after a number. The width 4 already makes the spaces.",
    ],
    explain: [
      "Because every number takes exactly 4 characters, the columns are aligned, whatever the number of digits.",
    ],
    tests: [
      { name: "three", stdin: "3\n", stdout: "   1   2   3\n   2   4   6\n   3   6   9" },
      { name: "one", stdin: "1\n", stdout: "   1" },
      { name: "four", stdin: "4\n", stdout: "   1   2   3   4\n   2   4   6   8\n   3   6   9  12\n   4   8  12  16" },
    ] },
  { id: "n08-3", title: "One number, many forms", lvl: 2, lesson: "l08",
    task: [
      "Read a natural number `n` with `0 <= n <= 255`. Print on one line, separated by spaces: `n` in base 2 on exactly 8 digits (zeros in front), `n` in base 16 with lowercase letters, and `n` on 5 digits with zeros in front.",
      "For `90` print `01011010 5a 00090`.",
    ],
    stdin: "90\n",
    starter: String.raw`n = int(input())
# your code
`,
    solution: String.raw`n = int(input())
print(f"{n:08b} {n:x} {n:05d}")
`,
    hints: [
      "The type letter chooses the base: `b` for 2, `x` for 16, `d` for 10.",
      "A 0 before the width means \"fill with zeros\".",
    ],
    explain: [
      "`bin(n)` and `hex(n)` give almost the same, but with `0b` or `0x` in front and with no fixed width.",
    ],
    tests: [
      { name: "example", stdin: "90\n", stdout: "01011010 5a 00090" },
      { name: "zero", stdin: "0\n", stdout: "00000000 0 00000" },
      { name: "largest", stdin: "255\n", stdout: "11111111 ff 00255" },
      { name: "one digit", stdin: "9\n", stdout: "00001001 9 00009" },
    ] },
  { id: "n08-4", title: "Test results", lvl: 2, lesson: "l08",
    task: [
      "Two natural numbers are on one line: how many tests passed and how many failed, at least one test in total.",
      "Print one line: `passed P of T (X%)`, where `T` is the total and `X` is the percentage of passed tests with one decimal.",
      "For `27 4` print `passed 27 of 31 (87.1%)`.",
    ],
    stdin: "27 4\n",
    starter: String.raw`p, f = input().split()
p, f = int(p), int(f)
# your code
`,
    solution: String.raw`p, f = input().split()
p, f = int(p), int(f)
total = p + f
print(f"passed {p} of {total} ({p / total:.1%})")
`,
    hints: [
      "The format `%` multiplies by 100 and adds the percent sign: `{x:.1%}`.",
      "Or compute `100 * p / total` yourself and write `%` after the braces.",
    ],
    explain: [
      "`{x:.1%}` turns 0.87096 into `87.1%`.",
      "In an f-string `%` is a normal character. In the older style `\"...\" % (...)` you must write `%%` to print one percent sign.",
    ],
    tests: [
      { name: "example", stdin: "27 4\n", stdout: "passed 27 of 31 (87.1%)" },
      { name: "all", stdin: "10 0\n", stdout: "passed 10 of 10 (100.0%)" },
      { name: "none", stdin: "0 3\n", stdout: "passed 0 of 3 (0.0%)" },
      { name: "third", stdin: "1 2\n", stdout: "passed 1 of 3 (33.3%)" },
    ] },
  { id: "n08-5", title: "A framed title", lvl: 3, lesson: "l08",
    task: [
      "Read a line of text with at most 30 characters. Print it in a frame, three lines:",
      "- `+`, then as many `-` as the text has characters plus 2, then `+`",
      "- `| `, the text, ` |`",
      "- the first line again",
      "For `Hi` the lines are `+----+`, `| Hi |`, `+----+`.",
    ],
    stdin: "Final results\n",
    starter: String.raw`text = input()
# your code
`,
    solution: String.raw`text = input()
line = "+" + "-" * (len(text) + 2) + "+"
print(line)
print(f"| {text} |")
print(line)
`,
    hints: [
      "`\"-\" * 5` is `-----`.",
      "Build the border once, in a variable, and print it twice.",
    ],
    explain: [
      "The border has two more dashes than the text has characters, because of the two spaces around the text.",
    ],
    tests: [
      { name: "short", stdin: "Hi\n", stdout: "+----+\n| Hi |\n+----+" },
      { name: "example", stdin: "Final results\n", stdout: "+---------------+\n| Final results |\n+---------------+" },
      { name: "one character", stdin: "x\n", stdout: "+---+\n| x |\n+---+" },
    ] },
]);
