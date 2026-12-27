# Playwright, end to end

Few tests, each worth its minutes: the journeys that must never break, and what only a real browser can show. All else is tested lower down.

**Write**
- Find things as a person does: `getByRole` with the name, `getByLabel`, `getByText`. `getByTestId` when there is no better way. CSS paths and `nth` break with the next design.
- Expectations that wait: `await expect(locator).toBeVisible()`. Never `waitForTimeout`; `isVisible()` in an `if` does not wait and lies.
- Every test alone: own data, made through the API, not by clicking. Any order, side by side. Signed-in state saved once per role and reused.
- One journey per test, with `test.step` for its parts. Page objects or fixtures once three tests need the same; they do things, the test expects things.
- Other companies' services are replaced with `page.route`; your own backend is real. One separate small run checks the real test mode.
- Fix time with `page.clock`, language and time zone in the config.

**Config**: `forbidOnly` and retries in the pipeline only; trace on the first retry; `webServer` starts the production build; browsers and one phone by what visitors use; split over machines when it takes over ten minutes.

**A test that sometimes fails** is a bug: in the test, or in the product. Open the trace, repeat with `--repeat-each=20`, find what it does not wait for. Until fixed: out of the way, with a ticket and a date. A higher timeout is no fix.

**Looks**: `toHaveScreenshot` for few stable screens, made in the same container as in the pipeline, moving parts hidden, each new picture looked at by a person.

**Access**: `@axe-core/playwright` on each main screen, and by hand in the test: Tab through it, focus visible, Escape closes, focus returns. A clean scan finds less than half.

**Checking a running page yourself**: console without errors, no failed requests, 360 and 1440 px, empty and error state, back button, double click, slow network.

**Packages**: version and browser image fixed together; test accounts with few rights, their sign-in state never committed; the run has no production key.

**Check**: `npx playwright test` · report read · lint for missing `await` (`no-floating-promises` or the Playwright plugin). Keep reports and traces as artifacts; they can hold data, so set how long.

**Review for**: a missing `await` · fixed waiting · tests that need each other · expecting only that the page loaded · signing in through the form each time · shared accounts that collide · real customers, real mail.
