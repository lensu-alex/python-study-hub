/* Laboratory tests, part 1: the official model and real papers from past years, translated and auto-checked.
   Format: tools/CONTENT-GUIDE.md (PY_TESTS). The structure a student builds in problem 2 a) is free, so the
   tests never look at its form: LIB only walks through it and looks for the names and numbers of the file. */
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
const AUTO = "! For the automatic check only (not on the paper): put the reading in a function `read_data(file_name)` that returns your structure. The form of the structure is your choice.";
const ORDER = "! Solve the parts in order in one program. Print exactly what is asked, with no extra text on those lines (the text inside `input(...)` does not count).";
const RULES = ["You have 90 minutes. On the day you may use only the offline Python documentation.", "The problems are worth 9 points and 1 point is given for free, so the maximum is 10."];

const T = [];

/* ------------------------------------------------------------ official model 2026-2027 = 2022-2023 version 1 */
{
const M1 = { "matrix.in": "9\n25\n600\n1105\n5011\n270\n9\n1105\n304\n700\n" };
const M2 = { "matrix.in": "4\n-7\n7\n16\n-7\n" };
const M3 = { "matrix.in": "9\n1\n2\n3\n4\n5\n6\n7\n0\n7\n" };
const S = { "scores.in": `Team Magic Potions
Smurfette : 18 26 10 12 21 5 17
Papa Smurf : 15 25 16 50 7 27 11 40
Baby Smurf : 9 4 25 13 8 14
Team Experienced Fighters
Chef Smurf : 40 60 50 20 30 19
Grandpa Smurf : 25 40 50 25 30 17 15
King Smurf : 60 30 25 40 25 50 18 5
Team We Are the Best
Lucky Smurf : 25 50 60 40 25 50
Clumsy Smurf : 3 1 2 5 4 1 1 2 5 1
` };
const S2 = { "scores.in": `Team Red
Zoe : 10 10 20
Teamster Bob : 10 20 10
Adam Van Dam : 7
Team Blue Sky Team
Zoe : 20 10 10
Eve : 20 20 1
` };
T.push({
  id: "model-2026", title: "Official model 2026-2027 (the real test of January 2023, version 1)", kind: "past", year: 2026, minutes: 90, total: 10,
  intro: ["This is the model published for this year. It is, word for word, version 1 of the real test of 15 January 2023, so it shows well what to expect.", ...RULES],
  problems: [
    { id: "1", title: "Square matrix from a file", points: 4,
      task: [
        "## a) read_matrix (0.5 p)",
        "Write a function `read_matrix` with one parameter, the name of a text file. The first line of the file contains a natural number n ≥ 4 which is a perfect square. Each of the next n lines contains one integer. The function returns a square matrix, as a list of lists, with the n numbers placed row by row in the order in which they appear in the file.",
        "For the file in the example the returned matrix is `[[25, 600, 1105], [5011, 270, 9], [1105, 304, 700]]`.",
        "## b) process_matrix (2 p)",
        "Write a function `process_matrix` that takes a square matrix, given as a list of lists, and **modifies it** as follows:",
        "- from every element of each row, subtract the element of that row that is on the main diagonal, then",
        "- from each row, delete the element that is on the main diagonal.",
        "## c) Print the result (0.5 p)",
        "The file `matrix.in` has the structure described in a). Call `process_matrix` on the matrix returned by `read_matrix` for `matrix.in`. Print the resulting matrix without brackets or commas: each row on its own line, the elements separated by a single space.",
        "## d) Digit sum (1 p)",
        "Let M be the matrix returned by `read_matrix` for `matrix.in`. Read a non-zero natural number k from the keyboard. Write to the file `numbers.out` the elements of M whose digit sum equals k (ignore the minus sign of a negative number), or the message `Impossible!` if there is none. The elements are written on the first line, separated by a single space, in ascending order and without duplicates.",
        "## Example",
        "`matrix.in`:",
        "    9", "    25", "    600", "    1105", "    5011", "    270", "    9", "    1105", "    304", "    700",
        "Part c), on the screen:",
        "    575 1080", "    4741 -261", "    405 -396",
        "Part d), `numbers.out` for k = 7:",
        "    25 304 700 1105 5011",
        ORDER ],
      files: M1, stdin: "7\n",
      starter: String.raw`# a) read_matrix


# b) process_matrix


# c) print the processed matrix


# d) read k, write numbers.out
`,
      solution: String.raw`def read_matrix(file_name):
    with open(file_name) as f:
        n = int(f.readline())
        numbers = [int(f.readline()) for _ in range(n)]
    size = round(n ** 0.5)
    matrix = []
    for i in range(size):
        matrix.append(numbers[i * size:(i + 1) * size])
    return matrix


def process_matrix(M):
    for i in range(len(M)):
        d = M[i][i]
        for j in range(len(M[i])):
            M[i][j] -= d
        del M[i][i]


def digit_sum(x):
    return sum(int(c) for c in str(abs(x)))


# c)
M = read_matrix("matrix.in")
process_matrix(M)
for row in M:
    print(*row)

# d)
M = read_matrix("matrix.in")
k = int(input("k = "))
found = set()
for row in M:
    for x in row:
        if digit_sum(x) == k:
            found.add(x)
with open("numbers.out", "w") as g:
    if found:
        g.write(" ".join(str(x) for x in sorted(found)))
    else:
        g.write("Impossible!")
`,
      explain: [
        "**a)** Read all n numbers into one list, then cut it into slices of length √n. Row i is `numbers[i * size:(i + 1) * size]`.",
        "**b)** Save the diagonal element in `d` **before** the loop. If you write `M[i][j] -= M[i][i]`, the diagonal becomes 0 in the middle of the row and the elements after it stay unchanged.",
        "Delete by position with `del M[i][i]` (or `M[i].pop(i)`). `M[i].remove(0)` deletes the *first* 0, which can be another element equal to the diagonal one.",
        "**c)** `print(*row)` prints the elements separated by one space.",
        "**d)** Part b) changed the matrix, so read it again. A set removes the duplicates, `sorted` puts the numbers (not the strings) in order. `abs` is needed because `int('-')` is an error.",
        "! Marks usually lost: using the modified matrix in d), sorting strings instead of numbers, forgetting `Impossible!`, printing the list with its brackets, returning a new matrix in b) instead of modifying the one received." ],
      parts: [
        { id: "a", points: 0.5, label: "read_matrix", tests: [
          { name: "the example", files: M1, stdin: "7\n", call: "read_matrix('matrix.in')", value: "[[25, 600, 1105], [5011, 270, 9], [1105, 304, 700]]" },
          { name: "2 x 2, another file name", files: { ...M1, "other.txt": "4\n-1\n0\n3\n-20\n" }, stdin: "7\n", call: "read_matrix('other.txt')", value: "[[-1, 0], [3, -20]]" },
          { name: "4 x 4", files: { "matrix.in": "16\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n" }, stdin: "7\n", call: "read_matrix('matrix.in')", value: "[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]" } ] },
        { id: "b", points: 2, label: "process_matrix", tests: [
          { name: "the example", files: M1, stdin: "7\n", call: "(lambda M: (process_matrix(M), M)[1])([[25, 600, 1105], [5011, 270, 9], [1105, 304, 700]])", value: "[[575, 1080], [4741, -261], [405, -396]]" },
          { name: "the diagonal value appears twice on a row", files: M1, stdin: "7\n", call: "(lambda M: (process_matrix(M), M)[1])([[1, 2, 3], [4, 5, 6], [7, 0, 7]])", value: "[[1, 2], [-1, 1], [0, -7]]" },
          { name: "2 x 2 with negative numbers", files: M1, stdin: "7\n", call: "(lambda M: (process_matrix(M), M)[1])([[-3, 4], [0, -5]])", value: "[[7], [5]]" } ] },
        { id: "c", points: 0.5, label: "print the matrix", tests: [
          { name: "the example", files: M1, stdin: "7\n", check: chk(`_printed("575 1080\\n4741 -261\\n405 -396")`) },
          { name: "2 x 2", files: M2, stdin: "7\n", check: chk(`_printed("14\\n23")`) },
          { name: "equal elements", files: M3, stdin: "7\n", check: chk(`_printed("1 2\\n-1 1\\n0 -7")`) } ] },
        { id: "d", points: 1, label: "numbers.out", tests: [
          { name: "the example, k = 7", files: M1, stdin: "7\n", outFiles: { "numbers.out": "25 304 700 1105 5011" } },
          { name: "nothing found", files: M1, stdin: "50\n", outFiles: { "numbers.out": "Impossible!" } },
          { name: "negative numbers and duplicates", files: M2, stdin: "7\n", outFiles: { "numbers.out": "-7 7 16" } },
          { name: "one match", files: M1, stdin: "6\n", outFiles: { "numbers.out": "600" } } ] } ] },
    { id: "2", title: "Darts in the Smurf village", points: 5,
      task: [
        "In the Smurf village a darts competition was organised for teams with at least two members. The text file `scores.in` contains the names of the teams, their members and the scores of each member.",
        "The word `Team` at the beginning of a line marks the start of a new section about one team:",
        "- a line of the form `Team team_name`, where `team_name` may consist of several words separated by a single space;",
        "- then, for each member of that team, a line of the form `member_name : scores`, where `member_name` may consist of several words separated by a single space, and `scores` are several natural numbers separated by a single space.",
        "An example of such a file:",
        ...S["scores.in"].trim().split("\n").map(l => "    " + l),
        "## a) Store the data (2.5 p)",
        "Store the data from the file in a single data structure so that the next parts can be answered as efficiently as possible.",
        AUTO,
        "## b) award_winners (1.5 p)",
        "Write a function `award_winners` with these parameters, in this order: the structure from a); a variable number of distinct natural numbers, possible scores in the game; a natural number `K` ≥ 1. It is called like this: `award_winners(data, 50, 25, 40, K=3)`.",
        "The function returns a list of tuples `(team_name, member_name, score_list, average)` for the players who obtained at least K scores equal to some of the scores received as parameters, where:",
        "- `score_list` is the list, in ascending order, of **all** the scores of the player that are among the scores received as parameters (a score obtained twice appears twice);",
        "- `average` is the arithmetic mean of `score_list`, with at most 2 decimals.",
        "The list is sorted in descending order by average, then, in case of a tie, in ascending order by team name and then by member name.",
        "Call the function for the scores 50, 25, 40, 60, 30, 45 and K = 3 and print the returned list. For the example it is:",
        "    [('Experienced Fighters', 'Chef Smurf', [30, 40, 50, 60], 45.0),", "     ('We Are the Best', 'Lucky Smurf', [25, 25, 40, 50, 50, 60], 41.67),", "     ('Experienced Fighters', 'King Smurf', [25, 25, 30, 40, 50, 60], 38.33),", "     ('Magic Potions', 'Papa Smurf', [25, 40, 50], 38.33),", "     ('Experienced Fighters', 'Grandpa Smurf', [25, 25, 30, 40, 50], 34.0)]",
        "(`print` shows it on a single line; it is split here only to fit the page.)",
        "## c) delete (1 p)",
        "Write a function `delete` with these parameters, in this order: the structure from a), a string `team_name` and a string `member_name`, the name of a player of that team.",
        "The function removes the player and their scores from the team and returns a list with the names of the players remaining in that team. If fewer than 2 players remain, the function deletes from the structure the remaining player X and the team as well, and returns the message `Deleted both player 'X' and team 'team_name'.`",
        "Read from the keyboard a team name e and then a player name j, each on its own line. Call `delete` to remove player j from team e and print its result (the list or the message). After the call, also print the structure.",
        ORDER ],
      files: S, stdin: "Magic Potions\nBaby Smurf\n",
      starter: String.raw`def read_data(file_name):
    # a) build and return your structure
    pass


# b) award_winners


# c) delete


data = read_data("scores.in")
# b) call award_winners and print the list
# c) read e and j, call delete, print the result and the structure
`,
      solution: String.raw`# structure: {team: {member: [scores]}}
def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for line in f:
            line = line.strip()
            if line == "":
                continue
            if line.startswith("Team "):
                team = line[5:]
                data[team] = {}
            else:
                name, scores = line.split(" : ")
                data[team][name] = [int(x) for x in scores.split()]
    return data


def award_winners(data, *scores, K):
    result = []
    for team in data:
        for member in data[team]:
            good = sorted(x for x in data[team][member] if x in scores)
            if len(good) >= K:
                average = round(sum(good) / len(good), 2)
                result.append((team, member, good, average))
    result.sort(key=lambda t: (-t[3], t[0], t[1]))
    return result


def delete(data, team_name, member_name):
    del data[team_name][member_name]
    left = list(data[team_name])
    if len(left) >= 2:
        return left
    del data[team_name]
    return f"Deleted both player '{left[0]}' and team '{team_name}'."


data = read_data("scores.in")
print(award_winners(data, 50, 25, 40, 60, 30, 45, K=3))
e = input("team = ")
j = input("player = ")
print(delete(data, e, j))
print(data)
`,
      explain: [
        "**a)** A dictionary of dictionaries: `{team: {member: [scores]}}`. The variable `team` remembers the last `Team` line, and every member line goes to that team. This way c) needs only two `del`.",
        "Test the marker with the space, `startswith(\"Team \")`, so that a player called Teamster does not look like a team. Convert the scores to `int`.",
        "**b)** `*scores` collects the variable number of arguments in a tuple. A parameter after it can only be given by name, so the call is `K=3`.",
        "The key `(-average, team, member)` sorts the average descending and the names ascending. The minus works only for numbers.",
        "**c)** Take the list of names after the deletion. With fewer than 2 names left, save the last name for the message before deleting the team.",
        "! Marks usually lost: a set for `score_list` (it loses repeated scores), scores kept as strings, `K` written before `*scores`, `reverse=True` (it reverses the names too), forgetting to print the structure at the end." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: S, stdin: "Magic Potions\nBaby Smurf\n", call: "read_data('scores.in')", check: chk(`_holds(got, ["Magic Potions", "Experienced Fighters", "We Are the Best", "Smurfette", "Papa Smurf", "Baby Smurf", "Chef Smurf", "Grandpa Smurf", "King Smurf", "Lucky Smurf", "Clumsy Smurf"], [18, 27, 14, 19, 60, 3])`) },
          { name: "tricky names", files: S2, stdin: "Red\nZoe\n", call: "read_data('scores.in')", check: chk(`_holds(got, ["Red", "Blue Sky Team", "Teamster Bob", "Adam Van Dam", "Eve", "Zoe"], [7, 1, 20])`) } ] },
        { id: "b", points: 1.5, label: "award_winners", tests: [
          { name: "the printed example", files: S, stdin: "Magic Potions\nBaby Smurf\n", check: chk(`_shown([('Experienced Fighters', 'Chef Smurf', [30, 40, 50, 60], 45.0), ('We Are the Best', 'Lucky Smurf', [25, 25, 40, 50, 50, 60], 41.67), ('Experienced Fighters', 'King Smurf', [25, 25, 30, 40, 50, 60], 38.33), ('Magic Potions', 'Papa Smurf', [25, 40, 50], 38.33), ('Experienced Fighters', 'Grandpa Smurf', [25, 25, 30, 40, 50], 34.0)])`) },
          { name: "repeated scores and ties on the average", files: S2, stdin: "Red\nAdam Van Dam\n", call: "award_winners(read_data('scores.in'), 10, 20, K=2)", value: "[('Blue Sky Team', 'Eve', [20, 20], 20.0), ('Blue Sky Team', 'Zoe', [10, 10, 20], 13.33), ('Red', 'Teamster Bob', [10, 10, 20], 13.33), ('Red', 'Zoe', [10, 10, 20], 13.33)]" },
          { name: "one score, K = 1", files: S, stdin: "Magic Potions\nBaby Smurf\n", call: "award_winners(read_data('scores.in'), 5, K=1)", value: "[('Experienced Fighters', 'King Smurf', [5], 5.0), ('Magic Potions', 'Smurfette', [5], 5.0), ('We Are the Best', 'Clumsy Smurf', [5, 5], 5.0)]" },
          { name: "nobody qualifies", files: S, stdin: "Magic Potions\nBaby Smurf\n", call: "award_winners(read_data('scores.in'), 99, 98, K=1)", value: "[]" } ] },
        { id: "c", points: 1, label: "delete", tests: [
          { name: "two players remain", files: S, stdin: "Magic Potions\nBaby Smurf\n", check: chk(`_after(_shown(['Smurfette', 'Papa Smurf'], True), ['Smurfette', 'Chef Smurf'], ['Baby Smurf'])`) },
          { name: "the team disappears", files: S, stdin: "We Are the Best\nLucky Smurf\n", check: chk(`_after(_said("Deleted both player 'Clumsy Smurf' and team 'We Are the Best'."), ['King Smurf'], ['Clumsy Smurf', 'Lucky Smurf', 'We Are the Best'])`) },
          { name: "same player name in two teams", files: S2, stdin: "Red\nAdam Van Dam\n", call: "(lambda d: [delete(d, 'Blue Sky Team', 'Zoe'), sorted(delete(d, 'Red', 'Adam Van Dam'))])(read_data('scores.in'))", value: `["Deleted both player 'Eve' and team 'Blue Sky Team'.", ['Teamster Bob', 'Zoe']]` },
          { name: "two deletions in a row", files: S, stdin: "Magic Potions\nBaby Smurf\n", call: "(lambda d: [sorted(delete(d, 'Magic Potions', 'Papa Smurf')), delete(d, 'Magic Potions', 'Smurfette')])(read_data('scores.in'))", value: `[['Baby Smurf', 'Smurfette'], "Deleted both player 'Baby Smurf' and team 'Magic Potions'."]` } ] } ] } ] });
}

