# Quality testing

Try to prove that it does not work. Run by an agent that did not build it.

1. **Pin the build**: the commit and the address. The same for the whole run. Changed in between? Start again with what it touches.
2. **First the smoke check**: does it start, can each role sign in, does the main journey end? If not, stop and send it back.
3. A small job has no `test-cases` record: write the lines first, one for each requirement and each refusal. **Run every line of the plan** and write what you **saw**, not "works": the output, the picture in `qa/<feature>/`, the measured number. Really use the screens in a browser; reading the code is no run.
4. Then **half an hour without a plan**: where would a hurried, annoyed or curious person go?
5. **Each result**: `pass`, `fail`, `blocked` (by what) or `needs a person`. Nothing else, and none left out. A person's checks: hand over the steps, enter what they report, with their name.
6. **A failure becomes a ticket** right away: steps, expected, seen, picture, how bad, how often. Look first whether it exists. Do not fix it here.
7. A test that fails only sometimes is a failure with a cause not yet known.

**After fixes**: the failed checks, their neighbours, and the smoke check.

**Safe**: Pictures and logs that you keep as evidence show no real people and no session keys. Look into the browser's storage and the network answers: is there more in them than on the screen?

**Record** `quality-testing <feature>`: Result, Checks (the table with ids and evidence), Not run (why, who will), and one line `Verdict: pass` or `Verdict: fix`. Pass means: no fail, nothing blocked, and what is not run is no must, or the owner accepted it by name.
