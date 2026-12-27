# App setup

Before the first design session, so screens grow in the thing that ships. When foundation chose a separate preview: waive this until the first build, and lay it down there.

1. **Show the plan first**: what will be created, with which official generator and version (read today), what it costs. Wait for the yes.
2. **Lay down**: the app from the framework's own starter; the component library with colours, type and spacing as tokens; strict types, lint, format, one test runner; one command each to run, test and build; pinned versions and the lockfile.
3. **The contract**: one file that describes the API, a client made from it, and sample data that follows it. Screens call the client only, so connecting the real backend later changes no screen.
4. **Sample mode**: runs without any backend, with one demo person per role, and switches for *empty*, *slow*, *error* and *a lot*. Impossible to switch on in production: prove it with a test.
5. **Checks on every push**: types, lint, tests, build, and a search for keys.
6. **A preview address** for the client: needs the owner's yes and their account. Not indexed by search engines, no real data.

**An existing app**: add only what is missing, one small commit each, tests green in between.

**Safe**: Secure from the first commit: `.env` ignored, a check for keys on every push, security headers, locked packages, everything closed unless opened. Demo sign-in cannot exist in a production build.

**Record** `app-setup project`: What runs (commands and addresses), Checks (each with its real output).

**Good when** a fresh clone runs with one command, and a deliberately broken test turns the check red. Try both.
