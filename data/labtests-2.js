/* Laboratory tests, part 2: six new practice tests, from easy to hard, with the shape of the official model.
   Format: tools/CONTENT-GUIDE.md (PY_TESTS). LIB is the same helper as in labtests-1.js. */
(function () {
const LIB = String.raw`
import ast as _ast, re as _re
def _atoms(x):
    if isinstance(x, dict):
        for k, v in x.items():
            yield from _atoms(k)
            yield from _atoms(v)
    elif not isinstance(x, str) and hasattr(x, '__iter__'):
        for e in x: yield from _atoms(e)
    elif hasattr(x, '__dict__'): yield from _atoms(vars(x))
    else: yield x
def _nums(d):
    r = []
    for a in _atoms(d):
        try: r.append(float(a))
        except (TypeError, ValueError): pass
    return r
def _has(d, n): return any(abs(a - n) < 1e-6 for a in _nums(d))
def _times(d): return sorted(_re.findall(r'\d\d:\d\d', ' '.join(str(a) for a in _atoms(d))))
def _holds(d, names, nums=()):
    assert d is not None, 'read_data returned None: did you forget return?'
    texts = {a for a in _atoms(d) if isinstance(a, str)}
    for n in names: assert n in texts, f'the structure does not contain {n!r} as a separate, clean string (check split, strip and lost data)'
    for n in nums: assert _has(d, n), f'the structure does not contain the number {n} (lost, or not separated from the others)'
def _printed(text):
    assert '\n' + text.strip('\n') + '\n' in '\n' + out + '\n', 'the program should print these lines:\n' + text
def _shown(want, anyorder=False):
    for i, l in enumerate(lines):
        try: v = _ast.literal_eval(l[l.index('['):])
        except Exception: continue
        if v == want or (anyorder and isinstance(v, list) and sorted(map(str, v)) == sorted(map(str, want))): return i
    assert False, 'the program should print the list ' + repr(want)
def _said(text):
    for i, l in enumerate(lines):
        if text in l: return i
    assert False, 'the program should print: ' + text
def _number(n):
    for i, l in enumerate(lines):
        if '[' not in l and '{' not in l and _re.findall(r'\d+', l)[-1:] == [str(n)]: return i
    assert False, f'the program should print the number {n}'
def _after(i, present=(), absent=()):
    tail = '\n'.join(lines[i + 1:])
    assert tail, 'after the result, the program should also print the structure'
    for n in present: assert n in tail, f'the structure printed at the end should still contain {n}'
    for n in absent: assert n not in tail, f'the structure printed at the end should no longer contain {n}'
`;
const chk = body => LIB + body;
const code = text => text.replace(/\n$/, "").split("\n").map(l => "    " + l);
const STORE = "Store the data from the file in a single data structure so that the next parts can be answered as efficiently as possible.";
const AUTO = "! For the automatic check only: put the reading in a function `read_data(file_name)` that returns your structure. The form of the structure is your choice.";
const ORDER = "! Solve the parts in order in one program. Print exactly what is asked, with no extra text on those lines (the text inside `input(...)` does not count).";
const intro = level => [level, "It has the shape of the official model: problem 1 is worth 4 points, problem 2 is worth 5 points, and 1 point is given for free. You have 90 minutes; use only the Python documentation."];
const T = [];

/* ------------------------------------------------------------ practice 1 */
{
const A = { "table.in": "4 7 10 3\n5 9 1\n-2 8 6 6\n" };
const A2 = { "table.in": "0 -3 -4\n12\n15 15 30\n" };
const G = { "grades.in": `Ana Pop = Maths = 9 10 8
Dan Ionescu = Maths = 7 9
Ana Pop = Physics = 6 7
Mara Stan = Maths = 10 8 9 9
Dan Ionescu = Physics = 10
Mara Stan = English Language = 5 6 6
` };
const G2 = { "grades.in": `Zoe = Art = 8 8
Al Bo Cu = Art = 7 9
Zoe = Maths = 10 10 9
Al Bo Cu = Maths = 4
Eva = Art = 10 5 5
` };
const IN = "Ana Pop\nMaths\n10\n";
T.push({
  id: "practice-01", title: "Practice test 1: even numbers and grades", kind: "practice", minutes: 90, total: 10,
  intro: intro("Level: easy. Start here."),
  problems: [
    { id: "1", title: "Even numbers and their sum", points: 4,
      task: [
        "## a) read_table (0.5 p)",
        "Write a function `read_table` with one parameter, the name of a text file that contains, on several lines, integers separated by spaces. The function returns a list of lists; each sublist contains the numbers on one line of the file.",
        "## b) process_table (2 p)",
        "Write a function `process_table` that takes a list of lists of integers and **modifies it** as follows:",
        "- from each sublist, remove all the odd numbers, then",
        "- at the end of each sublist, add the sum of the numbers that remained (0 if nothing remained).",
        "## c) Print the result (0.5 p)",
        "Call `process_table` for the list returned by `read_table` for the file `table.in`. Print the result without brackets or commas: each sublist on its own line, the elements separated by a single space.",
        "## d) Multiples of k (1 p)",
        "Let M be the list returned by `read_table` for `table.in`. Read a non-zero natural number k from the keyboard. Write to the file `multiples.out` the elements of M that are divisible by k, or the message `Impossible!` if there is none. Write them on the first line, separated by a single space, in ascending order and without duplicates.",
        "## Example",
        "`table.in`:", ...code(A["table.in"]),
        "Part c), on the screen:", "    4 10 14", "    0", "    -2 8 6 6 18",
        "Part d), `multiples.out` for k = 3:", "    3 6 9",
        ORDER ],
      files: A, stdin: "3\n",
      starter: String.raw`# a) read_table


# b) process_table


# c) print the processed list


# d) read k, write multiples.out
`,
      solution: String.raw`def read_table(file_name):
    M = []
    with open(file_name) as f:
        for line in f:
            M.append([int(x) for x in line.split()])
    return M


def process_table(M):
    for i in range(len(M)):
        M[i] = [x for x in M[i] if x % 2 == 0]
        M[i].append(sum(M[i]))


# c)
M = read_table("table.in")
process_table(M)
for row in M:
    print(*row)

# d)
M = read_table("table.in")
k = int(input("k = "))
found = set()
for row in M:
    for x in row:
        if x % k == 0:
            found.add(x)
with open("multiples.out", "w") as g:
    if found:
        g.write(" ".join(str(x) for x in sorted(found)))
    else:
        g.write("Impossible!")
`,
      explain: [
        "**b)** `M[i] = [...]` puts the filtered row back in the same list M, so the caller sees the change. Then `append` the sum; the sum of an empty list is 0.",
        "In Python `x % 2 == 0` is right for negative numbers too.",
        "**d)** Read the file again, because M now has other elements. A set removes duplicates and `sorted` gives the ascending order.",
        "! Marks usually lost: `remove` inside a `for` over the same row (5 9 1 would keep 9), the modified list used in d), the numbers sorted as strings." ],
      parts: [
        { id: "a", points: 0.5, label: "read_table", tests: [
          { name: "the example", files: A, stdin: "3\n", call: "read_table('table.in')", value: "[[4, 7, 10, 3], [5, 9, 1], [-2, 8, 6, 6]]" },
          { name: "another file name", files: { ...A, "x.txt": "1   2\n-30\n" }, stdin: "3\n", call: "read_table('x.txt')", value: "[[1, 2], [-30]]" } ] },
        { id: "b", points: 2, label: "process_table", tests: [
          { name: "the example", files: A, stdin: "3\n", call: "(lambda M: (process_table(M), M)[1])([[4, 7, 10, 3], [5, 9, 1], [-2, 8, 6, 6]])", value: "[[4, 10, 14], [0], [-2, 8, 6, 6, 18]]" },
          { name: "neighbouring odd numbers", files: A, stdin: "3\n", call: "(lambda M: (process_table(M), M)[1])([[1, 3, 5, 7, 2], [], [-3, -5, -8]])", value: "[[2, 2], [0], [-8, -8]]" } ] },
        { id: "c", points: 0.5, label: "print the list", tests: [
          { name: "the example", files: A, stdin: "3\n", check: chk(`_printed("4 10 14\\n0\\n-2 8 6 6 18")`) },
          { name: "another file", files: A2, stdin: "3\n", check: chk(`_printed("0 -4 -4\\n12 12\\n30 30")`) } ] },
        { id: "d", points: 1, label: "multiples.out", tests: [
          { name: "the example, k = 3", files: A, stdin: "3\n", outFiles: { "multiples.out": "3 6 9" } },
          { name: "zero, negative numbers, duplicates", files: A2, stdin: "3\n", outFiles: { "multiples.out": "-3 0 12 15 30" } },
          { name: "numeric order", files: A, stdin: "1\n", outFiles: { "multiples.out": "-2 1 3 4 5 6 7 8 9 10" } },
          { name: "nothing found", files: A, stdin: "11\n", outFiles: { "multiples.out": "Impossible!" } } ] } ] },
    { id: "2", title: "Grades", points: 5,
      task: [
        "Each line of the file `grades.in` contains the grades of a student at one subject, in the form",
        "    student_name = subject = grades",
        "The names can have several words separated by a single space. The grades are natural numbers separated by a single space. A pair student and subject appears only once. Example:",
        ...code(G["grades.in"]),
        "## a) Store the data (2.5 p)", STORE, AUTO,
        "## b) subject_ranking (1.5 p)",
        "Write a function `subject_ranking` with these parameters, in this order: the structure from a); a variable number of strings, names of subjects; a number `min_average`. It is called like this: `subject_ranking(data, 'Maths', min_average=8)`.",
        "The function returns a list of tuples `(subject, student_name, average)` for the students whose average at one of the given subjects is at least `min_average`. The average is rounded to 2 decimals.",
        "The list is sorted in ascending order by subject, then in descending order by average, and then in ascending order by student name.",
        "Call the function for `Physics` and `Maths` with `min_average=7` and print the returned list. For the example it is (on a single line):",
        "    [('Maths', 'Ana Pop', 9.0), ('Maths', 'Mara Stan', 9.0),", "     ('Maths', 'Dan Ionescu', 8.0), ('Physics', 'Dan Ionescu', 10.0)]",
        "## c) delete_grade (1 p)",
        "Write a function `delete_grade` with these parameters, in this order: the structure from a), a student name, a subject and a grade (an integer). The function deletes **one** occurrence of this grade, the first one, and returns the list of the remaining grades of the student at that subject.",
        "- If no grade remains, the subject is deleted for this student and the function returns the message `No grades left.`",
        "- If the student, the subject or the grade does not exist, nothing changes and the function returns the message `Not found!`",
        "Read from the keyboard, each on its own line, a student name, a subject and a grade. Call the function and print its result. After the call, also print the structure.",
        ORDER ],
      files: G, stdin: IN,
      starter: String.raw`def read_data(file_name):
    # a) build and return your structure
    pass


# b) subject_ranking


# c) delete_grade


data = read_data("grades.in")
# b) call subject_ranking and print the list
# c) read the three values, call delete_grade, print the result and the structure
`,
      solution: String.raw`# structure: {student: {subject: [grades]}}
def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            student, subject, grades = line.strip().split(" = ")
            if student not in data:
                data[student] = {}
            data[student][subject] = [int(x) for x in grades.split()]
    return data


def subject_ranking(data, *subjects, min_average):
    result = []
    for student in data:
        for subject in subjects:
            if subject in data[student]:
                grades = data[student][subject]
                average = round(sum(grades) / len(grades), 2)
                if average >= min_average:
                    result.append((subject, student, average))
    result.sort(key=lambda t: (t[0], -t[2], t[1]))
    return result


def delete_grade(data, student, subject, grade):
    if student not in data or subject not in data[student]:
        return "Not found!"
    grades = data[student][subject]
    if grade not in grades:
        return "Not found!"
    grades.remove(grade)
    if len(grades) == 0:
        del data[student][subject]
        return "No grades left."
    return grades


data = read_data("grades.in")
print(subject_ranking(data, "Physics", "Maths", min_average=7))
student = input("student = ")
subject = input("subject = ")
grade = int(input("grade = "))
print(delete_grade(data, student, subject, grade))
print(data)
`,
      explain: [
        "**a)** `{student: {subject: [grades]}}`. Create the inner dictionary only when the student appears for the first time.",
        "**b)** Not every student has every subject, so check `subject in data[student]` first. The key `(subject, -average, student)` gives the three orders.",
        "**c)** `remove` deletes exactly the first occurrence, as required. Check in order: student, subject, grade. Python stops at the first true part of an `or`, so `data[student]` is safe.",
        "! Marks usually lost: `data[student] = {}` on every line (only the last subject remains), the grade from the keyboard left as a string (`'10'` is never in the list), an empty list left in the structure." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: G, stdin: IN, call: "read_data('grades.in')", check: chk(`_holds(got, ["Ana Pop", "Dan Ionescu", "Mara Stan", "Maths", "Physics", "English Language"], [9, 10, 8, 7, 6, 5])`) },
          { name: "another file", files: G2, stdin: "Zoe\nArt\n8\n", call: "read_data('grades.in')", check: chk(`_holds(got, ["Zoe", "Al Bo Cu", "Eva", "Art", "Maths"], [8, 7, 9, 4, 5])`) } ] },
        { id: "b", points: 1.5, label: "subject_ranking", tests: [
          { name: "the printed example", files: G, stdin: IN, check: chk(`_shown([('Maths', 'Ana Pop', 9.0), ('Maths', 'Mara Stan', 9.0), ('Maths', 'Dan Ionescu', 8.0), ('Physics', 'Dan Ionescu', 10.0)])`) },
          { name: "rounding and ties", files: G2, stdin: "Zoe\nArt\n8\n", call: "subject_ranking(read_data('grades.in'), 'Maths', 'Art', min_average=5)", value: "[('Art', 'Al Bo Cu', 8.0), ('Art', 'Zoe', 8.0), ('Art', 'Eva', 6.67), ('Maths', 'Zoe', 9.67)]" },
          { name: "nobody qualifies", files: G, stdin: IN, call: "subject_ranking(read_data('grades.in'), 'English Language', 'Physics', min_average=10.5)", value: "[]" } ] },
        { id: "c", points: 1, label: "delete_grade", tests: [
          { name: "the printed list", files: G, stdin: IN, check: chk(`_after(_shown([9, 8]), ['Ana Pop', 'Mara Stan'])`) },
          { name: "the last grade", files: G, stdin: "Dan Ionescu\nPhysics\n10\n", check: chk(`_after(_said("No grades left."), ['Dan Ionescu', 'Ana Pop'])`) },
          { name: "one occurrence, then the rest", files: G2, stdin: "Zoe\nArt\n8\n", call: "(lambda d: [list(delete_grade(d, 'Eva', 'Art', 5)), delete_grade(d, 'Zoe', 'Art', 7), list(delete_grade(d, 'Zoe', 'Art', 8)), delete_grade(d, 'Zoe', 'Art', 8), delete_grade(d, 'Zoe', 'Art', 8)])(read_data('grades.in'))", value: "[[10, 5], 'Not found!', [8], 'No grades left.', 'Not found!']" },
          { name: "unknown student or subject", files: G2, stdin: "Zoe\nArt\n8\n", call: "(lambda d: [delete_grade(d, 'Nobody', 'Art', 8), delete_grade(d, 'Eva', 'Maths', 8)])(read_data('grades.in'))", value: "['Not found!', 'Not found!']" } ] } ] } ] });
}

