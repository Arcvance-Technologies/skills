# TypeScript and Node.js backends

The project's own rules win over this page. Read the docs of the installed versions; this page names what goes wrong, not what is newest.

**Write**
- `strict` on, plus `noUncheckedIndexedAccess`. No `any`; `unknown` at the edge, then narrow. No `as` to silence an error: it moves the crash to the customer.
- Check every outside value once, at the edge, with a schema, and take the type from the schema. Inside, trust the types.
- Impossible states cannot be written: `{ status: 'paid', paidAt: Date } | { status: 'open' }` instead of three optional fields. End a `switch` with a `never` check.
- Thin handlers: read input, call one function, shape the answer. Rules know nothing about HTTP or the database library.
- Errors: expected ones (not found, taken, not allowed) are part of the result or a typed error with one place that maps them to a status. Unexpected ones are logged with context and answered plainly. Never an empty `catch`.
- `await` or deliberately handle every promise. `Promise.all` for independent work, with a limit when the list can grow. Every outgoing call has a timeout (`AbortSignal.timeout`).
- Money in whole cents or a decimal type. Times in UTC, with the time zone kept where it matters.
- Settings read and checked once at start; a missing one stops the start.
- On `SIGTERM`: take no new work, finish what runs, close the pool.

**Test** through HTTP or the public function, with a real database in a container; a fresh state per test; a fixed clock. Type tests only for tricky generics.

**Safe**: the user id comes from the session, never from the body. Query with parameters. No spreading of `req.body` into an update. No `child_process` with a shell and input. Check the target of a web address given by a user (private networks!). Limit body size and rate. Log no tokens.

**Packages**: `npm ci` from the lockfile, install scripts off (`ignore-scripts`) unless a package is known to need them; check the exact name, age and maker before adding one.

**Check**: `tsc --noEmit` · the project's lint with `no-floating-promises` · tests · build · `npm audit --omit=dev`, read, not obeyed.

**Review for**: floating promises · an `await` in a loop that could be one query · N+1 queries · a check followed by a write with no transaction or unique index · an API type that leaks database columns · `==` with `null` traps · a regular expression that can hang · a package for ten lines.
