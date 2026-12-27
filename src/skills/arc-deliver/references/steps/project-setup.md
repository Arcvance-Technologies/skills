# Project setup

Once per project, in seconds, by the conductor. **No question is asked.** Everything here has a default, and the owner can change each by saying so.

1. **Look first.** Is there code, a git repository, a README, a tracker in use, a `CLAUDE.md`?
2. **Start**: `D init "<short product name>"`. Add only what their words or the folder say: `--client "<name>"` when they build it for somebody named; `--adopt` when working code exists; `--small` for a small job. No client named: it is their own product, and they approve. A client turns up later: `D client "<name>"`.
3. **Keep their words.** Save the message, unchanged, in `.arcvance/deliver/sources/<date>-request.md`, with the files they gave.
4. **The defaults**, in one line to them: "Saved here in `.arcvance/deliver`; tickets as files in this project. Say so if you want Jira or GitHub, or more technical words."

| | Default | Changes when |
|---|---|---|
| Tickets | files in this project | they name a tracker, or the repository clearly uses one |
| Words | plain and short, each technical word explained | they ask for detail |
| Who approves | the owner; with a client, the client at the three approvals | they name somebody |
| A small change | up to 8 hours | they say; `patchHours` in `state.json` |

5. **Later, before the first code**: a short block in `CLAUDE.md` with the product in one sentence, the commands for test, lint and build, where the records are, and that a frozen record is never edited.

Only one thing may stop you: no git identity. Then ask for name and email, and set it. Outside trackers: the official tool (`gh`, `glab`, the vendor's connector), and the owner's yes before the first thing is created there.

**Good when** the owner's second message is already about the product.

**Safe**: `sources/` stays out of git until the owner says otherwise. Trackers are reached with the person's own sign-in, never a shared key.