/* ------------------------------------------------------------ practice 2 */
{
const A = { "numbers.in": "3 4\n1 2 3 4 5\n6 7 8 1\n2 3 9\n" };
const A2 = { "numbers.in": "2 3\n5\n-1 5 0\n7 7\n" };
const S = { "songs.in": `Genre: Rock
Stone River / The Pebbles / 03:45
Night Train / Iron Birds / 04:10
Blue Door / The Pebbles / 02:59
Genre: Jazz
Slow Rain / Mia Lane / 05:20
Seven Steps / Mia Lane / 03:45
Genre: Folk Music
Old Mill / Hill Folk / 02:15
` };
const S2 = { "songs.in": `Genre: Pop
Zero / Ana / 10:00
Alpha / Ana / 02:00
Beta / Bo / 02:00
Alpha / Bo / 02:00
Genre: Slow Dance
Genre / Tango Trio / 03:59
` };
const IN = "Jazz\nTom Reed\nHome\n03:00\n";
T.push({
  id: "practice-02", title: "Practice test 2: a grid and a playlist", kind: "practice", minutes: 90, total: 10,
  intro: intro("Level: easy to medium."),
  problems: [
    { id: "1", title: "Mirror the rows, delete a column", points: 4,
      task: [
        "## a) read_grid (0.5 p)",
        "The first line of a text file contains two non-zero natural numbers n and m. The next lines contain in total n · m integers separated by spaces. The numbers can be spread over the lines in **any** way, not one row per line. Write a function `read_grid` with one parameter, the name of such a file, that returns a matrix with n rows and m columns (a list of lists), filled row by row with the numbers in the order from the file.",
        "## b) process_grid (2 p)",
        "Write a function `process_grid` that takes a matrix (a list of lists, at least one row and one column) and **modifies it** as follows:",
        "- reverse the order of the elements on the rows with index 0, 2, 4, ..., then",
        "- delete the column with the smallest sum (if several columns have this sum, the leftmost of them).",
        "## c) Print the result (0.5 p)",
        "Call `process_grid` for the matrix returned by `read_grid` for the file `numbers.in`. Print the result without brackets or commas: each row on its own line, the elements separated by a single space.",
        "## d) Frequent elements (1 p)",
        "Let G be the matrix returned by `read_grid` for `numbers.in`. Read a non-zero natural number k from the keyboard. Write to the file `frequent.out` the elements that appear at least k times in G, or the message `Impossible!` if there is none. Write them on the first line, separated by a single space, in descending order and without duplicates.",
        "## Example",
        "`numbers.in`:", ...code(A["numbers.in"]),
        "The matrix returned by `read_grid` is `[[1, 2, 3, 4], [5, 6, 7, 8], [1, 2, 3, 9]]`.",
        "Part c), on the screen:", "    4 3 2", "    5 6 7", "    9 3 2",
        "Part d), `frequent.out` for k = 2:", "    3 2 1",
        ORDER ],
      files: A, stdin: "2\n",
      starter: String.raw`# a) read_grid


# b) process_grid


# c) print the processed matrix


# d) read k, write frequent.out
`,
      solution: String.raw`def read_grid(file_name):
    with open(file_name) as f:
        numbers = [int(x) for x in f.read().split()]
    n = numbers[0]
    m = numbers[1]
    numbers = numbers[2:]
    return [numbers[i * m:(i + 1) * m] for i in range(n)]


def process_grid(G):
    for i in range(0, len(G), 2):
        G[i].reverse()
    sums = []
    for j in range(len(G[0])):
        sums.append(sum(row[j] for row in G))
    column = sums.index(min(sums))
    for row in G:
        del row[column]


# c)
G = read_grid("numbers.in")
process_grid(G)
for row in G:
    print(*row)

# d)
G = read_grid("numbers.in")
k = int(input("k = "))
count = {}
for row in G:
    for x in row:
        count[x] = count.get(x, 0) + 1
found = [x for x in count if count[x] >= k]
with open("frequent.out", "w") as g:
    if found:
        g.write(" ".join(str(x) for x in sorted(found, reverse=True)))
    else:
        g.write("Impossible!")
`,
      explain: [
        "**a)** The lines of the file do not match the rows, so read the whole text with `f.read().split()`: a newline is just another separator. Then cut slices of length m.",
        "**b)** `reverse()` changes the row itself. Compute the column sums **after** the mirroring. `index` returns the first position of the minimum, which is the leftmost column.",
        "`del row[column]` in `for row in G` is safe: the loop goes over the rows, and only the inside of each row changes.",
        "**d)** Count with a dictionary. The keys are already without duplicates.",
        "! Marks usually lost: reading the matrix line by line, `G[i] = reversed(G[i])` (this is not a list), the sums computed before the mirroring, using the modified matrix in d)." ],
      parts: [
        { id: "a", points: 0.5, label: "read_grid", tests: [
          { name: "the example", files: A, stdin: "2\n", call: "read_grid('numbers.in')", value: "[[1, 2, 3, 4], [5, 6, 7, 8], [1, 2, 3, 9]]" },
          { name: "one number on a line", files: A2, stdin: "2\n", call: "read_grid('numbers.in')", value: "[[5, -1, 5], [0, 7, 7]]" },
          { name: "more rows than columns", files: { ...A, "b.txt": "4 1\n1 2 3 4\n" }, stdin: "2\n", call: "read_grid('b.txt')", value: "[[1], [2], [3], [4]]" } ] },
        { id: "b", points: 2, label: "process_grid", tests: [
          { name: "the example", files: A, stdin: "2\n", call: "(lambda G: (process_grid(G), G)[1])([[1, 2, 3, 4], [5, 6, 7, 8], [1, 2, 3, 9]])", value: "[[4, 3, 2], [5, 6, 7], [9, 3, 2]]" },
          { name: "equal sums: the leftmost column", files: A, stdin: "2\n", call: "(lambda G: (process_grid(G), G)[1])([[1, 2, 3], [1, 2, 3]])", value: "[[2, 1], [2, 3]]" },
          { name: "negative numbers", files: A, stdin: "2\n", call: "(lambda G: (process_grid(G), G)[1])([[-5, 4, 9, 0]])", value: "[[0, 9, 4]]" } ] },
        { id: "c", points: 0.5, label: "print the matrix", tests: [
          { name: "the example", files: A, stdin: "2\n", check: chk(`_printed("4 3 2\\n5 6 7\\n9 3 2")`) },
          { name: "another file", files: A2, stdin: "2\n", check: chk(`_printed("-1 5\\n7 7")`) } ] },
        { id: "d", points: 1, label: "frequent.out", tests: [
          { name: "the example, k = 2", files: A, stdin: "2\n", outFiles: { "frequent.out": "3 2 1" } },
          { name: "k = 1, all the elements once", files: A2, stdin: "1\n", outFiles: { "frequent.out": "7 5 0 -1" } },
          { name: "nothing found", files: A, stdin: "3\n", outFiles: { "frequent.out": "Impossible!" } } ] } ] },
    { id: "2", title: "Playlist", points: 5,
      task: [
        "The file `songs.in` contains songs grouped by genre. A line of the form `Genre: genre_name` starts a new section. It is followed by one line for each song of that genre, of the form",
        "    title / artist / duration",
        "where `duration` has the form mm:ss (two digits for the minutes and two for the seconds). The names can have several words and do not contain `/`. Example:",
        ...code(S["songs.in"]),
        "## a) Store the data (2.5 p)", STORE, AUTO + " Keep the durations as text of the form mm:ss.",
        "## b) playlist (1.5 p)",
        "Write a function `playlist` with these parameters, in this order: the structure from a); a variable number of strings, names of genres; two strings `min_time` and `max_time` of the form mm:ss, with the default values `02:00` and `04:00`.",
        "The function returns a list of tuples `(title, artist, genre, duration)` with the songs of the given genres that last between `min_time` and `max_time` (both included). A genre that does not exist is ignored.",
        "The list is sorted in **descending** order by duration, then, in case of a tie, in ascending order by artist and then by title.",
        "Call the function for `Rock` and `Jazz` with the default limits and print the returned list. For the example it is (on a single line):",
        "    [('Seven Steps', 'Mia Lane', 'Jazz', '03:45'),", "     ('Stone River', 'The Pebbles', 'Rock', '03:45'),", "     ('Blue Door', 'The Pebbles', 'Rock', '02:59')]",
        "## c) add_song (1 p)",
        "Write a function `add_song` with these parameters, in this order: the structure from a), a genre, an artist, a title and a duration. The function adds the song to the genre and returns the number of songs of that genre after the update.",
        "- If the genre does not exist, it is created.",
        "- If the genre already has a song with this title by this artist, only its duration changes.",
        "Read from the keyboard, each on its own line: genre, artist, title, duration. Call the function and print its result. After the call, also print the structure.",
        ORDER ],
      files: S, stdin: IN,
      starter: String.raw`def read_data(file_name):
    # a) build and return your structure
    pass


# b) playlist


# c) add_song


data = read_data("songs.in")
# b) call playlist and print the list
# c) read the four values, call add_song, print the result and the structure
`,
      solution: String.raw`# structure: {genre: {(artist, title): duration}}
def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for line in f:
            line = line.strip()
            if line == "":
                continue
            if line.startswith("Genre: "):
                genre = line[len("Genre: "):]
                data[genre] = {}
            else:
                title, artist, duration = line.split(" / ")
                data[genre][(artist, title)] = duration
    return data


def seconds(duration):
    m, s = duration.split(":")
    return int(m) * 60 + int(s)


def playlist(data, *genres, min_time="02:00", max_time="04:00"):
    result = []
    for genre in genres:
        if genre in data:
            for (artist, title), duration in data[genre].items():
                if min_time <= duration <= max_time:
                    result.append((title, artist, genre, duration))
    result.sort(key=lambda t: (-seconds(t[3]), t[1], t[0]))
    return result


def add_song(data, genre, artist, title, duration):
    if genre not in data:
        data[genre] = {}
    data[genre][(artist, title)] = duration
    return len(data[genre])


data = read_data("songs.in")
print(playlist(data, "Rock", "Jazz"))
genre = input("genre = ")
artist = input("artist = ")
title = input("title = ")
duration = input("duration = ")
print(add_song(data, genre, artist, title, duration))
print(data)
`,
      explain: [
        "**a)** For each genre, a dictionary with the key (artist, title). This key makes c) one assignment: a new pair is added, an existing one gets the new duration.",
        "**b)** The durations have a fixed form, so they can be compared as strings. But a string cannot take a minus sign for a descending key, so convert it to seconds: `-seconds(duration)`.",
        "Another way is two sorts: first by artist and title, then by duration with `reverse=True`. The second sort keeps the order of equal elements.",
        "**c)** The order of the names is artist, title in the function, but title, artist in the file and in the tuples. Read the statement twice.",
        "! Marks usually lost: `reverse=True` for the whole key, only the title as a key (two artists can have songs with the same title), KeyError for a genre that does not exist, `if \"Genre\" in line` (a song can be called Genre)." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: S, stdin: IN, call: "read_data('songs.in')", check: chk(`_holds(got, ["Rock", "Jazz", "Folk Music", "Stone River", "Iron Birds", "The Pebbles", "Blue Door", "Mia Lane", "Hill Folk"])
assert len(_times(got)) == 6, f'the file has 6 songs, the structure has {len(_times(got))} durations'`) },
          { name: "the same title twice, a song called Genre", files: S2, stdin: "Pop\nX\nY\n01:00\n", call: "read_data('songs.in')", check: chk(`_holds(got, ["Pop", "Slow Dance", "Genre", "Tango Trio", "Ana", "Bo", "Alpha", "Beta", "Zero"])
assert len(_times(got)) == 5, f'the file has 5 songs, the structure has {len(_times(got))} durations'`) } ] },
        { id: "b", points: 1.5, label: "playlist", tests: [
          { name: "the printed example", files: S, stdin: IN, check: chk(`_shown([('Seven Steps', 'Mia Lane', 'Jazz', '03:45'), ('Stone River', 'The Pebbles', 'Rock', '03:45'), ('Blue Door', 'The Pebbles', 'Rock', '02:59')])`) },
          { name: "ties and other limits", files: S2, stdin: "Pop\nX\nY\n01:00\n", call: "playlist(read_data('songs.in'), 'Slow Dance', 'Nothing', 'Pop', max_time='10:00')", value: "[('Zero', 'Ana', 'Pop', '10:00'), ('Genre', 'Tango Trio', 'Slow Dance', '03:59'), ('Alpha', 'Ana', 'Pop', '02:00'), ('Alpha', 'Bo', 'Pop', '02:00'), ('Beta', 'Bo', 'Pop', '02:00')]" },
          { name: "only min_time given", files: S, stdin: IN, call: "playlist(read_data('songs.in'), 'Rock', min_time='03:00')", value: "[('Stone River', 'The Pebbles', 'Rock', '03:45')]" } ] },
        { id: "c", points: 1, label: "add_song", tests: [
          { name: "the printed result", files: S, stdin: IN, check: chk(`_after(_number(3), ['Tom Reed', 'Home', '03:00', 'Mia Lane'])`) },
          { name: "a new genre", files: S, stdin: "Opera\nAda Voce\nLa Notte\n09:09\n", check: chk(`_after(_number(1), ['Opera', 'La Notte', '09:09'])`) },
          { name: "an existing song changes", files: S2, stdin: "Pop\nX\nY\n01:00\n", call: "(lambda d: [add_song(d, 'Pop', 'Bo', 'Alpha', '07:07'), add_song(d, 'Pop', 'Cy', 'Alpha', '07:08'), add_song(d, 'New', 'Cy', 'Alpha', '07:08')])(read_data('songs.in'))", value: "[4, 5, 1]" } ] } ] } ] });
}

