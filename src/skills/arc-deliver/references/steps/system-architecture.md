# System and feature architecture

Two sizes: `system-architecture project` once, `feature-architecture <feature>` for each. Ask as in `discovery-interview.md`, look-ahead included; official pages for every fact; open the stack guide of each technology in play, and the practices you need (`grep '^## '`) in `${CLAUDE_PLUGIN_ROOT}/skills/arcvance/references/`: `engineering/system-design.md`, `engineering/api-design.md`, `engineering/security-engineering.md`.

## The project

Decide in this order, because each limits the next:
1. **Shape**: one application unless something real forces more. Name the parts and who may call whom.
2. **Data**: what the core becomes when stored; which database; what must never be wrong, and what enforces that in the database itself; how long things are kept; how they are deleted.
3. **Access**: how people sign in; every role against every action in one table; checked on the server.
4. **Security and privacy**: what an attacker would want here, the three likeliest ways in, and what stops each.
5. **Other companies' systems**: what happens when each is slow, down, or changes its price.
6. **Delivery**: environments, how a change goes live, how it comes back, how the database changes without downtime.
7. **Operations**: what is measured, what wakes a person, who that is, backups with a restore that was tried.
8. **Cost** per month at launch, at ten and at a hundred times, with the page and date of each price.

Every quality number in the goals gets a line: what makes it true and how it will be measured. Big decisions: `glossary-and-decisions.md`.

**Safe**: Closed by default: each role gets only what its table row says. Each key has one purpose, few rights, a place where it is kept, and a way to change it within an hour. Say what is logged about access, and what must never be.

**Record** `system-architecture project`: Architecture, Data, Access, Security, Delivery, Operations, Decisions.

## A feature

What it adds: things stored and changed; operations with input, output, errors and who may call them; **what happens on failure, on repeat, on two at once**; what is slow and how slow; what is tested where; what must be moved or filled in for old data. Follow the project's record; a departure is a question, not a habit.

**The contract is frozen here.** Screens were designed against a draft: list every difference and settle it now.

**Record** `feature-architecture <feature>`: Data, Contract, Failure, Testing, Decisions.
**Traps**: choosing for a size nobody expects; a service for a problem you do not have; "we'll add monitoring later".
