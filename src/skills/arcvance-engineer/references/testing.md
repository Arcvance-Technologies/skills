# Testing

## Test level selection
**When** you decide how to prove something.
**Do** take the smallest test that could catch the real fault. A calculation: small. SQL: with a real database. Two services: the contract. A journey that earns money: one through the browser. Ask where bugs came from lately and put weight there.
**Avoid** a pyramid by percentage; everything through the browser; a small test that proves only its stand-ins.
**Security** For each operation at least one test in which the wrong person is refused.
**Unless** old code cannot be reached: begin outside, move inward.
**Proof** break the code on purpose: a test of the right size fails, and shows where.

## Behaviour-focused testing
**When** tests break and nothing visible changed.
**Do** go in by the public door, look at what comes out: result, stored state, message sent. Name it as a rule: "refuses a second booking for the same slot".
**Avoid** private methods; checking the order of inner calls; pictures of whole objects accepted without reading.
**Security** Test that the data is not in the answer, not only that the screen does not show it.
**Unless** the call is the result: "exactly one payment request".
**Proof** turn the inside over: tests stay green. Break the rule: red.

## Readable tests
**When** a test fails and you must study it.
**Do** three parts: given, when, then. Show only values that matter, hide the rest in a builder with good defaults. Expected values written out. One reason to fail. A message that says what is wrong.
**Avoid** loops and conditions in tests; shared setup far away; `test1`; so much sharing that no test can be read alone.
**Security** Names such as "another customer cannot read this invoice" double as your list of protections.
**Unless** a table of cases: one body, named rows.
**Proof** from the failure message alone, a colleague knows what broke.

## Reliable and fast test suites
**When** people avoid running them, or a red one is "just run it again".
**Do** control time, chance, order, network and language. Each test makes its own data. Wait for events, never for seconds. Run in random order and side by side. A shaky test: out the same day, with an owner and a date.
**Avoid** automatic repeats as a cure; shared accounts; today's date.
**Security** Test keys are made up and work nowhere. What a test machine can reach, a foreign pull request may reach too.
**Unless** a separate small run is meant to look at the real outside world.
**Proof** a hundred runs in random order, no difference. The usual run takes under a minute.

## Mocks, stubs and fakes
**When** a test needs something slow, dear or uncontrollable.
**Do** real thing first, then a simple working fake, then fixed answers; checking calls last. At borders you own. Check the stand-in against the real one with the same contract tests.
**Avoid** stand-ins for your own logic or for a library's inside; a stand-in that returns a stand-in.
**Security** Never replace the permission check by "always yes" in all tests, or nobody notices when it is gone.
**Unless** errors one cannot cause for real: "card refused", "disk full".
**Proof** switch the real one on in one run: same results.

## Negative and edge case testing
**When** the good case works, so always.
**Do** for each step: nothing, too much, wrong, twice, late, not allowed, other side down, stopped halfway. Check the answer **and** what is left behind: no half order, no locked slot, a clear message, a line in the log.
**Avoid** only checking that "an error" comes; faults that cannot happen while the frequent ones are missing.
**Security** Add the hostile ones: code as a name, a path with `../`, a huge file, a stolen old session.
**Unless** the damage is nil.
**Proof** the number of error branches never run by a test is known, and small.

## Integration and contract testing
**When** your code meets a database, queue, file, browser or other company.
**Do** test against the real kind in a container, with the real settings. Contract tests with each partner, run by both. Recorded answers with a date, renewed regularly. Think of time zones, character sets, sizes, rights and versions.
**Avoid** another database in tests than in production; believing the documentation; a shared test system as the only proof.
**Security** Test the partner's signature check with a false one, an old one and none.
**Unless** a stable standard, tested by thousands.
**Proof** update the partner's version: the test tells you before the customer does.

## Testable code design
**When** a test needs much setup or patching.
**Do** read that as a remark on the design. Separate deciding from doing. Pass in clock, chance and services. Give a way to see the result.
**Avoid** opening private parts; `if (testing)` in production code.
**Security** No back door for tests in the product: no magic password, no header that skips sign-in.
**Unless** a thin edge with nothing to decide: one bigger test covers it.
**Proof** a new case costs three lines.

## Characterisation tests
**When** you want to restructure and are afraid.
**Do** at the border that will stay: collect real inputs, note today's outputs, cover the lines you will touch. Mutate a line to see whether anyone notices. Afterwards remove tests that pinned the old inside.
**Avoid** a coverage number as proof: run is not checked; writing tests for the inside that you are about to replace.
**Security** Before touching old access code, record a table: each role by each action, yes or no.
**Unless** a safe automatic move.
**Proof** swap `<` for `<=` in the touched part: a test fails.

## Test suite maintenance
**When** helpers, data builders and pipelines for tests grow.
**Do** same care: names, reviews, owner, no dead parts. Helpers used widely have their own tests. Watch time and shaky ones as numbers. Delete tests that no longer say anything.
**Avoid** a private language only one person speaks; a thousand-line base class; copying setup for years.
**Security** Test data is made, not copied from production. Results and videos can hold secrets: limit who sees them, and how long.
**Unless** a small project: plain functions.
**Proof** a newcomer writes a good test on day one by copying a neighbour.

## Shift-left testing
**When** faults are found long after they were made.
**Do** the quickest checks while typing, the touched tests at saving, all before joining, the slow ones after, a few on the live system. A red main branch is repaired or taken back at once.
**Avoid** all in one slow run; a nightly report nobody reads; tests that may be red.
**Security** Search for keys and check packages with every push, not once a year.
**Unless** a run is dear: do it daily, with an owner.
**Proof** time from mistake to message: minutes for most. Look at last month's bugs: which stage should have caught them?
