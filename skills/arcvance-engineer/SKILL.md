---
name: arcvance-engineer
description: "Senior software engineering advice from 192 practices and 10 stack guides. Use for architecture, API design, data, race conditions, retries, performance, security, frontend, refactoring, testing, patterns, delivery, or \"is this design sound\"."
argument-hint: "the question, the file, or a topic such as retries"
---

# Engineer: the few practices that matter here

The question: $ARGUMENTS

1. **See the case first.** Read the code or design it is about, and what it must achieve. No code and no question: ask what they are deciding.
2. **Pick by situation**, at most two groups and one stack. More advice is worse advice.
3. **In the open group choose one to four practices** whose **When** is really true here. Check **Unless**: it often is.
4. **Small**: answer here. **A review of a whole change, module or design**: start the `arcvance-engineer` agent with the paths, the question, the group and stack files, and the skills folder `${CLAUDE_SKILL_DIR}/files`.
5. **Security, always**: read the **Security** line of each practice you use and test it on this code. A real hole comes first in the answer, whatever was asked.
6. **Answer**: what I would do, first · why, tied to a line of their code · what it costs · when I would do otherwise · how to prove it worked. Name the practice in a few words, don't recite it.
7. Change code only if they asked. Then behaviour first: a test that pins it, small steps, the proof run.

| Situation | Group in `${CLAUDE_SKILL_DIR}/files/arcvance-engineer/references/` |
|---|---|
| Vague problem, choosing between ways, "just in case", an old rule | `problem-solving.md` |
| Writing or reading code: names, functions, conditions, state, errors, comments | `clean-code.md` |
| Modules, imports, circles, coupling, an abstraction that no longer fits | `module-design.md` |
| Classes: who does what, inheritance or parts, setters | `object-design.md` |
| Variants, many states, foreign interfaces, events, "which pattern?" | `patterns.md` |
| The big shape, borders, frameworks, microservices or not | `architecture.md` |
| Database choice, transactions, consistency, replicas, splitting, events, schema changes | `data-systems.md` |
| Timeouts, retries, doing things twice, outages, backups, alarms | `reliability.md` |
| Changing code without changing what it does, duplicates, a rewrite | `refactoring.md` |
| What to test and where, stand-ins, shaky or slow tests | `testing.md` |
| Change size, review, pipeline, branches, builds, packages, docs, tools | `delivery-process.md` |
| Deciding with others, explaining, teaching, measuring, team shape | `leadership.md` |
| Load, scaling, caches, queues, limits, search, files, real time, tenants, regions | `engineering/system-design.md` |
| Addresses, errors, paging, safe retries, versions, webhooks, keys | `engineering/api-design.md` |
| Slow pages, queries, memory, load tests, cloud cost | `engineering/performance.md` |
| Threats, sign-in, access, secrets, injection, packages, holes | `engineering/security-engineering.md` |
| Components, state, fetching, forms, layout, access, languages | `engineering/frontend-engineering.md` |

The `engineering/` groups are in `${CLAUDE_SKILL_DIR}/files/arcvance/references/`. A whole system to design: `/arcvance-system-design`.

Each practice is a `##` heading: list them with `grep '^## '` and read only the ones you need.

Stack guides (write, test, safe, packages, check, review), in `${CLAUDE_SKILL_DIR}/files/arcvance/references/`: `stacks/node-backend.md`, `stacks/react-web.md`, `stacks/mobile-app.md`, `stacks/python-backend.md`, `stacks/go-backend.md`, `stacks/rust-systems.md`, `stacks/laravel-backend.md`, `stacks/postgresql-database.md`, `stacks/container-deployment.md`, `stacks/end-to-end-testing.md`.

**Which wins?** The repository's written rules, then the stack guide, then the practice. Two practices that pull apart: name the conflict and decide for this case. A practice without a reason in this code is not a finding.

Something broken: `/arcvance-fix`. The state of a whole codebase: `/arcvance-audit`. "What practices are there?": list the headings of the group.

## Agents in this skill

The agents named here (`arcvance-engineer`) are files in this skill, not installed agents. To start `arcvance-<name>`: use the Agent tool with `subagent_type` `general-purpose`, the `model` this skill names for it, or else the `model` at the top of its file, and a prompt that begins with exactly this, then what the step says to pass on:

> Read `${CLAUDE_SKILL_DIR}/files/agents/arcvance-<name>.md` first: it is who you are and how you work. Use only the tools it lists. The skills folder is `${CLAUDE_SKILL_DIR}/files`.

Send it later messages with SendMessage, as with any agent.
