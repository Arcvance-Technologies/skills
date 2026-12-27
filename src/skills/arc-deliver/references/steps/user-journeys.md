# User journeys

Features cut from a feature list leave holes between them. Cut them from journeys.

1. **List the journeys** from the goals: one per person and result ("a parent books a first lesson"). Include the ones nobody mentions: first use, coming back after a month, a mistake undone, leaving, the staff side, the person who gets the message.
2. **Walk one at a time** with the owner. Trigger, steps, decisions, waiting, the end that both sides see. Draw each as a small Mermaid flowchart, sad paths too. Ask after each: what happens today at this step? Where do people give up?
3. **Name the things** that travel through them (booking, invoice, lesson): a one-line meaning, the states it can be in, and what moves it on. One word per thing, everywhere: see `glossary-and-decisions.md`.
4. **Find the shared parts**: the same step in several journeys (sign in, pay, notify) is built once.
5. **Cut features.** A feature is something a person can finish and value on its own, belongs to one owner, and could ship alone. Show which steps of which journey each covers. Every step belongs to exactly one feature; a step in none is a gap, in two is a fight later.
6. `D features <a> <b> ...`

**Safe**: Walk one journey as somebody who wants to cheat: another person's link, an old invitation, a second free trial. Walk one as an employee who has left.

**Record** `user-journeys project`: Journeys, Things, Features.

**A new feature later**: walk only its journeys and the ones it cuts into, then add it.
**Good when** you can act out each journey with the owner as the user and never say "then somehow".
