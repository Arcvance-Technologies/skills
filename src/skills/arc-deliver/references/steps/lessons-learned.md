# Lessons learned

After each release: what should work better next time by itself?

1. **Numbers first**: `D stats`; estimate against real, per kind of work; review rounds per ticket; bugs by where they were found (review, QA, client, live) and **where they should have been**; days waiting, for whom; reopened records and why.
2. **What repeated?** Once is chance; twice is a pattern. For each: the evidence, the cause, and the earliest step that could have caught it.
3. **The cheapest lasting change**, in this order: a check a machine makes · a line in a guide or template · a setting. "Be more careful" is not a change. At most three.
4. **Clean up the lessons** in `lessons.md`: one line each, `what happened → what we do now, in which step`. Join doubles; delete what a check now catches.
5. **Correct the estimates**: the real numbers per kind of work go in, for the next project.
6. Also: what went well by design, to keep. What did we do that nobody needed? Drop it.
7. Show the owner. A change to the skills themselves is written as a proposal, and needs their yes.

About the way of working, never about a person.

**Safe**: Look at each security finding: at which step could it have been impossible? One of the changes is always about that, if there was one.

**Record** `lessons-learned <release>`: Numbers, What repeated, Changes (each with who and when).
