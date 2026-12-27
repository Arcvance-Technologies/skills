# Account setup: steps only a person can do

Accounts, contracts, DNS, keys in the pipeline, sign-in apps, app store pages, the move of accounts into the client's name. Make it impossible to do wrong.

1. **List the steps** from tech, compliance or the runbook: who (with which rights), where, what it costs, how long the other side takes. What takes days starts today.
2. **Read each vendor's page now**. Menus move. Give the link to the exact page and the words on the button.
3. **Write `wizards/<name>.sh`**, plain bash, run by the person in their own terminal:
   - one step at a time: why, what to do, then Enter
   - asks for names and ids, checks their form at once
   - **a secret goes straight to where it belongs**: read without showing it and piped into the official tool (`gh secret set NAME`), never into an argument, a file, a log or this chat
   - after each step it **checks** with the official tool or a request that it worked; what cannot be checked is asked
   - safe to run twice: done steps are seen and skipped
   - before money, publishing or deleting: says it in one line, and waits for the word typed out
4. `bash -n`, then a dry run with everything stubbed. You never run it for real yourself.
5. Hand over: the command, how long, what to have ready.

It leaves `provisioning.md`: what exists, in whose name, where the key is kept (not the key), what it costs, when it ends, how to cancel. In the client's name from the start wherever possible: moving later is harder.

**Safe**: Second factor on for every account; at least two owners; rights as small as they can be; no shared sign-in. Codes for recovery go where the client keeps such things.
