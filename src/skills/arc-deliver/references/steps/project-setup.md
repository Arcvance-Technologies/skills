# Project setup

Once per project, about five minutes. Run by the conductor, not an agent.

1. **Look first.** Is there code, a git repository, a README, a tracker in use, a `CLAUDE.md`? Report what you found in three lines, so nobody is asked what a file already says.
2. **Ask**, in one round: the client's name; where tickets live (files here, GitHub, GitLab, Jira, Linear); who may approve on our side; how many hours a small change may take before it needs its own plan (8 is usual).
3. **Start**: `D init "<project>" --client "<name>"`, with `--adopt` when working code exists and `--small` for a small job (say what it leaves out: `D steps` shows the rest). Another patch limit: set `patchHours` in `state.json`.
4. **Write a short block in `CLAUDE.md`** (create it if missing; show it first): what the product is in one sentence, the commands for test, lint and build, where the records are (`.arcvance/deliver/`), and that a frozen record is never edited: a change is a new record.
5. **Keep it in git.** `.arcvance/deliver/` is committed, so the team shares one truth. `sources/` holds the client's files and is ignored by git from the start; take that line out of its `.gitignore` only when the owner says so.

Outside trackers: use the official tool (`gh`, `glab`, the vendor's connector). Creating or changing anything there needs the owner's yes, once, for this project.

**Good when** a teammate can open the project, run `/arcvance-skills:arcvance` and see the same next step.

**Safe**: `sources/` is kept out of git until the owner says otherwise. Trackers are reached with the person's own sign-in, never a shared key.
