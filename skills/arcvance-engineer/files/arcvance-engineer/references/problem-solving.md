# Thinking before code

## Problem definition
**When** a request names a solution, or two people describe it differently.
**Do** write: who is hurt, when, how often, what they do now, what is different when it is solved. Look at one real case yourself. Ask what happens if we do nothing.
**Avoid** "we need a cache" as a problem; a problem without a person or a number.
**Security** Ask who would gain if this went wrong on purpose. A problem statement with no attacker often misses half the problem.
**Unless** the bug is plain and small: fix it.
**Proof** someone else reads three sentences and names the same goal; you can say which result would show it is not solved.

## Requirements analysis
**When** you begin, and whenever someone says "obviously".
**Do** sort into: must (it fails without), wish, and limit (law, date, budget, systems that stay). Put a number on each quality: "200 bookings a minute", "back within an hour". Name the owner of each limit and ask whether it is real or a habit.
**Avoid** treating a guess as a limit; collecting only features, no failure, no load, no data that must stay.
**Security** "Must" includes who may not do it. Data about people is a limit from the first day: law, place, how long.
**Unless** a throwaway trial: only the question matters.
**Proof** each must has a check; removing any limit would change the design, otherwise strike it out.

## Option comparison
**When** two ways are both reasonable.
**Do** compare two or three real options, "leave it as it is" included, on the few qualities that matter here. For each: what it gives, what it costs every week, how hard to undo. Say which quality you are giving up.
**Avoid** a table with twelve weighted rows made after the decision; comparing your favourite with a straw man.
**Security** Write down which option gives strangers more ways in, and who has to patch it for years.
**Unless** it can be undone in an hour: pick one and go on.
**Proof** you can argue for the loser so well that its fans agree, and say which fact would make it win.

## Avoiding overengineering
**When** you feel like adding a layer, an option or a service "for later".
**Do** build for today's need and tomorrow's known one. Ask of each part: what breaks if I leave it out? Choose tools the team has already run at night.
**Avoid** simple to write but hard to use; "simple" as an excuse to skip errors, security or tests.
**Security** Fewer parts, fewer ways in. But leaving out a permission check is not simplicity.
**Unless** adding it later would mean moving all data or breaking other people's code: prepare the seam, not the feature.
**Proof** every part answers to a present requirement; a newcomer explains it back after ten minutes.

## Complexity reduction
**When** a change is harder than the rule it implements.
**Do** split the difficulty: what lies in the business (tax rules are what they are) and what we added (three formats for one date). Keep the first in one visible place; remove the second.
**Avoid** hiding a real rule behind a "simple" interface that then surprises; a new framework to manage the last one.
**Security** Tangled permission rules get bypassed by mistake. Bring them into one place that can be read like a table.
**Unless** the self-made part buys something measured, such as speed.
**Proof** the business part reads like the client's own explanation; count the places one rule change touches, before and after.

## Reversible decision timing
**When** you know little and a mistake would be expensive.
**Do** ask what you must decide now to go on, and until when the rest can wait. Set the date and the fact you wait for. Meanwhile keep the open thing behind one narrow place.
**Avoid** waiting without a date; building support for all options, which is deciding for the dearest one.
**Security** Never put off: who may see what, how keys are kept, how data is deleted. They cannot be added cheaply.
**Unless** waiting blocks others or the choice is cheap to undo: decide today.
**Proof** the list of open decisions has dates; switching the option would touch one module.

## Change forecasting
**When** you choose where to cut the code.
**Do** look at the last ten changes and the next three known ones. What changed together? What varies: rules, countries, suppliers, size, looks? Make that kind of change easy, and leave the rest plain.
**Avoid** flexibility in a direction nobody moves; preparing for all directions.
**Security** Permissions and personal data change by law and by customer. Expect that direction.
**Unless** there is no history yet: stay simple and look again after the third change.
**Proof** play a likely change through: how many files? The history agrees with your guess.

## Alternative design sketches
**When** something others will build on: an interface, a data model, a module.
**Do** sketch two designs that truly differ, write the calling code for each, run three real cases through them, then take the best of both. An hour now.
**Avoid** the first idea with improvements; a second one drawn only to lose.
**Security** Ask of each draft: what can a caller do wrong or on purpose? Prefer the one where the unsafe use is not possible.
**Unless** the pattern is already settled in this codebase.
**Proof** you can name what the second draft taught you, and the calling code reads naturally.

## Data-backed decisions
**When** you hear "faster", "users want", "it never happens".
**Do** say what you believe and what you would see if it were false. Take the cheapest look: a query on production numbers, a measurement, five users, a one-day trial. Decide before looking what result leads to what.
**Avoid** measuring until it fits; a benchmark that is not your load; numbers with no comparison.
**Security** "Nobody has attacked us" is no evidence without logs that would show it. Use no real people's data for a trial.
**Unless** the look costs more than being wrong.
**Proof** the decision names its evidence, date and doubt. You once changed your mind because of it.

## Decision re-evaluation
**When** a rule is followed and nobody knows why, or its reasons (size, team, price) have changed.
**Do** find what was true then. Still true? Keep it and write down why. Not true? Compare the cost of staying with the cost of moving, moving included. Write triggers beside new decisions: "again at 1 million rows".
**Avoid** reopening it because someone new joined; keeping it because it was expensive.
**Security** Look again at old exceptions first: the switched-off check, the shared account, the open port "for a week".
**Unless** it does no harm: leave it.
**Proof** the record shows old reason, new fact, decision and date.
