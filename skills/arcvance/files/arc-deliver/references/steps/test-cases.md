# Test cases

Every promise gets a way to show that it holds. Written from the records, not from the code: the code would only confirm itself.

1. **List the promises**: requirement ids first; then from design (states, access), tech (failure, permissions) and requirements (speed, uptime, languages, devices).
2. **Give each the cheapest honest proof**:
   - **automatic**: name the test that exists, or that must be written
   - **by hand**: steps somebody new could follow, with the expected result. For look, feel, real devices, real mail.
   - **measured**: the tool, the amount of data, the number of users, the limit, how often. "Fast" is no limit.
3. **Do not test everything everywhere.** Browsers and devices from the client's real visitors. Combine: the French phone run also covers the small screen.
4. **Add what no promise says**: the wrong order, the back button, a double tap, a lost connection halfway, midnight and time zones, a name with an apostrophe, an account just deleted.
5. **Environment**: which build, which address, test people per role, how data is reset, test modes of payment and mail. Never real customer data.
6. **Order**: what would stop everything else first.

Table: id · promise · how · steps or test name · expected · needs a person or device?

A promise with no possible proof stands under **Gaps** with what it would take. That is better than a check that proves nothing.

**Safe**: For each role and each action, one line that expects a refusal. Also: old session after a password change, repeated sign-in attempts, an upload that is not what it says.

**Record** `test-cases <feature>`: Environment, Checks, Gaps. It is refused when a requirement id is missing.
