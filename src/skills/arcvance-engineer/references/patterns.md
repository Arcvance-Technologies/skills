# Design patterns

## Pattern need analysis
**When** the same kind of trouble comes back: new variants, many states, awkward creation.
**Do** describe it without a pattern's name: what varies, what must stay, who should not know whom. Then look whether a known shape answers exactly this.
**Avoid** "here we could use a Visitor"; looking for patterns in calm code.
**Security** Ask also what must never vary: that it is checked, that it is logged.
**Unless** the language solves it: a function, an enum, a closure.
**Proof** your one-sentence description would be true with the pattern deleted.

## Pattern selection
**When** two or three patterns seem to fit.
**Do** compare what each makes easy and what it makes worse: Strategy or State? Decorator or Proxy? Write the next likely change with each. Always compare with plain code.
**Avoid** choosing by likeness of the diagram; by what you read last.
**Security** Every extra layer is a place where a check may be skipped. Know which layer is responsible.
**Unless** the codebase already does it one way: stay with it.
**Proof** you name one cost you accept.

## Strategy pattern
**When** the same job is done in several ways, chosen by customer, setting or size.
**Do** one small interface, one part per way, chosen at one place. Often a function in a map is enough. Template Method only with a truly fixed frame.
**Avoid** one that needs different inputs from the others; choosing again in the middle.
**Security** Choose the way from a fixed list. A class or function name taken from input is an open door.
**Unless** two ways that will stay two.
**Proof** each way is tested alone; a new one needs no change in the caller.

## State pattern
**When** `if (status === ...)` stands in every method.
**Do** draw states and allowed moves first. Then a transition table, or one object or type per state that offers only what is allowed there. One place changes the state and notes it.
**Avoid** several flags that make forbidden mixtures possible; jumps from anywhere to anywhere.
**Security** A forbidden move is refused on the server. An order must not become "paid" because the browser says so.
**Unless** two states and one question.
**Proof** each move and each forbidden move has a test; the drawing equals the code.

## Factory and Builder patterns
**When** callers know which class, which order and which settings.
**Do** a named creation function first (`Invoice.draftFor(order)`). A factory if the kind is chosen at run time. A builder for many optional parts, that checks at the end. A family of matching parts: abstract factory.
**Avoid** a factory that only calls `new`; a builder that gives half-finished objects; a hidden singleton.
**Security** Creating is the moment for safe defaults: closed, short-lived, least rights. Loosening must be visible in the call.
**Unless** the constructor is simple.
**Proof** no caller can make a wrong one; kinds are named in one place.

## Adapter and Facade patterns
**When** another system speaks a different language, or offers far too much.
**Do** translate at one place into your words, your errors and your units. A facade gives the few operations you need of a big thing.
**Avoid** the vendor's types behind the adapter; rules inside it; an adapter for your own code that you could just change.
**Security** The adapter checks certificates, signatures and sizes of what comes in, and keeps the vendor's key to itself.
**Unless** a stable standard that everybody knows.
**Proof** search for the vendor's name: found in one folder. A recorded real answer tests the translation.

## Decorator and Composite patterns
**When** log, cache, limit or retry should be added in any mixture; or one and many should be treated alike.
**Do** same interface outside and inside, one addition each. Write down the order: cache outside retry is not the same as the other way. A tree: leaves and groups answer the same question.
**Avoid** ten shells nobody can see through; a shell that changes the meaning.
**Security** A cache around a permission check must have the user in its key, or it serves one person's data to all.
**Unless** it is always needed: put it in.
**Proof** the contract tests pass with and without each shell.

## Proxy pattern
**When** access should be late, checked, counted or remote.
**Do** same interface, and be honest where it is not the same: a remote call can fail and is slow, so let the type show that.
**Avoid** hiding a network behind a property; permission checks only in the proxy, when there is another way in.
**Security** A proxy that guards must be the only way in. Test the direct way: it must be closed.
**Unless** the caller should know: then an explicit call.
**Proof** test the refused, the slow and the failed case.

## Observer pattern
**When** several others care that something happened, and it must not depend on them.
**Do** name a fact in the past, `BookingCancelled`, with what listeners need. Decide: at once or later, what if a listener fails, what order, twice possible? Listeners take themselves off.
**Avoid** an event as a hidden command that must succeed; chains nobody can follow; memory held by dead listeners.
**Security** An event goes to all who listen: put in an id rather than personal data. Check who may subscribe.
**Unless** exactly one must do it now: call it.
**Proof** a failing listener does not harm the publisher; one search lists all who listen.

## Command and middleware patterns
**When** sign-in, limits, logs and errors are repeated in each handler; or actions must be queued, undone or recorded.
**Do** common things in one ordered chain; each link either passes on or answers. An action as an object, with what it needs, when it must live longer than the call.
**Avoid** business rules in the chain; an order that matters and is written nowhere; a command class per button.
**Security** Put sign-in, limits and size checks before anything that parses or costs. A new route is closed until opened.
**Unless** the framework has it: use that.
**Proof** a new route is protected without anyone remembering it; test the order.

## Bridge pattern
**When** classes multiply: PDF invoice, HTML invoice, PDF report, HTML report.
**Do** split the two directions, what is said and how it is put out, and join them by holding one in the other.
**Avoid** it with one direction that varies; an interface that fits only one of the sides.
**Security** Cleaning for the output (page, mail, file name) belongs to the output side, not to the content.
**Unless** three classes in all.
**Proof** a new one on either side is one class, not a row.

## Combining patterns
**When** a design holds three or more patterns, or an object plays roles in several.
**Do** start from the main force, add the next only for a force that is left. Tell the design as a story of forces. Take one out in your mind: what hurts?
**Avoid** names such as `AbstractStrategyFactoryProxy`; pattern names in every class.
**Security** Follow one refused request through all patterns: does the refusal survive each?
**Unless** the framework brings them along.
**Proof** each pattern has its own reason; a newcomer finds the working line in three jumps.
