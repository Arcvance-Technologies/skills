# UI and UX review

Before the client sees it: do the designs of this release fit together, and do they do what was promised? Run by a fresh agent that drew none of it. It changes nothing.

Check, each with its place:
1. **Promises**: every requirement id has a screen or a stated reason for none. Every screen has a requirement.
2. **Journeys**: walk each from first tap to end across features. Dead ends, a screen reached with no way back, information asked twice.
3. **One language**: same thing, same word, same place, same part. Two ways to delete is a finding.
4. **States**: the empty, error, slow and no-permission case of every screen. Open them; a list is no proof.
5. **Everyone**: keyboard, focus, contrast measured, text at 200%, a 360 px phone, a tablet both ways up, a computer, long names, the other languages.
6. **Core and limits**: nothing breaks a core rule, or needs something foundation said it cannot do.
7. **Built screens**, when they are in the real app: they are what the record says.

Findings, worst first: **blocks** (a person cannot finish, or a promise is missing), **confuses**, **untidy**. Each with where, what happens, for whom, and which step settles it. Two records that disagree are quoted, and the owner rules.

**Safe**: Look for personal data in web addresses, in pictures, in shared links and in what stays on a shared computer after signing out.

**Record** `ui-ux-review <release>`: Checked (also what you could not check), Findings, Verdict, with one line `Verdict: pass` or `Verdict: fix`. Any **blocks** means fix. After fixing, `D reopen ui-ux-design <feature> "<finding>"`, then audit again only what changed.
