# Production launch

Nothing here is improvised. Every command was run on a test system first.

1. **Runbook**, before the yes: each step with who, the exact command or click, what you should see, how long, and **how to undo it**. Also: a fresh backup and a restore that was tried; database changes that the old version survives; keys and settings compared by name, never printed; the time, when few people use it and someone is awake the day after.
2. **The point of no return**: name it. Before it, undo. After it, repair forwards.
3. **The way back**: the exact steps, tried, with the time they take. And **what makes us use it**, decided now: "the error rate over 2% for 5 minutes", "one wrong payment".
4. **The yes.** Show the owner: what goes live, when, the risks, the way back. Their words: `D go <release> "<words>"`. One yes is for one release and one time.
5. **Run it**, one step at a time; note time and result as you go. Something unexpected: stop, say so. Do not repair production by trying things. Deploy through the pipeline; what only a person may do, they do (`account-setup.md`).
6. **Smoke checks on the live system**: the main journey, sign in per role, one real small payment or message and its undoing, a look at errors and speed. `/arcvance-skills:arcvance-launch` checks address, certificate and the rest.
7. **Stay** for the first hour. Then tell the client, in two sentences.

**If the way back is used**: do it first, find out why after. Then `incident-response.md`.

**Safe**: Rights for production only for this time. No key on the screen, in the runbook or in the shell history. Afterwards look: default accounts gone, test sign-in off, error details hidden, admin not open to all.

**Record** `production-launch <release>`: Runbook (with times), Smoke checks, Way back, Result.
