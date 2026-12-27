# Writing code

## Readable code
**When** always; most of all in code that rarely changes.
**Do** prefer the plain form. Follow the habits of the file you are in. Let the order tell the story: the important part first, helpers below. Let tests show how it is used.
**Avoid** clever one-liners, abbreviations, jokes, a personal style in a shared house.
**Security** Plain code is code whose holes one can see. Clever parts near sign-in or money deserve suspicion.
**Unless** speed was measured and needs the trick: keep it small and say why.
**Proof** a colleague explains it correctly without your help.

## Clear naming
**When** you create or change anything with a name; also when explaining needs "well, actually".
**Do** use the business word. Say what it is or does, with unit and state: `timeoutMs`, `paidInvoices`, `isExpired`. Longer names for wider reach. If no good name comes, the thing does two jobs.
**Avoid** `data`, `manager`, `handle`, `process2`; a name that promises less than happens (`getUser` that creates one).
**Security** Mark danger in the name: `rawHtml`, `unverifiedEmail`, `deleteForever`. A harmless name hides a harmful call.
**Unless** a tiny scope: `i` is fine.
**Proof** read the call aloud without opening it; you guessed right.

## Intent-revealing structure
**When** a function mixes the business step with loops, strings and bytes.
**Do** let the top read as steps in the same height: `reserveSeat`, `charge`, `confirm`. Put the mechanics below, behind names.
**Avoid** ten layers of one-line functions one must jump through; a name that only repeats the code.
**Security** The permission check is a visible step at the top, not a detail three layers down.
**Unless** the mechanics are the point, as in a parser.
**Proof** the top function read to the client sounds like their process.

## Single-purpose functions
**When** a function needs an "and", a flag, or blank lines between parts.
**Do** one result or one effect. Few parameters; those that travel together become one object. Split asking from changing.
**Avoid** `save(user, true, false)`; splitting by line count so that parts only make sense together.
**Security** A flag such as `skipAuth` will one day be true by accident. Make two functions.
**Unless** a straight list of steps used once: long but simple is fine.
**Proof** its test needs one setup and one reason to fail.

## Focused classes
**When** a class grows, or methods use different halves of its fields.
**Do** keep together what shares data and rules; move out what does not. Describe it in one sentence with no "and". Every object is valid from its birth.
**Avoid** the class that knows everything; bags of data with all rules elsewhere; one class per verb.
**Security** An object that holds a secret never shows it in its text form or in a log.
**Unless** it only carries data over a border.
**Proof** most methods use most fields; a change to one rule opens one class.

## Cognitive load reduction
**When** you must take notes to follow a piece of code.
**Do** lower the number of paths and living variables: leave early, name partial results, extract a decision, delete unused options. Look at the lint tool's complexity number as a hint.
**Avoid** pushing the same knot into five functions; lowering the number and not the difficulty.
**Security** What cannot be understood cannot be reviewed for safety. Lower the number of paths in access code first.
**Unless** the rule itself has that many cases: then a table.
**Proof** you can list all paths, and each has a test.

## Information hiding
**When** callers know about formats, storage, order or library types.
**Do** offer what callers need in their words; keep the rest private. Return your own type, not the library's. Give no reference to inner lists.
**Avoid** getters for every field; a wrapper that lets everything through; "public for the test".
**Security** Hide keys, inner ids and storage paths as well: what gets out can be guessed and tried.
**Unless** the thing is a plain, stable value.
**Proof** swap the inside in your mind: no caller changes.

## Guard clauses and linear flow
**When** there are nested blocks, flags, or exits in odd places.
**Do** guard first and leave, then the main path without indentation. One loop, one purpose. Exceptions for the exceptional. Close what you opened with the language's own construct.
**Avoid** a flag set in one loop and read in another; an exception as a normal answer; `else` after `return`.
**Security** Refuse first and leave. An error on the way must end in "no", never fall through to "yes".
**Unless** a state machine is truly there: write it as one.
**Proof** depth of two or three at most; you find the normal path in five seconds.

## Readable conditions
**When** an `if` needs to be read twice.
**Do** name it: `const canCancel = ...`. Turn it positive. Merge equal results. Many cases on one value: a table or a `switch` checked by the compiler. The same question in many places: decide once, at the edge.
**Avoid** `!isNotDisabled`; nested ternaries; the forgotten "none of these".
**Security** Test the case "none of these": it must refuse. Negated permission conditions are the classic hole.
**Unless** two simple cases: a plain `if` beats a pattern.
**Proof** a truth table with a test per row, limits included.

## Dependency injection
**When** code reaches for the clock, the environment, a global or a singleton.
**Do** pass in what it needs, and put it together in one place at the start. The signature tells the truth.
**Avoid** a service locator; passing "everything" in a context object; fifteen parameters, which means too many jobs.
**Security** A key arrives as a parameter from one place, so it can be changed, and is found neither in code nor in a global.
**Unless** it is pure and stable, such as a maths library.
**Proof** a test creates it in two lines, with no patching.

## Pure functions and immutability
**When** the order of calls matters, or a value is changed from several places.
**Do** calculate in pure functions, act at the edge. Values do not change; make a new one. Keep one source, derive the rest. Limit the life and reach of what must change.
**Avoid** changing a parameter quietly; saving what could be calculated; a function called `check` that writes.
**Security** Per-request data in a shared variable shows one user another's page. Keep it with the request.
**Unless** copying is too slow, by measurement: change it locally, where nobody sees.
**Proof** same input, same output; the list of places that write is short.

## Input validation at boundaries
**When** data comes from outside: people, files, networks, other teams.
**Do** check it once at the border and turn it into a type that cannot be wrong. Inside, state what must be true and fail loudly at once when it is not. Decide per error: reject, repair with a note, or stop.
**Avoid** null checks everywhere; swallowing errors; a silent default for a missing price.
**Security** Check for meaning and for permission, not for shape alone. Limit size before you parse. Tell the caller little, the log more.
**Unless** staying up matters more than being right: say it, and count it.
**Proof** feed it nothing, too much, wrong type, old format: a clear answer each time, no half-written data.

## Type checking and linting
**When** a mistake could have been seen before running.
**Do** strictest types and warnings you can keep at zero. Turn a repeated review remark into a rule. In old code: no new ones, fewer each week.
**Avoid** two hundred warnings nobody reads; switching a rule off without a reason beside it.
**Security** Turn on the rules that find injection, weak randomness and keys. A silenced one needs a name and a reason.
**Unless** a rule is wrong more often than right: remove it for all.
**Proof** put a typical mistake in: the check goes red.

## Useful code comments
**When** there is a reason, a limit or a danger the code does not show.
**Do** write why: the odd rule and its source, what was tried, the link to the vendor's bug, the unit, the promise to callers.
**Avoid** repeating the line below; commented-out code; a comment instead of a better name; one that lies after the change.
**Security** Say why a check exists, so nobody "cleans it up". Write no key, address or known hole into a comment.
**Unless** a public library: describe use, errors and an example too.
**Proof** delete it: would a good reader make a mistake? Then it earns its place.

## Continuous code cleanup
**When** you work in a place anyway and something small slowed you down.
**Do** fix the name, the dead line, the missing test, in its own commit, related to your work. Bigger things on a list, with what they cost.
**Avoid** a clean-up of twenty files inside a bug fix; reformatting what you did not touch.
**Security** Remove old doors on the way: an unused route, a forgotten test account. In a commit of its own.
**Unless** the code is about to be removed, or has no test: test first.
**Proof** the review sees two clean commits; behaviour is the same.
