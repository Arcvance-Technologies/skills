# Incident response

Stop the harm first. Understand later. Nothing else runs meanwhile.

1. **How bad?** Two minutes. **1**: data lost or shown to others, money wrong, nobody can work. **2**: an important journey fails for many. **3**: annoying, there is a way around: that is a normal ticket, not a hotfix. Start `incidents/<date>-<name>.md` and note the time of everything from now on.
2. **Tell** the owner now: what people see, since when, what you do next, when you report again. They tell the client.
3. **Stop the harm**, whichever is quickest and safest: back to the last version, switch the feature off, block the one bad thing, a notice. Did it start with a release? Go back first. **Each action on production needs the owner's yes**, said once for "do whatever this list says" if they prefer. Save logs and state before they vanish.
4. Data shown to others or a leaked key: change the key at once, keep the traces, and tell the owner that deadlines by law may run from now.
5. **Fix** on a branch from what is live, not from main. Make it fail with a test, then the smallest change (`/arcvance-skills:arcvance-fix`). A second pair of eyes: security and the changed lines. All tests.
6. **Live** with a small runbook and the owner's yes. Check with the first failing case, then watch for an hour.
7. **Catch up within two days**: into main as well, the full review, QA of the neighbours, a patch version, repair of damaged data (count it, back up first, a dry run).
8. **Afterwards**, without blame: timeline, cause (ask why until the answer is something we can change), why nobody noticed earlier, what would have halved the time. Two or three measures at most, each a ticket with a name.

A message to the client: what happened, who was touched, what we did, what changes. No excuses, no guesses.

**Safe**: Is it an attack? Then keep traces before you clean up, change keys from a clean machine, end sessions, and speak about it outside the system that may be watched.