/* ------------------------------------------------------------ practice 3 */
{
const A = { "text.in": "the level of the river\nan old map\nanna saw a radar near the radio tower\non it\ncivic park\n" };
const A2 = { "text.in": "aa a aba\nbob   abba bulb\nabba area\n" };
const O = { "orders.in": `Maria Ionescu > green tea * 2 * 15.5
Dan Pop > coffee * 1 * 30
Maria Ionescu > coffee * 3 * 30
Eva Radu > green tea * 4 * 15.5
Maria Ionescu > green tea * 1 * 15.5
Dan Pop > dark chocolate * 5 * 8.25
Eva Radu > honey * 1 * 40
` };
const O2 = { "orders.in": `Zed > tea * 10 * 1.1
Abe > tea * 5 * 1.1
Abe > very dark tea * 1 * 5.5
Abe > tea * 5 * 1.1
Bea > tea * 10 * 1.1
Cat > very dark tea * 3 * 5.5
` };
const IN = "Maria Ionescu\ncoffee\n";
T.push({
  id: "practice-03", title: "Practice test 3: words and orders", kind: "practice", minutes: 90, total: 10,
  intro: intro("Level: medium, close to the official model."),
  problems: [
    { id: "1", title: "Long words", points: 4,
      task: [
        "## a) read_lines (0.5 p)",
        "Write a function `read_lines` with one parameter, the name of a text file that contains, on several lines, words written with lowercase letters and separated by spaces. The function returns a list of lists (called sublists); each sublist contains the words on one line.",
        "## b) process_lines (2 p)",
        "Write a function `process_lines` that takes a list of lists L like the one from a) and a natural number k ≥ 1 and **modifies** L as follows:",
        "- from each sublist, remove the words with fewer than k letters, then",
        "- delete from L the sublists that are now empty, then",
        "- order the sublists of L in descending order by their number of words; sublists with the same number of words keep their order.",
        "## c) Print the result (0.5 p)",
        "Call `process_lines` for the list returned by `read_lines` for the file `text.in` and for k = 4. Print the result without brackets or commas: each sublist on its own line, the words separated by a single space.",
        "## d) Same letter at both ends (1 p)",
        "Let L be the list returned by `read_lines` for `text.in`. Read a letter c from the keyboard. Write to the file `words.out` the words of L that begin **and** end with the letter c, or the message `Impossible!` if there is none. Write them one per line, without duplicates, in descending order by length, and alphabetically for equal lengths.",
        "## Example",
        "`text.in`:", ...code(A["text.in"]),
        "Part c), on the screen:", "    anna radar near radio tower", "    level river", "    civic park",
        "Part d), `words.out` for c = `r`:", "    radar", "    river",
        ORDER ],
      files: A, stdin: "r\n",
      starter: String.raw`# a) read_lines


# b) process_lines


# c) print the processed list for k = 4


# d) read c, write words.out
`,
      solution: String.raw`def read_lines(file_name):
    L = []
    with open(file_name) as f:
        for line in f:
            L.append(line.split())
    return L


def process_lines(L, k):
    new = []
    for row in L:
        row = [word for word in row if len(word) >= k]
        if row:
            new.append(row)
    new.sort(key=len, reverse=True)
    L[:] = new


# c)
L = read_lines("text.in")
process_lines(L, 4)
for row in L:
    print(*row)

# d)
L = read_lines("text.in")
c = input("c = ")
found = set()
for row in L:
    for word in row:
        if word[0] == c and word[-1] == c:
            found.add(word)
with open("words.out", "w") as g:
    if found:
        for word in sorted(found, key=lambda w: (-len(w), w)):
            g.write(word + "\n")
    else:
        g.write("Impossible!")
`,
      explain: [
        "**b)** Build the new list, sort it, then copy it into L with `L[:] = new`. With `L = new` the caller would see no change.",
        "Python's sort is stable: equal elements keep their order, also with `reverse=True`. So `sort(key=len, reverse=True)` is exactly what the statement asks.",
        "**d)** A word with one letter begins and ends with the same letter, and `word[0]`, `word[-1]` handle it. The key `(-len(w), w)` gives length descending and alphabetical order.",
        "! Marks usually lost: deleting empty sublists inside a `for` over L (two in a row: one survives), `sort(reverse=True)` without a key (it compares words), a list instead of a set in d)." ],
      parts: [
        { id: "a", points: 0.5, label: "read_lines", tests: [
          { name: "the example", files: A, stdin: "r\n", call: "read_lines('text.in')", value: "[['the', 'level', 'of', 'the', 'river'], ['an', 'old', 'map'], ['anna', 'saw', 'a', 'radar', 'near', 'the', 'radio', 'tower'], ['on', 'it'], ['civic', 'park']]" },
          { name: "several spaces", files: A2, stdin: "a\n", call: "read_lines('text.in')", value: "[['aa', 'a', 'aba'], ['bob', 'abba', 'bulb'], ['abba', 'area']]" } ] },
        { id: "b", points: 2, label: "process_lines", tests: [
          { name: "neighbouring empty sublists", files: A, stdin: "r\n", call: "(lambda L: (process_lines(L, 3), L)[1])([['a', 'b'], ['of'], ['one', 'to'], ['two', 'six', 'in'], ['ten']])", value: "[['two', 'six'], ['one'], ['ten']]" },
          { name: "equal lengths keep their order", files: A, stdin: "r\n", call: "(lambda L: (process_lines(L, 1), L)[1])([['z', 'y'], ['a', 'b'], ['m', 'n', 'o'], [], ['c', 'c']])", value: "[['m', 'n', 'o'], ['z', 'y'], ['a', 'b'], ['c', 'c']]" },
          { name: "nothing remains", files: A, stdin: "r\n", call: "(lambda L: (process_lines(L, 9), L)[1])([['one'], ['two']])", value: "[]" } ] },
        { id: "c", points: 0.5, label: "print the list", tests: [
          { name: "the example", files: A, stdin: "r\n", check: chk(`_printed("anna radar near radio tower\\nlevel river\\ncivic park")`) },
          { name: "another file", files: A2, stdin: "a\n", check: chk(`_printed("abba bulb\\nabba area")`) } ] },
        { id: "d", points: 1, label: "words.out", tests: [
          { name: "the example, c = r", files: A, stdin: "r\n", outFiles: { "words.out": "radar\nriver" } },
          { name: "one letter, duplicates, different lengths", files: A2, stdin: "a\n", outFiles: { "words.out": "abba\narea\naba\naa\na" } },
          { name: "nothing found", files: A, stdin: "z\n", outFiles: { "words.out": "Impossible!" } } ] } ] },
    { id: "2", title: "Shop orders", points: 5,
      task: [
        "Each line of the file `orders.in` describes a product bought by a client, in the form",
        "    client_name > product * quantity * unit_price",
        "The names of the client and of the product can have several words and do not contain `>` or `*`. The quantity is a natural number and the unit price is a real number. A client can buy the same product several times (on several lines): the quantities add up. The unit price of a product is always the same. Example:",
        ...code(O["orders.in"]),
        "(Maria Ionescu bought 2 + 1 = 3 packs of green tea.)",
        "## a) Store the data (2.5 p)", STORE, AUTO,
        "## b) best_clients (1.5 p)",
        "Write a function `best_clients` with these parameters, in this order: the structure from a); a variable number of strings, names of products; a number `min_total`. It is called like this: `best_clients(data, 'coffee', 'honey', min_total=50)`.",
        "The function returns a list of tuples `(client_name, products, total)`, where `products` is the set of the given products that the client bought, and `total` is the sum paid by the client for these products, rounded to 2 decimals. Only the clients who bought at least one of the products and have `total` ≥ `min_total` appear.",
        "The list is sorted in descending order by the number of products in the set, then in descending order by total, and then in ascending order by client name.",
        "Call the function for `green tea`, `coffee` and `honey` with `min_total=40` and print the returned list. For the example it is (the order inside a set does not matter):",
        "    [('Maria Ionescu', {'coffee', 'green tea'}, 136.5), ('Eva Radu', {'honey', 'green tea'}, 102.0)]",
        "## c) return_product (1 p)",
        "Write a function `return_product` with these parameters, in this order: the structure from a); a client name; a product; a number `quantity` with the default value 1. The client brings back this quantity of the product, so the bought quantity decreases.",
        "- If the client brings back the whole quantity or more, the product is deleted for this client. If the client has no products left, the client is deleted as well.",
        "- If the client does not exist or did not buy the product, nothing changes.",
        "The function returns the total value of the products the client still has, rounded to 2 decimals (0 if the client is not in the structure).",
        "Read from the keyboard, each on its own line, a client name and a product. Call the function without a value for `quantity` and print its result. After the call, also print the structure.",
        ORDER ],
      files: O, stdin: IN,
      starter: String.raw`def read_data(file_name):
    # a) build and return your structure
    pass


# b) best_clients


# c) return_product


data = read_data("orders.in")
# b) call best_clients and print the list
# c) read the client and the product, call return_product, print the result and the structure
`,
      solution: String.raw`# structure: {client: {product: [quantity, unit_price]}}
def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            client, rest = line.strip().split(" > ")
            product, quantity, price = rest.split(" * ")
            if client not in data:
                data[client] = {}
            if product not in data[client]:
                data[client][product] = [0, float(price)]
            data[client][product][0] += int(quantity)
    return data


def best_clients(data, *products, min_total):
    result = []
    for client in data:
        bought = set()
        total = 0
        for product in products:
            if product in data[client]:
                quantity, price = data[client][product]
                bought.add(product)
                total += quantity * price
        total = round(total, 2)
        if bought and total >= min_total:
            result.append((client, bought, total))
    result.sort(key=lambda t: (-len(t[1]), -t[2], t[0]))
    return result


def return_product(data, client, product, quantity=1):
    if client not in data:
        return 0
    if product in data[client]:
        data[client][product][0] -= quantity
        if data[client][product][0] <= 0:
            del data[client][product]
    if len(data[client]) == 0:
        del data[client]
        return 0
    return round(sum(q * p for q, p in data[client].values()), 2)


data = read_data("orders.in")
print(best_clients(data, "green tea", "coffee", "honey", min_total=40))
client = input("client = ")
product = input("product = ")
print(return_product(data, client, product))
print(data)
`,
      explain: [
        "**a)** `{client: {product: [quantity, unit_price]}}`. Start a new product with quantity 0, then add. The pair is a list because c) changes the quantity.",
        "**b)** Go through the given products, not through all the products of the client. Dan Pop bought only coffee, for 30, which is less than 40, so he does not appear.",
        "**c)** Treat the special cases one by one: unknown client, unknown product, quantity that reaches 0, client with nothing left.",
        "! Marks usually lost: `=` instead of `+=` when a product appears again, `{}` for an empty set, the price multiplied as a string, a product with quantity 0 or less left in the structure." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: O, stdin: IN, call: "read_data('orders.in')", check: chk(`_holds(got, ["Maria Ionescu", "Dan Pop", "Eva Radu", "green tea", "coffee", "dark chocolate", "honey"])`) },
          { name: "another file", files: O2, stdin: "Zed\ntea\n", call: "read_data('orders.in')", check: chk(`_holds(got, ["Zed", "Abe", "Bea", "Cat", "tea", "very dark tea"])`) } ] },
        { id: "b", points: 1.5, label: "best_clients", tests: [
          { name: "the printed example", files: O, stdin: IN, check: chk(`_shown([('Maria Ionescu', {'coffee', 'green tea'}, 136.5), ('Eva Radu', {'honey', 'green tea'}, 102.0)])`) },
          { name: "ties and added quantities", files: O2, stdin: "Zed\ntea\n", call: "best_clients(read_data('orders.in'), 'tea', 'very dark tea', min_total=11)", value: "[('Abe', {'tea', 'very dark tea'}, 16.5), ('Cat', {'very dark tea'}, 16.5), ('Bea', {'tea'}, 11.0), ('Zed', {'tea'}, 11.0)]" },
          { name: "min_total = 0: only real buyers", files: O, stdin: IN, call: "best_clients(read_data('orders.in'), 'honey', 'milk', min_total=0)", value: "[('Eva Radu', {'honey'}, 40.0)]" } ] },
        { id: "c", points: 1, label: "return_product", tests: [
          { name: "the printed result", files: O, stdin: IN, check: chk(`i = _said("106.5")
_after(i, ['Maria Ionescu', 'green tea', 'Eva Radu'])`) },
          { name: "the client disappears", files: { "orders.in": O["orders.in"] + "Lone Buyer > silver spoon * 1 * 77.5\n" }, stdin: "Lone Buyer\nsilver spoon\n", check: chk(`_after(_number(0), ['Dan Pop'], ['Lone Buyer', 'silver spoon'])`) },
          { name: "several returns", files: O, stdin: IN, call: "(lambda d: [return_product(d, 'Dan Pop', 'dark chocolate', 2), return_product(d, 'Dan Pop', 'coffee', 9), return_product(d, 'Dan Pop', 'honey'), return_product(d, 'Dan Pop', 'dark chocolate', 3), return_product(d, 'Dan Pop', 'coffee')])(read_data('orders.in'))", value: "[54.75, 24.75, 24.75, 0, 0]" },
          { name: "unknown client", files: O, stdin: IN, call: "return_product(read_data('orders.in'), 'Nobody', 'coffee')", value: "0" } ] } ] } ] });
}

