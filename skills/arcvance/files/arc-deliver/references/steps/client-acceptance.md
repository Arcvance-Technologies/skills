# Client acceptance

Everything the client needs to try it, accept it and own it.

1. **The gate**: `D trace` shows every requirement of this release complete; every QA record passed on the build that ships; nothing critical open; compliance without a blocker. One of these missing: say which, stop.
2. **Fix the version**: number, commit, tag. What was tested is what ships.
3. **What is new**, for the client's people, in their words.
4. **Acceptance checks**: from the approved requirements, "You will know it works when...", word for word, each with steps, a demo account and a box for yes, no, remark. In the order of a working day. 20 to 40 minutes; longer is not done.
5. **Known issues**: each with what it means and what to do meanwhile. Hiding one costs more than naming it.
6. **Handover**: accounts and in whose name, how to run and deploy it, where backups are, who to call, costs per month, what ends when (certificates, licences, trials). Never a password in the file: say where it is kept.
7. `D page <file>`, the owner sends it, `D sent client-acceptance <release>`.

**Their reply**, line by line, shown to the owner first:
- **Defect**: it does not do what was approved → ticket, fix, QA, a new version
- **Change**: it does what was approved, they now want something else → `change-request.md`, kindly, quoting the line
- **Not clear which** → the owner rules, with both quotes

`D reply client-acceptance <release> approved|changes "<words>" --by "<name>"`. Accepted with small defects: only if they say so, with the list.

**Safe**: Handover changes who holds the keys: each is made new in the client's name, ours are cancelled, and that is seen, not assumed.

**Record** `client-acceptance <release>`: What is new, Acceptance checks, Known issues, Handover.
