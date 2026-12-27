# API design

## Consumer-first contracts
**When** somebody else will call it, your own app included.
**Do** write the calls the consumer needs for one whole task, as examples with real data, before any code. Then the schema (OpenAPI or typed), which generates types and docs.
**Avoid** showing your tables; ten calls for one screen.
**Security** List per operation who may call it, and which fields each role sees. What is not listed is closed.
**Unless** one page and one handler in the same change.
**Proof** a person who does not know the code finishes a task from the docs alone.

## Resource and operation naming
**When** you name addresses, fields and actions.
**Do** things as nouns in the plural, `/bookings/42/cancellation`; one word for one thing, from the glossary; the same shape for dates, money and ids everywhere. Money in the smallest unit with its currency; time in UTC with an offset.
**Avoid** `/doBooking2`; `status: 3`; money as a float.
**Security** No secrets or personal data in the address: it ends in logs, history and other people's servers.
**Unless** a real action that is no thing: then a clear verb is better than a bent noun.
**Proof** a new operation can be guessed from the others.

## Correct HTTP semantics
**When** it speaks HTTP.
**Do** GET changes nothing; PUT and DELETE may be repeated; POST creates. Codes that say who must act: 400 and 422 fix the request, 401 sign in, 403 not allowed, 404, 409 conflict, 429 slower, 5xx our fault.
**Avoid** 200 with `"error": true`; a GET that deletes.
**Security** For things a person may not know about, 404 instead of 403. Changes by cookie need protection against forged requests.
**Unless** RPC or GraphQL inside one team: then its rules, consistently.
**Proof** caches, retries and monitors work without special cases.

## Error responses
**When** a call can fail, so always.
**Do** one shape for all: a fixed code for programs, a sentence for people, the field, an id to find it in the logs. Say what to do next. `application/problem+json` is a ready shape.
**Avoid** texts that programs must read; a new shape per handler.
**Security** No stack, query, path or version to the outside. The same answer whether the account exists or not.
**Unless** never.
**Proof** each error code has a test and a line in the docs.

## Pagination and filtering
**When** a list can grow.
**Do** limit by default and at most; a cursor (last sort value and id) for lists that change; a fixed set of filters and sort fields, each with an index.
**Avoid** page 9,000 by offset; an exact total that costs more than the page.
**Security** Clamp the size on the server; allow named fields only; sign or check the cursor. The permission filter also applies to counts.
**Unless** a list that is short by nature, such as countries.
**Proof** insert while paging: nothing twice, nothing missing.

## Safe retries
**When** a call creates, pays or sends, and a network lies between.
**Do** the client sends an `Idempotency-Key`; you store key, a hash of the request and the answer, with a unique rule, in the same transaction. The same key gives the same answer; the same key with another body gives an error.
**Avoid** "the client will not press twice"; keeping the key only in memory.
**Security** The key belongs to one account: another account's key must reveal nothing.
**Unless** repeating is harmless by nature.
**Proof** send the same request ten times at once: one booking.

## API versioning and deprecation
**When** callers do not deploy together with you.
**Do** add, never change meaning. Clients ignore what they do not know. When it must break: a new version beside the old, a date, who still uses it, a reminder, then off.
**Avoid** a new version for each wish; removing by silence.
**Security** Old versions get the same fixes, or are closed: attackers look for the forgotten one.
**Unless** all callers live in the same repository.
**Proof** the build compares the schema with the last release and stops breaking changes.

## Webhooks
**When** others must hear about your events, or you about theirs.
**Do** send id, type, time and little data; retry for a day; let people see and resend. Receiving: check, store, answer fast, work later, expect doubles and wrong order.
**Avoid** doing the work before answering; trusting the order.
**Security** Check the signature on the raw body and the age of the message. When you call a customer's address, block internal networks and redirects to them.
**Unless** the partner can only ask: then a list "since".
**Proof** replay an old one, a changed one and the same one twice: refused, refused, no effect.

## API authentication and keys
**When** programs call without a person.
**Do** a key per integration, with a name, rights, an end date and the time of last use. Shown once, stored hashed. Two valid at once, so it can be changed without a stop. On behalf of a user: OAuth, not their password.
**Avoid** one key for everything; a secret in a mobile app or a browser.
**Security** A known prefix lets scanners find leaked keys. Closing one takes a minute, and you have practised it.
**Unless** inside one platform: use its identities, with no keys at all.
**Proof** a closed key stops at once; a read key cannot write.

## API documentation
**When** somebody outside your team starts.
**Do** first success in five minutes; one example per operation that is run in the build; limits, errors, changes with dates.
**Avoid** a generated list as the only text; examples that no longer work.
**Security** Examples with invented people and keys that are clearly false. Internal operations are not in the public file.
**Unless** private and typed: then types and one page of why.
**Proof** the examples are tests.