/* ------------------------------------------------------------ January 2023, version 2 */
{
const W = { "words.in": `anna ate a nice orange near our house
the queue moved quite quickly
red cherries
small
we have sweet tomatoes and juicy melons
` };
const W2 = { "words.in": "aeiou   bcd\nbanana cocoa   banana\n" };
const D = { "competition.in": `Sneezy
trampoline 20 15 25 30 25
weights 0.25 0.75 1.5 1.25
Bashful
weights 1.0 0.5 1.25 1.5
Dopey
weights 0.75 0.25 1.0 0.25 1.25
trampoline 35 20 20 15 30
Doc
trampoline 20 30 25 15 15 20
Happy
weights 1.25 1.5 1.75 1.0
trampoline 25 30 35 40 20 30
Sleepy
trampoline 15 25 20
Grumpy
weights 0.75 1.0 0.25 1.5 1.25
` };
const D2 = { "competition.in": `Zed
weights 2.0 2.0 2.0
trampoline 10 90 10 90
Abe
weights 1.5 2.0 9.5
Moe
trampoline 50 50
` };
const IN = "trampoline\nSleepy\n30 40\n";
T.push({
  id: "past-2023-v2", title: "January 2023, version 2", kind: "past", year: 2023, minutes: 90, total: 10,
  intro: ["The real test of 15 January 2023, version 2, translated from Romanian. The words of problem 1 were replaced by English ones, so its example is new.", ...RULES],
  problems: [
    { id: "1", title: "Lists of words", points: 4,
      task: [
        "## a) read_words (0.5 p)",
        "Write a function `read_words` with one parameter, the name of a text file that contains, on several lines, words written only with lowercase letters and separated by spaces. The function returns a list of lists (called sublists); the elements of a sublist are the words on one line of the file.",
        "## b) process_words (2 p)",
        "Write a function `process_words` that takes a list of lists L like the one returned in a) and a natural number n ≥ 1, and **modifies** L as follows:",
        "- at the end of each sublist, add the word formed by joining the last letter of every word in that sublist, then",
        "- from each sublist, remove all the words that do not contain at least n vowels (a, e, i, o, u).",
        "## c) Print the result (0.5 p)",
        "The file `words.in` has the structure described in a). Call `process_words` for the list L returned by `read_words` for `words.in` and for n = 3. Print the resulting list without brackets or commas: each sublist on its own line, its elements separated by a single space (an empty sublist gives an empty line).",
        "## d) Words that contain w (1 p)",
        "Let L be the list returned by `read_words` for `words.in`. Read a word w from the keyboard. Write to the file `words.out` the words of L that contain w, or the message `Impossible!` if there is none. The words are written on the first line, separated by a single space, without duplicates and in alphabetical order.",
        "## Example",
        "`words.in`:",
        ...W["words.in"].trim().split("\n").map(l => "    " + l),
        "Part c), on the screen (the fourth line is empty):",
        "    orange house aeaeerre", "    queue quite eedey", "    cherries", "    ", "    tomatoes",
        "Part d), `words.out` for w = `ui`:",
        "    juicy quickly quite",
        ORDER ],
      files: W, stdin: "ui\n",
      starter: String.raw`# a) read_words


# b) process_words


# c) print the processed list for n = 3


# d) read w, write words.out
`,
      solution: String.raw`def read_words(file_name):
    L = []
    with open(file_name) as f:
        for line in f:
            L.append(line.split())
    return L


def count_vowels(word):
    count = 0
    for letter in word:
        if letter in "aeiou":
            count += 1
    return count


def process_words(L, n):
    for i in range(len(L)):
        new_word = "".join(word[-1] for word in L[i])
        L[i].append(new_word)
        L[i] = [word for word in L[i] if count_vowels(word) >= n]


# c)
L = read_words("words.in")
process_words(L, 3)
for row in L:
    print(*row)

# d)
L = read_words("words.in")
w = input("w = ")
found = set()
for row in L:
    for word in row:
        if w in word:
            found.add(word)
with open("words.out", "w") as g:
    if found:
        g.write(" ".join(sorted(found)))
    else:
        g.write("Impossible!")
`,
      explain: [
        "**a)** `line.split()` with no argument cuts at any number of spaces and also drops the newline. `split(\" \")` would keep `\\n` in the last word.",
        "**b)** The order matters: first add the new word, then filter, because the new word is filtered too. `word[-1]` is the last letter.",
        "`L[i] = [...]` puts a new sublist inside the same list L, so the caller sees the change. With `for row in L: row = [...]` nothing would change in L.",
        "**c)** `print(*row)` prints an empty line for an empty sublist, as required.",
        "**d)** Read the file again, because L was modified. `w in word` tests a substring. `sorted` on a set gives alphabetical order without duplicates.",
        "! Marks usually lost: calling `remove` on a list while a `for` goes through it (it skips elements), adding the new word after the filter, using the modified list in d)." ],
      parts: [
        { id: "a", points: 0.5, label: "read_words", tests: [
          { name: "the example", files: W, stdin: "ui\n", call: "read_words('words.in')", value: "[['anna', 'ate', 'a', 'nice', 'orange', 'near', 'our', 'house'], ['the', 'queue', 'moved', 'quite', 'quickly'], ['red', 'cherries'], ['small'], ['we', 'have', 'sweet', 'tomatoes', 'and', 'juicy', 'melons']]" },
          { name: "several spaces between words", files: W2, stdin: "an\n", call: "read_words('words.in')", value: "[['aeiou', 'bcd'], ['banana', 'cocoa', 'banana']]" } ] },
        { id: "b", points: 2, label: "process_words", tests: [
          { name: "neighbouring words are removed", files: W, stdin: "ui\n", call: "(lambda L: (process_words(L, 2), L)[1])([['my', 'dry', 'sky', 'area', 'by', 'idea'], ['go']])", value: "[['area', 'idea', 'yyyaya'], []]" },
          { name: "n = 1", files: W, stdin: "ui\n", call: "(lambda L: (process_words(L, 1), L)[1])([['one', 'try', 'two'], ['fly', 'cry'], ['a']])", value: "[['one', 'two', 'eyo'], [], ['a', 'a']]" },
          { name: "repeated words stay", files: W, stdin: "ui\n", call: "(lambda L: (process_words(L, 3), L)[1])([['banana', 'cocoa', 'banana']])", value: "[['banana', 'cocoa', 'banana', 'aaa']]" } ] },
        { id: "c", points: 0.5, label: "print the list", tests: [
          { name: "the example", files: W, stdin: "ui\n", check: chk(`_printed("orange house aeaeerre\\nqueue quite eedey\\ncherries\\n\\ntomatoes")`) },
          { name: "another file", files: W2, stdin: "an\n", check: chk(`_printed("aeiou\\nbanana cocoa banana aaa")`) } ] },
        { id: "d", points: 1, label: "words.out", tests: [
          { name: "the example, w = ui", files: W, stdin: "ui\n", outFiles: { "words.out": "juicy quickly quite" } },
          { name: "a duplicate word", files: W2, stdin: "an\n", outFiles: { "words.out": "banana" } },
          { name: "nothing found", files: W, stdin: "xyz\n", outFiles: { "words.out": "Impossible!" } },
          { name: "a whole word", files: W, stdin: "small\n", outFiles: { "words.out": "small" } } ] } ] },
    { id: "2", title: "The Forest Games", points: 5,
      task: [
        "The seven dwarfs take part in the Forest Games, a contest with two events: trampoline jumps and weight throwing. Each competitor has already taken part in one or both events. The results so far are in the file `competition.in`:",
        "- a line with a single word (a string without spaces) is the name of a competitor;",
        "- under it come one or two lines of the form `event_name values`, where `event_name` contains no spaces and `values` are several numbers separated by a single space. For the trampoline they are natural numbers (heights in centimetres), for the weights they are real numbers (kilograms).",
        "An example of such a file:",
        ...D["competition.in"].trim().split("\n").map(l => "    " + l),
        "## a) Store the data (2.5 p)",
        "Store the data from the file in a single data structure so that the next parts can be answered as efficiently as possible.",
        AUTO,
        "## b) results (1.5 p)",
        "Write a function `results` with these parameters, in this order: the structure from a); a variable number of distinct strings, names of events in the contest; a natural number `N` ≥ 3. It is called like this: `results(data, 'trampoline', N=5)`.",
        "The function returns a list of tuples `(event, competitor, average, remaining)` for the competitors who have at least N values at an event received as a parameter, where:",
        "- `remaining` is the list, in descending order, of all the values of the competitor at that event, except one smallest value and one largest value, which do not count;",
        "- `average` is the arithmetic mean of `remaining`, with at most 2 decimals.",
        "The list is sorted in ascending order by event, then, in case of a tie, in descending order by average, and then in ascending order by competitor.",
        "Call the function for the events `trampoline` and `weights` and N = 5 and print the returned list. For the example it is (on a single line):",
        "    [('trampoline', 'Happy', 30.0, [35, 30, 30, 25]),", "     ('trampoline', 'Dopey', 23.33, [30, 20, 20]),", "     ('trampoline', 'Sneezy', 23.33, [25, 25, 20]),", "     ('trampoline', 'Doc', 20.0, [25, 20, 20, 15]),", "     ('weights', 'Grumpy', 1.0, [1.25, 1.0, 0.75]),", "     ('weights', 'Dopey', 0.67, [1.0, 0.75, 0.25])]",
        "## c) add_results (1 p)",
        "Write a function `add_results` with these parameters, in this order: the structure from a), an event name, a competitor name, and a list of numbers (natural or real), new results of the competitor at the event.",
        "The function adds these results to the structure (if the competitor has already taken part in the event, the new values join the existing ones) and returns the total number of results of the competitor at that event. If the event or the competitor does not exist in the structure, it returns the message `The event or the competitor does not exist!` and the structure stays unchanged. An event exists if at least one competitor took part in it.",
        "Read from the keyboard, each on its own line: an event name p, a competitor name c, and several numbers separated by spaces. Call `add_results` and print its result (the number or the message). After the call, also print the structure.",
        ORDER ],
      files: D, stdin: IN,
      starter: String.raw`def read_data(file_name):
    # a) build and return your structure
    pass


# b) results


# c) add_results


data = read_data("competition.in")
# b) call results and print the list
# c) read p, c and the numbers, call add_results, print the result and the structure
`,
      solution: String.raw`# structure: {event: {competitor: [values]}}
def number(text):
    if "." in text:
        return float(text)
    return int(text)


def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for line in f:
            words = line.split()
            if len(words) == 0:
                continue
            if len(words) == 1:
                name = words[0]
            else:
                event = words[0]
                if event not in data:
                    data[event] = {}
                data[event][name] = [number(x) for x in words[1:]]
    return data


def results(data, *events, N):
    result = []
    for event in events:
        for name, values in data[event].items():
            if len(values) >= N:
                rest = sorted(values, reverse=True)[1:-1]
                average = round(sum(rest) / len(rest), 2)
                result.append((event, name, average, rest))
    result.sort(key=lambda t: (t[0], -t[2], t[1]))
    return result


def add_results(data, event, competitor, numbers):
    exists = False
    for e in data:
        if competitor in data[e]:
            exists = True
    if event not in data or not exists:
        return "The event or the competitor does not exist!"
    if competitor not in data[event]:
        data[event][competitor] = []
    data[event][competitor].extend(numbers)
    return len(data[event][competitor])


data = read_data("competition.in")
print(results(data, "trampoline", "weights", N=5))
p = input("event = ")
c = input("competitor = ")
numbers = [number(x) for x in input("numbers = ").split()]
print(add_results(data, p, c, numbers))
print(data)
`,
      explain: [
        "**a)** b) asks about events, so the event is the outer key: `{event: {competitor: [values]}}`. `{competitor: {event: [values]}}` is just as good. A line with one word starts a new competitor.",
        "**b)** Sort the values in descending order and cut both ends with `[1:-1]`: exactly one largest and one smallest value disappear, even when they are repeated.",
        "The key is `(event, -average, competitor)`. Sneezy and Dopey have the same average, 23.33, so the name decides.",
        "**c)** Check both names **before** changing anything. The competitor may exist without having tried this event (Sleepy has no weights): then start from an empty list. `extend` adds the elements one by one; `append` would put a list inside the list.",
        "In the Romanian paper the two events are `trambulina` and `greutati`, so the order of the events in the answer is the other way round.",
        "! Marks usually lost: removing *all* the values equal to the minimum, using `append`, answering that the competitor does not exist when only the pair is missing, comparing numbers kept as strings (`'15' < '9'`)." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: D, stdin: IN, call: "read_data('competition.in')", check: chk(`_holds(got, ["Sneezy", "Bashful", "Dopey", "Doc", "Happy", "Sleepy", "Grumpy", "trampoline", "weights"], [30, 0.25, 40, 1.75, 35, 0.5])`) },
          { name: "another file", files: D2, stdin: "weights\nAbe\n1\n", call: "read_data('competition.in')", check: chk(`_holds(got, ["Zed", "Abe", "Moe", "weights", "trampoline"], [90, 9.5, 50, 2])`) } ] },
        { id: "b", points: 1.5, label: "results", tests: [
          { name: "the printed example", files: D, stdin: IN, check: chk(`_shown([('trampoline', 'Happy', 30.0, [35, 30, 30, 25]), ('trampoline', 'Dopey', 23.33, [30, 20, 20]), ('trampoline', 'Sneezy', 23.33, [25, 25, 20]), ('trampoline', 'Doc', 20.0, [25, 20, 20, 15]), ('weights', 'Grumpy', 1.0, [1.25, 1.0, 0.75]), ('weights', 'Dopey', 0.67, [1.0, 0.75, 0.25])])`) },
          { name: "ties and repeated extremes", files: D2, stdin: "weights\nAbe\n1\n", call: "results(read_data('competition.in'), 'weights', 'trampoline', N=3)", value: "[('trampoline', 'Zed', 50.0, [90, 10]), ('weights', 'Abe', 2.0, [2.0]), ('weights', 'Zed', 2.0, [2.0])]" },
          { name: "one event, N = 6", files: D, stdin: IN, call: "results(read_data('competition.in'), 'trampoline', N=6)", value: "[('trampoline', 'Happy', 30.0, [35, 30, 30, 25]), ('trampoline', 'Doc', 20.0, [25, 20, 20, 15])]" } ] },
        { id: "c", points: 1, label: "add_results", tests: [
          { name: "values join the existing ones", files: D, stdin: "trampoline\nSleepy\n111 222\n", check: chk(`_after(_number(5), ["111", "222", "Sleepy"])`) },
          { name: "first time at this event", files: D, stdin: IN, call: "(lambda d: [add_results(d, 'weights', 'Sleepy', [0.5, 1.5]), add_results(d, 'weights', 'Sleepy', [2])])(read_data('competition.in'))", value: "[2, 3]" },
          { name: "unknown event or competitor", files: D, stdin: IN, call: "(lambda d: [add_results(d, 'javelin', 'Doc', [1]), add_results(d, 'javelin', 'Doc', [1]), add_results(d, 'weights', 'Merlin', [1]), add_results(d, 'trampoline', 'Merlin', [1]), add_results(d, 'trampoline', 'Doc', [1])])(read_data('competition.in'))", value: "['The event or the competitor does not exist!'] * 4 + [7]" },
          { name: "the printed message", files: D, stdin: "weights\nMerlin\n3 4\n", check: chk(`_after(_said("The event or the competitor does not exist!"), ["Doc", "Grumpy"], ["Merlin"])`) } ] } ] } ] });
}

