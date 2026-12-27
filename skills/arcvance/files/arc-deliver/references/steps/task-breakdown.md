# Task breakdown

Cut the spec into pieces a developer finishes in a day at most, each one working from screen to database.

1. **Slices, not layers.** "Customer cancels a booking" is a ticket; "all API routes" is not. In the real app with approved screens, a slice is "connect the cancel screen and make it survive errors".
2. **Order by risk, then by need.** What could prove the plan wrong comes first. A ticket waits only for lower numbers. Keep chains short so work can run side by side; two tickets that change the same file are not side by side.
3. **A change of shape used in many places**: first add the new beside the old, then move users over in groups, then remove the old. Three tickets, green after each.
4. **What only a person can do** (accounts, DNS, contracts) is its own ticket and starts early: `account-setup.md`.
5. **Each file** `tickets/<feature>/01-<name>.md`:

```
status: open
title: <what a person can do afterwards>
covers: BOOKING-R1, BOOKING-R3
after: none, or 01
size: S or M
lead: agent, person or both
risk: none, or money, access, personal data, migration, concurrency
```
   Then **What** (behaviour), **Done when** (checks with real values, copied from the spec), **How** (files and patterns to follow, the contract lines, the test boundary, the stack guide), **Careful** (who else uses what it touches).

6. Too big is a sign: more than about eight checks, or an "and" in the title. Split it.
7. Read all tickets once as the developer of the last one: what was never built?
8. Show the list to the owner. Another tracker: publish only after their yes, keep the link in the file, and keep `status:` in the file up to date.

`D record` refuses tickets that leave out a requirement. Then estimate again (`effort-planning.md`).
**Safe**: Permission and input checks are inside the slice, never a ticket for later. Slices marked with a risk get the strongest model and a second reader.

**Record** `task-breakdown <feature>`: Order (and why), Tickets (the table).
