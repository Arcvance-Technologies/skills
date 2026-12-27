# Reliability

## Failure mode analysis
**When** you design anything people depend on.
**Do** go through each part: what if it is gone, slow, wrong, full? Who notices, what do they see, what happens to the data? Sort by harm times likelihood; handle the top ones, write down the accepted ones.
**Avoid** only planning for "down", when slow is worse; protection that is never tried.
**Security** Add "on purpose" to the causes: flood, guessing, a poisoned file. Protection that fails must fail closed.
**Unless** the cost of the failure is a reload.
**Proof** a table part by failure; the three worst were really caused in a test system.

## Graceful degradation
**When** a helper service fails and takes the main thing with it.
**Do** name what must work (order, pay) and what may go (recommendations, pictures). For the second: an older answer, a simpler one, or leave it out, and say so. Under too much load, refuse early and kindly, the least important first.
**Avoid** a wrong answer shown as right; a fallback that needs the same broken thing; a second way nobody has used for a year.
**Security** Never save work by leaving out sign-in, permission or logging. Those are not the "nice to have".
**Unless** half an answer is dangerous: dosage, balance. Then refuse.
**Proof** switch each helper off: the main journey ends. The reduced mode is counted and seen.

## Idempotency
**When** something may be sent twice: a double tap, a retry, a queue, a webhook.
**Do** the sender gives each intention an id. The receiver stores id and result in the same transaction as the work, behind a unique index, and answers the second with the first's result. Same id with other content: refuse. Keep ids longer than the longest retry. Prefer "set to" over "add".
**Avoid** checking for the id first and writing later; a time stamp as id; a new id for each try.
**Security** The id belongs to the user: a stranger who repeats it must not receive the first one's answer.
**Unless** it only reads.
**Proof** the same request ten times at once: one effect, ten equal answers. Stop it after the work, before the answer, then repeat.

## Retry policy
**When** a call fails for a passing reason.
**Do** only for errors that may pass and actions that may repeat. Two or three times, waiting longer each time, with chance mixed in. Obey `Retry-After`. At one layer only. With a budget: at most about 10% extra calls.
**Avoid** repeating a 400; three layers with three tries each, which makes 27; retrying for ever.
**Security** Do not repeat wrong passwords for the user, or accounts get locked. Your retries must not become an attack on a partner.
**Unless** a person waits: often better to fail quickly and offer a button.
**Proof** let the other side fail for five minutes and count its calls: no wave when it returns.

## Timeout budgets
**When** a call, lock, queue or person can take for ever.
**Do** start from what the whole may take, and give the remaining time down the line. Limits for connecting and for the whole. Set from the measured slow end, not from a feeling. Stop work nobody waits for any more.
**Avoid** the library's default, often endless; an inner limit longer than the outer; treating "too late" as "not done".
**Security** Slow requests held open on purpose use up all places: limit time for head and body too.
**Unless** a long job: give it a sign of life and a limit without progress.
**Proof** a partner that accepts and never answers: you answer in time, with nothing left hanging.

## Unknown outcome handling
**When** an answer is missing and you cannot know whether it happened.
**Do** three results, not two: done, not done, unknown. For unknown: ask again by id, or repeat safely, or compare later. Write the intention down **before** the call. A regular job looks for what is stuck.
**Avoid** booking it as failed and paying twice; endless "pending" with no owner.
**Security** Messages from payment services are checked by signature and then asked back at the source, before goods go out.
**Unless** it does not matter: say so.
**Proof** cut the connection after the partner did the work: both sides agree within the time you set.

## Fault isolation
**When** one customer, one job or one bad input can stop everybody.
**Do** separate pools, queues and limits for what is critical and what is not. A breaker stops calls to what is broken. Limits per customer. New versions to a few first. One bad message goes aside.
**Avoid** one pool for all; a breaker nobody sees open; a setting changed everywhere at the same second.
**Security** Limits per person, per address and per key. One stolen key should open one room, not the house.
**Unless** it is so small that the walls cost more than the fire.
**Proof** overload one part on purpose: the others' numbers do not move.

## Backup and disaster recovery
**When** data or a system is lost, not if.
**Do** agree in numbers: how much may be lost, how long it may take. Backups in another place, under another account, that nobody can delete at once. A written way back, in order. Starting must work from cold, without the things that are down too.
**Avoid** a backup never restored; steps only one person knows; restoring over what you still need as evidence.
**Security** Assume that someone with full rights deletes on purpose: a copy that no one can change for some weeks. Try restoring keys as well.
**Unless** it can be built again from elsewhere: then try that.
**Proof** a restore every quarter by someone else, with the clock running and the content looked at.

## Monitoring and alerting
**When** it goes into production.
**Do** answer from the outside: is it well, since when not, for whom, what changed? Numbers for traffic, errors, slowness, fullness. Logs with one id along the whole way. Alarm on what people feel, each with a page saying what to do. Switches to turn things off. The version visible.
**Avoid** alarms on processor load; a hundred a night; personal data in logs; a dashboard nobody reads.
**Security** Log who saw and changed what, protected against changes. Alarm on odd sign-ins and exports. No secrets in logs or dashboards.
**Unless** a personal tool: a log and a restart.
**Proof** someone who did not build it finds a hidden fault with only the tools and the page.

## Human error prevention
**When** a person can do harm with one command or click.
**Do** make the safe way the easy one: show what will happen and to how many, a dry run, undo for a time, small steps, the name of the system in big letters. A second person for the irreversible. Production rights only when needed.
**Avoid** "Are you sure?" on everything; blame; test and live that look the same; a longer checklist instead of a better tool.
**Security** Emergency rights exist, are for an hour, and are seen by others. Nobody works daily with full rights.
**Unless** it can be undone at once: no hurdle.
**Proof** let a newcomer do it on a test system; the wrong step is stopped or taken back. Near misses are reported.

## Operations automation
**When** the same manual action keeps things alive.
**Do** count how often, how long, how risky. First ask how to make it unnecessary. Then write it down, then script it with a person watching, then let it run alone with limits and an off switch.
**Avoid** automating something not understood; a robot that restarts all at once; one that hides a growing fault.
**Security** A robot has its own account with only the rights for its job. Its scripts are reviewed like the product.
**Unless** rare and different each time: a good page is enough.
**Proof** hours per month before and after; it stops itself when something looks odd.
