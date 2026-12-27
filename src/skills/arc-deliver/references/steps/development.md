# Development of a feature

One developer agent per ticket, each starting fresh. You hand over, check and decide; you do not code here.

1. **Before the first**: tests are green on a clean checkout. Work on a branch per feature. Never on the main branch.
2. **The prompt**: the ticket file, the spec, the feature's design and tech, the stack guides it names, `test-first.md`, the repository's own instructions. Not the whole history. Side by side only for tickets that share no file, each in its own `git worktree`.
3. **The developer**: says how they read the ticket and what they assume; writes the failing test; the least code; then everything around it. Official libraries at the installed version, read before use. A new package is a question.
4. **Proof, not promises.** Back come the commands and their real output: types, lint, all tests, build, and the feature used by hand once. You run the tests again yourself.
5. **Money, access, personal data, migrations, two at once**: the strongest model, and a test that really tries to break it: competing requests against a real database.
6. **A failed check**: find the cause (`/arcvance-skills:arcvance-fix`). After two failed attempts stop, write down what is known, and bring it to the owner. Never weaken a test, never skip one quietly.
7. **The ticket is wrong?** Small: decide, write one line `Ruling: what, why, cost if wrong` into it. Bigger: back to the spec.
8. Set `status: done` only after the review of that ticket is clean. Commit with the ticket's number if the owner allowed commits.

**Changing a live system**: first the change that works with old and new, then the move, then the clean-up. Data is never deleted in the same release that stops using it.

**When all are done** run the whole suite on the joined branch. **Merging needs the owner's yes.**

**Safe**: The developer works with test keys only. A new package: check its exact name, age, maker and install scripts first. Tests need production? Then the test is wrong.

**Record** `development <feature>`: Built, Evidence (commands and results), Left (rulings, debts, worries).
