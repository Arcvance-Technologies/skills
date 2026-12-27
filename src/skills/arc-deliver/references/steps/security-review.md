# Security review

Once per release, on the exact version that will ship (committed: the tool notes the commit and refuses the launch if product code changes afterwards), by a fresh agent that built none of it. It cannot be left out. Only on systems of this project, with the owner's knowledge; never against another company's service.

1. **Keys.** `D check` for the records; `/arcvance-skills:arcvance-secure` for every commit, or, when it is not installed, the pipeline's own search. One found: it is cancelled at its maker first, then removed. Removing alone changes nothing.
2. **Packages.** The official audit command of each language, on the lockfile. For each serious notice: do we use that part, and can a stranger reach it? Unknown names and packages with install scripts: who makes them?
3. **Access, by trying.** With one account per role on the test system: every operation of the access table that should be refused. Then change ids, leave out the session, use an old one, send a role along. Write what came back.
4. **Input.** One harmless try for each way in: text that is code in a page, a quote sign in a search, a path with `../`, an address inside the network, a file of the wrong kind, a request a hundred times too big, a hundred requests a minute at sign-in.
5. **Money and once-only actions.** Twice at once, a changed price, a copied webhook, a refund bigger than the payment.
6. **Live settings.** HTTPS everywhere, security headers, cookies protected, error details off, test sign-in off, database and admin not open to the world, storage not public, backups encrypted and restored once.
7. **AI in the product?** Text it reads cannot give it orders: try it. It has no more rights than the person using it, a spending limit, and nothing it writes is run or shown unchecked.
8. **People.** Who has access to production, and why? Second factor on. Someone who left is gone.

Each finding: where, how to make it happen, what a stranger gains, how bad (critical, high, medium, low), the smallest repair. No real key, no real person's data in the record.

**Critical or high open: `Verdict: fix`.** Medium: the owner accepts it by name, with a date, or it is fixed too. What could not be tried is listed, not passed over. A clean check means nothing was found, not that nothing is there: say it like that.

**Record** `security-review <release>`: Keys, Packages, Access, Live settings, Findings, Not tried, Verdict, with one line `Verdict: pass` or `Verdict: fix`.