/* ------------------------------------------------------------ January 2023, version 3 */
{
const L1 = { "lists.in": "6\n8 2\n10 2\n12 4\n56 0\n0 2\n21 0\n8 2\n21 4\n0 2\n8 0\n100 5\n0 0\n0 5\n74 0\n" };
const L2 = { "lists.in": "3\n1 2\n7 2\n0 0\n49 0\n4 0\n" };
const E = { "elves.in": `Prankster Elf : doll 1
Playful Elf : doll 1
Diligent Elf : toy car 1
Prankster Elf : electric train 10
Playful Elf : doll 1
Playful Elf : toy car 2
Prankster Elf : pony 11
Diligent Elf : pony 15
Prankster Elf : doll 2
Diligent Elf : doll 3
Other Elf : teddy bear 11
` };
const E2 = { "elves.in": `Zoe : kite 2
Bob the Elf : big red ball 3
Zoe : ball 2
Zoe : kite 1
Al : ball 4
Al : kite 1
` };
const IN = "Playful Elf\ntoy car\n";
T.push({
  id: "past-2023-v3", title: "January 2023, version 3", kind: "past", year: 2023, minutes: 90, total: 10,
  intro: ["The real test of 15 January 2023, version 3, translated from Romanian.", ...RULES],
  problems: [
    { id: "1", title: "Lists from pairs", points: 4,
      task: [
        "## a) read_lists (0.5 p)",
        "A text file has this structure: the first line contains a natural number n ≥ 1, and each of the next lines contains two natural numbers x and y separated by a single space (y is between 0 and n - 1). Write a function `read_lists` with one parameter, the name of such a file. It returns a list made of n lists (called sublists), where the sublist with index k contains all the values x from the pairs of the form `x k`, in the order of the file.",
        "For the file in the example the result is `[[56, 21, 8, 0, 74], [], [8, 10, 0, 8, 0], [], [12, 21], [100, 0]]`.",
        "## b) process_lists (2 p)",
        "Write a function `process_lists` that takes a list of lists L and an integer x and **modifies** L as follows:",
        "- from each sublist of L, remove all the occurrences of the value x, then",
        "- delete from L all the sublists that contain at most one element.",
        "## c) Print the result (0.5 p)",
        "The file `lists.in` has the structure above. Call `process_lists` for the list L returned by `read_lists` for `lists.in` and x = 0. Print the resulting list without brackets or commas: each sublist on its own line, its elements separated by a single space.",
        "## d) Exactly k divisors (1 p)",
        "Let L be the list returned by `read_lists` for `lists.in`. Read a non-zero natural number k from the keyboard. Write to the file `divisors.out` the elements of the sublists of L that have exactly k divisors, or the message `Impossible!` if there is none. Write them in descending order, one per line, without duplicates. (The number 0 has infinitely many divisors, so it is never written.)",
        "## Example",
        "`lists.in`:",
        ...L1["lists.in"].trim().split("\n").map(l => "    " + l),
        "Part c), on the screen:",
        "    56 21 8 74", "    8 10 8", "    12 21",
        "Part d), `divisors.out` for k = 4:",
        "    74", "    21", "    10", "    8",
        ORDER ],
      files: L1, stdin: "4\n",
      starter: String.raw`# a) read_lists


# b) process_lists


# c) print the processed list for x = 0


# d) read k, write divisors.out
`,
      solution: String.raw`def read_lists(file_name):
    with open(file_name) as f:
        n = int(f.readline())
        L = [[] for _ in range(n)]
        for line in f:
            if line.strip() != "":
                x, y = line.split()
                L[int(y)].append(int(x))
    return L


def process_lists(L, x):
    new = []
    for row in L:
        row = [e for e in row if e != x]
        if len(row) > 1:
            new.append(row)
    L[:] = new


def count_divisors(x):
    count = 0
    d = 1
    while d * d <= x:
        if x % d == 0:
            count += 1
            if d * d != x:
                count += 1
        d += 1
    return count


# c)
L = read_lists("lists.in")
process_lists(L, 0)
for row in L:
    print(*row)

# d)
L = read_lists("lists.in")
k = int(input("k = "))
found = set()
for row in L:
    for x in row:
        if x != 0 and count_divisors(x) == k:
            found.add(x)
with open("divisors.out", "w") as g:
    if found:
        for x in sorted(found, reverse=True):
            g.write(str(x) + "\n")
    else:
        g.write("Impossible!")
`,
      explain: [
        "**a)** Create the n empty lists with `[[] for _ in range(n)]`. `[[]] * n` would give n references to the *same* list, and every value would appear in all of them.",
        "**b)** Build the list of good sublists, then copy it into L with `L[:] = new`. This changes the list received as a parameter. `L = new` would only change the local name.",
        "**c)** `print(*row)` for each row.",
        "**d)** Divisors come in pairs d and x // d, so it is enough to try d up to √x. For a perfect square, √x counts once. k is not zero, so here the count 0 for x = 0 never matches, but the test `x != 0` makes the idea clear.",
        "! Marks usually lost: `[[]] * n`, deleting from L while a `for` goes through it (two short sublists in a row: the second one survives), `L = [...]` inside the function, a loop that never ends for 0." ],
      parts: [
        { id: "a", points: 0.5, label: "read_lists", tests: [
          { name: "the example", files: L1, stdin: "4\n", call: "read_lists('lists.in')", value: "[[56, 21, 8, 0, 74], [], [8, 10, 0, 8, 0], [], [12, 21], [100, 0]]" },
          { name: "an empty sublist in the middle", files: L2, stdin: "4\n", call: "read_lists('lists.in')", value: "[[0, 49, 4], [], [1, 7]]" },
          { name: "one list", files: { ...L1, "one.txt": "1\n5 0\n5 0\n" }, stdin: "4\n", call: "read_lists('one.txt')", value: "[[5, 5]]" } ] },
        { id: "b", points: 2, label: "process_lists", tests: [
          { name: "the example", files: L1, stdin: "4\n", call: "(lambda L: (process_lists(L, 0), L)[1])([[56, 21, 8, 0, 74], [], [8, 10, 0, 8, 0], [], [12, 21], [100, 0]])", value: "[[56, 21, 8, 74], [8, 10, 8], [12, 21]]" },
          { name: "neighbouring values and neighbouring short lists", files: L1, stdin: "4\n", call: "(lambda L: (process_lists(L, 3), L)[1])([[3, 3, 3], [3, 1], [], [3, 3, 4, 3, 3, 5], [2, 2]])", value: "[[4, 5], [2, 2]]" },
          { name: "nothing remains", files: L1, stdin: "4\n", call: "(lambda L: (process_lists(L, 1), L)[1])([[1, 1], [1], [1, 2]])", value: "[]" } ] },
        { id: "c", points: 0.5, label: "print the list", tests: [
          { name: "the example", files: L1, stdin: "4\n", check: chk(`_printed("56 21 8 74\\n8 10 8\\n12 21")`) },
          { name: "another file", files: L2, stdin: "2\n", check: chk(`_printed("49 4\\n1 7")`) } ] },
        { id: "d", points: 1, label: "divisors.out", tests: [
          { name: "the example, k = 4", files: L1, stdin: "4\n", outFiles: { "divisors.out": "74\n21\n10\n8" } },
          { name: "perfect squares, k = 3", files: L2, stdin: "3\n", outFiles: { "divisors.out": "49\n4" } },
          { name: "the number 1", files: L2, stdin: "1\n", outFiles: { "divisors.out": "1" } },
          { name: "nothing found", files: L1, stdin: "5\n", outFiles: { "divisors.out": "Impossible!" } } ] } ] },
    { id: "2", title: "Santa's elves", points: 5,
      task: [
        "In November Santa asked the elves to write in the file `elves.in` which toys they can make until Christmas, and how many pieces. An elf can write several lines, even with the same toy, if the elf decides to make more pieces. A line has the structure:",
        "    elf_name : toy_name pieces",
        "where `pieces` is the number of pieces of that toy. The name of the elf and the name of the toy can contain letters and spaces.",
        "An example of such a file:",
        ...E["elves.in"].trim().split("\n").map(l => "    " + l),
        "(Prankster Elf can make 1 + 2 = 3 dolls.)",
        "## a) Store the data (2.5 p)",
        "Store the data from the file in a single data structure so that the next parts can be answered as efficiently as possible.",
        AUTO,
        "## b) top_elves (1.5 p)",
        "Write a function `top_elves` with these parameters, in this order: the structure from a); a variable number of strings, names of elves; a number `min_pieces`. It is called like this: `top_elves(data, 'Playful Elf', 'Diligent Elf', min_pieces=3)`.",
        "The function returns a list of tuples `(elf_name, toys, total)` about the toys that the given elves make in at least `min_pieces` pieces, where:",
        "- `toys` is the (non-empty) set of the toys that the elf can make in at least `min_pieces` pieces;",
        "- `total` is the total number of pieces the elf can make of the toys in this set.",
        "An elf with no such toy does not appear. The list is sorted in descending order by the number of elements in `toys`, then, in case of a tie, in descending order by `total`, and then in ascending order by the name of the elf.",
        "Call the function for `Diligent Elf`, `Prankster Elf` and `Playful Elf`, first with `min_pieces=3` and then with `min_pieces=2`, and print each returned list. For the example they are (the order inside a set does not matter):",
        "    [('Prankster Elf', {'pony', 'electric train', 'doll'}, 24), ('Diligent Elf', {'pony', 'doll'}, 18)]",
        "    [('Prankster Elf', {'pony', 'electric train', 'doll'}, 24), ('Diligent Elf', {'pony', 'doll'}, 18), ('Playful Elf', {'toy car', 'doll'}, 4)]",
        "## c) add_pieces (1 p)",
        "Write a function `add_pieces` with these parameters, in this order: the structure from a); the name of an elf `elf`; the name of a toy `toy`, with the empty string as default value; a number `pieces`, with the default value 1.",
        "- If the toy name is not empty, the function increases by `pieces` the number of pieces of that toy the elf can make (if the elf did not make this toy yet, the new quantity is `pieces`).",
        "- If the toy name is empty, the function increases by `pieces` the number of pieces of **every** toy the elf already makes.",
        "The function returns the total number of toys the elf makes (0 if the elf makes no toys).",
        "Read from the keyboard an elf name s and a toy name j, each on its own line. Call `add_pieces` to increase by 1 the number of pieces of toy j made by elf s, without giving a value for `pieces`, and print the returned quantity. After the call, also print the structure.",
        ORDER ],
      files: E, stdin: IN,
      starter: String.raw`def read_data(file_name):
    # a) build and return your structure
    pass


# b) top_elves


# c) add_pieces


data = read_data("elves.in")
# b) call top_elves twice and print the lists
# c) read s and j, call add_pieces, print the result and the structure
`,
      solution: String.raw`# structure: {elf: {toy: pieces}}
def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            elf, rest = line.strip().split(" : ")
            words = rest.split()
            toy = " ".join(words[:-1])
            pieces = int(words[-1])
            if elf not in data:
                data[elf] = {}
            data[elf][toy] = data[elf].get(toy, 0) + pieces
    return data


def top_elves(data, *elves, min_pieces):
    result = []
    for elf in elves:
        toys = set()
        total = 0
        for toy, pieces in data.get(elf, {}).items():
            if pieces >= min_pieces:
                toys.add(toy)
                total += pieces
        if toys:
            result.append((elf, toys, total))
    result.sort(key=lambda t: (-len(t[1]), -t[2], t[0]))
    return result


def add_pieces(data, elf, toy="", pieces=1):
    if toy != "":
        if elf not in data:
            data[elf] = {}
        data[elf][toy] = data[elf].get(toy, 0) + pieces
    elif elf in data:
        for t in data[elf]:
            data[elf][t] += pieces
    return sum(data.get(elf, {}).values())


data = read_data("elves.in")
print(top_elves(data, "Diligent Elf", "Prankster Elf", "Playful Elf", min_pieces=3))
print(top_elves(data, "Diligent Elf", "Prankster Elf", "Playful Elf", min_pieces=2))
s = input("elf = ")
j = input("toy = ")
print(add_pieces(data, s, j))
print(data)
`,
      explain: [
        "**a)** `{elf: {toy: pieces}}`. The quantity is the last word of the line and the toy is everything before it, so use `words[-1]` and `words[:-1]`. `rest.rsplit(\" \", 1)` does the same in one step.",
        "The same elf and toy can appear again, so **add** to the old quantity: `data[elf].get(toy, 0) + pieces`.",
        "**b)** For each elf build the set and the total together. Skip an empty set. The key `(-len(toys), -total, name)` has two descending numbers and one ascending name.",
        "**c)** Default values come last in the header: `def add_pieces(data, elf, toy=\"\", pieces=1)`. With an empty toy, changing the *values* of a dictionary while looping over its keys is allowed; adding or deleting keys is not.",
        "`data.get(elf, {})` gives an empty dictionary for an unknown elf, and the sum of nothing is 0.",
        "! Marks usually lost: `data[elf][toy] = pieces` when reading (the first quantity is lost), `{}` instead of `set()` for an empty set, an unknown elf that crashes c) with KeyError, returning the quantity of one toy instead of the total." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: E, stdin: IN, call: "read_data('elves.in')", check: chk(`_holds(got, ["Prankster Elf", "Playful Elf", "Diligent Elf", "Other Elf", "doll", "toy car", "electric train", "pony", "teddy bear"], [10, 11, 15])`) },
          { name: "names of several words", files: E2, stdin: "Al\nkite\n", call: "read_data('elves.in')", check: chk(`_holds(got, ["Zoe", "Bob the Elf", "Al", "kite", "ball", "big red ball"], [4, 3])`) } ] },
        { id: "b", points: 1.5, label: "top_elves", tests: [
          { name: "printed, min_pieces = 3", files: E, stdin: IN, check: chk(`_shown([('Prankster Elf', {'pony', 'electric train', 'doll'}, 24), ('Diligent Elf', {'pony', 'doll'}, 18)])`) },
          { name: "printed, min_pieces = 2", files: E, stdin: IN, check: chk(`_shown([('Prankster Elf', {'pony', 'electric train', 'doll'}, 24), ('Diligent Elf', {'pony', 'doll'}, 18), ('Playful Elf', {'toy car', 'doll'}, 4)])`) },
          { name: "ties are decided by the name", files: E2, stdin: "Al\nkite\n", call: "top_elves(read_data('elves.in'), 'Zoe', 'Bob the Elf', 'Al', min_pieces=1)", value: "[('Al', {'kite', 'ball'}, 5), ('Zoe', {'kite', 'ball'}, 5), ('Bob the Elf', {'big red ball'}, 3)]" },
          { name: "nobody qualifies", files: E2, stdin: "Al\nkite\n", call: "top_elves(read_data('elves.in'), 'Zoe', 'Al', min_pieces=5)", value: "[]" } ] },
        { id: "c", points: 1, label: "add_pieces", tests: [
          { name: "printed result", files: { "elves.in": E["elves.in"] + "Playful Elf : giant kite 700\n" }, stdin: "Playful Elf\ngiant kite\n", check: chk(`_after(_number(705), ["701", "Playful Elf"])`) },
          { name: "empty toy name: all toys grow", files: E, stdin: IN, call: "(lambda d: [add_pieces(d, 'Prankster Elf'), add_pieces(d, 'Prankster Elf', pieces=10)])(read_data('elves.in'))", value: "[27, 57]" },
          { name: "a new toy, then a given quantity", files: E, stdin: IN, call: "(lambda d: [add_pieces(d, 'Other Elf', 'drum'), add_pieces(d, 'Other Elf', 'drum', 5), add_pieces(d, 'Other Elf')])(read_data('elves.in'))", value: "[12, 17, 19]" },
          { name: "an unknown elf", files: E, stdin: IN, call: "(lambda d: [add_pieces(d, 'Lazy Elf'), add_pieces(d, 'Lazy Elf', 'drum', 2), add_pieces(d, 'Lazy Elf')])(read_data('elves.in'))", value: "[0, 2, 3]" } ] } ] } ] });
}

