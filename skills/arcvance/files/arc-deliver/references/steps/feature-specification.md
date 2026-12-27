# Feature specification

Joins goals, design and tech into the one text a developer needs. It decides nothing new. A hole or a contradiction goes back to its step; it is never papered over here.

- **Problem**: three sentences, from the user's side.
- **Stories**: "As a tutor I can..., so that...", each with its requirement ids.
- **Acceptance**: for each id, *given, when, then*, with real values. The unhappy cases too. If you cannot write the check, the requirement is not clear.
- **Contract**: operations, data and permissions this feature uses or adds, copied exactly.
- **Screens**: file or address of each, its states.
- **What exists already** and is used as it is; what is new; what changes and who else uses it.
- **Tests**: where each acceptance check is proven, at the highest level that is still quick. Name the boundary, such as "through the HTTP API with a real database".
- **Out**: what a developer might add in good faith, and should not.

**The first feature of a new product starts with a thin slice**: one action through screen, API, database and deploy pipeline. It proves the foundation before weight is put on it.

`D record` refuses a spec that leaves out a requirement id. An id may appear under **Out** only with the owner's reason.

**Changing it later**: `D reopen feature-specification <feature> "<why>"`, a new file with **What changed** at the top; then tickets are checked again.

**Safe**: For each operation one acceptance line for *not signed in*, *wrong person* and *bad input*. A brief without them is not complete.

**Record** `feature-specification <feature>`: Problem, Stories, Acceptance, Contract, Tests, Out.
