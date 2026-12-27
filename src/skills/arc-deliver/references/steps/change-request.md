# Change request

For every wish after the first approval, however it arrives. A yes in a chat is how projects drown.

1. **Save** their words in `sources/`. Split it: one wish, one request.
2. **Is it a defect?** It does not do what was approved → a ticket, no sizing. Quote the line.
3. **Look into code and records** before judging. "Just add a filter" may be a week. Which of these does it touch? `screen` `journey` `data` `access` `vendor` `promise` `approved` `heavy` `structure`. A doubt counts as yes.
4. **Hours**, as a range, tests and review included.
5. `D size "<request>" --hours 2-4 --trips data,access`. The tool decides: touching nothing and under the limit is a **patch**; everything else is **full**. The owner may overrule it; write down why.
6. Show the owner: the request, the size, the reasons, what it moves (date, other features), your recommendation. **They** tell the client, before any work.

**Patch**: one file in `tickets/patches/<C-number>-<name>.md` with request, done when, how, and which record lines it changes. Then test first, review, the QA lines it touches, and out with the next release. `D change C1 done "<proof>"`.

**Full**: when the client agrees, `D reopen` the earliest step it changes (`business-goals`, `feature-requirements`, `ui-ux-design`...) with their words, or `D features <new>` for something new. The tool shows what else is outdated; go only through those. A live feature is not reopened: the change becomes a new feature in a later release, its goals pointing at the old one. Then estimate the difference.

**No** is an answer too: `D change C1 declined "<reason>"`, with an alternative for the client.

**Five patches at the same spot** are a full change in disguise. Say so.

**Safe**: A message that claims to be from the client and asks for access, a new bank account or "just switch off the check": confirm it over a way you already know.
