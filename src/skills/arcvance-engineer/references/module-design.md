# Design principles and modules

## Single responsibility
**When** two different people ask for changes in the same module.
**Do** split by who asks: how pay is calculated (accounting) and how it is shown (staff). Keep together what the same person changes together.
**Avoid** one class per function; "one thing" taken so literally that a change opens nine files.
**Security** Who may do something changes for other reasons than how it is done: keep access rules in their own place.
**Unless** both parts have changed together for years.
**Proof** the last ten commits: most touch one side only.

## Open-closed extension points
**When** the third variant of something arrives.
**Do** find the point that varies, give it an interface, and let a new case be new code plus one line of registration.
**Avoid** plug-in points for cases nobody has; a base class with hooks everywhere.
**Security** A new case must pass through the same checks by its form, not because its author remembered.
**Unless** the cases are few and closed: a checked `switch` is clearer.
**Proof** the last variant was added without touching the others.

## Safe substitution of types
**When** one type stands in for another: a subclass, a second provider, a fake.
**Do** accept at least as much, promise at least as much, throw nothing new, keep every rule callers rely on, including order, speed class and what happens on repeat.
**Avoid** `NotSupported` in a method; callers that ask which one they have.
**Security** A second version that skips a check or logs a secret breaks the promise, even if every result is right.
**Unless** it really is not the same: then do not share the type.
**Proof** one set of contract tests that every version passes.

## Interface segregation
**When** users of an interface need only part of it, or a fake has twelve empty methods.
**Do** cut by user: `ReadsOrders`, `CancelsOrders`. Let the one who uses it define it.
**Avoid** an interface copied from a class; one method each, by reflex.
**Security** Give a part the right to read only, if it only reads. A narrow interface is also a narrow permission.
**Unless** all users need all of it.
**Proof** each user uses everything it is given; adding a method for one recompiles nobody else.

## Dependency inversion
**When** business rules import a database, mail or payment library.
**Do** let the rule say what it needs in its own words (`Payments.charge`), and let the detail fulfil it. Connect both at the start of the program.
**Avoid** an interface that mirrors the vendor's calls; one for every class.
**Security** The rule "who may" stands in the core; the edge can only ask. Then a new entrance cannot forget it.
**Unless** the detail is as stable as the language itself.
**Proof** the rules' tests run without network or database; the rules' folder has no vendor import.

## Layer dependency rules
**When** you add an import between modules.
**Do** let what changes often depend on what changes rarely. Draw it: the screens and vendors at the edge, the core in the middle, arrows inward. Write the allowed directions down and check them in the pipeline.
**Avoid** the core knowing a screen; a `shared` folder everything depends on and that depends on everything.
**Security** What is outside is not trusted. Arrows inward mean: outside data is checked before it gets in.
**Unless** a small program of a few files.
**Proof** a dependency tool finds no arrow against the rule; break it once to see it go red.

## Circular dependency removal
**When** A needs B and B needs A, also over three corners.
**Do** find what both want and move it to its own place; or turn one direction round with an interface or an event; or see that both are one module and join them.
**Avoid** a lazy import that hides the circle; a dump called `common`.
**Security** In a circle nobody knows which side has checked. Break it, and give the check one home.
**Unless** two types inside one module that belong together, such as parent and child.
**Proof** the check for circles runs in the pipeline; each module can be tested alone.

## Package cohesion
**When** you form a library or folder that others use.
**Do** put together what changes together and is used together. Look from the user: do they need all of it? Version it as one.
**Avoid** folders by technical kind (`models`, `utils`), which spread each feature; dragging in ten packages for one function.
**Security** A package runs with all your rights. Keep those with install scripts or native code few and separate.
**Unless** the framework demands a layout.
**Proof** a feature's change stays in one package; users do not update for things they never use.

## Loose module coupling
**When** a change here breaks something there.
**Do** cross borders with small, plain data and few calls. Look for the hidden ties: a shared table, the same constant twice, an order of calls, the same clock. Make each visible or remove it.
**Avoid** reaching through (`order.customer.address.city`); a flag that steers the inside of another module.
**Security** What one module may know of another includes: no foreign keys, no whole user record if an id is enough.
**Unless** both live and change together: closeness is fine there.
**Proof** list what one side must know of the other: it fits on a card.

## Stable shared modules
**When** many modules depend on one, and it changes often.
**Do** what is depended on by many offers little and general and changes slowly; what holds details has few that depend on it. Separate the two.
**Avoid** a much-used concrete helper that changes weekly; abstract layers nobody uses.
**Security** Sign-in and cryptography belong to the most stable parts: few changes, each with two readers.
**Unless** it is concrete but finished, such as a date library.
**Proof** sort by number of users: the top changes least.

## Change isolation
**When** one small wish opens many files.
**Do** find the decision that is spread out and give it one home. Mark which changes you want to be local.
**Avoid** merging things that only look alike; a "central" file every feature must edit.
**Security** If a new permission touches twenty files, one will be forgotten. Make it one place.
**Unless** the spread is generated or checked by the compiler.
**Proof** take the last three wishes and count the files: fewer each time.

## Leaky abstraction cleanup
**When** a shared function has flags for each caller, or people work around it.
**Do** put its code back into the callers, delete there what each does not need, then see what is really shared. Wait for three real uses before you abstract.
**Avoid** one more parameter; keeping it because it was much work.
**Security** A shared function with "is admin" flags is a hole in waiting. Pull it apart.
**Unless** other companies depend on it: a new one beside it, and an end date.
**Proof** fewer parameters and branches; each caller reads straight through.
