# PostgreSQL

**Design**
- The database keeps what must be true: `NOT NULL`, `CHECK`, foreign keys, `UNIQUE`, and for bookings that may not overlap an exclusion constraint. Code checks for a kind message, the constraint for the truth.
- `text`, `timestamptz`, `numeric` for money, `bigint generated always as identity` or a time-ordered UUID as key, real columns for what you filter on, `jsonb` for what is truly open. No comma lists.
- Index for the questions really asked: equality columns first, then range or sort; partial for a small active part; every foreign key you join or delete by. Each index makes writing slower: drop the ones never used.

**Query**
- `EXPLAIN (ANALYZE, BUFFERS)` with production-like amounts before and after. Look for estimates that are far off, a sequential scan of much for little, sorting on disk.
- Pages by the last key seen, not `OFFSET`. `EXISTS` rather than counting. No function around an indexed column. `NOT IN` with a null gives nothing: use `NOT EXISTS`.
- Two at once: one statement that decides (`UPDATE ... WHERE status = 'free' RETURNING`), `INSERT ... ON CONFLICT`, or `SELECT ... FOR UPDATE` in a fixed order. Serializable needs a retry. Transactions are short and never wait for the network.
- A queue: `FOR UPDATE SKIP LOCKED`.

**Change without downtime**: add (nullable, or with a constant default) → write both → fill old rows in batches → read new → a later release removes the old. Set `lock_timeout` for each migration. `CREATE INDEX CONCURRENTLY` outside a transaction, and check that it is valid afterwards. Constraints `NOT VALID`, then `VALIDATE`. A migration that ran is never edited; going back is a new one. Try it on a copy with real size, and time it.

**Safe**: the application's role owns nothing and may only what it needs. Row level security: switched on **and** forced where the owner connects, policies tested as each role, the tenant set per transaction because pools share connections. Parameters always. A restore that was tried.

**Look after**: a pooler; limits on `statement_timeout` and idle transactions; `pg_stat_statements`; vacuum keeps up; disk alarm.

**Packages**: extensions run inside the server: only those needed, from the provider's list, updated with it. Old major versions get no repairs: know the date.

**Check**: migrations on an empty database and on a copy of real size, timed · `EXPLAIN` of the changed queries · a search for invalid indexes · each role tried against rows it must not see · the race tested with many at once · the last restore, with its date.

**Review for**: a migration that rewrites or locks a big table · a missing foreign key index · `SELECT *` into an API · a race between check and write · `ON DELETE CASCADE` that takes more than expected · a type changed in place · a query in a loop.