/* ------------------------------------------------------------ model of 2022-2023 and 2023-2024 */
{
const N1 = { "numbers.in": "100 54 101 54 2 81 92\n10 1 1 2 2 1 70\n12 81 10 8 9 8 10\n" };
const N2 = { "numbers.in": "5 0 7 0 123\n30 20 10\n4 9 9 4 1000 6\n" };
const C = { "cinema.in": `Cinema 1 % Minions 2 % 12:30 18:30
Cinema 3 % The Pastry Elves % 10:30 12:30
Cinema 2 % Minions 2 % 15:00 18:30 20:30
Cinema 1 % The Pastry Elves % 10:00 12:30
Cinema 2 % Animal Gang % 15:00 18:30 20:00
Cinema 4 % Minions 2 % 16:00 18:30 20:30
Cinema 1 % Good Morning % 09:30
` };
const C2 = { "cinema.in": `Cinema 1 % Up % 14:00 22:00 09:15
Cinema 2 % Up % 13:59 22:01 17:00
Cinema 2 % A Very Long Day % 08:00
Grand Palace % Up % 21:00 16:45 15:30 23:10
` };
const IN = "Minions 2\nCinema 4\n16:00\n";
T.push({
  id: "model-2023", title: "Official model 2022-2023 and 2023-2024", kind: "past", year: 2023, minutes: 90, total: 10,
  intro: ["The model published for the laboratory test in 2022-2023, and again, unchanged, in 2023-2024. Translated from Romanian.", ...RULES],
  problems: [
    { id: "1", title: "Rows without their minimum", points: 4,
      task: [
        "## a) read_numbers (0.5 p)",
        "Write a function `read_numbers` with one parameter, the name of a text file that contains, on several lines, natural numbers separated by spaces. The function returns a list of lists (called sublists); the elements of a sublist are the numbers on one line of the file.",
        "## b) process_list (2 p)",
        "Write a function `process_list` that takes a list of lists and **modifies it** as follows:",
        "- from each sublist, remove all the occurrences of its minimum value, then",
        "- from each sublist, keep only the first m elements, where m is the minimum length of a sublist (after the removal).",
        "## c) Print the result (0.5 p)",
        "The file `numbers.in` contains on each line natural numbers separated by a single space, the rows of a matrix. Call `process_list` for the matrix returned by `read_numbers` for `numbers.in`. Print the result without brackets or commas: each row on its own line, the elements separated by a single space.",
        "## d) Exactly k digits (1 p)",
        "Let L be the matrix returned by `read_numbers` for `numbers.in`. Read a non-zero natural number k from the keyboard. Write to the file `digits.out` the elements of L that have exactly k digits, or the message `Impossible!` if there is none. Write them on one line, separated by a single space, in descending order and without duplicates.",
        "## Example",
        "`numbers.in`:",
        "    100 54 101 54 2 81 92", "    10 1 1 2 2 1 70", "    12 81 10 8 9 8 10",
        "Part c), on the screen:",
        "    100 54 101 54", "    10 2 2 70", "    12 81 10 9",
        "Part d), `digits.out` for k = 2:",
        "    92 81 70 54 12 10",
        ORDER ],
      files: N1, stdin: "2\n",
      starter: String.raw`# a) read_numbers


# b) process_list


# c) print the processed matrix


# d) read k, write digits.out
`,
      solution: String.raw`def read_numbers(file_name):
    L = []
    with open(file_name) as f:
        for line in f:
            L.append([int(x) for x in line.split()])
    return L


def process_list(L):
    for i in range(len(L)):
        smallest = min(L[i])
        L[i] = [x for x in L[i] if x != smallest]
    m = min(len(row) for row in L)
    for i in range(len(L)):
        L[i] = L[i][:m]


# c)
L = read_numbers("numbers.in")
process_list(L)
for row in L:
    print(*row)

# d)
L = read_numbers("numbers.in")
k = int(input("k = "))
found = set()
for row in L:
    for x in row:
        if len(str(x)) == k:
            found.add(x)
with open("digits.out", "w") as g:
    if found:
        g.write(" ".join(str(x) for x in sorted(found, reverse=True)))
    else:
        g.write("Impossible!")
`,
      explain: [
        "**a)** One sublist per line: `[int(x) for x in line.split()]`.",
        "**b)** Two separate passes. First remove the minimum from **every** row, and only then compute m, because m depends on all the new lengths. In the example the lengths become 6, 4 and 5, so m = 4.",
        "Compute `min(L[i])` once, before the filter. `L[i] = ...` changes the list received as a parameter; `row = ...` in a `for row in L` would not.",
        "**d)** For natural numbers, `len(str(x))` is the number of digits, and it is right for 0 too (one digit). Read the file again, because b) changed the list.",
        "! Marks usually lost: `L[i].remove(min(L[i]))` (it removes one occurrence, and the next `min` is another value), m computed before the removal, a set for the row (it loses the order and the repeated values)." ],
      parts: [
        { id: "a", points: 0.5, label: "read_numbers", tests: [
          { name: "the example", files: N1, stdin: "2\n", call: "read_numbers('numbers.in')", value: "[[100, 54, 101, 54, 2, 81, 92], [10, 1, 1, 2, 2, 1, 70], [12, 81, 10, 8, 9, 8, 10]]" },
          { name: "rows of different lengths", files: N2, stdin: "2\n", call: "read_numbers('numbers.in')", value: "[[5, 0, 7, 0, 123], [30, 20, 10], [4, 9, 9, 4, 1000, 6]]" } ] },
        { id: "b", points: 2, label: "process_list", tests: [
          { name: "the example", files: N1, stdin: "2\n", call: "(lambda L: (process_list(L), L)[1])([[100, 54, 101, 54, 2, 81, 92], [10, 1, 1, 2, 2, 1, 70], [12, 81, 10, 8, 9, 8, 10]])", value: "[[100, 54, 101, 54], [10, 2, 2, 70], [12, 81, 10, 9]]" },
          { name: "the minimum on neighbouring positions", files: N1, stdin: "2\n", call: "(lambda L: (process_list(L), L)[1])([[3, 3, 3, 8, 3, 3, 5], [7, 9, 9, 7]])", value: "[[8, 5], [9, 9]]" },
          { name: "a row with all elements equal", files: N1, stdin: "2\n", call: "(lambda L: (process_list(L), L)[1])([[4, 4], [1, 2, 3]])", value: "[[], []]" } ] },
        { id: "c", points: 0.5, label: "print the matrix", tests: [
          { name: "the example", files: N1, stdin: "2\n", check: chk(`_printed("100 54 101 54\\n10 2 2 70\\n12 81 10 9")`) },
          { name: "rows of different lengths", files: N2, stdin: "2\n", check: chk(`_printed("5 7\\n30 20\\n9 9")`) } ] },
        { id: "d", points: 1, label: "digits.out", tests: [
          { name: "the example, k = 2", files: N1, stdin: "2\n", outFiles: { "digits.out": "92 81 70 54 12 10" } },
          { name: "0 has one digit", files: N2, stdin: "1\n", outFiles: { "digits.out": "9 7 6 5 4 0" } },
          { name: "numeric order", files: N1, stdin: "3\n", outFiles: { "digits.out": "101 100" } },
          { name: "nothing found", files: N1, stdin: "7\n", outFiles: { "digits.out": "Impossible!" } } ] } ] },
    { id: "2", title: "A chain of cinemas", points: 5,
      task: [
        "The text file `cinema.in` contains the programme of a chain of cinemas for one day. Each line has the structure:",
        "    cinema_name % film_name % times",
        "The names of the cinema and of the film are made of words separated by a single space and do not contain the character `%`. `times` contains the times (in the form hh:mm) when the film starts at that cinema, separated by a single space. An example of such a file:",
        ...C["cinema.in"].trim().split("\n").map(l => "    " + l),
        "## a) Store the data (2.5 p)",
        "Store the data from the file in a single data structure so that the next parts can be answered as efficiently as possible.",
        AUTO,
        "## b) delete_times (1 p)",
        "Write a function `delete_times` with these parameters, in this order: the structure from a), the name of a cinema, the name of a film, and a **set** of strings of the form hh:mm.",
        "The function deletes from the programme of the cinema the showings of the film at the times in the set, and returns a list with the films scheduled at that cinema after this update (in any order). A film with no showings left is no longer scheduled.",
        "Read from the keyboard, each on its own line: a film name f, a cinema name c and a string o of the form hh:mm. Call `delete_times` to delete the showing of film f at cinema c at time o and print the returned list. After the call, also print the structure.",
        "## c) cinema_films (1.5 p)",
        "Write a function `cinema_films` with these parameters: the structure from a); a variable number of strings, names of cinemas; two strings `min_time` and `max_time` of the form hh:mm. It is called like this: `cinema_films(data, 'Cinema 1', min_time='14:00', max_time='22:00')`.",
        "The function returns a list of tuples `(film_name, cinema_name, times)` with the films that start at one of the given cinemas between `min_time` and `max_time` (both included). `times` is the list, in ascending order, of the times between these limits when the film starts at that cinema. A film with no such time does not appear.",
        "The list is sorted in ascending order by film name, then, in case of a tie, in descending order by the number of elements in `times`.",
        "Call the function for `Cinema 1` and `Cinema 2`, with `min_time` 14:00 and `max_time` 22:00, and print the returned list. For the data in the file it is (on a single line):",
        "    [('Animal Gang', 'Cinema 2', ['15:00', '18:30', '20:00']),", "     ('Minions 2', 'Cinema 2', ['15:00', '18:30', '20:30']),", "     ('Minions 2', 'Cinema 1', ['18:30'])]",
        "`The Pastry Elves` does not appear, because it is scheduled before 14:00.",
        ORDER ],
      files: C, stdin: IN,
      starter: String.raw`def read_data(file_name):
    # a) build and return your structure
    pass


# b) delete_times


# c) cinema_films


data = read_data("cinema.in")
# b) read f, c and o, call delete_times, print the list and the structure
# c) call cinema_films and print the list
`,
      solution: String.raw`# structure: {cinema: {film: [times]}}
def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            cinema, film, times = line.strip().split(" % ")
            if cinema not in data:
                data[cinema] = {}
            data[cinema][film] = times.split()
    return data


def delete_times(data, cinema, film, times):
    left = [t for t in data[cinema][film] if t not in times]
    if left:
        data[cinema][film] = left
    else:
        del data[cinema][film]
    return list(data[cinema])


def cinema_films(data, *cinemas, min_time, max_time):
    result = []
    for cinema in cinemas:
        for film in data[cinema]:
            times = sorted(t for t in data[cinema][film] if min_time <= t <= max_time)
            if times:
                result.append((film, cinema, times))
    result.sort(key=lambda x: (x[0], -len(x[2])))
    return result


data = read_data("cinema.in")
f = input("film = ")
c = input("cinema = ")
o = input("time = ")
print(delete_times(data, c, f, {o}))
print(data)
print(cinema_films(data, "Cinema 1", "Cinema 2", min_time="14:00", max_time="22:00"))
`,
      explain: [
        "**a)** `{cinema: {film: [times]}}`. Both functions start from a cinema, so the cinema is the outer key. Splitting by `\" % \"` (with the spaces) gives clean names.",
        "**b)** Keep the times that are not in the set. If none is left, delete the film, otherwise the returned list would contain a film that is not scheduled. In the main program build the set with `{o}`. `set(o)` would give the characters of the string.",
        "Watch the order: the keyboard gives film, cinema, time, but the function wants cinema, film, times.",
        "**c)** Times in the form hh:mm have two digits everywhere, so comparing them as strings gives the right order. The two limits come after `*cinemas`, so they are given by name.",
        "The key `(film, -len(times))` sorts by film ascending and by the number of times descending.",
        "! Marks usually lost: the film with an empty list stays in the answer of b), film and cinema swapped in the call, times not sorted in c)." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: C, stdin: IN, call: "read_data('cinema.in')", check: chk(`_holds(got, ["Cinema 1", "Cinema 2", "Cinema 3", "Cinema 4", "Minions 2", "The Pastry Elves", "Animal Gang", "Good Morning"])`) },
          { name: "another file", files: C2, stdin: "Up\nGrand Palace\n21:00\n", call: "read_data('cinema.in')", check: chk(`_holds(got, ["Grand Palace", "Up", "A Very Long Day", "Cinema 1", "Cinema 2"])`) } ] },
        { id: "b", points: 1, label: "delete_times", tests: [
          { name: "the film keeps other times", files: C, stdin: "Minions 2\nCinema 1\n18:30\n", check: chk(`_after(_shown(['Minions 2', 'The Pastry Elves', 'Good Morning'], True), ['Good Morning', 'Cinema 4'])`) },
          { name: "the last showing: the film disappears", files: C, stdin: "Good Morning\nCinema 1\n09:30\n", check: chk(`_after(_shown(['Minions 2', 'The Pastry Elves'], True), ['Minions 2'], ['Good Morning'])`) },
          { name: "a set with several times", files: C, stdin: IN, call: "(lambda d: [sorted(delete_times(d, 'Cinema 2', 'Animal Gang', {'15:00', '20:00', '11:11'})), delete_times(d, 'Cinema 2', 'Animal Gang', {'18:30'}), delete_times(d, 'Cinema 4', 'Minions 2', {'16:00', '18:30', '20:30'})])(read_data('cinema.in'))", value: "[['Animal Gang', 'Minions 2'], ['Minions 2'], []]" } ] },
        { id: "c", points: 1.5, label: "cinema_films", tests: [
          { name: "the printed example", files: C, stdin: IN, check: chk(`_shown([('Animal Gang', 'Cinema 2', ['15:00', '18:30', '20:00']), ('Minions 2', 'Cinema 2', ['15:00', '18:30', '20:30']), ('Minions 2', 'Cinema 1', ['18:30'])])`) },
          { name: "limits included, times not in order in the file", files: C2, stdin: "Up\nGrand Palace\n21:00\n", call: "cinema_films(read_data('cinema.in'), 'Cinema 2', 'Cinema 1', 'Grand Palace', min_time='14:00', max_time='22:00')", value: "[('Up', 'Grand Palace', ['15:30', '16:45', '21:00']), ('Up', 'Cinema 1', ['14:00', '22:00']), ('Up', 'Cinema 2', ['17:00'])]" },
          { name: "morning, one cinema", files: C, stdin: IN, call: "cinema_films(read_data('cinema.in'), 'Cinema 1', min_time='09:00', max_time='12:00')", value: "[('Good Morning', 'Cinema 1', ['09:30']), ('The Pastry Elves', 'Cinema 1', ['10:00'])]" },
          { name: "nothing in the interval", files: C, stdin: IN, call: "cinema_films(read_data('cinema.in'), 'Cinema 1', 'Cinema 3', min_time='23:00', max_time='23:59')", value: "[]" } ] } ] } ] });
}
/* ------------------------------------------------------------ January 2025, versions 1-3 */
const RULES25 = ["In 2025 the test had 3 problems (2 + 2 + 5 points) and 90 minutes. 1 point is given for free, so the maximum is 10."];
{
const M = { "matrix.in": "333 52 4342 123\n303 4044 331 53855\n22 330 4554 338\n56789 431 2536 10\n27 323 133 1758\n" };
const Z = { "compressed.in": "1,(2,3),1,4,(5,2)\n2,3,4,5,6\n(1,7),4,5\n1,2,(3,4),5,6,(1,7),(2,3)\n" };
const F = { "flights.in": `Wizz Air , Bucharest -> Milan , 1600 , 08:00 14:30 19:00
Ryanair , Bucharest -> Dublin , 2500 , 09:00 15:00 21:00
KLM , Bucharest -> New York , 7000 , 08:00 18:00
Tarom , Timisoara -> London , 2100 , 06:30 13:00 20:00
Wizz Air , Cluj-Napoca -> London , 2000 , 07:00 12:30 18:00
KLM , Cluj-Napoca -> Paris , 1800 , 09:30 17:30
Ryanair , Cluj-Napoca -> Rome , 1400 , 10:00 16:00
Wizz Air , Iasi -> Vienna , 1200 , 06:30 13:45
Ryanair , Timisoara -> Paris , 1800 , 06:00 12:30 19:00
Tarom , Bucharest -> Amsterdam , 2150 , 08:45 14:45
Tarom , Iasi -> Frankfurt , 1700 , 07:15 11:30 18:30
KLM , Bucharest -> Madrid , 2500 , 10:00 16:00 22:00
` };
const F2 = { "flights.in": `Tarom , Bucharest -> Rome , 1000 , 06:00 07:00
Blue Air , Iasi -> New York , 500 , 01:00 02:00 03:00 04:00
Tarom , Iasi -> Rome , 1000 , 08:00 09:00
Air France , Bucharest -> Paris , 4000 , 10:00
Blue Air , Bucharest -> Paris , 2000 , 11:00
Aegean , Bucharest -> Athens , 1000 , 12:00 13:00 14:00 15:00
` };
const F3 = { "flights.in": `Tarom , Bucharest -> Rome , 1000 , 06:01 07:01 08:01
Tarom , Bucharest -> Paris , 1900 , 06:02 07:02 08:02 09:02
Tarom , Iasi -> Paris , 1900 , 06:03
Tarom , Cluj-Napoca -> Paris , 1700 , 06:04 07:04 08:04
KLM , Bucharest -> Paris , 1900 , 06:05 07:05 08:05
` };
T.push({
  id: "past-2025-v1", title: "January 2025, version 1", kind: "past", year: 2025, minutes: 90, total: 10,
  intro: ["The real test of 20 January 2025, version 1, translated from Romanian from photos of the paper.", ...RULES25],
  problems: [
    { id: "1", title: "Digits equal to the length", points: 2,
      task: [
        "The file `matrix.in` contains the elements of a matrix: natural numbers with at most 9 digits. Each line of the file contains the elements of one row, separated by a space.",
        "Store the matrix in a variable. Then delete from each row the numbers that contain at least two digits equal to the length of the number. If there are rows left empty (all their elements were deleted), remove them from the matrix.",
        "Write the resulting matrix to the file `matrix.out`: each line contains the elements of one row, separated by a single space.",
        "## Example",
        "`matrix.in`:",
        ...M["matrix.in"].trim().split("\n").map(l => "    " + l),
        "`matrix.out`:",
        "    52 123", "    56789 431 2536 10", "    27 1758",
        "For example 4342 has 4 digits and contains the digit 4 twice, so it is deleted." ],
      files: M,
      starter: String.raw`# read the matrix from matrix.in


# delete the numbers, then the empty rows


# write matrix.out
`,
      solution: String.raw`matrix = []
with open("matrix.in") as f:
    for line in f:
        matrix.append(line.split())

result = []
for row in matrix:
    new_row = []
    for number in row:
        length = str(len(number))
        if number.count(length) < 2:
            new_row.append(number)
    if new_row:
        result.append(new_row)

with open("matrix.out", "w") as g:
    for row in result:
        g.write(" ".join(row) + "\n")
`,
      explain: [
        "The question is about digits, so it is easier to keep the numbers as strings. `str(len(number))` is the length written as a digit (at most 9, so one character), and `number.count(...)` counts how many times it appears.",
        "Build new rows with the numbers that stay, and keep only the rows that are not empty.",
        "! Marks usually lost: deleting from a list while looping over it, `count` with an `int` (TypeError), testing for one digit instead of at least two, leaving empty lines in the file." ],
      parts: [ { id: "a", points: 2, label: "matrix.out", tests: [
        { name: "the example", files: M, outFiles: { "matrix.out": "52 123\n56789 431 2536 10\n27 1758" } },
        { name: "one and two digits", files: { "matrix.in": "1 11 2 22 12\n22 22 22\n122 21\n" }, outFiles: { "matrix.out": "1 11 2 12\n122 21" } },
        { name: "nine digits and neighbours", files: { "matrix.in": "123456789 992345678 987654329 333 333 9\n55555 5\n" }, outFiles: { "matrix.out": "123456789 9\n5" } },
        { name: "everything is deleted", files: { "matrix.in": "22 333\n4444\n" }, outFiles: { "matrix.out": "" } } ] } ] },
    { id: "2", title: "Decompression", points: 2,
      task: [
        "A compression algorithm codes data in a reversible way, so that it takes less memory and decompression gives back exactly the initial data. A simple algorithm for a string of digits replaces a sequence x,x,...,x, where x appears y ≥ 2 times, by the pair (x,y).",
        "Each line of the text file `compressed.in` contains a string of digits coded with this algorithm. Write a program that decompresses the data and saves the results in the file `decompressed.out`, one per line.",
        "## Example",
        "`compressed.in`:",
        ...Z["compressed.in"].trim().split("\n").map(l => "    " + l),
        "`decompressed.out`:",
        "    1,2,2,2,1,4,5,5", "    2,3,4,5,6", "    1,1,1,1,1,1,1,4,5", "    1,2,3,3,3,3,5,6,1,1,1,1,1,1,1,2,2,2",
        "The number y can have several digits." ],
      files: Z,
      starter: String.raw`# read compressed.in line by line


# decompress each line and write it to decompressed.out
`,
      solution: String.raw`def decompress(text):
    result = []
    digit = ""
    for part in text.split(","):
        if part[0] == "(":
            digit = part[1:]
        elif part[-1] == ")":
            count = int(part[:-1])
            result.extend([digit] * count)
        else:
            result.append(part)
    return ",".join(result)


with open("compressed.in") as f, open("decompressed.out", "w") as g:
    for line in f:
        line = line.strip()
        if line != "":
            g.write(decompress(line) + "\n")
`,
      explain: [
        "Split the line at every comma. A pair is then cut in two parts: `(x` and `y)`. When a part starts with `(`, remember the digit. The next part ends with `)` and gives the count.",
        "Collect the digits in a list and join them at the end. This avoids an extra comma at the end of the line.",
        "Another way is a `while` loop with an index, which jumps over the whole pair when it meets `(`.",
        "! Marks usually lost: reading only one digit for y (12 becomes 1), an extra comma at the end, forgetting to strip the newline, so the last part is `2)\\n`." ],
      parts: [ { id: "a", points: 2, label: "decompressed.out", tests: [
        { name: "the example", files: Z, outFiles: { "decompressed.out": "1,2,2,2,1,4,5,5\n2,3,4,5,6\n1,1,1,1,1,1,1,4,5\n1,2,3,3,3,3,5,6,1,1,1,1,1,1,1,2,2,2" } },
        { name: "y with two digits", files: { "compressed.in": "(7,12),1\n0,(0,10)\n" }, outFiles: { "decompressed.out": "7,7,7,7,7,7,7,7,7,7,7,7,1\n0,0,0,0,0,0,0,0,0,0,0" } },
        { name: "one element, neighbouring pairs, no newline at the end", files: { "compressed.in": "5\n(5,2)\n(1,2),(2,2),(1,3)" }, outFiles: { "decompressed.out": "5\n5,5\n1,1,2,2,1,1,1" } } ] } ] },
    { id: "3", title: "Flights", points: 5,
      task: [
        "The file `flights.in` contains information about the flights of several airlines in one day. Each line describes one route and has the structure:",
        "    company , departure_city -> arrival_city , distance_km , departure_times",
        "- `company` is the name of the airline;",
        "- `distance_km` is the distance between the two cities in kilometres (an integer);",
        "- `departure_times` is a list of times (format hh:mm) when the flights leave, separated by a space, in ascending order.",
        "An example of such a file:",
        ...F["flights.in"].trim().split("\n").map(l => "    " + l),
        "## a) Store the data (2.5 p)",
        "Store the data from the file in a single data structure so that the next parts can be answered as efficiently as possible.",
        AUTO + " Keep the times as text of the form hh:mm.",
        "## b) delete_last_flight (1 p)",
        "Write a function `delete_last_flight` with these parameters, in this order: the structure from a); a string `company`, the name of an airline; a variable number of strings, names of departure cities.",
        "For the given company and for each of the given cities, the function deletes the last time from the list of departure times of **every** route of the company that leaves from that city, if the list has at least 3 times.",
        "Call the function to delete the last flights of the company `Tarom` for the departure cities `Bucharest` and `Iasi`. After the call, print the structure.",
        "For the example, 18:30 is deleted from the route Iasi -> Frankfurt, which has 3 flights. Nothing changes for Bucharest -> Amsterdam, which has only two.",
        "## c) company_stats (1.5 p)",
        "Write a function `company_stats` that receives the structure from a) and returns a list of tuples `(company, number_of_flights, total_distance)`, where:",
        "- `number_of_flights` is the total number of flights of the company (every time of every route counts);",
        "- `total_distance` is the sum of the distances covered in one day by all the flights of the company (every time of every route counts).",
        "The list is sorted in descending order by `total_distance`, in case of a tie in descending order by `number_of_flights`, and then alphabetically by company.",
        "Call the function and print the information it returns in this format:",
        "    Company ... has a total of ... flights covering a total of ... kilometres.",
        "For the initial data (without the deletion from b) it prints:",
        "    Company KLM has a total of 7 flights covering a total of 25100 kilometres.", "    Company Ryanair has a total of 8 flights covering a total of 15700 kilometres.", "    Company Tarom has a total of 8 flights covering a total of 15700 kilometres.", "    Company Wizz Air has a total of 8 flights covering a total of 13200 kilometres.",
        "! Your program may print the statistics before or after the deletion. The tests of the printed text use files where the deletion changes nothing." ],
      files: F,
      starter: String.raw`def read_data(file_name):
    # a) build and return your structure
    pass


# b) delete_last_flight


# c) company_stats


data = read_data("flights.in")
# b) call delete_last_flight for Tarom, Bucharest, Iasi and print the structure
# c) call company_stats and print one line for each company
`,
      solution: String.raw`# structure: {company: {(departure, arrival): [distance, [times]]}}
def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for line in f:
            if line.strip() == "":
                continue
            company, route, distance, times = line.strip().split(" , ")
            departure, arrival = route.split(" -> ")
            if company not in data:
                data[company] = {}
            data[company][(departure, arrival)] = [int(distance), times.split()]
    return data


def delete_last_flight(data, company, *cities):
    for route in data[company]:
        if route[0] in cities:
            times = data[company][route][1]
            if len(times) >= 3:
                times.pop()


def company_stats(data):
    result = []
    for company in data:
        flights = 0
        total = 0
        for distance, times in data[company].values():
            flights += len(times)
            total += distance * len(times)
        result.append((company, flights, total))
    result.sort(key=lambda t: (-t[2], -t[1], t[0]))
    return result


data = read_data("flights.in")
delete_last_flight(data, "Tarom", "Bucharest", "Iasi")
print(data)
for company, flights, total in company_stats(data):
    print(f"Company {company} has a total of {flights} flights covering a total of {total} kilometres.")
`,
      explain: [
        "**a)** Outer key: the company, because both functions work company by company. Inner key: the pair (departure, arrival). A key with only the departure city is a trap: KLM has two routes from Bucharest and the second would replace the first.",
        "Split by `\" , \"` first, then the route by `\" -> \"`. Names like `New York` and `Cluj-Napoca` stay whole.",
        "**b)** Go through all the routes of the company and check the departure city. The times are in ascending order, so `pop()` deletes the last one. The function changes the list inside the structure, so nothing has to be returned.",
        "**c)** A route contributes `len(times)` flights and `distance * len(times)` kilometres. In the example Ryanair and Tarom are equal on both numbers, so the name decides.",
        "! Marks usually lost: counting each route once, the distance kept as a string, deleting only from the first route found, deleting when there are exactly 2 times. If you want the numbers printed on the paper, call c) before b) or read the file again." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: F, call: "read_data('flights.in')", check: chk(`_holds(got, ["Wizz Air", "Ryanair", "KLM", "Tarom", "Bucharest", "New York", "Cluj-Napoca", "Madrid", "Vienna"], [1600, 7000, 2500, 1200])
assert len(_times(got)) == 31, f'the file has 31 departure times, the structure has {len(_times(got))} (is a route lost?)'`) },
          { name: "another file", files: F2, call: "read_data('flights.in')", check: chk(`_holds(got, ["Blue Air", "Air France", "Aegean", "Athens", "New York"], [500, 4000])
assert len(_times(got)) == 14, f'the file has 14 departure times, the structure has {len(_times(got))} (is a route lost?)'`) } ] },
        { id: "b", points: 1, label: "delete_last_flight", tests: [
          { name: "the printed structure", files: F, check: chk(`assert "Frankfurt" in out and "11:30" in out, "print the structure after the call"
assert "18:30" not in out, "18:30 should be deleted from Iasi -> Frankfurt"
assert "14:45" in out, "Bucharest -> Amsterdam should not change"`) },
          { name: "two routes from the same city", files: F3, call: "(lambda d: (delete_last_flight(d, 'Tarom', 'Bucharest', 'Iasi'), d)[1])(read_data('flights.in'))", check: chk(`want = ['06:01', '06:02', '06:03', '06:04', '06:05', '07:01', '07:02', '07:04', '07:05', '08:02', '08:04', '08:05']
assert _times(got) == want, f'the remaining times should be {want}, not {_times(got)}'`) },
          { name: "called twice, one city", files: F, call: "(lambda d: (delete_last_flight(d, 'KLM', 'Bucharest'), delete_last_flight(d, 'KLM', 'Bucharest'), d)[2])(read_data('flights.in'))", check: chk(`t = _times(got)
assert '22:00' not in t, 'the last flight of KLM to Madrid (22:00) should be deleted'
assert len(t) == 30, f'only one time should be deleted, but {31 - len(t)} disappeared'`) } ] },
        { id: "c", points: 1.5, label: "company_stats", tests: [
          { name: "the example", files: F, call: "company_stats(read_data('flights.in'))", value: "[('KLM', 7, 25100), ('Ryanair', 8, 15700), ('Tarom', 8, 15700), ('Wizz Air', 8, 13200)]" },
          { name: "ties", files: F2, call: "company_stats(read_data('flights.in'))", value: "[('Blue Air', 5, 4000), ('Aegean', 4, 4000), ('Tarom', 4, 4000), ('Air France', 1, 4000)]" },
          { name: "the printed text", files: F2, check: chk(`_printed("""Company Blue Air has a total of 5 flights covering a total of 4000 kilometres.
Company Aegean has a total of 4 flights covering a total of 4000 kilometres.
Company Tarom has a total of 4 flights covering a total of 4000 kilometres.
Company Air France has a total of 1 flights covering a total of 4000 kilometres.""")`) } ] } ] } ] });
}
{
const M = { "matrix.in": "23 -14 -5 923\n-11 2 -65 55\n582 46 73 12\n90 442 15 3\n18 -4 -2 -53\n" };
const Z = { "decompressed.in": "12221455\n23456\n111111145\n123333561111111222\n1223334444555556\n" };
const R = { "trains.in": `Company: CFR Calatori
Bucharest->Constanta # 08:00 12:30 # 140
Iasi->Suceava # 06:00 # 120
Timisoara->Arad # 08:00 23:00 # 50
Bucharest->Cluj-Napoca # 07:00 14:00 # 420
Company: RegioTrans
Cluj-Napoca->Timisoara # 07:15 13:45 19:00 # 270
Sibiu->Brasov # 10:00 18:30 # 150
Bucharest->Brasov # 06:30 12:00 # 180
Constanta->Mangalia # 11:00 17:30 # 60
Company: Transferoviar
Cluj-Napoca->Oradea # 09:00 15:00 # 160
Iasi->Bacau # 08:30 # 80
` };
const R2 = { "trains.in": `Company: Softrans
Craiova->Brasov # 05:00 06:00 07:00 # 100
Company: CFR Calatori
Iasi->Vaslui # 23:10 # 60
Timisoara->Lugoj # 08:00 22:30 # 120
Company: Astra
Arad->Baile Herculane # 01:00 02:00 # 50
Arad->Deva # 03:00 # 200
Company: Blue Line
Deva->Arad # 04:00 # 100
` };
const R3 = { "trains.in": `Company: CFR Calatori
Iasi->Vaslui # 08:01 # 60
Iasi->Bacau # 08:02 21:59 # 90
Timisoara->Arad # 08:03 22:01 # 50
Bucharest->Iasi # 08:04 # 400
Company: Astra
Iasi->Vaslui # 08:05 # 70
` };
T.push({
  id: "past-2025-v2", title: "January 2025, version 2", kind: "past", year: 2025, minutes: 90, total: 10,
  intro: ["The real test of 20 January 2025, version 2, translated from Romanian from photos of the paper.", ...RULES25],
  problems: [
    { id: "1", title: "Negative numbers become pairs", points: 2,
      task: [
        "The file `matrix.in` contains the elements of a matrix: non-zero integers. Each line of the file contains the elements of one row, separated by a space.",
        "Store the matrix in a variable. Then, on each row, replace each negative number by two new elements: a 0 followed by the absolute value of the number. After that, delete from the matrix the rows that contain no 0.",
        "Write the resulting matrix to the file `matrix.out`: each line contains the elements of one row, separated by a single space.",
        "## Example",
        "`matrix.in`:",
        ...M["matrix.in"].trim().split("\n").map(l => "    " + l),
        "`matrix.out`:",
        "    23 0 14 0 5 923", "    0 11 2 0 65 55", "    18 0 4 0 2 0 53" ],
      files: M,
      starter: String.raw`# read the matrix from matrix.in


# replace the negative numbers, then delete the rows without 0


# write matrix.out
`,
      solution: String.raw`matrix = []
with open("matrix.in") as f:
    for line in f:
        matrix.append([int(x) for x in line.split()])

result = []
for row in matrix:
    new_row = []
    for x in row:
        if x < 0:
            new_row.append(0)
            new_row.append(-x)
        else:
            new_row.append(x)
    if 0 in new_row:
        result.append(new_row)

with open("matrix.out", "w") as g:
    for row in result:
        g.write(" ".join(str(x) for x in row) + "\n")
`,
      explain: [
        "Build a new row instead of inserting into the old one. With `insert` inside a `for` over the same list, the positions move and elements are visited twice.",
        "`0 in new_row` looks for the number 0. If you keep the elements as strings and test `\"0\" in line`, the row `90 442 15 3` seems to contain 0, which is wrong. The example checks exactly this.",
        "! Marks usually lost: searching 0 in the text of the line, writing the list with its brackets, `append([0, -x])`, which adds a list instead of two numbers." ],
      parts: [ { id: "a", points: 2, label: "matrix.out", tests: [
        { name: "the example", files: M, outFiles: { "matrix.out": "23 0 14 0 5 923\n0 11 2 0 65 55\n18 0 4 0 2 0 53" } },
        { name: "digits 0 inside numbers", files: { "matrix.in": "10 200 3\n-10 1 1\n101 5 5\n" }, outFiles: { "matrix.out": "0 10 1 1" } },
        { name: "neighbouring negative numbers", files: { "matrix.in": "-1 -1 -1\n4 -7 -8\n" }, outFiles: { "matrix.out": "0 1 0 1 0 1\n4 0 7 0 8" } },
        { name: "no negative number", files: { "matrix.in": "1 2\n3 4\n" }, outFiles: { "matrix.out": "" } } ] } ] },
    { id: "2", title: "Compression", points: 2,
      task: [
        "A compression algorithm codes data in a reversible way, so that it takes less memory and decompression gives back exactly the initial data. A simple algorithm for a natural number replaces a sequence of digits xx...x, where x appears y ≥ 2 times in a row, by the pair (x,y).",
        "Each line of the text file `decompressed.in` contains a natural number. Write a program that compresses the numbers with this algorithm and saves the results in the file `compressed.out`, one per line, with a comma between the elements.",
        "## Example",
        "`decompressed.in`:",
        ...Z["decompressed.in"].trim().split("\n").map(l => "    " + l),
        "`compressed.out`:",
        "    1,(2,3),1,4,(5,2)", "    2,3,4,5,6", "    (1,7),4,5", "    1,2,(3,4),5,6,(1,7),(2,3)", "    1,(2,2),(3,3),(4,4),(5,5),6" ],
      files: Z,
      starter: String.raw`# read decompressed.in line by line


# compress each number and write it to compressed.out
`,
      solution: String.raw`def compress(number):
    parts = []
    i = 0
    while i < len(number):
        j = i
        while j < len(number) and number[j] == number[i]:
            j += 1
        count = j - i
        if count == 1:
            parts.append(number[i])
        else:
            parts.append(f"({number[i]},{count})")
        i = j
    return ",".join(parts)


with open("decompressed.in") as f, open("compressed.out", "w") as g:
    for line in f:
        line = line.strip()
        if line != "":
            g.write(compress(line) + "\n")
`,
      explain: [
        "Keep the number as a string. i is the start of a group of equal digits and j runs to its end, so the group has j - i digits. Then i jumps to j. Every digit is visited a constant number of times, so the cost is O(length).",
        "The test `j < len(number)` comes first in the condition. Without it the last group ends with IndexError.",
        "`itertools.groupby(number)` gives the same groups, if you know it.",
        "! Marks usually lost: the last group is never written (when a group is written only at a change of digit), `number.count(x)`, which counts all the equal digits and not only the neighbouring ones, a comma too many at the end." ],
      parts: [ { id: "a", points: 2, label: "compressed.out", tests: [
        { name: "the example", files: Z, outFiles: { "compressed.out": "1,(2,3),1,4,(5,2)\n2,3,4,5,6\n(1,7),4,5\n1,2,(3,4),5,6,(1,7),(2,3)\n1,(2,2),(3,3),(4,4),(5,5),6" } },
        { name: "short numbers", files: { "decompressed.in": "0\n77\n8\n" }, outFiles: { "compressed.out": "0\n(7,2)\n8" } },
        { name: "more than 9 equal digits, same digit in two groups", files: { "decompressed.in": "3333333333331\n1121\n1001" }, outFiles: { "compressed.out": "(3,12),1\n(1,2),2,1\n1,(0,2),1" } } ] } ] },
    { id: "3", title: "Trains", points: 5,
      task: [
        "The file `trains.in` contains information about the trains of several railway companies in one day. For each company the information starts with a line of the form",
        "    Company: company_name",
        "followed by several lines, one for each route of this company, of the form",
        "    departure_city->arrival_city # departure_times # average_duration",
        "- `departure_times` is a list of times (format hh:mm) when the trains leave, separated by a space, in ascending order;",
        "- `average_duration` is the average duration of the journey, in minutes.",
        "An example of such a file:",
        ...R["trains.in"].trim().split("\n").map(l => "    " + l),
        "## a) Store the data (2.5 p)",
        "Store the data from the file in a single data structure so that the next parts can be answered as efficiently as possible.",
        AUTO + " Keep the times as text of the form hh:mm.",
        "## b) add_trip (1 p)",
        "Write a function `add_trip` with these parameters, in this order: the structure from a); a string `company`, the name of a railway company; a variable number of strings, names of departure cities.",
        "For the given company and for each of the given cities, the function adds the time 22:00 at the end of the list of departure times from that city to **every** destination that already has a route, if there are no departures later than 22:00 on that route.",
        "Call the function to add a trip for the company `CFR Calatori` and the cities `Iasi` and `Timisoara`. After the call, print the updated structure.",
        "For the example, 22:00 is added for the trains from Iasi to Suceava, but not for Timisoara to Arad, because there is already a train at 23:00.",
        "## c) company_stats (1.5 p)",
        "Write a function `company_stats` that receives the structure from a) and returns a list of tuples `(company, average_duration, number_of_trips)`, where:",
        "- `number_of_trips` is the total number of trips of the company (every time of every route counts);",
        "- `average_duration` is the average duration of the trips of the company, rounded to 2 decimals. It is a weighted mean: for each route multiply the average duration by the number of departures on that route, add these values, then divide the sum by the total number of trips of the company.",
        "The list is sorted in descending order by `average_duration`, in case of a tie in ascending order by `number_of_trips`, and then alphabetically by company.",
        "Call the function and print the information in this format, with the duration written with exactly 2 decimals:",
        "    Company ... has ... trips with an average duration of ... minutes.",
        "For the initial data (without the addition from b) it prints:",
        "    Company CFR Calatori has 7 trips with an average duration of 191.43 minutes.", "    Company RegioTrans has 9 trips with an average duration of 176.67 minutes.", "    Company Transferoviar has 3 trips with an average duration of 133.33 minutes.",
        "! Your program may print the statistics before or after the addition. The tests of the printed text use files where the addition changes nothing." ],
      files: R,
      starter: String.raw`def read_data(file_name):
    # a) build and return your structure
    pass


# b) add_trip


# c) company_stats


data = read_data("trains.in")
# b) call add_trip for CFR Calatori, Iasi, Timisoara and print the structure
# c) call company_stats and print one line for each company
`,
      solution: String.raw`# structure: {company: {(departure, arrival): [[times], duration]}}
def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for line in f:
            line = line.strip()
            if line == "":
                continue
            if line.startswith("Company: "):
                company = line[len("Company: "):]
                data[company] = {}
            else:
                route, times, duration = line.split(" # ")
                departure, arrival = route.split("->")
                data[company][(departure, arrival)] = [times.split(), int(duration)]
    return data


def add_trip(data, company, *cities):
    for route in data[company]:
        if route[0] in cities:
            times = data[company][route][0]
            if times[-1] <= "22:00":
                times.append("22:00")


def company_stats(data):
    result = []
    for company in data:
        trips = 0
        total = 0
        for times, duration in data[company].values():
            trips += len(times)
            total += duration * len(times)
        result.append((company, round(total / trips, 2), trips))
    result.sort(key=lambda t: (-t[1], t[2], t[0]))
    return result


data = read_data("trains.in")
add_trip(data, "CFR Calatori", "Iasi", "Timisoara")
print(data)
for company, average, trips in company_stats(data):
    print(f"Company {company} has {trips} trips with an average duration of {average:.2f} minutes.")
`,
      explain: [
        "**a)** The line `Company: ...` changes the current company; every other line is a route of it. The key of a route is the pair (departure, arrival), because a company can have several routes from the same city.",
        "**b)** The times are in ascending order, so only the last one has to be compared with 22:00. Two strings of the form hh:mm compare correctly.",
        "The paper does not say what to do when a train already leaves at exactly 22:00: read literally, a second 22:00 is added. No test depends on it. In the real test, ask.",
        "**c)** The mean is weighted: `duration * len(times)` for each route, then divide by the number of trips. For CFR Calatori: (140·2 + 120·1 + 50·2 + 420·2) / 7 = 1340 / 7 = 191.43.",
        "`round(150.0, 2)` prints 150.0, so for the text use the format `:.2f`.",
        "! Marks usually lost: the simple mean of the durations, only one route per departure city, the durations kept as strings, the order of the last two sort keys." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: R, call: "read_data('trains.in')", check: chk(`_holds(got, ["CFR Calatori", "RegioTrans", "Transferoviar", "Bucharest", "Constanta", "Cluj-Napoca", "Mangalia", "Bacau"], [140, 420, 270, 60, 80])
assert len(_times(got)) == 19, f'the file has 19 departure times, the structure has {len(_times(got))} (is a route lost?)'`) },
          { name: "another file", files: R2, call: "read_data('trains.in')", check: chk(`_holds(got, ["Softrans", "Blue Line", "Baile Herculane", "Craiova", "Astra"], [100, 50, 200])
assert len(_times(got)) == 10, f'the file has 10 departure times, the structure has {len(_times(got))} (is a route lost?)'`) } ] },
        { id: "b", points: 1, label: "add_trip", tests: [
          { name: "the printed structure", files: R, check: chk(`assert "Suceava" in out and "23:00" in out, "print the structure after the call"
assert out.count("22:00") == 1, f"22:00 should appear once in the printed structure (Iasi -> Suceava), not {out.count('22:00')} times"`) },
          { name: "two routes from the same city", files: R3, call: "(lambda d: (add_trip(d, 'CFR Calatori', 'Iasi', 'Timisoara'), d)[1])(read_data('trains.in'))", check: chk(`want = ['08:01', '08:02', '08:03', '08:04', '08:05', '21:59', '22:00', '22:00', '22:01']
assert _times(got) == want, f'the times should be {want}, not {_times(got)}'`) },
          { name: "another company", files: R, call: "(lambda d: (add_trip(d, 'RegioTrans', 'Bucharest', 'Sibiu', 'Constanta'), d)[1])(read_data('trains.in'))", check: chk(`assert _times(got).count('22:00') == 3, 'three routes of RegioTrans should get the time 22:00'
assert len(_times(got)) == 22, 'the other times should not change'`) } ] },
        { id: "c", points: 1.5, label: "company_stats", tests: [
          { name: "the example", files: R, call: "company_stats(read_data('trains.in'))", value: "[('CFR Calatori', 191.43, 7), ('RegioTrans', 176.67, 9), ('Transferoviar', 133.33, 3)]" },
          { name: "ties", files: R2, call: "company_stats(read_data('trains.in'))", value: "[('Blue Line', 100.0, 1), ('Astra', 100.0, 3), ('CFR Calatori', 100.0, 3), ('Softrans', 100.0, 3)]" },
          { name: "the printed text, 2 decimals", files: R2, check: chk(`_printed("""Company Blue Line has 1 trips with an average duration of 100.00 minutes.
Company Astra has 3 trips with an average duration of 100.00 minutes.
Company CFR Calatori has 3 trips with an average duration of 100.00 minutes.
Company Softrans has 3 trips with an average duration of 100.00 minutes.""")`) } ] } ] } ] });
}
{
const M = { "matrix.in": "11 343 57 222\n48 100 521 303\n77 82 949 25\n1 88 262 505\n" };
const Z = { "collapsed.in": "(a)3bc(two)2\nm(a)10te\nhouse\n" };
const B = { "deposits.in": `Bank: Banca Transilvania , Currency: LEI
10000 4.5 12
5000 4.0 6
Bank: Banca Transilvania , Currency: EURO
2000 2.0 12
Bank: ING Bank , Currency: DOLLAR
1500 3.5 24
Bank: ING Bank , Currency: LEI
7000 4.2 18
3000 4.0 6
Bank: Raiffeisen Bank , Currency: LIRA
1000 2.8 12
Bank: Raiffeisen Bank , Currency: EURO
3000 2.5 36
Bank: BRD , Currency: LEI
12000 4.3 24
8000 4.1 12
Bank: Alpha Bank , Currency: EURO
5000 2.3 18
1000 2.0 6
` };
const B2 = { "deposits.in": `Bank: Banca Transilvania , Currency: LEI
1000 10.0 6
1000 10.0 6
Bank: Alpha Bank , Currency: FRANC
4000 5.0 24
Bank: BRD , Currency: DOLLAR
800 25.0 12
Bank: Alpha Bank , Currency: LEI
500 1.0 11
` };
const B3 = { "deposits.in": `Bank: Banca Transilvania , Currency: LEI
100 1.5 12
200 3.25 24
300 5.75 11
Bank: Banca Transilvania , Currency: EURO
400 7.5 48
Bank: BRD , Currency: LEI
500 9.25 48
Bank: Alpha Bank , Currency: LEI
600 11.5 13
` };
T.push({
  id: "past-2025-v3", title: "January 2025, version 3", kind: "past", year: 2025, minutes: 90, total: 10,
  intro: ["The real test of 20 January 2025, version 3, translated from Romanian from photos of the paper.", ...RULES25],
  problems: [
    { id: "1", title: "No palindromes", points: 2,
      task: [
        "The file `matrix.in` contains the elements of a matrix: non-zero natural numbers. Each line of the file contains the elements of one row, separated by a space.",
        "Store the matrix in a variable. Then delete from the matrix the elements that are palindromes (they read the same from both ends, for example 7, 88, 343). After that, add the smallest possible number of zeros at the end of the shorter rows, until all the rows of the matrix have the same length.",
        "Write the resulting matrix to the file `matrix.out`: each line contains the elements of one row, separated by a single space.",
        "## Example",
        "`matrix.in`:",
        ...M["matrix.in"].trim().split("\n").map(l => "    " + l),
        "`matrix.out`:",
        "    57 0 0", "    48 100 521", "    82 25 0", "    0 0 0" ],
      files: M,
      starter: String.raw`# read the matrix from matrix.in


# delete the palindromes, then add zeros


# write matrix.out
`,
      solution: String.raw`matrix = []
with open("matrix.in") as f:
    for line in f:
        matrix.append(line.split())

for i in range(len(matrix)):
    matrix[i] = [x for x in matrix[i] if x != x[::-1]]

longest = max(len(row) for row in matrix)
for row in matrix:
    row.extend(["0"] * (longest - len(row)))

with open("matrix.out", "w") as g:
    for row in matrix:
        g.write(" ".join(row) + "\n")
`,
      explain: [
        "Keep the elements as strings: x is a palindrome when `x == x[::-1]`.",
        "Two passes: first delete from all the rows, and only then compute the longest length, because it depends on what is left in every row.",
        "`[\"0\"] * (longest - len(row))` is the list of missing zeros; for the longest row it is empty.",
        "! Marks usually lost: the length computed before the deletion (too many zeros), forgetting that one-digit numbers are palindromes, `remove` inside a `for` over the same row." ],
      parts: [ { id: "a", points: 2, label: "matrix.out", tests: [
        { name: "the example", files: M, outFiles: { "matrix.out": "57 0 0\n48 100 521\n82 25 0\n0 0 0" } },
        { name: "neighbouring palindromes, different lengths", files: { "matrix.in": "5 5 5 12\n10 20 33 44\n1221 1212\n" }, outFiles: { "matrix.out": "12 0\n10 20\n1212 0" } },
        { name: "nothing to delete", files: { "matrix.in": "12 13\n14 15\n" }, outFiles: { "matrix.out": "12 13\n14 15" } },
        { name: "one row", files: { "matrix.in": "7 70 707 7070" }, outFiles: { "matrix.out": "70 7070" } } ] } ] },
    { id: "2", title: "Expand the strings", points: 2,
      task: [
        "A string of letters can be collapsed with round brackets: `ababab` can be written as `(ab)3`, and `axyzxyzw` as `a(xyz)2w`. Each line of the text file `collapsed.in` contains a collapsed string (there are no brackets inside other brackets).",
        "Write a program that finds the initial string for each of them and saves the strings in the file `expanded.out`, on one line, separated by commas.",
        "## Example",
        "`collapsed.in`:",
        ...Z["collapsed.in"].trim().split("\n").map(l => "    " + l),
        "`expanded.out`:",
        "    aaabctwotwo,maaaaaaaaaate,house",
        "The number after a bracket can have several digits." ],
      files: Z,
      starter: String.raw`# read collapsed.in line by line


# expand each string


# write expanded.out: all the strings on one line, with commas
`,
      solution: String.raw`def expand(text):
    result = ""
    i = 0
    while i < len(text):
        if text[i] == "(":
            end = text.find(")", i)
            group = text[i + 1:end]
            i = end + 1
            number = ""
            while i < len(text) and text[i].isdigit():
                number += text[i]
                i += 1
            result += group * int(number)
        else:
            result += text[i]
            i += 1
    return result


words = []
with open("collapsed.in") as f:
    for line in f:
        line = line.strip()
        if line != "":
            words.append(expand(line))
with open("expanded.out", "w") as g:
    g.write(",".join(words))
`,
      explain: [
        "Walk through the string with an index and a `while`, because the index must jump over whole groups. At `(` find the matching `)` with `text.find(\")\", i)` (the search starts at i), take the group, then collect **all** the digits that follow.",
        "Any other character is a letter outside brackets and is copied as it is.",
        "The strings go in a list, and `\",\".join(words)` puts commas only between them.",
        "! Marks usually lost: reading one digit only (`(a)10` gives one a and a 0), IndexError when the number is at the end of the string, `find(\")\")` without the start position (it finds the first group again), a comma at the end." ],
      parts: [ { id: "a", points: 2, label: "expanded.out", tests: [
        { name: "the example", files: Z, outFiles: { "expanded.out": "aaabctwotwo,maaaaaaaaaate,house" } },
        { name: "neighbouring groups", files: { "collapsed.in": "(ab)3\na(xyz)2w\n(a)2(b)3(cd)1\n" }, outFiles: { "expanded.out": "ababab,axyzxyzw,aabbbcd" } },
        { name: "one string, big number, no newline", files: { "collapsed.in": "x(yz)12" }, outFiles: { "expanded.out": "xyzyzyzyzyzyzyzyzyzyzyzyz" } } ] } ] },
    { id: "3", title: "Bank deposits", points: 5,
      task: [
        "The file `deposits.in` contains information about the bank deposits of a person. For each bank and currency the information starts with a line of the form",
        "    Bank: bank_name , Currency: currency",
        "where `bank_name` is the name of the bank (it does not contain a comma) and `currency` is the currency of the deposits. It is followed by several lines, one for each deposit in this currency at this bank, of the form",
        "    amount interest period",
        "- `amount` is the deposited sum, an integer;",
        "- `interest` is the interest of the deposit, a real number (in **percent**);",
        "- `period` is the period of the deposit in months, an integer.",
        "An example of such a file:",
        ...B["deposits.in"].trim().split("\n").map(l => "    " + l),
        "## a) Store the data (2.5 p)",
        "Store the data from the file in a single data structure so that the next parts can be answered as efficiently as possible.",
        AUTO + " Keep the interest in percent, as in the file.",
        "## b) update_deposits (1 p)",
        "Write a function `update_deposits` with these parameters, in this order: the structure from a); a variable number of strings, names of banks; a string `m`, a currency; a real number `p`, the percentage added to the interest; an integer `x`, the minimum period (in months) of the deposits that will be changed. It is called like this: `update_deposits(data, 'BRD', m='LEI', p=1.5, x=24)`.",
        "The function goes through the deposits at the given banks and increases the interest by p, only for the deposits in the currency m with a period greater than or equal to x months.",
        "Call the function for the banks `Banca Transilvania` and `Alpha Bank`, the currency `LEI`, the percentage 2 and 12 months. After the call, print the updated structure.",
        "For the example only the deposit from the line `10000 4.5 12` changes: its new interest is 6.5.",
        "## c) currency_summary (1.5 p)",
        "Write a function `currency_summary` that receives the structure from a) and returns a list of tuples `(currency, initial_sum, final_sum)`, where:",
        "- `initial_sum` is the total of the deposits in that currency before the interest is applied (rounded to two decimals);",
        "- `final_sum` is the total of the deposits in that currency after the interest is applied (rounded to two decimals). The interest is applied once, whatever the period is: 10000 with 4.5 becomes 10450.",
        "The list is sorted in descending order by the gain, the difference between `final_sum` and `initial_sum`, and in case of a tie alphabetically by currency.",
        "Call the function and print the information in this format, with exactly two decimals:",
        "    Currency ...: initial sum = ..., final sum = ...",
        "For the initial data it prints:",
        "    Currency LEI: initial sum = 45000.00, final sum = 46908.00", "    Currency EURO: initial sum = 11000.00, final sum = 11250.00", "    Currency DOLLAR: initial sum = 1500.00, final sum = 1552.50", "    Currency LIRA: initial sum = 1000.00, final sum = 1028.00",
        "! Your program may print the summary before or after the update. The tests of the printed text use files where the update changes nothing." ],
      files: B,
      starter: String.raw`def read_data(file_name):
    # a) build and return your structure
    pass


# b) update_deposits


# c) currency_summary


data = read_data("deposits.in")
# b) call update_deposits and print the structure
# c) call currency_summary and print one line for each currency
`,
      solution: String.raw`# structure: {bank: {currency: [[amount, interest, period], ...]}}
def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for line in f:
            line = line.strip()
            if line == "":
                continue
            if line.startswith("Bank: "):
                left, right = line.split(" , ")
                bank = left[len("Bank: "):]
                currency = right[len("Currency: "):]
                if bank not in data:
                    data[bank] = {}
                data[bank][currency] = []
            else:
                amount, interest, period = line.split()
                data[bank][currency].append([int(amount), float(interest), int(period)])
    return data


def update_deposits(data, *banks, m, p, x):
    for bank in banks:
        if bank in data and m in data[bank]:
            for deposit in data[bank][m]:
                if deposit[2] >= x:
                    deposit[1] += p


def currency_summary(data):
    sums = {}
    for bank in data:
        for currency in data[bank]:
            if currency not in sums:
                sums[currency] = [0, 0]
            for amount, interest, period in data[bank][currency]:
                sums[currency][0] += amount
                sums[currency][1] += amount + amount * interest / 100
    result = []
    for currency, (initial, final) in sums.items():
        result.append((currency, round(initial, 2), round(final, 2)))
    result.sort(key=lambda t: (-(t[2] - t[1]), t[0]))
    return result


data = read_data("deposits.in")
update_deposits(data, "Banca Transilvania", "Alpha Bank", m="LEI", p=2, x=12)
print(data)
for currency, initial, final in currency_summary(data):
    print(f"Currency {currency}: initial sum = {initial:.2f}, final sum = {final:.2f}")
`,
      explain: [
        "**a)** `{bank: {currency: [[amount, interest, period], ...]}}`. The same bank appears with several currencies, so create `data[bank]` only once. Each deposit is a **list**, not a tuple, because b) changes its interest.",
        "Do not use the amount as a key: two deposits can have the same amount.",
        "**b)** Alpha Bank has no deposits in LEI, so check `m in data[bank]` before using it, otherwise the program stops with KeyError. `m`, `p` and `x` come after `*banks`, so they are given by name.",
        "**c)** Collect the two sums for each currency in a second dictionary, over all the banks. The final value of a deposit is `amount + amount * interest / 100`. For LEI: 10450 + 5200 + 7294 + 3120 + 12516 + 8328 = 46908.",
        "The gain is not in the tuple, so compute it in the key: `-(final - initial)`.",
        "! Marks usually lost: `data[bank] = {}` at every header line (the first currency of the bank is lost), KeyError for a missing currency, sorting by the final sum instead of the gain, multiplying the amount by p instead of adding p to the interest. For the numbers printed on the paper, call c) before b)." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: B, call: "read_data('deposits.in')", check: chk(`_holds(got, ["Banca Transilvania", "ING Bank", "Raiffeisen Bank", "BRD", "Alpha Bank", "LEI", "EURO", "DOLLAR", "LIRA"], [10000, 4.5, 5000, 2000, 1500, 3.5, 36, 8000, 4.1, 2.3, 1000])`) },
          { name: "another file", files: B2, call: "read_data('deposits.in')", check: chk(`_holds(got, ["Banca Transilvania", "Alpha Bank", "BRD", "FRANC", "LEI", "DOLLAR"], [4000, 24, 800, 25, 500, 11])`) } ] },
        { id: "b", points: 1, label: "update_deposits", tests: [
          { name: "the printed structure", files: B, check: chk(`assert "Raiffeisen Bank" in out, "print the structure after the call"
assert "6.5" in out, "the interest of the deposit 10000 4.5 12 should become 6.5"
assert "4.1" in out and "2.3" in out, "the other deposits should not change"`) },
          { name: "period, currency and bank are all checked", files: B3, call: "(lambda d: (update_deposits(d, 'Banca Transilvania', 'Alpha Bank', m='LEI', p=0.5, x=12), d)[1])(read_data('deposits.in'))", check: chk(`for old, new in [(1.5, 2), (3.25, 3.75), (11.5, 12)]:
    assert _has(got, new) and not _has(got, old), f'the interest {old} should become {new}'
for same in [5.75, 7.5, 9.25]:
    assert _has(got, same), f'the interest {same} should not change'`) },
          { name: "a bank without this currency", files: B, call: "(lambda d: (update_deposits(d, 'Alpha Bank', 'Raiffeisen Bank', m='LIRA', p=1, x=1), d)[1])(read_data('deposits.in'))", check: chk(`assert _has(got, 3.8) and not _has(got, 2.8), 'the interest 2.8 should become 3.8'
assert _has(got, 2.3) and _has(got, 2.5), 'the deposits in EURO should not change'`) } ] },
        { id: "c", points: 1.5, label: "currency_summary", tests: [
          { name: "the example", files: B, call: "currency_summary(read_data('deposits.in'))", value: "[('LEI', 45000, 46908), ('EURO', 11000, 11250), ('DOLLAR', 1500, 1552.5), ('LIRA', 1000, 1028)]" },
          { name: "equal deposits and ties on the gain", files: B2, call: "currency_summary(read_data('deposits.in'))", value: "[('LEI', 2500, 2705), ('DOLLAR', 800, 1000), ('FRANC', 4000, 4200)]" },
          { name: "the printed text, 2 decimals", files: B2, check: chk(`_printed("""Currency LEI: initial sum = 2500.00, final sum = 2705.00
Currency DOLLAR: initial sum = 800.00, final sum = 1000.00
Currency FRANC: initial sum = 4000.00, final sum = 4200.00""")`) } ] } ] } ] });
}

