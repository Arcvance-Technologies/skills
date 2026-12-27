# Data and distributed systems

## Data modelling
**When** you choose tables, documents, a graph or a key and value.
**Do** list the ten most frequent questions and writes, with number and size. What is read together, what changes together, what connects many to many? Start relational; choose otherwise for a named reason.
**Avoid** "no schema" (it is then in the code, in every version at once); the same fact in five documents with nobody who keeps it equal.
**Security** Mark personal and secret fields while modelling: who reads them, how long, how they are deleted. Not collected is best protected.
**Unless** truly free-form: a JSON column beside real ones.
**Proof** write the ten queries; the most frequent is the simplest.

## Database selection
**When** the usual database is too slow or too dear, by measurement.
**Do** name the load: many small reads and writes, heavy writing, wide sums over columns, search in text, nearest by meaning. Row stores, log-structured, column stores and search indexes are each built for one. Test with your data and your mix, over hours.
**Avoid** the maker's benchmark; a new system for what an index solves.
**Security** Each new store needs its own sign-in, encryption, backup and deletion. Search indexes and caches are often left open.
**Unless** below some hundred gigabytes and a few thousand requests a second: usually stay.
**Proof** your numbers at the 99th percentile, with backup and maintenance running.

## Transactions and race conditions
**When** several writes must be true together, or two people want the same thing.
**Do** write the rule in a sentence ("never two bookings for one slot"). Find the race. Choose the lightest guard: constraint, conditional update, lock in fixed order, serializable with retry. Know what your isolation level still allows (lost update, write skew).
**Avoid** check, then write; a network call inside; trusting the level's name across databases.
**Security** Balance, voucher and limit are attacked by sending twenty at once. The guard must be in the database.
**Unless** a small, later repaired difference is fine for the business: ask them.
**Proof** fifty at once against the real database, a hundred times; the rule holds.

## Consistency levels
**When** data exists in more than one place: replica, cache, service, phone.
**Do** say per action what people may see: always the newest, at least their own change, never backwards in time, or "soon". Give "soon" a number. Pay for the strong one only where it matters: money, stock, permission.
**Avoid** "eventually consistent" with no time and no repair; one level for all.
**Security** Taking away a permission must work at once, everywhere. Give that the strong kind, even if all else may lag.
**Unless** one database, no replica reads: you have it already.
**Proof** delay the copy by ten seconds and use the product: what is wrong, who notices?

## Cross-service workflows (outbox and saga)
**When** a step must hold in two systems at once.
**Do** first move both under one owner or into one database. Otherwise: do it here, note it in the same transaction (outbox), do it there, repeatable, with a way to undo it in business terms.
**Avoid** two-phase commit over other companies; a lock service as a convenience; writing to both and hoping.
**Security** An undo step must not be callable by a stranger. Messages between systems are signed and refused when old.
**Unless** one leader or unique owner is really needed: use a proven system with fencing tokens, never your own.
**Proof** kill it between the two steps: it finishes or is undone, by itself.

## Distributed failure handling
**When** anything goes over a network.
**Do** for each call: no answer, late answer, answer lost after the work was done, done twice, old answer after the new. Decide each. Clocks differ: order by number, not by time. A process may stop for a minute and come back believing it is still leader.
**Avoid** "the internal network is reliable"; a timeout read as "it did not happen".
**Security** If the permission service does not answer, the answer is no. Not "let them in for now".
**Unless** one process: do not add a network to get one.
**Proof** cut, slow down and repeat in a test system; look at the data, not at the error page.

## Database replication
**When** you add replicas.
**Do** say what for: survive a machine, read more, be near. One leader is the simplest. Decide what may be lost when it dies (synchronous to at least one?), how old a read may be, who switches over, and how two leaders are prevented.
**Avoid** taking a copy for a backup: it copies the deletion too; several leaders with no plan for conflict.
**Security** A copy holds all secrets of the original: same encryption, same rights, and deletion reaches it too.
**Unless** a short restore from backup is acceptable: cheaper.
**Proof** switch over on a normal day; measure loss and time. Alarm on lag.

## Sharding and partition keys
**When** one machine, well tuned, is no longer enough, by numbers and a date.
**Do** choose the key by which nearly every question asks (usually the customer). Look for the giant customer. Decide how to go from 4 to 8 parts, and how questions across all are answered.
**Avoid** a date as the key (all writes hit the last part); a transaction across parts in the main journey.
**Security** The customer's part is found from the session, never from the request. Try to read across parts.
**Unless** archiving, a bigger machine or read copies buy two years.
**Proof** spread and hottest part measured with real keys; a move of one part was tried under load.

## Backward-compatible schemas
**When** stored data, an API or an event outlives one version of the code.
**Do** old code reads new data, new code reads old. Add optional fields, never change the meaning, never reuse a name or number. Unknown fields are kept or ignored, not refused. Change in steps: widen, move over, narrow.
**Avoid** renaming in one go; a version number without a rule; the inner objects written out as they are.
**Security** Old formats stay readable, so old weaknesses do too. Set an end. Never load objects that may run code.
**Unless** both sides are always deployed as one, with nothing stored.
**Proof** recorded data of every old version is read in the pipeline; old and new run side by side.

## Batch or real-time processing
**When** you work on much data.
**Do** ask how old the result may be. A day or an hour: a batch, simple to repeat. Seconds: a stream, with late events, windows and state to manage. Often small batches are enough.
**Avoid** a stream because it is modern; a nightly job that takes 23 hours; two code paths with two answers.
**Security** Raw data piles up in intermediate files. Encrypt, limit who reads, delete by date. Mask before it goes to analysis.
**Unless** an alarm or a reaction must be instant: stream only that part.
**Proof** repeat yesterday: the same result, nothing doubled. A late event lands in the right day.

## Derived data and caches
**When** search index, cache, sums or reports hold a copy.
**Do** name the source for each fact. The rest is built from it, in one direction, and can be thrown away and built again. Show how far behind it is.
**Avoid** writing source and copy from the app side by side; correcting the copy by hand.
**Security** Deleting a person must reach every derived copy. Search results show only what this user may see.
**Unless** the copy is a deliberate snapshot, such as the address on an invoice.
**Proof** delete the copy, rebuild it, compare. A daily comparison finds differences.

## Event-driven integration
**When** others should react to your changes, or history matters.
**Do** decide: a fact for others (public, stable, small) or the raw change of a table (internal). Publish from the same transaction. Readers keep their position, handle twice, and know the order holds only within a key. Set how long it is kept and how one replays without sending all mails again.
**Avoid** the inner table as a public contract; event sourcing for a list of contacts; a queue nobody looks at when it is stuck.
**Security** A log that keeps for ever cannot forget people: ids instead of names, or a key per person that can be thrown away.
**Unless** one reader in the same program: call it.
**Proof** stop a reader for an hour, start it: it catches up, no harm. A broken message goes aside, with an alarm.
