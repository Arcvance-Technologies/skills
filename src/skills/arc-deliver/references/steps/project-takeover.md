# Project takeover: code that already exists

Turn running code into records, so changes start from what is true. You describe; you do not improve.

1. **Read in this order**: README and docs, the package files, routes and screens, the data model and its migrations, tests, deploy settings, then the last three months of commits. Run it, if it runs here.
2. **Write what is, not what should be.** Every statement names its proof: a file, a test, a screen you opened. What you only suspect is marked `[guess]`.
3. **Prove what works today.** Run the test suite as it is and record the numbers, failures included. List the five journeys that matter most and walk each one. This is the baseline: later nobody can say "that was broken before" without a line here.
4. **List the differences** between what documents say, what people say and what the code does. Each one is a question: which is right? Never settle it yourself.
5. **Split it into features** as a user would name them, then `D features ...`.
6. **Backlog**: what is broken, risky or half done, worst first, with who is hurt. No fixing now.

**Safe**: Look for keys in the history before anyone clones it further (`/arcvance-skills:arcvance-secure`). Run unknown code in a container, with no real keys and no production data. Ask who still has access from before.

**Record** `project-takeover project`: What exists, Works today, Differences, Backlog, Open.

**Later, in every step**: settled code counts as a decision already made. Ask only about what changes. `app-setup` becomes a retrofit: add only the missing pieces.

**Traps**: rewriting the architecture in your head; trusting a comment over the code; calling untested code "working".
