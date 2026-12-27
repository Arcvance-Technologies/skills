# Requirements document for client approval

One document from all current goals. It adds nothing new: something missing goes back to its step.

**First** the feasibility check over all features together (`architecture-review.md`, step `feasibility-check`). Nothing unproven is promised unless the owner accepted that risk in writing.

**Write for a busy person who never builds software.** The first page alone is enough to say yes or no.

- **Summary**: what it is, for whom, what changes for them. Five sentences.
- **Goals**: each with its number, date and how it is measured.
- **Included**, **Not included** (as clear as the first: this is where disputes start), and what comes later.
- **Features**: for each, what people can do, the rules, and "You will know it works when...", with the requirement ids small at the end of the line.
- **What you can rely on**: speed, uptime, privacy, languages, devices. Only what we will measure.
- **Working together**: what we need from them, by when, and what waits if it comes late.
- **Assumptions**: everything assumed for them, each easy to correct.
- **Words used**, then **How to approve**: who replies, how, by when, and that later changes are welcome and are sized first.

No file names, no tools, no talk of how we work inside. Estimates stay out; the owner decides what to say about price.

**Check before showing**: every requirement id of every feature is in it; each sentence could be tested; read it once as the client looking for a surprise.

**Send**: `D page <file>` makes the page and the PDF. The owner reads it and sends it: `D sent requirements-document project`.
**Reply**: save their words in `sources/`, then `D reply requirements-document project approved|changes "<words>" --by "<name>"`. "Looks good, but..." is **changes**. Silence is not approval. A new version opens with **What changed**, in one table.

**Safe**: Say in plain words what is stored about people, where, for how long, and who can see it. Promise no "100% secure".

**Record** `requirements-document project`: Summary, Goals, Included, Not included, Features, Assumptions, How to approve (your other parts beside them).
