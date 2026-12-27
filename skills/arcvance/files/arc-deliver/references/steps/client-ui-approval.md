# Client approval of the UI

The client clicks through and says yes to one exact version.

1. **Freeze it.** A tag on the commit, or a copy of the preview, at an address that will not change while they look. Later work goes on elsewhere.
2. **Try it as a stranger** on a phone, a tablet and a computer, signed out, with the demo accounts you are about to send. A broken link here costs a week.
3. **Write the sheet** for a non-technical reader: the address, the demo people (never real accounts), then part by part **what to try** and **what we would like you to decide**. Say what is sample data. Say what is not designed yet, so its absence is no surprise. A second round starts with what changed since the first.
4. **Still open**: each question with our suggestion and what happens without an answer.
5. **How to approve**: who, how, by when.
6. `D page <file>`; the owner sends it; `D sent client-ui-approval <release>`.

**Their reply** is sorted line by line, and shown to the owner before anything is changed:
- **Look or wording** → reopen `ui-ux-design` for that feature
- **What it does** → a requirement: size it (`change-request.md`)
- **Two of them disagree** → back to them, both quoted
- **Fine** → nothing

Then `D reply client-ui-approval <release> approved|changes "<words>" --by "<name>"`. "Approved except the colour of..." is changes; it is quick, and it is still changes.

**Safe**: The preview holds only made-up people, is hidden from search engines, and is closed after the approval. Demo accounts open nothing else.

**Record** `client-ui-approval <release>`: What to look at, Still open, How to approve.