/* ------------------------------------------------------------ practice 4 */
{
const A = { "cells.in": "4 5\n0 1 7\n0 4 10\n2 1 13\n2 4 -3\n2 1 4\n3 0 7\n" };
const A2 = { "cells.in": "3 3\n1 1 5\n1 1 -5\n2 2 1\n2 0 11\n0 2 97\n" };
const B = { "buses.in": `Line 41
University Square (08:00, 08:20, 23:50)
Old Town (08:15, 08:35)
North Station (08:30)
Line 7
Old Town (07:55, 09:10)
Green Park (08:05, 09:20)
Line 105
University Square (08:10, 12:00)
Line Street (12:30)
` };
const B2 = { "buses.in": `Line 9
Mill (10:00, 11:00)
Line 10
Mill (10:59, 10:01)
Lake (10:30)
Line 2
Mill (09:59, 10:30)
Hill Road (23:00, 23:30, 23:59)
` };
const IN = "7\n15\n";
T.push({
  id: "practice-04", title: "Practice test 4: a sparse matrix and buses", kind: "practice", minutes: 90, total: 10,
  intro: intro("Level: medium to hard. The parsing is a little less direct."),
  problems: [
    { id: "1", title: "Sparse matrix", points: 4,
      task: [
        "## a) read_cells (0.5 p)",
        "The first line of a text file contains two non-zero natural numbers n and m, the number of rows and columns of a matrix. Each of the next lines contains three integers `i j v`: the value v is **added** to the element on row i and column j (rows and columns are numbered from 0). All the elements are 0 at the beginning. Write a function `read_cells` with one parameter, the name of such a file, that returns the matrix as a list of lists.",
        "## b) process_matrix (2 p)",
        "Write a function `process_matrix` that takes a matrix (a list of lists) and **modifies it** as follows:",
        "- delete all the rows that contain only zeros, then",
        "- delete all the columns that contain only zeros.",
        "If all the elements are 0, the matrix becomes the empty list.",
        "## c) Print the result (0.5 p)",
        "Call `process_matrix` for the matrix returned by `read_cells` for the file `cells.in`. Print the result without brackets or commas: each row on its own line, the elements separated by a single space.",
        "## d) Prime numbers (1 p)",
        "Let M be the matrix returned by `read_cells` for `cells.in`. Read a natural number k from the keyboard. Write to the file `primes.out` the elements of M that are prime numbers and are greater than or equal to k, or the message `Impossible!` if there is none. Write them one per line, in descending order and without duplicates.",
        "## Example",
        "`cells.in`:", ...code(A["cells.in"]),
        "The matrix returned by `read_cells` is `[[0, 7, 0, 0, 10], [0, 0, 0, 0, 0], [0, 17, 0, 0, -3], [7, 0, 0, 0, 0]]`.",
        "Part c), on the screen:", "    0 7 10", "    0 17 -3", "    7 0 0",
        "Part d), `primes.out` for k = 5:", "    17", "    7",
        ORDER ],
      files: A, stdin: "5\n",
      starter: String.raw`# a) read_cells


# b) process_matrix


# c) print the processed matrix


# d) read k, write primes.out
`,
      solution: String.raw`def read_cells(file_name):
    with open(file_name) as f:
        n, m = f.readline().split()
        M = [[0] * int(m) for _ in range(int(n))]
        for line in f:
            if line.strip() != "":
                i, j, v = [int(x) for x in line.split()]
                M[i][j] += v
    return M


def process_matrix(M):
    M[:] = [row for row in M if any(x != 0 for x in row)]
    if len(M) == 0:
        return
    for j in range(len(M[0]) - 1, -1, -1):
        if all(row[j] == 0 for row in M):
            for row in M:
                del row[j]


def is_prime(x):
    if x < 2:
        return False
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True


# c)
M = read_cells("cells.in")
process_matrix(M)
for row in M:
    print(*row)

# d)
M = read_cells("cells.in")
k = int(input("k = "))
found = set()
for row in M:
    for x in row:
        if x >= k and is_prime(x):
            found.add(x)
with open("primes.out", "w") as g:
    if found:
        for x in sorted(found, reverse=True):
            g.write(str(x) + "\n")
    else:
        g.write("Impossible!")
`,
      explain: [
        "**a)** Build the zeros with `[[0] * m for _ in range(n)]`. `[[0] * m] * n` repeats the same row n times, so one change appears on every row. Use `+=`, because a cell can appear on several lines.",
        "**b)** Keep the good rows with `M[:] = ...`. For the columns go from the **last** to the first: after deleting column j, the columns still to be checked keep their positions.",
        "`sum(row) == 0` is not a test for a row of zeros: 5 and -5 also have the sum 0. Use `any(x != 0 for x in row)`.",
        "**d)** Numbers below 2, so also 0, 1 and the negative ones, are not prime. Try divisors only up to √x.",
        "! Marks usually lost: `[[0] * m] * n`, going from left to right when deleting columns, IndexError at `M[0]` when all the rows were deleted, 1 taken as a prime." ],
      parts: [
        { id: "a", points: 0.5, label: "read_cells", tests: [
          { name: "the example", files: A, stdin: "5\n", call: "read_cells('cells.in')", value: "[[0, 7, 0, 0, 10], [0, 0, 0, 0, 0], [0, 17, 0, 0, -3], [7, 0, 0, 0, 0]]" },
          { name: "values that cancel out", files: A2, stdin: "5\n", call: "read_cells('cells.in')", value: "[[0, 0, 97], [0, 0, 0], [11, 0, 1]]" },
          { name: "no cells at all", files: { ...A, "e.txt": "2 3\n" }, stdin: "5\n", call: "read_cells('e.txt')", value: "[[0, 0, 0], [0, 0, 0]]" } ] },
        { id: "b", points: 2, label: "process_matrix", tests: [
          { name: "the example", files: A, stdin: "5\n", call: "(lambda M: (process_matrix(M), M)[1])([[0, 7, 0, 0, 10], [0, 0, 0, 0, 0], [0, 17, 0, 0, -3], [7, 0, 0, 0, 0]])", value: "[[0, 7, 10], [0, 17, -3], [7, 0, 0]]" },
          { name: "neighbouring zero rows, sum 0", files: A, stdin: "5\n", call: "(lambda M: (process_matrix(M), M)[1])([[0, 0, 0, 0], [0, 0, 0, 0], [5, 0, 0, -5], [-5, 0, 0, 5]])", value: "[[5, -5], [-5, 5]]" },
          { name: "only zeros", files: A, stdin: "5\n", call: "(lambda M: (process_matrix(M), M)[1])([[0, 0], [0, 0]])", value: "[]" } ] },
        { id: "c", points: 0.5, label: "print the matrix", tests: [
          { name: "the example", files: A, stdin: "5\n", check: chk(`_printed("0 7 10\\n0 17 -3\\n7 0 0")`) },
          { name: "another file", files: A2, stdin: "5\n", check: chk(`_printed("0 97\\n11 1")`) } ] },
        { id: "d", points: 1, label: "primes.out", tests: [
          { name: "the example, k = 5", files: A, stdin: "5\n", outFiles: { "primes.out": "17\n7" } },
          { name: "0 and 1 are not prime", files: A2, stdin: "0\n", outFiles: { "primes.out": "97\n11" } },
          { name: "k itself counts", files: A2, stdin: "97\n", outFiles: { "primes.out": "97" } },
          { name: "nothing found", files: A, stdin: "18\n", outFiles: { "primes.out": "Impossible!" } } ] } ] },
    { id: "2", title: "Bus timetable", points: 5,
      task: [
        "The file `buses.in` contains the timetable of several bus lines. A line of the form `Line number` starts the section of a bus line. It is followed by one line for each stop, of the form",
        "    stop_name (times)",
        "`stop_name` can have several words separated by a single space and contains no brackets. `times` are times of the form hh:mm separated by a comma and a space, in any order. A stop appears at most once for a bus line. Example:",
        ...code(B["buses.in"]),
        "(`Line Street` is a stop, not a new section: it has times in brackets.)",
        "## a) Store the data (2.5 p)", STORE, AUTO + " Keep the times as text of the form hh:mm.",
        "## b) stop_schedule (1.5 p)",
        "Write a function `stop_schedule` with these parameters, in this order: the structure from a); a variable number of strings, names of stops; two strings `min_time` and `max_time` of the form hh:mm. It is called like this: `stop_schedule(data, 'Old Town', min_time='08:00', max_time='09:00')`.",
        "The function returns a list of tuples `(stop_name, line, times)`, where `line` is the number of the bus line (an integer) and `times` is the list, in ascending order, of the times between `min_time` and `max_time` (both included) when this line leaves from the stop. If there is no such time, the tuple does not appear.",
        "The list is sorted in descending order by the number of times, then in ascending order by the name of the stop, and then in ascending order by the line number (7 comes before 41).",
        "Call the function for `University Square` and `Old Town`, between 08:00 and 12:00, and print the returned list. For the example it is (on a single line):",
        "    [('Old Town', 41, ['08:15', '08:35']), ('University Square', 41, ['08:00', '08:20']),", "     ('University Square', 105, ['08:10', '12:00']), ('Old Town', 7, ['09:10'])]",
        "## c) delay (1 p)",
        "Write a function `delay` with these parameters, in this order: the structure from a); the number of a bus line (an integer); a natural number `minutes`; a variable number of strings, names of stops.",
        "The function adds `minutes` minutes to all the times of this line at the given stops. If no stop is given, it does this for **all** the stops of the line. A time that would reach 24:00 or more is deleted. A given stop that the line does not have is ignored.",
        "The function returns the total number of times the line still has, at all its stops (0 if the line does not exist).",
        "Read from the keyboard, each on its own line, the number of a line and a number of minutes. Call the function for all the stops of the line and print its result. After the call, also print the structure.",
        ORDER ],
      files: B, stdin: IN,
      starter: String.raw`def read_data(file_name):
    # a) build and return your structure
    pass


# b) stop_schedule


# c) delay


data = read_data("buses.in")
# b) call stop_schedule and print the list
# c) read the line and the minutes, call delay, print the result and the structure
`,
      solution: String.raw`# structure: {line: {stop: [times]}}
def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for text in f:
            text = text.strip()
            if text == "":
                continue
            if "(" in text:
                stop, times = text.split(" (")
                data[line][stop] = times[:-1].split(", ")
            else:
                line = int(text.split()[1])
                data[line] = {}
    return data


def stop_schedule(data, *stops, min_time, max_time):
    result = []
    for line in data:
        for stop in stops:
            if stop in data[line]:
                times = sorted(t for t in data[line][stop] if min_time <= t <= max_time)
                if times:
                    result.append((stop, line, times))
    result.sort(key=lambda t: (-len(t[2]), t[0], t[1]))
    return result


def delay(data, line, minutes, *stops):
    if line not in data:
        return 0
    if len(stops) == 0:
        stops = list(data[line])
    for stop in stops:
        if stop in data[line]:
            new_times = []
            for t in data[line][stop]:
                h, m = t.split(":")
                total = int(h) * 60 + int(m) + minutes
                if total < 24 * 60:
                    new_times.append(f"{total // 60:02d}:{total % 60:02d}")
            data[line][stop] = new_times
    return sum(len(times) for times in data[line].values())


data = read_data("buses.in")
print(stop_schedule(data, "University Square", "Old Town", min_time="08:00", max_time="12:00"))
line = int(input("line = "))
minutes = int(input("minutes = "))
print(delay(data, line, minutes))
print(data)
`,
      explain: [
        "**a)** The bracket tells the two kinds of lines apart. The word `Line` at the start is not enough, because a stop can be called `Line Street`. Split at `\" (\"`, drop the last character `)`, then split at `\", \"`.",
        "Convert the number of the bus line to `int`. As strings, `'105' < '41' < '7'`, and the last sort key would be wrong.",
        "**b)** Times of the form hh:mm can be compared as strings.",
        "**c)** For adding, go through minutes: `total = h * 60 + m + minutes`, then back with `//` and `%`. The format `:02d` writes 9 as 09. `*stops` is an empty tuple when no stop is given.",
        "! Marks usually lost: times like `9:5` after the delay, 24:10 left in the timetable, returning only the times of the given stops, `if stops == None` (it is an empty tuple, not None)." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: B, stdin: IN, call: "read_data('buses.in')", check: chk(`_holds(got, ["University Square", "Old Town", "North Station", "Green Park", "Line Street"], [41, 7, 105])
assert len(_times(got)) == 13, f'the file has 13 times, the structure has {len(_times(got))}'`) },
          { name: "another file", files: B2, stdin: "9\n1\n", call: "read_data('buses.in')", check: chk(`_holds(got, ["Mill", "Lake", "Hill Road"], [9, 10, 2])
assert len(_times(got)) == 10, f'the file has 10 times, the structure has {len(_times(got))}'`) } ] },
        { id: "b", points: 1.5, label: "stop_schedule", tests: [
          { name: "the printed example", files: B, stdin: IN, check: chk(`_shown([('Old Town', 41, ['08:15', '08:35']), ('University Square', 41, ['08:00', '08:20']), ('University Square', 105, ['08:10', '12:00']), ('Old Town', 7, ['09:10'])])`) },
          { name: "limits, order of the times, line numbers", files: B2, stdin: "9\n1\n", call: "stop_schedule(read_data('buses.in'), 'Mill', 'Lake', min_time='10:00', max_time='11:00')", value: "[('Mill', 9, ['10:00', '11:00']), ('Mill', 10, ['10:01', '10:59']), ('Lake', 10, ['10:30']), ('Mill', 2, ['10:30'])]" },
          { name: "nothing found", files: B2, stdin: "9\n1\n", call: "stop_schedule(read_data('buses.in'), 'Mill', 'Moon', min_time='20:00', max_time='21:00')", value: "[]" } ] },
        { id: "c", points: 1, label: "delay", tests: [
          { name: "the printed result", files: B, stdin: IN, check: chk(`_after(_number(4), ['08:10', '09:25', '08:20', '09:35'])`) },
          { name: "times after midnight are deleted", files: B, stdin: "41\n10\n", check: chk(`_after(_number(5), ['08:30', '08:45', '08:40'], ['24:00', '23:50'])`) },
          { name: "some stops, then again", files: B2, stdin: "9\n1\n", call: "(lambda d: [delay(d, 2, 1, 'Hill Road', 'Moon'), delay(d, 2, 29, 'Hill Road'), delay(d, 2, 13 * 60 + 45, 'Mill'), delay(d, 2, 30)])(read_data('buses.in'))", value: "[4, 3, 2, 0]" },
          { name: "the new times are used", files: B2, stdin: "9\n1\n", call: "(lambda d: (delay(d, 9, 65), delay(d, 77, 5), d)[1:])(read_data('buses.in'))", check: chk(`assert got[0] == 0, 'an unknown line should give 0'
t = _times(got[1])
assert '11:05' in t and '12:05' in t, '10:00 and 11:00 delayed by 65 minutes should become 11:05 and 12:05'
assert '10:59' in t and '23:59' in t, 'the other lines should not change'`) } ] } ] } ] });
}

