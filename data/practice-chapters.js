// Chapters of the Practice page (index.html#/practice): written, paper-style questions for the exam.
window.PA_PRACTICE_SETS = {
  exam: { title: 'Written exam', blurb: 'Paper-style questions for the written exam: the exam gives you no computer, so practise writing code and arguments by hand.', chapters: [
    { id: 'func', t: 'Subject 1a: write a function', sub: 'A variable number of parameters, a dictionary or a set to return.', docs: ['c7', 'c6'] },
    { id: 'comp', t: 'Subject 1b: one list comprehension', sub: 'Replace the dots with a single expression.', docs: ['c5'] },
    { id: 'rec', t: 'Subject 1c: complexity of a recursive function', sub: 'Write the recurrence, then solve it with the Master Theorem or by unrolling.', docs: ['cx', 'c8'] },
    { id: 'loops', t: 'Complexity of loops and built-ins', sub: 'Count the steps, including the hidden ones inside in, slices, count and sort.', docs: ['c8', 'c6'] },
    { id: 'greedy', t: 'Subject 2: Greedy arguments', sub: 'State the rule, prove it with an exchange argument, or break it with a counterexample.', docs: ['s5', 's6'] },
    { id: 'dp', t: 'Subject 3: Dynamic Programming recurrences', sub: 'State, recurrence, base case, order, cost. Fill a small table by hand.', docs: [] },
    { id: 'back', t: 'Subject 4: Backtracking', sub: 'Choose what sol[k] means, its values, the validity test and the one-line change.', docs: [] },
  ] },
};
