# Effort planning

Three separate costs: people's hours, agents' tokens, and calendar time, which is mostly waiting. Never a price: rates are the owner's (`/arcvance-skills:arcvance-quote` makes a quotation).

| When | Based on | How sure |
|---|---|---|
| Rough, after intake | features by shape | low: say what would narrow it |
| Beside the requirements | each feature, plus shared work | medium |
| After the tickets | each ticket and what waits for what | high |
| A change | the difference, with rework of what is built | says which |

1. **List the work**, also what people forget: the first working slice, sign-off rounds, moving old data, test devices, QA and its fixes, documents, release, going live, the weeks after. Shared parts once.
2. **Size by likeness.** This project's finished tickets first, then the owner's own past projects, then judgement. Say which was used. After three finished items of a kind, their real numbers win.
3. **Write `estimates/<name>.json`**: `{"items":[{"name":"","hours":[2,4],"tokens":[1,3],"days":[1,3],"lead":"agent|person|both","confidence":"low|medium|high","assumption":"","after":["other item"]}]}`. Hours are people's hours, tokens are millions, days are working days with the waiting inside.
4. `D totals <file>` adds it up and finds the longest chain. Don't add up yourself.
5. **Agent cost**: only with prices read today on the provider's page, with link and date.

**Who leads**: an agent when the result can be checked by running something. A person when it needs taste, trust, a phone call or an account. Both when a wrong answer is expensive.

**Safe**: Count access rules, abuse cases, updates of packages and the security review as lines of their own. Left out, they are the first thing cut.

**Record** `effort-planning project`: Summary (ranges), Lines, Assumptions (the five that would move it most, and what would settle each).

After the tickets, compare with the earlier estimate. More than 20% over: tell the owner today, with the cause.
**Traps**: one number instead of a range; a range narrowed to please; hours for coding only.
