# Performance

## Performance budgets
**When** speed matters and nobody has said how much.
**Do** set limits people can feel: main content within 2.5 s, an answer to a tap within 200 ms, page weight, time per query. Check them in the build, on an ordinary phone and line.
**Avoid** measuring on the developer's machine; a goal without an alarm.
**Security** A guard that is slow gets a budget, never a switch to turn it off.
**Unless** used once a month by two people.
**Proof** the build fails when the budget is broken.

## Measurement before tuning
**When** something is "slow".
**Do** reproduce it with real amounts of data, take a trace or profile, name the largest part, change one thing, measure again. Look at the slowest 5%, not the average.
**Avoid** guessing; five improvements at once; a micro-benchmark of code that takes 1% of the time.
**Security** Profiles and traces hold data and tokens: clean them before sharing, and close debug endpoints in production.
**Unless** the cause is plain, such as a query in a loop: still measure after.
**Proof** before and after, same data, same machine, several runs.

## Database query tuning
**When** the time is spent in the database.
**Do** read the plan with real data (`EXPLAIN ANALYZE`); an index for how you search: columns compared with `=` first, then the sort, then ranges; fetch only the columns you need; load related rows in one go.
**Avoid** an index per column: each slows writing; testing with fifty rows; running a changing statement under `ANALYZE` in production.
**Security** Tuned raw SQL still takes parameters. A limit on query time stops one user from stopping all.
**Unless** the query runs at night and nobody waits.
**Proof** the new plan, and the number of queries per request in a test.

## Concurrency and connection limits
**When** many requests wait for the same thing.
**Do** find the narrowest place and set its limit on purpose: pool size, workers, calls to a vendor. The sum of all pools stays under what the database allows. Bounded queues, with a time limit for waiting.
**Avoid** bigger pools as a reflex; starting a thousand calls with one `Promise.all`.
**Security** A limit without a time-out is an invitation: slow requests can hold every place.
**Unless** the load is far below the limit: still know it.
**Proof** at twice the peak it slows down or refuses, and recovers by itself.

## Web page loading
**When** the first view takes long.
**Do** in this order: a fast server answer, the largest picture early and in the right size, less JavaScript, fonts that do not block, other companies' scripts late or gone. Fix the size of pictures and ads, so nothing jumps.
**Avoid** loading everything lazily, the main picture too; a score as the goal instead of real visitors.
**Security** Each foreign script can read the page: fewer, pinned, with a content security policy.
**Unless** an app behind a sign-in, used all day: there the second click counts.
**Proof** values from real visitors at the 75th percentile, phone and computer apart.

## Memory use and leaks
**When** memory climbs until a restart.
**Do** compare two snapshots under the same load; look for lists without an end, listeners never removed, caches without a limit, whole files in memory. Stream what is large.
**Avoid** a nightly restart as the solution; a larger machine first.
**Security** A limit on body, file and unpacked size: a small zip can become gigabytes. Dumps contain secrets.
**Unless** the process lives for seconds.
**Proof** the line stays flat for a day under load.

## Load testing
**When** before a launch, a campaign, or a change to the core.
**Do** real journeys in their real mix, data of real size, a slow rise to twice the peak, then hold it for an hour. Watch where it bends and what fails first.
**Avoid** the home page only; tests from one machine that is itself the limit; mail and payments to real people.
**Security** Only against systems you own or may test, announced to the host. Close the test accounts afterwards.
**Unless** expected load is a few requests a minute.
**Proof** a page: where it bends, why, what the next step costs.

## Payload and network reduction
**When** the line is slow, or traffic is on the bill.
**Do** fewer round trips first, then fewer bytes: only the fields used, compression, `ETag` for what rarely changes, one call per screen.
**Avoid** the whole record "in case"; a binary format before leaving out what is not used.
**Security** A field you do not send cannot leak. Do not compress secrets together with text an attacker controls.
**Unless** both ends stand in the same rack.
**Proof** requests and kilobytes per screen, before and after.

## Cloud cost control
**When** the bill grows faster than the users.
**Do** cost per customer or order; labels on everything; the three largest lines first: idle machines, traffic out, logs, forgotten test systems. A budget with an alarm.
**Avoid** saving on backups or monitoring; three-year contracts for a design of last month.
**Security** A sudden bill is often a stolen key: the cost alarm is a guard too. Never save by opening something to the public.
**Unless** the saving is less than the hours it takes.
**Proof** cost per order falls over three months.