/* ------------------------------------------------------------ model of 2025, reconstructed */
{
const M = { "matrix.in": "9 4 3 2 1\n3 5 2 4\n3 8 2 1 5\n0 7 0 3 9 1\n5 3 1 2\n2 7 9 7 8 4\n10 1 5 0\n6 6 6 6 6\n" };
const X = { "example.txt": "Anna has apples, and Bob has pears.\nBob has more apples than Anna: apples and apples!\nWhy? Anna and Bob like fruit; pears...\n" };
const X2 = { "story.txt": "Go, go, GO!  stop.Stop\n\nto be:to be;a bee? A be\n" };
const P = { "stores.in": `Mega Image # Dairy # 7.5 8.0 6.9
Carrefour # Fruit # 4.5 5.0 6.0 5.5

Dairy # 3.3 2
Lidl # Dairy # 6.5 7.2 8.3
Mega Image # Fruit # 4.0 4.8 5.2
Lidl # 3.2
Carrefour # Drinks # 3.5 4.0 4.5
Lidl # Dairy
Lidl # Drinks # 3.8 4.2
` };
const P2 = { "stores.in": `Corner Shop # Bread # 3 2.5 1
Profi # Bread # 2 2.75
only one part

Profi # Sweets and Snacks # 9.99
Corner Shop # Sweets and Snacks # 2 12.5 3
` };
const IN = "Corner Shop\nDairy\n3.3 2 5.3\n";
T.push({
  id: "model-2025", title: "Model for January 2025 (version 2 of the model, reconstructed)", kind: "past", year: 2025, minutes: 90, total: 10,
  intro: ["Only the solutions of this model were published, not the statement. The text below was **reconstructed** from the code and its results. The points of each part are a guess, based on the real 2025 tests (2 + 2 + 5), and the input files are new.", ...RULES25],
  problems: [
    { id: "1", title: "The four smallest numbers", points: 2,
      task: [
        "The file `matrix.in` contains integers. Each line contains the elements of one row, separated by a space. The rows can have different lengths.",
        "From each row with more than 4 elements, keep only the 4 smallest elements, in the order in which they appear on the row. If equal values compete for the last places, keep the ones that appear first. The rows with at most 4 elements stay unchanged.",
        "Write the rows to the file `matrix.out`: each row on its own line, the elements separated by a single space.",
        "## Example",
        "`matrix.in`:",
        ...M["matrix.in"].trim().split("\n").map(l => "    " + l),
        "`matrix.out`:",
        "    4 3 2 1", "    3 5 2 4", "    3 2 1 5", "    0 0 3 1", "    5 3 1 2", "    2 7 7 4", "    10 1 5 0", "    6 6 6 6" ],
      files: M,
      starter: String.raw`# read matrix.in, choose the numbers of each row, write matrix.out
`,
      solution: String.raw`with open("matrix.in") as f, open("matrix.out", "w") as g:
    for line in f:
        numbers = [int(x) for x in line.split()]
        if len(numbers) > 4:
            smallest = sorted(numbers)[:4]
            result = []
            for x in numbers:
                if x in smallest:
                    result.append(x)
                    smallest.remove(x)
        else:
            result = numbers
        g.write(" ".join(str(x) for x in result) + "\n")
`,
      explain: [
        "`sorted(numbers)[:4]` gives the 4 smallest values and does not change `numbers`. Then go through the row in its own order and take the values found in this short list.",
        "After taking a value, remove it from the short list. Each place is used once, so for `6 6 6 6 6` exactly four values are taken, not five.",
        "! Marks usually lost: writing the values in sorted order, taking too many equal values, sorting strings (`'10' < '2'`)." ],
      parts: [ { id: "a", points: 2, label: "matrix.out", tests: [
        { name: "the example", files: M, outFiles: { "matrix.out": "4 3 2 1\n3 5 2 4\n3 2 1 5\n0 0 3 1\n5 3 1 2\n2 7 7 4\n10 1 5 0\n6 6 6 6" } },
        { name: "equal values for the last place", files: { "matrix.in": "5 1 5 2 5 3\n2 2 1 2 2 1\n" }, outFiles: { "matrix.out": "5 1 2 3\n2 2 1 1" } },
        { name: "negative and long numbers, short rows", files: { "matrix.in": "100 20 3 -4 -50 9\n7\n8 -1\n" }, outFiles: { "matrix.out": "3 -4 -50 9\n7\n8 -1" } } ] } ] },
    { id: "2", title: "Frequent words", points: 2,
      task: [
        "Read from the keyboard, each on its own line, the name of a text file and a natural number K.",
        "Print the words that appear at least K times in the file, each on its own line, in the form `word -> frequency`.",
        "- Capital and small letters are the same: print the words in lowercase.",
        "- The punctuation marks `, . ! ? ; :` are not part of the words. They separate words, like the spaces.",
        "The words are sorted in descending order by frequency, in case of a tie in descending order by length, and then alphabetically.",
        "## Example",
        "`example.txt`:",
        ...X["example.txt"].trim().split("\n").map(l => "    " + l),
        "For the file `example.txt` and K = 2 the program prints:",
        "    apples -> 4", "    anna -> 3", "    and -> 3", "    bob -> 3", "    has -> 3", "    pears -> 2" ],
      files: X, stdin: "example.txt\n2\n",
      starter: String.raw`file_name = input("file name = ")
K = int(input("K = "))
# count the words, then filter, sort and print
`,
      solution: String.raw`file_name = input("file name = ")
K = int(input("K = "))

frequency = {}
with open(file_name) as f:
    text = f.read().lower()
for mark in ",.!?;:":
    text = text.replace(mark, " ")
for word in text.split():
    frequency[word] = frequency.get(word, 0) + 1

chosen = [(word, count) for word, count in frequency.items() if count >= K]
chosen.sort(key=lambda t: (-t[1], -len(t[0]), t[0]))
for word, count in chosen:
    print(f"{word} -> {count}")
`,
      explain: [
        "Prepare the text first: lowercase, and every punctuation mark replaced by a **space**. If you delete the marks, `stop.Stop` becomes one word.",
        "`split()` with no argument ignores repeated spaces and empty lines. `frequency.get(word, 0) + 1` counts without an `if`.",
        "The three sort keys fit in one tuple: `(-count, -len(word), word)`.",
        "! Marks usually lost: `> K` instead of `>= K`, `strip` for punctuation (it cleans only the ends of the line), K left as a string." ],
      parts: [ { id: "a", points: 2, label: "the word list", tests: [
        { name: "the example", files: X, stdin: "example.txt\n2\n", check: chk(`_printed("apples -> 4\\nanna -> 3\\nand -> 3\\nbob -> 3\\nhas -> 3\\npears -> 2")`) },
        { name: "punctuation between words, empty line", files: X2, stdin: "story.txt\n2\n", check: chk(`_printed("be -> 3\\ngo -> 3\\nstop -> 2\\nto -> 2\\na -> 2")
assert not any("bee" in l for l in lines), "bee appears only once"`) },
        { name: "a large K", files: X, stdin: "example.txt\n4\n", check: chk(`_printed("apples -> 4")
assert sum("->" in l for l in lines) == 1, "only one word appears at least 4 times"`) } ] } ] },
    { id: "3", title: "Prices in stores", points: 5,
      task: [
        "Each line of the file `stores.in` should have the structure:",
        "    store_name # category # prices",
        "where `prices` are one or more real numbers separated by a space. The file can also contain empty lines and lines with fewer than 3 parts. These lines are wrong and must be skipped. A pair store and category appears at most once. An example of such a file:",
        ...P["stores.in"].trim().split("\n").map(l => "    " + l),
        "## a) Store the data (2.5 p)",
        "Store the correct data from the file in a single data structure so that the next parts can be answered as efficiently as possible.",
        AUTO,
        "## b) update_prices (1 p)",
        "Write a function `update_prices` with these parameters, in this order: the structure from a), the name of a store, a category, and a list of new prices. The function replaces the prices of the category in that store by the new ones. If the store or the category does not exist, it is added. The function returns a list with the categories of the store after the update (in any order).",
        "Read from the keyboard, each on its own line: the name of a store, a category, and the new prices separated by spaces. Call the function, print the returned list, then print the structure.",
        "## c) filter_products (1.5 p)",
        "Write a function `filter_products` with these parameters, in this order: the structure from a); two real numbers `min_price` and `max_price`; a variable number of names of stores. It is called like this: `filter_products(data, 4.0, 5.0, 'Lidl', 'Carrefour')`.",
        "The function returns a list of tuples `(category, store, prices)`, where `prices` is the list, in ascending order, of the prices of that category in that store between `min_price` and `max_price` (both included). A category with no such price does not appear. The stores that are not in the structure are ignored.",
        "The list is sorted in **descending** order by category and, in case of a tie, in descending order by the number of prices.",
        "Call the function for the limits 4.0 and 5.0 and the stores `Carrefour`, `Mega Image` and `Cool Supermarket`, and print the returned list. For the example the list contains, in this order:",
        "    ('Fruit', 'Carrefour', [4.5, 5.0]), ('Fruit', 'Mega Image', [4.0, 4.8]), ('Drinks', 'Carrefour', [4.0, 4.5])",
        "The two `Fruit` tuples have the same category and the same number of prices, so either of them can be first.",
        ORDER ],
      files: P, stdin: IN,
      starter: String.raw`def read_data(file_name):
    # a) build and return your structure
    pass


# b) update_prices


# c) filter_products


data = read_data("stores.in")
# b) read the store, the category and the prices, call update_prices, print the list and the structure
# c) call filter_products and print the list
`,
      solution: String.raw`# structure: {store: {category: [prices]}}
def read_data(file_name):
    data = {}
    with open(file_name) as f:
        for line in f:
            parts = [part.strip() for part in line.split("#")]
            if len(parts) < 3:
                continue
            store, category, prices = parts
            if store not in data:
                data[store] = {}
            data[store][category] = [float(x) for x in prices.split()]
    return data


def update_prices(data, store, category, new_prices):
    if store not in data:
        data[store] = {}
    data[store][category] = new_prices
    return list(data[store])


def filter_products(data, min_price, max_price, *stores):
    result = []
    for store in stores:
        if store not in data:
            continue
        for category in data[store]:
            good = sorted(x for x in data[store][category] if min_price <= x <= max_price)
            if good:
                result.append((category, store, good))
    result.sort(key=lambda t: (t[0], len(t[2])), reverse=True)
    return result


data = read_data("stores.in")
store = input("store = ")
category = input("category = ")
new_prices = [float(x) for x in input("new prices = ").split()]
print(update_prices(data, store, category, new_prices))
print(data)
print(filter_products(data, 4.0, 5.0, "Carrefour", "Mega Image", "Cool Supermarket"))
`,
      explain: [
        "**a)** Split by `#`, strip every part, and skip the line if it has fewer than 3 parts. An empty line gives one part, so the same test covers it.",
        "**b)** Create the store if it is missing, then assign the new list. This works both for a new category and for an old one.",
        "**c)** The variable number of stores is last here, so the two limits are ordinary parameters and are given by position. Skip the unknown stores before using `data[store]`.",
        "Both sort keys are descending, so `reverse=True` on the pair `(category, len(prices))` is enough. The minus trick would not work for the category, which is a string.",
        "The published solution also sorts once in ascending order by category, just before this. The second sort replaces that order, so the result is the descending one.",
        "! Marks usually lost: ValueError when unpacking a wrong line, KeyError for an unknown store, adding the new prices to the old ones instead of replacing them, prices left as strings." ],
      parts: [
        { id: "a", points: 2.5, label: "the data structure", tests: [
          { name: "the example is stored", files: P, stdin: IN, call: "read_data('stores.in')", check: chk(`_holds(got, ["Mega Image", "Carrefour", "Lidl", "Dairy", "Fruit", "Drinks"], [7.5, 6.9, 5.5, 8.3, 3.8, 4.8])
assert not _has(got, 3.3) and not _has(got, 3.2), 'the wrong lines should be skipped'`) },
          { name: "names of several words, whole prices", files: P2, stdin: "Profi\nBread\n2\n", call: "read_data('stores.in')", check: chk(`_holds(got, ["Corner Shop", "Profi", "Bread", "Sweets and Snacks"], [3, 2.5, 1, 9.99, 12.5])
assert 'only one part' not in list(_atoms(got)), 'the wrong lines should be skipped'`) } ] },
        { id: "b", points: 1, label: "update_prices", tests: [
          { name: "a new store", files: P, stdin: IN, check: chk(`_after(_shown(['Dairy'], True), ['Corner Shop', '3.3', '5.3', 'Lidl'])`) },
          { name: "an existing category is replaced", files: P, stdin: "Mega Image\nDairy\n1.25 77.5\n", check: chk(`_after(_shown(['Dairy', 'Fruit'], True), ['77.5', '1.25', '8.3'], ['6.9'])`) },
          { name: "several updates", files: P, stdin: IN, call: "(lambda d: [sorted(update_prices(d, 'Lidl', 'Bread', [1.0])), sorted(update_prices(d, 'Lidl', 'Bread', [2.0])), update_prices(d, 'Penny', 'Fish', [30.0])])(read_data('stores.in'))", value: "[['Bread', 'Dairy', 'Drinks'], ['Bread', 'Dairy', 'Drinks'], ['Fish']]" } ] },
        { id: "c", points: 1.5, label: "filter_products", tests: [
          { name: "the printed example", files: P, stdin: IN, check: chk(`_shown([('Fruit', 'Carrefour', [4.5, 5.0]), ('Fruit', 'Mega Image', [4.0, 4.8]), ('Drinks', 'Carrefour', [4.0, 4.5])], True)
assert out.rfind("'Fruit', 'Mega") < out.rfind("'Drinks', 'Carrefour'"), 'Fruit comes before Drinks'`) },
          { name: "sorted by the number of prices", files: P2, stdin: "Profi\nBread\n2 2.75\n", call: "filter_products(read_data('stores.in'), 1, 10, 'Profi', 'Nowhere', 'Corner Shop')", value: "[('Sweets and Snacks', 'Corner Shop', [2, 3]), ('Sweets and Snacks', 'Profi', [9.99]), ('Bread', 'Corner Shop', [1, 2.5, 3]), ('Bread', 'Profi', [2, 2.75])]" },
          { name: "nothing found", files: P, stdin: IN, call: "filter_products(read_data('stores.in'), 100, 200, 'Lidl', 'Carrefour')", value: "[]" } ] } ] } ] });
}

window.PY_TESTS = (window.PY_TESTS || []).concat(T);
})();
