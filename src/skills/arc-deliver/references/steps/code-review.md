# Code review

Four questions, four fresh reviewers, none of whom wrote the code or hears the developer's opinion. Separate, so that good style never hides a missing rule. A small change: one reviewer, all four questions.

First fix **what is compared**: the diff from the point where the branch left main. An empty diff is an error, not a pass.

1. **Standards**: the repository's written rules, then the stack guide's review list. What a tool checks already is left to the tool. Also: something built that exists already; a layer with one user; a name that misleads; an error swallowed.
2. **Spec**: every acceptance line, checked by running it. What is missing, what is extra, what is different.
3. **Records**: design (each screen beside its approved picture, all states), tech (contract, data, permissions), core and decision records.
4. **Security**: can I see or change another person's data by changing a number? Is every permission checked on the server? Input into a query, a page, a command, a file path or a web address? Keys in code or logs? What does an error tell a stranger? New packages: who makes them?

**Severity** by what happens to a person: **critical** (data lost or shown to others, money wrong, no way in), **high** (a promise broken), **medium** (wrong in a rare case), **low** (harder to maintain). Critical and high are fixed now, medium unless the owner says later, low is listed.

A finding needs file and line, **how to make it happen**, and what the person sees. Each critical or high one is tried again by a second reader before it counts. Taste is no finding.

**Again**: only the fixes and what they touch, by the same reviewer. After three rounds stop: the plan is wrong, not the code.

**Safe**: Reviewers have no right to write and no production keys. A security finding is described without a real key or a real person's data.

**Record** `code-review <feature>`: Standards, Spec, Records, Security, Verdict, with `Verdict: pass` or `Verdict: fix`.
**After a hotfix**: question 4 and the changed lines at once, the rest within two days.
