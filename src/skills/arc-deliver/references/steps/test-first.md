# Test first

One behaviour at a time: **see it fail, make it pass, then tidy.**

1. **Agree where to test.** The boundary a caller really uses: a function others import, an HTTP call, a screen. Few boundaries, as far out as stays fast. Write them down before the first test.
2. **Red.** One test for one line of "Done when". Run it. It must fail because the behaviour is missing, not because of a typo.
3. **Green.** The least code. Hard-coding is fine if the next test forces it out.
4. **Tidy** with green tests only, and run them again.

**A good test** reads like a sentence of the spec, uses real values worked out by hand, breaks when the behaviour breaks and only then, and leaves nothing behind.

**Bad signs**: it repeats the code's own calculation · it checks that a function was called instead of what came out · it needs changing when nothing visible changed · it passes with the feature switched off · it waits a fixed time.

**Stand-ins** only for what you do not own or cannot control: payments, mail, clock, chance. Shape them after recorded real answers. Your own database is the real one, in a container.

**Always try**: nothing, one, many, the limit and one past it, twice, at the same time, in the wrong order, without permission, when the other side is down.

**Screens that exist already** (designed in the real app on sample data): the look is approved, so do not test it again. Write the test for the connection: real data arrives, errors show the drawn error state, slow shows the drawn waiting state.

**Old code without tests**: first pin down what it does today, right or wrong, then change it.

**Safe**: For everything that can be asked for: a test as nobody, as the wrong person, and as the right one. First see the refusal work.
