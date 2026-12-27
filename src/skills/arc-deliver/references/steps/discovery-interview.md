# Discovery interview

Read `${CLAUDE_PLUGIN_ROOT}/skills/arcvance/references/grilling.md` first: draft before asking, one card per decision, a recommendation on each, big decisions with their consequences, contradictions caught at once. Here only what a client project adds. Where that guide names `ARC` commands, write to the session file instead.

## The session file

`sessions/<step>-<scope>.md` holds the draft tree and every answer word for word, with status: **stated**, **answered**, **assumed**, **for the client**, **open**. Save after every round. An interrupted session resumes from the file, and never asks again what it holds.

## Who decides what

- The **owner** (our side) decides how we work and how we build.
- The **client** decides their business: rules, money, brand, law, priorities. The owner may answer for them only when they say the client told them; note who and when.
- Anything else for the client is marked and goes to `client-questions`. Work goes on with the safest assumption, and the assumption is shown in the next thing the client reads.

## Look ahead, once

In `business-goals` and `system-architecture`, before the first question, sweep for what this client will ask for within a year: more of the same (branches, languages, users), a new kind of user, a new channel, a rule by law, a connection to another system, reports. One line each: what · how likely, and why here · cost to prepare now · cost to add later without it · **build**, **prepare**, **note** or **drop**. A guess that fits any product is not a finding. Prepare only when it is cheap now and expensive later. Show it as one card. Later sessions add only what an answer newly opens.

## Can it be built?

Look into anything technically heavy **while it is still a question**; soon the client will have approved it. Heavy means: real time, offline, large files or numbers, search, matching or ranking, AI output, money, another company's system, sync between devices, a promise about speed or uptime, a law.
- **Fine**: note why in one line, and move on without talking about it.
- **Costly**: ask, with the cost of this version and of a cheaper one that keeps most of the value.
- **Unproven**: one short trial (`proof-of-concept`, or `fact-finding`). It may go on, but it holds back the client's approval until proven, or until the owner accepts the risk in writing.
- **Not possible**: say so now, with the nearest thing that is.

## Finish

Nothing open is left, or each open point has an owner and a date. Read the result back in ten lines or fewer, get a yes, then write the record. Never write a record from an unfinished session.

**Safe**: Ask once per scope: who must **not** see or do this? A password or key typed into an answer is not saved: say so, and have it changed.
