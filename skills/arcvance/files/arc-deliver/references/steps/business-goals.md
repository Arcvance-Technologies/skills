# Business goals and feature requirements

Two sizes: `business-goals project` once, then `feature-requirements <feature>` for each feature after the journeys. Ask as in `discovery-interview.md`.

## The project

Settle in this order: the problem and what it costs today; who has it, and who else is touched; what people do now instead; the result that would make the client call it a success, with **a number, a date and how it is measured**; what is in, what is out, what comes later; platforms; limits (date, budget, law, systems that stay); the quality they need, in numbers (how many people at once, how fast, how long it may be down).

Then ask: **what do most features hang on?** An exam app hangs on its questions, a clinic on its appointments. If something does, name it as the core and `product-structure.md` runs after the journeys. If nothing does, waive `product-structure` with that reason.

**Safe**: Every feature states who may not use it, which personal data it needs and why, and what a dishonest user would try. At least one requirement is a refusal.

**Record** `business-goals project`: Problem, Users, Outcomes, In, Out, Limits, Horizon, Decisions, Open. Each decision says who made it, when, and what was turned down.

## A feature

Start from its steps in the journeys. For each one: who does it, when, what they see, what can go wrong, what happens then. Then the rules with limits and exact words, who may do it, what is stored, what is sent to whom, what happens to old data. Try three awkward cases: twice at once, half finished, undone the day after.

**Requirements** get an id, `<FEATURE>-R1`, and one line that can be shown true or false: "BOOKING-R3: a customer can cancel until 2 hours before; later the button is gone and the phone number shows". `D trace` follows these ids to QA, so an id never changes its meaning. A dropped one stays, struck out, with the reason.

**Record** `feature-requirements <feature>`: Purpose, Requirements, Rules, Out, Open.

**Good when** two developers would build the same behaviour from it.
**Traps**: "user-friendly", "fast", "etc."; a requirement that names a technology; a rule with no owner.