/* ------------------------------------------------------------ practice 5 */
{
const A = { "square.in": "1 2 3\n4 5 6\n1 2 3\n" };
const A2 = { "square.in": "5 -1 5 5\n0 0 0 0\n-3 4 4 -3\n5 5 5 5\n" };
const M = { "matches.in": `Group A
Lions 3 - 1 Black Bears
Wolves 2 - 2 Lions
Black Bears 0 - 1 Wolves
Group B
Red Foxes 1 - 0 Eagles
Eagles 4 - 4 Hawks
Group C
Sharks 2 - 0 Old Crabs
` };
const M2 = { "matches.in": `Group North East
Team 2 10 - 0 Team 1
Team 1 3 - 0 Real
Real 1 - 0 Team 2
Group B
Zebras 1 - 1 Ants
Bees 0 - 0 Ants
Bees 2 - 2 Zebras
Group A
Xeno 1 - 0 Yaks
` };
const IN = "A\nLions\n";
T.push({
  id: "practice-05", title: "Practice test 5: rotation and football groups", kind: "practice", minutes: 90, total: 10,
  intro: intro("Level: hard. The structure you choose in problem 2 decides how long part c) takes."),
  problems: [
    { id: "1", title: "Rotate and search squares", points: 4,
      task: [
        "## a) read_square (0.5 p)",
        "Write a function `read_square` with one parameter, the name of a text file that contains a square matrix of integers: each line contains one row, the elements separated by spaces. The function returns the matrix as a list of lists.",
        "## b) process_square (2 p)",
        "Write a function `process_square` that takes a square matrix (a list of lists) and **modifies it** as follows:",
        "- rotate the matrix by 90 degrees clockwise (the first column, read from bottom to top, becomes the first row), then",
        "- from each row, delete the repeated values, keeping only the first occurrence of each value.",
        "## c) Print the result (0.5 p)",
        "Call `process_square` for the matrix returned by `read_square` for the file `square.in`. Print the result without brackets or commas: each row on its own line, the elements separated by a single space.",
        "## d) The best k x k square (1 p)",
        "Let M be the matrix returned by `read_square` for `square.in`, with n rows. Read a non-zero natural number k from the keyboard. Among all the squares of k x k neighbouring elements of M, find the largest sum of the elements. Write to the file `squares.out` this sum on the first line. On the next lines write the positions of **all** the squares with this sum: the row and the column of the top left corner (numbered from 0), separated by a space, in ascending order by row and then by column. If k > n, write only the message `Impossible!`",
        "## Example",
        "`square.in`:", ...code(A["square.in"]),
        "Part c), on the screen:", "    1 4", "    2 5", "    3 6",
        "Part d), `squares.out` for k = 2:", "    16", "    0 1", "    1 1",
        ORDER ],
      files: A, stdin: "2\n",
      starter: String.raw`# a) read_square


# b) process_square


# c) print the processed matrix


# d) read k, write squares.out
`,
      solution: String.raw`def read_square(file_name):
    M = []
    with open(file_name) as f:
        for line in f:
            if line.strip() != "":
                M.append([int(x) for x in line.split()])
    return M


def process_square(M):
    n = len(M)
    rotated = []
    for j in range(n):
        row = []
        for i in range(n - 1, -1, -1):
            if M[i][j] not in row:
                row.append(M[i][j])
        rotated.append(row)
    M[:] = rotated


# c)
M = read_square("square.in")
process_square(M)
for row in M:
    print(*row)

# d)
M = read_square("square.in")
n = len(M)
k = int(input("k = "))
with open("squares.out", "w") as g:
    if k > n:
        g.write("Impossible!")
    else:
        best = None
        places = []
        for i in range(n - k + 1):
            for j in range(n - k + 1):
                s = 0
                for r in range(i, i + k):
                    s += sum(M[r][j:j + k])
                if best is None or s > best:
                    best = s
                    places = [(i, j)]
                elif s == best:
                    places.append((i, j))
        g.write(str(best) + "\n")
        for i, j in places:
            g.write(f"{i} {j}\n")
`,
      explain: [
        "**b)** Row j of the rotated matrix is column j of the old one, read from the bottom to the top. Build it in a new list, because writing over M would destroy values still needed, and copy it at the end with `M[:] = rotated`.",
        "The repeated values can be skipped while the row is built. `list(set(row))` would lose the order.",
        "**d)** There are n - k + 1 possible positions on each direction. When a larger sum appears, start a new list of places; for an equal sum, add to it. The loops already give the required order.",
        "Start with `best = None`, not 0: with negative numbers all the sums can be below 0. The cost is O(n² · k²), good enough here.",
        "! Marks usually lost: rotation in the wrong direction (check the first row by hand), `range(n - k)` (it misses the last position), `best = 0`, the last case k = n." ],
      parts: [
        { id: "a", points: 0.5, label: "read_square", tests: [
          { name: "the example", files: A, stdin: "2\n", call: "read_square('square.in')", value: "[[1, 2, 3], [4, 5, 6], [1, 2, 3]]" },
          { name: "4 x 4", files: A2, stdin: "2\n", call: "read_square('square.in')", value: "[[5, -1, 5, 5], [0, 0, 0, 0], [-3, 4, 4, -3], [5, 5, 5, 5]]" } ] },
        { id: "b", points: 2, label: "process_square", tests: [
          { name: "the example", files: A, stdin: "2\n", call: "(lambda M: (process_square(M), M)[1])([[1, 2, 3], [4, 5, 6], [1, 2, 3]])", value: "[[1, 4], [2, 5], [3, 6]]" },
          { name: "the direction of the rotation", files: A, stdin: "2\n", call: "(lambda M: (process_square(M), M)[1])([[1, 2, 3], [4, 5, 6], [7, 8, 9]])", value: "[[7, 4, 1], [8, 5, 2], [9, 6, 3]]" },
          { name: "repeated values, order kept", files: A, stdin: "2\n", call: "(lambda M: (process_square(M), M)[1])([[9, 1, 0, 2], [3, 1, 0, 8], [9, 1, 5, 2], [9, 1, 0, 8]])", value: "[[9, 3], [1], [0, 5], [8, 2]]" },
          { name: "1 x 1", files: A, stdin: "2\n", call: "(lambda M: (process_square(M), M)[1])([[4]])", value: "[[4]]" } ] },
        { id: "c", points: 0.5, label: "print the matrix", tests: [
          { name: "the example", files: A, stdin: "2\n", check: chk(`_printed("1 4\\n2 5\\n3 6")`) },
          { name: "4 x 4", files: A2, stdin: "2\n", check: chk(`_printed("5 -3 0\\n5 4 0 -1\\n5 4 0\\n5 -3 0")`) } ] },
        { id: "d", points: 1, label: "squares.out", tests: [
          { name: "the example, k = 2", files: A, stdin: "2\n", outFiles: { "squares.out": "16\n0 1\n1 1" } },
          { name: "k = 1, many places", files: A2, stdin: "1\n", outFiles: { "squares.out": "5\n0 0\n0 2\n0 3\n3 0\n3 1\n3 2\n3 3" } },
          { name: "negative sums, k = n", files: { "square.in": "-5 -2\n-2 -7\n" }, stdin: "2\n", outFiles: { "squares.out": "-16\n0 0" } },
          { name: "only negative elements", files: { "square.in": "-5 -2\n-2 -7\n" }, stdin: "1\n", outFiles: { "squares.out": "-2\n0 1\n1 0" } },
          { name: "k > n", files: A, stdin: "4\n", outFiles: { "squares.out": "Impossible!" } } ] } ] },
    { id: "2", title: "Football groups", points: 5,
      task: [
        "The file `matches.in` contains the results of the matches of a tournament. A line of the form `Group group_name` starts the section of a group. It is followed by one line for each match, of the form",
        "    first_team goals1 - goals2 second_team",
        "The names of the groups and of the teams can have several words separated by a single space. No team name starts with the word Group. Two teams of the same group play each other at most once. Example:",
        ...code(M["matches.in"]),
        "## a) Store the data (2.5 p)", STORE, AUTO,
        "## b) standings (1.5 p)",
        "Write a function `standings` with these parameters, in this order: the structure from a); a variable number of strings, names of groups; a number `min_points` with the default value 0.",
        "A win brings 3 points, a draw 1 point, a defeat 0 points. The function returns a list of tuples `(group_name, team, points, goal_difference)` for the teams of the given groups that have at least `min_points` points. `goal_difference` is the number of goals scored minus the number of goals received by the team.",
        "The list is sorted in ascending order by group, then in descending order by points, then in descending order by goal difference, and then in ascending order by team.",
        "Call the function for the groups `B` and `A` with `min_points=1` and print the returned list. For the example it is (on a single line):",
        "    [('A', 'Lions', 4, 2), ('A', 'Wolves', 4, 1),", "     ('B', 'Red Foxes', 3, 1), ('B', 'Hawks', 1, 0), ('B', 'Eagles', 1, -1)]",
        "## c) cancel_team (1 p)",
        "Write a function `cancel_team` with these parameters, in this order: the structure from a), the name of a group and the name of a team. The team leaves the tournament: the function deletes all the matches it played in that group and returns the number of matches left in the group. The other teams lose the points and goals from the deleted matches.",
        "- If no match is left, the group is deleted and the function returns the message `Group 'group_name' was deleted.`",
        "- If the group does not exist or the team played no match in it, nothing changes and the function returns the message `Not found!`",
        "Read from the keyboard, each on its own line, the name of a group and the name of a team. Call the function and print its result. After the call, also print the structure.",
        ORDER ],
      files: M, stdin: IN,
      starter: String.raw`def read_data(file_name):
    # a) build and return your structure
    pass


# b) standings


# c) cancel_team


data = read_data("matches.in")
# b) call standings and print the list
# c) read the group and the team, call cancel_team, print the result and the structure
`,
      solution: String.raw`# structure: {group: [(team1, goals1, goals2, team2), ...]}
def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for line in f:
            line = line.strip()
            if line == "":
                continue
            if line.startswith("Group "):
                group = line[len("Group "):]
                data[group] = []
            else:
                left, right = line.split(" - ")
                team1, goals1 = left.rsplit(" ", 1)
                goals2, team2 = right.split(" ", 1)
                data[group].append((team1, int(goals1), int(goals2), team2))
    return data


def standings(data, *groups, min_points=0):
    result = []
    for group in groups:
        table = {}
        for team1, goals1, goals2, team2 in data[group]:
            for team, scored, received in [(team1, goals1, goals2), (team2, goals2, goals1)]:
                if team not in table:
                    table[team] = [0, 0]
                if scored > received:
                    table[team][0] += 3
                elif scored == received:
                    table[team][0] += 1
                table[team][1] += scored - received
        for team, (points, difference) in table.items():
            if points >= min_points:
                result.append((group, team, points, difference))
    result.sort(key=lambda t: (t[0], -t[2], -t[3], t[1]))
    return result


def cancel_team(data, group, team):
    if group not in data:
        return "Not found!"
    left = [match for match in data[group] if team != match[0] and team != match[3]]
    if len(left) == len(data[group]):
        return "Not found!"
    if len(left) == 0:
        del data[group]
        return f"Group '{group}' was deleted."
    data[group] = left
    return len(left)


data = read_data("matches.in")
print(standings(data, "B", "A", min_points=1))
group = input("group = ")
team = input("team = ")
print(cancel_team(data, group, team))
print(data)
`,
      explain: [
        "**a)** Read all the parts before you choose the structure. If you store only points and goals per team, you cannot undo a match in c). So keep the list of matches of each group.",
        "Parsing: split at `\" - \"`. On the left the goals are the **last** word, so `rsplit(\" \", 1)` cuts once from the right. On the right they are the **first** word, so `split(\" \", 1)`. Names like `Team 2` stay whole.",
        "**b)** Each match is seen from both sides with a small inner loop, so the rules are written once. The key is `(group, -points, -difference, team)`.",
        "**c)** Filter the matches. If the length did not change, the team was not there. A team that played only against the cancelled team disappears from the standings, which is right: it has no matches left.",
        "! Marks usually lost: `split()` on all spaces (names with several words break), comparing goals as strings (`'10' < '9'`), updating only one of the two teams, an empty group left in the structure." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: M, stdin: IN, call: "read_data('matches.in')", check: chk(`_holds(got, ["Lions", "Black Bears", "Wolves", "Red Foxes", "Eagles", "Hawks", "Sharks", "Old Crabs"], [3, 4, 0, 1, 2])`) },
          { name: "team names with numbers", files: M2, stdin: "B\nAnts\n", call: "read_data('matches.in')", check: chk(`_holds(got, ["Team 1", "Team 2", "Real", "Zebras", "Ants", "Bees"], [10, 3, 0])`) } ] },
        { id: "b", points: 1.5, label: "standings", tests: [
          { name: "the printed example", files: { ...M }, stdin: IN, check: chk(`_shown([('A', 'Lions', 4, 2), ('A', 'Wolves', 4, 1), ('B', 'Red Foxes', 3, 1), ('B', 'Hawks', 1, 0), ('B', 'Eagles', 1, -1)])`) },
          { name: "10 goals, ties decided by the name", files: M2, stdin: "B\nAnts\n", call: "standings(read_data('matches.in'), 'North East', 'B')", value: "[('B', 'Ants', 2, 0), ('B', 'Bees', 2, 0), ('B', 'Zebras', 2, 0), ('North East', 'Team 2', 3, 9), ('North East', 'Real', 3, -2), ('North East', 'Team 1', 3, -7)]" },
          { name: "one group, min_points = 3", files: M, stdin: IN, call: "standings(read_data('matches.in'), 'C', min_points=3)", value: "[('C', 'Sharks', 3, 2)]" } ] },
        { id: "c", points: 1, label: "cancel_team", tests: [
          { name: "the printed result", files: M, stdin: IN, check: chk(`_after(_number(1), ['Black Bears', 'Wolves', 'Hawks'], ['Lions'])`) },
          { name: "the group disappears", files: M, stdin: "C\nOld Crabs\n", check: chk(`_after(_said("Group 'C' was deleted."), ['Lions', 'Eagles'], ['Sharks', 'Old Crabs'])`) },
          { name: "several calls", files: M, stdin: IN, call: "(lambda d: [cancel_team(d, 'B', 'Hawks'), cancel_team(d, 'B', 'Hawks'), cancel_team(d, 'A', 'Eagles'), cancel_team(d, 'B', 'Eagles'), cancel_team(d, 'B', 'Red Foxes'), cancel_team(d, 'A', 'Wolves')])(read_data('matches.in'))", value: `[1, 'Not found!', 'Not found!', "Group 'B' was deleted.", 'Not found!', 1]` } ] } ] } ] });
}

