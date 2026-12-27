# Process and delivery

## Small pull requests
**When** you begin, not when you are done.
**Do** cut so that each piece is whole, passes and could ship: first the restructuring, then the data change, then the logic, then the screen, hidden behind a switch if need be. Under about 300 changed lines. Say what, why, how tested, where to look.
**Avoid** a week in one piece; pieces that make sense only together; generated files mixed in.
**Security** A small change is one in which a smuggled line is seen. Changes to access, keys or the pipeline go alone.
**Unless** a mechanical change by a tool: big, but of one kind.
**Proof** a review begins within hours and takes under half an hour.

## Pull request review
**When** a change is to be joined.
**Do** first purpose and design, then rightness, edge cases and safety, then tests, then readability. Run it. Say how heavy each remark is: must, should, idea. Ask when you do not understand. Agree when it makes the code better, not perfect.
**Avoid** remarks on style that a tool could make; "looks good" on 900 lines; rewriting it your way; days of silence.
**Security** Always ask: what could a stranger do with this? For access, money and keys the reader is a second person, never only a tool.
**Unless** pair work saw it already: a quick second look.
**Proof** remarks lead to changes; faults found in review are more than those found later.

## Trunk integration
**When** more than one person or agent works on the code.
**Do** to the main line at least daily, small. Every push runs the same checks from a clean state, in under ten minutes. Red: first job for whoever broke it; take it back if not repaired in minutes.
**Avoid** long-lived branches with a robot that builds them, which is not integration; "it is always red there".
**Security** Code from outside runs without keys in the pipeline until someone has read it.
**Unless** foreign contributions to an open project: branches, but short.
**Proof** age of the oldest open branch; hours the main line was red last month.

## Branching and feature flags
**When** you set the rules for branches.
**Do** one main line that can always ship; branches live a day or two; unfinished work behind switches; releases are tags. Commits say why. Switches have an owner and an end date.
**Avoid** develop, release and hotfix branches by habit; joining big at the end; rewriting shared history.
**Security** Protect the main line: no push past the checks, no rewriting. A key once committed is public: change it.
**Unless** several versions are maintained for customers: a branch per version, fixes first in main.
**Proof** any commit of last week's main line builds and can be deployed.

## CI/CD pipeline
**When** a release needs a list, a person or courage.
**Do** one way to production for all, also for urgent things. Order: quick and telling first. Build once, move the same thing on. Then automatic look at live numbers, and back by one action. People decide *whether*, machines do *how*.
**Avoid** gates that nobody has ever seen fail; "skip checks" as a habit; clicks in a console.
**Security** The pipeline can do everything, so guard it most: short-lived rights, third-party steps fixed to an exact version, a yes before production.
**Unless** outside approval is demanded by law: add it, keep the rest.
**Proof** time from joining to live; share of releases taken back; a wrong change is stopped in a trial.

## Reproducible build environment
**When** "it works on mine".
**Do** lock versions of language, tools and packages, checked in. A clean container builds it. No network in the middle, no date or path inside. Keep what was built with its commit and list of parts.
**Avoid** `latest`; installing by hand on the build machine; building again for production.
**Security** Build in a clean place, sign the result, and refuse to run what is not signed.
**Unless** a trial.
**Proof** build one commit twice, on two machines, and compare; build one that is a year old.

## Third-party package control
**When** you add or keep something from outside.
**Do** before: do we need it, who looks after it, licence, how much comes along, how would we leave? Then lock it, update little and often by a bot with tests, read what security notices mean for *our* use. Remove what is unused.
**Avoid** a package for five lines; updating once in two years; installing under a name you guessed; scripts at install time by default.
**Security** New packages wait a few days unless they close a hole. Check the exact spelling, and forbid install scripts where you can.
**Unless** cryptography, time zones, parsers of hostile input: never your own.
**Proof** you can say in minutes whether a named bad version runs in production.

## Static code analysis
**When** the same kinds of mistakes return.
**Do** few rules, all of them meant, shown in the editor and while reviewing, with the repair. New findings only on changed lines. Whoever makes a rule measures false alarms; over about 10%: improve or remove.
**Avoid** a report with 4,000 lines; rules added for a score; errors one may ignore.
**Security** Switch on: queries from text, dangerous functions, keys in code. A new hole stops the join; old ones get an owner and a date.
**Unless** safety rules: accept more false alarms, with an owner who sorts them.
**Proof** share of findings that were repaired, not silenced.

## Developer feedback loops
**When** people wait, or switch to something else while they do.
**Do** measure the loops: save to result, push to answer, question to reply, idea to user. Improve the one that is most often waited for. Run only what is touched; side by side; keep caches; put the likely failure first.
**Avoid** making the machine faster when the queue for review takes two days.
**Security** Security answers in minutes too, with the line and the repair. A yearly report changes nothing.
**Unless** it runs once a month.
**Proof** the middle and the slow end of each loop, before and after.

## Technical documentation
**When** someone will ask "why?" in half a year.
**Do** close to the code, in review with it: one page for newcomers (what, for whom, parts, how to run), one picture with the outside systems, short decision records, how to repair the usual faults. Each has an owner.
**Avoid** repeating the code; a wiki without a date; forty pages nobody opens; only in a chat.
**Security** Say where data about people lies and whom to call at night. Leave out keys and open holes.
**Unless** it is thrown away next week.
**Proof** a newcomer runs and changes it with the pages only; what they stumbled over is corrected the same day.

## Internal developer tools
**When** others depend on your scripts, templates or pipeline.
**Do** know the users and watch them. Good errors that say what to do, sensible defaults, versions, a way to ask, a planned end for old things. The recommended way is the easiest way.
**Avoid** forcing it and calling it adoption; a tool only its author can repair; options for everything.
**Security** Scripts others run get read like the product: checked input, no secrets in arguments, few rights.
**Unless** for yourself.
**Proof** people choose it freely; time to first success; questions become fewer.

## Process improvement
**When** a process step is done because it is done.
**Do** ask what harm it should prevent, whether it did so in the last months, and what it costs. Try it differently for four weeks with a number you watch. Then keep, change or drop it.
**Avoid** a new rule after every incident; dropping a safeguard because nothing has happened; copying from a famous company.
**Security** Before dropping a safeguard ask what it stops, not what it stopped lately. Never drop it silently.
**Unless** law or contract: change the how, not the whether.
**Proof** each rule has a reason and a date; one was dropped this year.
