# Refactoring

## Behaviour-preserving refactoring
**When** you change structure.
**Do** first write what callers can see: results, errors, order, what is stored and sent, speed class. Pin it with tests at that border; for old code record what it does now, odd things included.
**Avoid** "cleaning up" an oddity somebody relies on; changing tests along with the code.
**Security** Refusals are behaviour. Pin who gets a "no" before you move anything.
**Unless** the oddity is a bug: fix it separately, and say so.
**Proof** the same tests, unchanged, green before and after; a comparison on recorded real input.

## Incremental refactoring
**When** always; the more so, the bigger the goal.
**Do** one named move at a time (extract, rename, move), tests, commit. Every step could be shipped. Lost? Go back to the last green one instead of repairing.
**Avoid** three days in red; a branch of two weeks; "while I am at it".
**Security** Take back quickly also means: old keys and settings still fit. Never commit a key "just for this step".
**Unless** a machine does it safely in one go.
**Proof** each commit builds and passes; you could stop today.

## Preparatory refactoring
**When** a feature is awkward to add.
**Do** first make the change easy, then make the easy change: two commits, better two reviews.
**Avoid** mixing, where a bug hides among two hundred moved lines; tidying what the feature does not touch.
**Security** A security repair goes alone and first, small enough to be shipped today.
**Unless** a line or two on the way.
**Proof** the first change has no new behaviour, the second is small.

## Code smell diagnosis
**When** reading or changing hurts.
**Do** name it: long function, long parameter list, the same change in many files, one file for all changes, a method more interested in another's data, repeated groups of values, middle men, leftovers "for later". Ask what it costs here, and only then act.
**Avoid** a hunt by the book; a number from a tool as a verdict.
**Security** Smells with teeth: a check done in some callers, queries built from text, input used before it is checked.
**Unless** the code is calm and nobody touches it.
**Proof** the smell is tied to a real change or bug; afterwards that change is cheaper.

## Extracting and moving code
**When** one unit does several jobs, or one job lies in several units.
**Do** group lines by what they need and why they change. Extract with a good name, look, then move it to where its data lives. Join what always travels together. Try inlining first: sometimes the old cut was wrong.
**Avoid** parts passing twelve values around; names such as `part2`.
**Security** When code moves, its check must move with it. Look at each new caller: has it been checked by then?
**Unless** together they are clearer.
**Proof** each piece can be told in one sentence and tested alone.

## Branching simplification
**When** conditions nest or repeat.
**Do** in this order: delete what cannot happen; leave early; name conditions; join equal branches; turn it into a table; only then types per case. Handle "nothing there" once with a sensible empty object.
**Avoid** changing the order of checks with side effects; a clever boolean.
**Security** Write the access conditions as a table and compare before and after, row by row.
**Unless** the branches are the business rule: keep them visible as a table.
**Proof** all combinations tested before; same results after; fewer paths.

## Duplicate code decisions
**When** code looks the same in two places.
**Do** ask: if one changes, must the other? Yes: one home. No: leave it, they only look alike. Wait for the third. Remove double **knowledge** (a rule, a limit) even when the text differs.
**Avoid** a shared function with flags; a library between teams for ten lines.
**Security** Two copies of a permission rule will differ one day, and the softer one is found. Join these at two.
**Unless** it is a rule about money or safety: join at two.
**Proof** the rule changes in one place; no caller got a parameter it does not need.

## API migration
**When** a function, API or module has the wrong form and has users.
**Do** build the new one beside it; let the old call the new; move users one by one; watch until nobody uses the old; remove it. Outsiders: announce a date, count the calls.
**Avoid** changing all at once across teams; two forms for ever; a deprecated mark nobody checks.
**Security** The old entrance often lacks the new checks. Close it on the date, not some day.
**Unless** all callers are in this repository and a tool can change them.
**Proof** green at each step; use of the old one measured at zero before it goes.

## Pattern-directed refactoring
**When** a real, repeated force shows in the code, not before.
**Do** take small steps in its direction and stop where it reads well, often halfway. Compare with the simplest form. Going back out of a pattern is refactoring too.
**Avoid** beginning with empty classes; the full textbook form.
**Security** Watch that the new form does not open more: public methods, exported classes, a registry anyone can add to.
**Unless** the team has the same thing elsewhere: be consistent.
**Proof** the last change of that kind, done again, is shorter.

## Legacy system modernisation
**When** the big shape no longer fits and people say "rewrite".
**Do** put a door in front of the old. Move one real slice, end to end, to the new. Compare both on live traffic. Move on; delete the old each time. Set the aim as rules the pipeline checks, so that it does not grow back.
**Avoid** a rewrite in the dark for a year; halting halfway with two systems; beginning with the easy, useless part.
**Security** Old and new run side by side: the same access rules in both, and the way around the door closed.
**Unless** it is small enough to redo in a few weeks, with tests at its border.
**Proof** something of the old is gone each month; value ships all along.

## Automated code transformation
**When** a rename, move or change of pattern touches many places.
**Do** use the language server, the IDE or a code change script on the syntax tree. One kind of change per commit, made again from the script and not by hand. Then types, tests, and a look at samples.
**Avoid** search and replace over names; trusting it with reflection, strings, templates, SQL and settings: search those yourself.
**Security** A script that rewrites code runs with your rights: from a known source, on a clean branch. Search its result for lost checks.
**Unless** five places: by hand is quicker.
**Proof** run it a second time: nothing changes. A text search for the old name finds nothing unexpected.