/* ------------------------------------------------------------ practice 6 */
{
const A = { "rows.in": "1 4-7 2 3 9\n5 5 3 2-4\n8-10\n7 3 3 1\n" };
const A2 = { "rows.in": "10-12 1\n12 11 10 9-9 20\n12 12\n" };
const R = { "rentals.in": `Car: Dacia Logan ; B-10-ABC
Ana Pop ; 03.01.2026 - 07.01.2026 ; 35.5
Dan Ionescu ; 20.01.2026 - 02.02.2026 ; 30
Ana Pop ; 10.01.2026 - 12.01.2026 ; 40
Car: Skoda Fabia ; CJ-22-XYZ
Mara Stan ; 28.12.2025 - 05.01.2026 ; 50
Car: Dacia Logan ; IS-07-DEF
Eva Radu ; 01.02.2026 - 03.02.2026 ; 33
Car: Tesla Model 3 ; B-99-EEE
Ana Pop ; 15.01.2026 - 16.01.2026 ; 120.25
` };
const R2 = { "rentals.in": `Car: Fiat Panda ; B-02-BBB
Zoe ; 26.02.2024 - 28.02.2024 ; 20
Al ; 02.03.2024 - 03.03.2024 ; 10
Car: Fiat Panda ; B-01-AAA
Zoe ; 27.02.2024 - 01.03.2024 ; 20
Car: Opel ; B-03-CCC
Al ; 29.02.2024 - 29.02.2024 ; 80
Zoe ; 30.12.2024 - 31.12.2024 ; 80
Al ; 05.01.2024 - 06.01.2024 ; 80
` };
const IN = "B-10-ABC\nAna Pop\n5\n";
T.push({
  id: "practice-06", title: "Practice test 6: ranges and car rentals", kind: "practice", minutes: 90, total: 10,
  intro: intro("Level: the hardest of the six, a little above the real test. If you finish it in 90 minutes, you are ready."),
  problems: [
    { id: "1", title: "Ranges and increasing runs", points: 4,
      task: [
        "## a) read_rows (0.5 p)",
        "Each line of a text file contains elements separated by a single space. An element is a natural number, or a range of the form `a-b` (natural numbers, a ≤ b), which stands for all the numbers a, a + 1, ..., b. Write a function `read_rows` with one parameter, the name of such a file, that returns a list of lists; each sublist contains the numbers on one line, with the ranges replaced by their numbers.",
        "For the file in the example the result is `[[1, 4, 5, 6, 7, 2, 3, 9], [5, 5, 3, 2, 3, 4], [8, 9, 10], [7, 3, 3, 1]]`.",
        "## b) process_rows (2 p)",
        "Write a function `process_rows` that takes a list of non-empty lists L and a natural number k and **modifies** L as follows:",
        "- from each sublist, delete the longest strictly increasing sequence of **neighbouring** elements (if several have the same length, the leftmost one), then",
        "- delete from L the sublists that are now empty, then",
        "- rotate each sublist to the right by k positions: at each step the last element moves to the front. k can be larger than the length of the sublist.",
        "## c) Print the result (0.5 p)",
        "Call `process_rows` for the list returned by `read_rows` for the file `rows.in` and for k = 1. Print the result without brackets or commas: each sublist on its own line, the elements separated by a single space.",
        "## d) Numbers in several rows (1 p)",
        "Let L be the list returned by `read_rows` for `rows.in`. Read a non-zero natural number k from the keyboard. Write to the file `common.out` the numbers that appear in at least k **different** sublists of L, or the message `Impossible!` if there is none. For each number write a line of the form `number: rows`, where `rows` are the positions of the sublists that contain it, numbered from 1, in ascending order, separated by a single space. The lines are sorted in descending order by how many sublists contain the number, and then in ascending order by the number.",
        "## Example",
        "`rows.in`:", ...code(A["rows.in"]),
        "Part c), on the screen:", "    9 2 3", "    3 5 5", "    1 3 3",
        "Part d), `common.out` for k = 2:", "    3: 1 2 4", "    1: 1 4", "    2: 1 2", "    4: 1 2", "    5: 1 2", "    7: 1 4", "    9: 1 3",
        ORDER ],
      files: A, stdin: "2\n",
      starter: String.raw`# a) read_rows


# b) process_rows


# c) print the processed list for k = 1


# d) read k, write common.out
`,
      solution: String.raw`def read_rows(file_name):
    L = []
    with open(file_name) as f:
        for line in f:
            row = []
            for element in line.split():
                if "-" in element:
                    a, b = element.split("-")
                    row.extend(range(int(a), int(b) + 1))
                else:
                    row.append(int(element))
            L.append(row)
    return L


def longest_run(row):
    best_start = 0
    best_length = 0
    start = 0
    for i in range(len(row)):
        if i > 0 and row[i] <= row[i - 1]:
            start = i
        if i - start + 1 > best_length:
            best_length = i - start + 1
            best_start = start
    return best_start, best_length


def process_rows(L, k):
    new = []
    for row in L:
        start, length = longest_run(row)
        row = row[:start] + row[start + length:]
        if row:
            shift = k % len(row)
            row = row[len(row) - shift:] + row[:len(row) - shift]
            new.append(row)
    L[:] = new


# c)
L = read_rows("rows.in")
process_rows(L, 1)
for row in L:
    print(*row)

# d)
L = read_rows("rows.in")
k = int(input("k = "))
places = {}
for i in range(len(L)):
    for x in set(L[i]):
        if x not in places:
            places[x] = []
        places[x].append(i + 1)
found = [x for x in places if len(places[x]) >= k]
found.sort(key=lambda x: (-len(places[x]), x))
with open("common.out", "w") as g:
    if found:
        for x in found:
            g.write(f"{x}: " + " ".join(str(i) for i in places[x]) + "\n")
    else:
        g.write("Impossible!")
`,
      explain: [
        "**a)** `extend(range(a, b + 1))` adds all the numbers of a range. Do not forget the + 1.",
        "**b)** One pass finds the run: a new run starts at i when `row[i] <= row[i - 1]`. The strict `>` in the comparison with the best length keeps the leftmost run.",
        "Rotate with slices. `k % len(row)` handles a large k, and it is safe only after the empty rows are out, otherwise it is a division by zero. `row[-shift:]` is wrong for shift = 0, because `row[-0:]` is the whole row; `row[len(row) - shift:]` is right.",
        "**d)** A dictionary from number to the list of positions. `set(L[i])` makes each row count once for a number. The positions come out in ascending order, because the rows are visited in order.",
        "! Marks usually lost: the last run forgotten when the row ends in the middle of it, counting a number twice in one row, positions from 0, ZeroDivisionError for an empty row." ],
      parts: [
        { id: "a", points: 0.5, label: "read_rows", tests: [
          { name: "the example", files: A, stdin: "2\n", call: "read_rows('rows.in')", value: "[[1, 4, 5, 6, 7, 2, 3, 9], [5, 5, 3, 2, 3, 4], [8, 9, 10], [7, 3, 3, 1]]" },
          { name: "ranges with several digits, a = b", files: A2, stdin: "2\n", call: "read_rows('rows.in')", value: "[[10, 11, 12, 1], [12, 11, 10, 9, 20], [12, 12]]" } ] },
        { id: "b", points: 2, label: "process_rows", tests: [
          { name: "the example, k = 2", files: A, stdin: "2\n", call: "(lambda L: (process_rows(L, 2), L)[1])([[1, 4, 5, 6, 7, 2, 3, 9], [5, 5, 3, 2, 3, 4], [8, 9, 10], [7, 3, 3, 1]])", value: "[[3, 9, 2], [5, 3, 5], [3, 1, 3]]" },
          { name: "leftmost run, the run at the end", files: A, stdin: "2\n", call: "(lambda L: (process_rows(L, 0), L)[1])([[3, 4, 1, 2, 0], [9, 8, 1, 2, 3], [5, 5]])", value: "[[1, 2, 0], [9, 8], [5]]" },
          { name: "k larger than the row, neighbouring empty rows", files: A, stdin: "2\n", call: "(lambda L: (process_rows(L, 7), L)[1])([[1], [1, 2], [6, 5, 4, 3], [1, 2, 0]])", value: "[[3, 5, 4], [0]]" } ] },
        { id: "c", points: 0.5, label: "print the list", tests: [
          { name: "the example", files: A, stdin: "2\n", check: chk(`_printed("9 2 3\\n3 5 5\\n1 3 3")`) },
          { name: "another file", files: A2, stdin: "2\n", check: chk(`_printed("1\\n10 12 11\\n12")`) } ] },
        { id: "d", points: 1, label: "common.out", tests: [
          { name: "the example, k = 2", files: A, stdin: "2\n", outFiles: { "common.out": "3: 1 2 4\n1: 1 4\n2: 1 2\n4: 1 2\n5: 1 2\n7: 1 4\n9: 1 3" } },
          { name: "repeated in the same row", files: A2, stdin: "2\n", outFiles: { "common.out": "12: 1 2 3\n10: 1 2\n11: 1 2" } },
          { name: "nothing found", files: A, stdin: "4\n", outFiles: { "common.out": "Impossible!" } } ] } ] },
    { id: "2", title: "Car rentals", points: 5,
      task: [
        "The file `rentals.in` contains the rentals of a company. A line of the form `Car: model ; plate` starts the section of a car. The plate number is unique, but several cars can have the same model. It is followed by one line for each rental of this car, of the form",
        "    client_name ; first_day - last_day ; price_per_day",
        "The days have the form dd.mm.yyyy and both the first and the last day are paid. The price is a real number. The rentals of a car are in any order and never have a day in common. The names can have several words and do not contain `;`. Example:",
        ...code(R["rentals.in"]),
        "You may use the module `datetime`.",
        "## a) Store the data (2.5 p)", STORE, AUTO,
        "## b) income (1.5 p)",
        "Write a function `income` with these parameters, in this order: the structure from a); a variable number of strings, names of models; two strings `start` and `end` of the form dd.mm.yyyy. It is called like this: `income(data, 'Opel', start='01.01.2026', end='31.01.2026')`.",
        "The function returns a list of tuples `(plate, model, days, total)` for the cars of the given models, where `days` is the number of rented days of the car between `start` and `end` (both included), and `total` is the money received for these days, rounded to 2 decimals. Only the days inside the interval count, even if a rental starts before it or ends after it. A car with no rented day in the interval does not appear.",
        "The list is sorted in descending order by total, then in descending order by the number of days, and then in ascending order by plate.",
        "Call the function for `Skoda Fabia` and `Dacia Logan` from 05.01.2026 to 31.01.2026 and print the returned list. For the example it is:",
        "    [('B-10-ABC', 'Dacia Logan', 18, 586.5), ('CJ-22-XYZ', 'Skoda Fabia', 1, 50.0)]",
        "(For the first car: 3 days · 35.5 + 12 days · 30 + 3 days · 40.)",
        "## c) extend_rental (1 p)",
        "Write a function `extend_rental` with these parameters, in this order: the structure from a), a plate number, a client name and a non-zero natural number of days. The function extends the **latest** rental of this car by this client (the one with the latest first day) by the given number of days and returns the new last day, a string of the form dd.mm.yyyy.",
        "- If the car does not exist or the client never rented it, nothing changes and the function returns `Not found!`",
        "- If the extended rental would have a day in common with another rental of the car, nothing changes and the function returns `Not possible!`",
        "Read from the keyboard, each on its own line: a plate number, a client name and a number of days. Call the function and print its result. After the call, also print the structure.",
        ORDER ],
      files: R, stdin: IN,
      starter: String.raw`from datetime import datetime, timedelta


def read_data(file_name):
    # a) build and return your structure
    pass


# b) income


# c) extend_rental


data = read_data("rentals.in")
# b) call income and print the list
# c) read the plate, the client and the days, call extend_rental, print the result and the structure
`,
      solution: String.raw`from datetime import datetime, timedelta

FORM = "%d.%m.%Y"


# structure: {plate: [model, [[client, first_day, last_day, price], ...]]}
def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for line in f:
            line = line.strip()
            if line == "":
                continue
            if line.startswith("Car: "):
                model, plate = line[len("Car: "):].split(" ; ")
                data[plate] = [model, []]
            else:
                client, period, price = line.split(" ; ")
                first, last = period.split(" - ")
                first = datetime.strptime(first, FORM)
                last = datetime.strptime(last, FORM)
                data[plate][1].append([client, first, last, float(price)])
    return data


def income(data, *models, start, end):
    start = datetime.strptime(start, FORM)
    end = datetime.strptime(end, FORM)
    result = []
    for plate, (model, rentals) in data.items():
        if model in models:
            days = 0
            total = 0
            for client, first, last, price in rentals:
                common = (min(last, end) - max(first, start)).days + 1
                if common > 0:
                    days += common
                    total += common * price
            if days > 0:
                result.append((plate, model, days, round(total, 2)))
    result.sort(key=lambda t: (-t[3], -t[2], t[0]))
    return result


def extend_rental(data, plate, client, extra):
    if plate not in data:
        return "Not found!"
    rentals = data[plate][1]
    mine = [r for r in rentals if r[0] == client]
    if len(mine) == 0:
        return "Not found!"
    rental = max(mine, key=lambda r: r[1])
    new_last = rental[2] + timedelta(days=extra)
    for other in rentals:
        if other is not rental and other[1] <= new_last and rental[1] <= other[2]:
            return "Not possible!"
    rental[2] = new_last
    return new_last.strftime(FORM)


data = read_data("rentals.in")
print(income(data, "Skoda Fabia", "Dacia Logan", start="05.01.2026", end="31.01.2026"))
plate = input("plate = ")
client = input("client = ")
extra = int(input("days = "))
print(extend_rental(data, plate, client, extra))
print(data)
`,
      explain: [
        "**a)** The plate is unique, so it is the key. The model is not unique (two Dacia Logan), so it cannot be. Convert the days with `strptime`: as strings of the form dd.mm.yyyy they do not compare correctly (`'03.02.2026' < '20.01.2026'`).",
        "**b)** The common part of two intervals starts at the later of the two starts and ends at the earlier of the two ends. Its length is `(min(ends) - max(starts)).days + 1`. The + 1 is there because both ends count. Zero or less means no common day.",
        "**c)** Two intervals have a common day when each of them starts before (or when) the other ends. Check **all** the other rentals before you change anything. `other is not rental` skips the rental itself.",
        "`max(mine, key=...)` finds the latest rental of the client, and `timedelta` handles the months and the leap years.",
        "! Marks usually lost: one day too few because of the missing + 1, the model as a key, dates compared as strings, the first rental extended instead of the latest, the structure changed before the check." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: R, stdin: IN, call: "read_data('rentals.in')", check: chk(`_holds(got, ["Dacia Logan", "Skoda Fabia", "Tesla Model 3", "B-10-ABC", "CJ-22-XYZ", "IS-07-DEF", "B-99-EEE", "Ana Pop", "Dan Ionescu", "Mara Stan", "Eva Radu"], [35.5, 30, 40, 50, 33, 120.25])`) },
          { name: "same model twice", files: R2, stdin: "B-03-CCC\nAl\n1\n", call: "read_data('rentals.in')", check: chk(`_holds(got, ["Fiat Panda", "Opel", "B-01-AAA", "B-02-BBB", "B-03-CCC", "Zoe", "Al"], [20, 10, 80])`) } ] },
        { id: "b", points: 1.5, label: "income", tests: [
          { name: "the printed example", files: R, stdin: IN, check: chk(`_shown([('B-10-ABC', 'Dacia Logan', 18, 586.5), ('CJ-22-XYZ', 'Skoda Fabia', 1, 50.0)])`) },
          { name: "leap year and ties", files: R2, stdin: "B-03-CCC\nAl\n1\n", call: "income(read_data('rentals.in'), 'Opel', 'Fiat Panda', start='27.02.2024', end='02.03.2024')", value: "[('B-01-AAA', 'Fiat Panda', 4, 80.0), ('B-03-CCC', 'Opel', 1, 80.0), ('B-02-BBB', 'Fiat Panda', 3, 50.0)]" },
          { name: "over the new year, one model", files: R, stdin: IN, call: "income(read_data('rentals.in'), 'Skoda Fabia', 'Tesla Model 3', start='30.12.2025', end='03.01.2026')", value: "[('CJ-22-XYZ', 'Skoda Fabia', 5, 250.0)]" },
          { name: "nothing in the interval", files: R, stdin: IN, call: "income(read_data('rentals.in'), 'Dacia Logan', start='13.01.2026', end='19.01.2026')", value: "[]" } ] },
        { id: "c", points: 1, label: "extend_rental", tests: [
          { name: "the printed result", files: R, stdin: IN, check: chk(`_after(_said("17.01.2026"), ['Ana Pop', 'Dan Ionescu', 'B-10-ABC'])`) },
          { name: "touching the next rental", files: R, stdin: "B-10-ABC\nAna Pop\n8\n", check: chk(`_after(_said("Not possible!"), ['Ana Pop', 'Dan Ionescu'])`) },
          { name: "the limit, then one day more", files: R, stdin: IN, call: "(lambda d: [extend_rental(d, 'B-10-ABC', 'Ana Pop', 8), extend_rental(d, 'B-10-ABC', 'Ana Pop', 7), extend_rental(d, 'B-10-ABC', 'Ana Pop', 1), extend_rental(d, 'B-10-ABC', 'Dan Ionescu', 30)])(read_data('rentals.in'))", value: "['Not possible!', '19.01.2026', 'Not possible!', '04.03.2026']" },
          { name: "the latest rental, leap year, not found", files: R2, stdin: "B-03-CCC\nAl\n1\n", call: "(lambda d: [extend_rental(d, 'B-03-CCC', 'Al', 1), extend_rental(d, 'B-03-CCC', 'Zoe', 2), extend_rental(d, 'B-02-BBB', 'Zoe', 2), extend_rental(d, 'B-02-BBB', 'Zoe', 1), extend_rental(d, 'B-01-AAA', 'Al', 1), extend_rental(d, 'B-77-XXX', 'Al', 1)])(read_data('rentals.in'))", value: "['01.03.2024', '02.01.2025', '01.03.2024', 'Not possible!', 'Not found!', 'Not found!']" } ] } ] } ] });
}

window.PY_TESTS = (window.PY_TESTS || []).concat(T);
})();
