# Architecture and feasibility review

A fresh agent that decided none of it. It changes nothing. Two moments:

## `feasibility-check project`: before the client approves the requirements

All features **together**, because each may be fine alone. Look for: the same difficult part needed by several (count it once, build it once); promises that fight each other (offline and always up to date); a peak when several features hit at once; the third-party limit they share; the total monthly cost; an unproven piece that the date hangs on; a law that touches several. For each risky point: **proven** (by what), **accepted** (by whom, where), or **open**. Any open one: `Verdict: fix`.

## `architecture-review <release>`: before the specs

1. **Promises**: each requirement and each quality number has something in the tech records that makes it true.
2. **Design**: every screen can get its data with the contract, in the states drawn, in the time promised.
3. **Each other**: two features that store the same fact, name one thing twice, or call each other in a circle.
4. **Decisions**: nothing contradicts the core, foundation or a decision record.
5. **The code**, where it exists: it is as described. Quote file and line.
6. **Failure**: pick the three worst events (the payment service is down, the database is full, a key leaks) and follow each through the design.
7. **Access table**: every operation has a row, and the empty cells are really forbidden.

**Safe**: Try as an attacker with one ordinary account: another customer's id, a role in the request, a file's address, a webhook without a signature, a very large request.

**Record**: Checked (and what you could not), Findings (worst first: where, what happens, for whom, which step settles it), Verdict, with one line `Verdict: pass`, `fix` or `stop`. **Stop** is for something that cannot be built as promised: the owner speaks with the client before any more work.
