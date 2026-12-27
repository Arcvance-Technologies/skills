# System design

## Load estimation
**When** anybody says "it must scale", or before the first box is drawn.
**Do** write users, actions per user a day, size of each. Per second = actions a day ÷ 86,400; peak = 3 to 10 times that, or measured. Reads and writes apart. Storage a year with copies and indexes. Round hard: the power of ten decides.
**Avoid** numbers without a source; designing for a hundred times the plan.
**Security** Estimate the hostile load too: what does one script with a thousand addresses cost you?
**Unless** it is an internal tool for thirty people: say so and move on.
**Proof** the sums stand in the document; after launch the real numbers beside them.

## Quality targets
**When** "fast" and "always up" are the only requirements.
**Do** one number for each that matters: 95% of searches under 300 ms, 99.9% of bookings accepted a month (43 minutes of failure), at most five minutes of data lost. Rank them: the first decides conflicts.
**Avoid** 99.99% because it sounds good; averages, which hide the slow tenth.
**Security** Give protection numbers as well: access removed within an hour, a leaked key replaced within a day.
**Unless** a prototype.
**Proof** each number is measured in production by something that exists.

## Stateless services
**When** a second server is needed, or a restart logs people out.
**Do** keep sessions, files and job state in a shared store. Any server can answer any request; each can vanish at any time.
**Avoid** sticky sessions as a cure; uploads on the local disk; timers in the memory of one server.
**Security** A session in a shared store can be ended at once. A signed token cannot, so keep it short.
**Unless** one server is enough for years, and its state is backed up.
**Proof** kill one server under load: nobody notices.

## Load balancing
**When** more than one copy runs.
**Do** health checks that test what the copy needs to answer; let running requests finish before it stops; least connections when requests differ in length.
**Avoid** a health check that calls the shared database: one hiccup takes every copy out.
**Security** End TLS at a known place, trust forwarded addresses only from your own balancer, keep the copies unreachable from outside.
**Unless** the platform does it: then learn its limits and timeouts.
**Proof** a deploy under load has no failed request.

## Caching strategy
**When** the same expensive answer is read far more often than it changes.
**Do** decide four things: what is the key, who removes it on change, how old may it be, what happens when the cache is empty. Let one request refill it while others wait or get the old value.
**Avoid** a cache to hide a missing index; every key expiring at the same second.
**Security** User and tenant belong in the key of anything personal. A shared cache must never hold a private page: `Cache-Control: private` or `no-store`.
**Unless** the source is fast enough: no cache has no stale data.
**Proof** the hit rate is measured, and an empty cache survives peak load.

## Content delivery network
**When** visitors are far away, or files make up most of the traffic.
**Do** file names with a fingerprint, kept for a year; pages short or refreshed on change. Pictures in the size of the screen.
**Avoid** purging everything at each deploy; caching by cookies or by every query parameter.
**Security** Private files through links that are signed and expire. The origin accepts only the network.
**Unless** all users sit in one building.
**Proof** share served from the edge, and loading time measured where the users are.

## Queues and background work
**When** the user need not wait: mail, pictures, reports, calls to others.
**Do** store the job in the same transaction as the fact that caused it. Limit tries, wait longer each time, then a place for failed jobs that somebody looks at. Show the user the state.
**Avoid** a queue to hide work that is too slow anyway; one queue where a big report blocks the password mails.
**Security** A job carries ids, not personal data or keys. The worker checks the permission again.
**Unless** it takes a few milliseconds.
**Proof** run a job twice, and kill the worker halfway: the result is right. Age of the oldest job raises the alarm.

## Rate limiting and load shedding
**When** the door is public, or one customer can slow down all.
**Do** limits per account and per address, by cost of the action; a token bucket allows short bursts. Answer 429 with `Retry-After`. Under overload drop the least important first.
**Avoid** a limit in the memory of each server; one number for login and for search.
**Security** Sign-in, codes, reset and anything that sends or costs money gets its own strict limit, also per target account.
**Unless** only your own systems can call it: a limit still catches your own bugs.
**Proof** a test goes over the limit, is stopped, and others notice nothing.

## Search
**When** people look for words, not ids.
**Do** begin with the search of your own database. A search engine when you need ranking, typing errors, many filters or many languages. Then it is a copy: fed by events, and rebuilt from the source at any time.
**Avoid** the search index as the only place of a fact; `LIKE '%word%'` on a large table.
**Security** Filter by permission inside the query, never after the page is cut: counts and suggestions leak too.
**Unless** a list with a filter is enough.
**Proof** thirty real searches with the expected first result, run at each change.

## File and media storage
**When** people upload.
**Do** straight to object storage with a signed link; the database holds owner, size, type, state. Smaller versions in the background. Delete the file when its row goes.
**Avoid** files in the database or through your application server; the user's file name as the path.
**Security** Check the real type and size, scan, serve from another domain, private by default. Remove the location from photos.
**Unless** a few small files: the platform's folder with a backup.
**Proof** another user's link is refused; a renamed program is refused; no orphans after a week.

## Real-time updates
**When** somebody waits for a change made by another.
**Do** the simplest that is fast enough: asking every ten seconds, then server-sent events, then WebSockets when both sides talk much. After a reconnect the client asks "what since number 812?".
**Avoid** trusting that each message arrives; the socket as the only way to load the state.
**Security** Check the permission on subscribe **and** when it is withdrawn; check the origin; limit connections per user.
**Unless** a page that is opened anew anyway.
**Proof** cut the network for a minute: the screen is right again without a reload.

## Unique identifiers
**When** records are created in several places, or ids are seen outside.
**Do** the database's counter inside; for the outside or for many writers, random or time-ordered ids (UUIDv7 sorts by time and is kind to indexes).
**Avoid** meaning in an id; a counter that shows competitors your orders a day.
**Security** An id that is hard to guess is no permission: check the owner each time. A time-ordered id tells when it was made.
**Unless** a small table that nobody outside sees.
**Proof** calling a neighbour's id gives "not found".

## Multi-tenancy
**When** several customers share one system.
**Do** choose: one table with a tenant column (cheap, usual), a schema each, or a database each (law, very large customers). Take the tenant from the session, enforce it in one place and again in the database (row-level security).
**Avoid** a tenant id from the request; a hand-written filter in every query.
**Security** This is the leak that ends companies: also check caches, search, files, exports, jobs and logs.
**Unless** one customer: still keep the column cheap to add.
**Proof** an automatic test signs in as A and tries every address with ids of B.

## Regions and availability
**When** an outage of one place, or the distance, costs more than a second place.
**Do** first two zones in one region with an automatic change-over. Then a second region that only takes over. Writing in two regions last: somebody must settle conflicts.
**Avoid** two regions with a sign-in service in one; a change-over nobody has tried.
**Security** Copies obey the law of the place where they lie: ask where personal data may go. The second region gets the same guards.
**Unless** the target is 99.9%: one region does that.
**Proof** switch over on purpose twice a year, with a stopwatch.

## Growth path
**When** a design meets the question "and at a hundred times?".
**Do** name what breaks first and the number at which it does. Then the cheapest next step: index, cache, bigger machine, replica for reads, background work, split. Build only the step you are at, and keep the next one possible.
**Avoid** building step six at launch; a step that blocks the one after it.
**Security** Each new part is a new door with its own key, patches and logs: count that in its price.
**Unless** the growth is known and signed.
**Proof** a load test at twice the peak names the same part that you did.
