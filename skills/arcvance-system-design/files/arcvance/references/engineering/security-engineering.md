# Security engineering

## Threat modelling
**When** a new feature touches money, personal data, files, or a new outside party.
**Do** draw the data flow on one page; at each border ask who could pretend, change, read, deny, overload or gain rights. Take the five likeliest with the worst harm, and give each a guard and a test.
**Avoid** a list of forty theoretical cases; doing it after the build.
**Security** Include people inside: support, a former colleague, a stolen laptop.
**Unless** a change of words or colours.
**Proof** each of the five has a failing attack in the tests.

## Authentication
**When** people sign in.
**Do** use a maintained library or service. Passkeys or a second factor for admins at least; long passwords allowed and checked against leaked ones; a slow hash (Argon2id, scrypt, bcrypt). A new session after sign-in; "sign out everywhere".
**Avoid** your own cryptography; forced changes each month; security questions.
**Security** The weakest way in counts: reset, invitation and support calls are doors too.
**Unless** the company's own sign-in exists: use it.
**Proof** tests for guessing, an old session, a used reset link, a second factor left out.

## Authorisation and least privilege
**When** not everybody may do everything.
**Do** deny by default; check on the server, at each operation, for this person **and this record**. One place with the rules, a table of roles and actions, tested line by line.
**Avoid** hiding the button as protection; `isAdmin` spread through the code; trusting an id or role from the request.
**Security** Broken access is among the most common serious holes on the web: try each address with somebody else's id.
**Unless** truly public.
**Proof** a test calls every operation as each role and as nobody.

## Secret management
**When** there is a key, password or certificate.
**Do** in the platform's secret store, one per environment and purpose, with few rights and an owner. Better none: short-lived identities of the platform. Scan commits before they leave.
**Avoid** in the repository, in a ticket, in the front end, in logs; the same key for test and production.
**Security** Leaked means change it, at once: deleting the commit does not help.
**Unless** never.
**Proof** you changed one in production without a stop, and it took less than an hour.

## Injection prevention
**When** outside text reaches a database, shell, page, template, path or model.
**Do** keep data and command apart: parameters, argument lists, automatic escaping, a fixed list of allowed values. Check the resolved path stays in its folder.
**Avoid** cleaning with your own regular expression; `innerHTML`, `eval`, a shell with a joined string.
**Security** Text a language model reads can give it orders too: its tools get only the rights of the user, and dangerous actions need a person.
**Unless** never: "only admins type here" is how it starts.
**Proof** tests with quotes, `../`, `<script>` and a hostile file name.

## Data protection and encryption
**When** you store something about people.
**Do** collect less, keep shorter, and know where each copy lies. TLS everywhere, disks encrypted, very sensitive fields encrypted by the application with keys kept elsewhere. Deletion that reaches backups in a known time.
**Avoid** "encrypted" when the same server holds the key; real customers in test systems.
**Security** Who can read it in plain text? Write the names down: that list is the real protection.
**Unless** it is public information.
**Proof** delete one person and look for them everywhere.

## Dependency and supply chain security
**When** you build with other people's code.
**Do** lock versions, install exactly the lock file, check for known holes at each build, update weekly in small steps. Pipeline actions pinned to a commit, with the fewest rights.
**Avoid** a package for five lines; installing on the day of a release that nobody has looked at; names one letter off.
**Security** The build machine holds the keys to production: guard it like production.
**Unless** no dependencies, which is often possible.
**Proof** a list of all parts per release, and how long the last urgent update took.

## Browser and HTTP protections
**When** people use it in a browser.
**Do** HTTPS only with HSTS; cookies `Secure`, `HttpOnly`, `SameSite`; a content security policy without inline scripts; `nosniff`; framing off; cross-origin access for named sites only.
**Avoid** `*` together with sign-in; echoing any origin back; tokens in `localStorage`.
**Security** These catch what slips through: they do not replace escaping and access checks.
**Unless** a service without a browser: fewer apply.
**Proof** a header check in the build; a foreign page cannot act for a signed-in user.

## Audit logging and detection
**When** somebody will ask "who did that?".
**Do** record sign-ins, refused access, changes of rights, exports, deletions, admin actions: who, what, on which record, when, from where. Kept apart, append only. Alarms on a few that matter.
**Avoid** everything into one log that nobody reads; an alarm a day that is ignored.
**Security** No passwords, tokens or whole records in logs. Clean line breaks, so nobody can forge a line.
**Unless** never for admin actions.
**Proof** replay last month's strangest case from the log alone.

## Vulnerability response
**When** a hole is found, by you or by a stranger.
**Do** an address to report to (`security.txt`), one owner, a rating by real harm here, a fix with a test, a look for the same mistake elsewhere, honest news to those affected. Know the reporting deadlines of your law before you need them.
**Avoid** threatening the finder; a quiet fix when data was read.
**Security** First stop the loss, then keep the evidence, then clean: a wiped server tells nothing.
**Unless** never.
**Proof** practise once a year: from the message to the fix, with times.
