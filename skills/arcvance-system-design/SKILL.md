---
name: arcvance-system-design
description: "Design a system from load to launch, or check an existing design. Sums, data, API, diagrams, failures, security, cost and growth. Use for \"design a system for\", \"will this scale\", capacity, or a design interview to practise."
argument-hint: "what to design, or the design to check"
---

# System design

The task: $ARGUMENTS

Which one is it?
- **A new design**: all steps below.
- **An existing one** ("will this scale?"): read code and settings first, then steps 2, 5, 6 and 7 on what is there.
- **Practice for an interview**: you ask, they answer, one step at a time; after each say what was strong, what was missing, and a stronger answer.
- A whole product or client project belongs to `/arcvance`; one narrow question to `/arcvance-engineer`.

Practices, in `${CLAUDE_SKILL_DIR}/files/arcvance/references/`: `engineering/system-design.md`, `engineering/api-design.md`, `engineering/performance.md`, `engineering/security-engineering.md`. List them with `grep '^## '` and read only those the design needs.

## Steps

1. **What it must do.** Three to five things it does, what it does **not** do, who uses it. Ask with AskUserQuestion only what changes the design and cannot be looked up: users at launch and in a year, what is worse (down, wrong or slow), money per month, who runs it. No answer to one: assume, and mark it **assumed**.
2. **The sums.** Requests per second on average and at peak, reads against writes, storage a year, traffic. Calculate with `node -e`, show the formula. Quality targets as numbers.
3. **The contract.** The few operations that matter, with input, output, errors and who may call them. The data: things, keys, relations, what must never be wrong and which rule in the database holds it.
4. **The simplest shape that meets the numbers.** One application and one database until a number says otherwise. A mermaid diagram of the parts, and a sequence diagram of the riskiest action. Every part names the number that earns it.
5. **Two or three hard parts, in depth**: where two people collide, where load gathers, where data must arrive exactly once. For each, two ways, what each costs, the choice.
6. **When it fails.** Each part and each outside service: slow, down, twice, half done. What the user sees, how it recovers, what is lost.
7. **Security.** Where trust changes; the five likeliest attacks and their guards; every role against every operation; personal data: where, how long, who reads it.
8. **Running it.** What is measured, what wakes somebody, backup with a tried restore, how a change goes live and back.
9. **Cost and growth.** Per month at launch, 10 times and 100 times, with prices from official pages today and their links. What breaks first, at which number, and the next step then.

## Result

Write `docs/system-design.md` (or where the repository keeps such things), at most four pages, in this order: the design in five lines · requirements and targets · sums · diagram · data and API · hard parts · failure · security · running · cost and growth · decisions, each with what would reopen it · assumptions and open questions.

Before you show it, check it against itself: does each target have a part that meets it? Does each part have a reason? Take one part out: does it still work? Then it goes. For a large or risky one, start the `arcvance-engineer` agent with the file, the question "what breaks first, and who can misuse it?", the practice files and the skills folder `${CLAUDE_SKILL_DIR}/files`, and settle what it finds.

Then tell the user: the design in three sentences, the riskiest assumption, the monthly cost, and what to try first. Build nothing unless asked.

**Never**: numbers without a source or the word "assumed"; a part because large companies have it; a real key, address or customer in the document.

## Agents in this skill

The agents named here (`arcvance-engineer`) are files in this skill, not installed agents. To start `arcvance-<name>`: use the Agent tool with `subagent_type` `general-purpose`, the `model` this skill names for it, or else the `model` at the top of its file, and a prompt that begins with exactly this, then what the step says to pass on:

> Read `${CLAUDE_SKILL_DIR}/files/agents/arcvance-<name>.md` first: it is who you are and how you work. Use only the tools it lists. The skills folder is `${CLAUDE_SKILL_DIR}/files`.

Send it later messages with SendMessage, as with any agent.
