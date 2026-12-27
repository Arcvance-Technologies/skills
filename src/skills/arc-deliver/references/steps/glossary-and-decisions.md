# Glossary and decisions

Two small files that stop the same argument from happening twice. Kept up during every step, not afterwards.

## `GLOSSARY.md`

One line per word: **Booking**: a confirmed time for one customer with one tutor. *Not*: a request (not confirmed yet). *Avoid*: appointment, slot.

- The client's word wins over the developer's. The code uses the glossary's word too.
- Challenge a fuzzy word the moment it is spoken: "By *account*, do you mean the company or the person who signs in?" Test with a case: "One person, two companies: how many accounts?"
- Only words of this business. Not "database", not "button".
- **Renaming** is a decision: change the glossary, then screens, code and documents in one piece of work, and note the old word under *Avoid*. Frozen records keep the old word.

## `docs/adr/<number>-<title>.md`

Only for a decision that is **hard to undo**, **surprising to a newcomer**, and **a real choice** between options. All three; otherwise the step's record is enough.

At most a page: what forced a decision; what we chose; what we turned down and why; what we now live with; **what would make us change it**. Never edited later: a new one replaces it, and both say so.

Code that contradicts a decision record is a finding for the next audit, never fixed on the side.

**Safe**: A decision that lowers protection is always a decision record: who accepted which risk, until when.
