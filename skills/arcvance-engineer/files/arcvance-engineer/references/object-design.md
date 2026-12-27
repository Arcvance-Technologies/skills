# Object-oriented design

## Behaviour next to its data
**When** you wonder where a method belongs.
**Do** put it where the data and the rule live: the order knows its total. Coordination of several goes into a named use case. Say it as a sentence: "An order can tell its total."
**Avoid** service classes that pull all data out and decide; an object that must know the whole world.
**Security** The object that owns the data also knows who may see it, or names who decides. Not every caller again.
**Unless** it would tie a core object to a database or a screen.
**Proof** few getters are called from outside; the rule exists once.

## Object role definition
**When** you cannot say what an object is responsible for.
**Do** write a card: name, what it knows, what it does, whom it asks. More than three or four lines: split. Two cards alike: join.
**Avoid** `Helper`, `Manager`, `Processor`; objects with one method and no state where a function would do.
**Security** One part decides about access and nothing else. Mixed with sending mail, it cannot be checked.
**Unless** a thin entry point that only passes on.
**Proof** act a case out with the cards: nobody does somebody else's job.

## Protected object state
**When** callers can bring an object into a wrong state.
**Do** no setters for things with rules; offer the action (`cancel(reason)`) that keeps the rule. Check in the constructor. Hand out copies or read-only views.
**Avoid** fields made private with public getters and setters for all; a public list anyone can add to.
**Security** A role or owner field has no public setter. The change is an action that checks and is logged.
**Unless** plain data for transport.
**Proof** try to make a wrong object from outside: not possible.

## Variation points
**When** the same place changes again and again for the same kind of reason.
**Do** name what varies (price rule, file format), put it behind one small interface, leave the rest alone.
**Avoid** wrapping what has never varied; so many small parts that nobody sees the whole.
**Security** Checks that vary by country or customer go into the box; that a check happens stays outside.
**Unless** a value in a table is enough: use data.
**Proof** the next variation is a new part and no edit.

## Interface-based dependencies
**When** a caller names a concrete class that could be another one.
**Do** use the smallest type that offers what is needed. Create the concrete one at the edge.
**Avoid** `IFoo` for every `Foo`; asking for the class and casting.
**Security** The replacement must be named in trusted settings, never chosen by text from a request.
**Unless** there is one version and no border: the class is its own abstraction.
**Proof** a second version works with no change to callers.

## Composition over inheritance
**When** you inherit to reuse code.
**Do** hold a part and call it. Small parts, joined at creation, can be changed one at a time.
**Avoid** trees deeper than two; a base class with `protected` fields that everyone twists.
**Security** Put log and permission around it as own parts, in a fixed order: permission outermost.
**Unless** the framework wants inheritance, or it is a true "is a" with a stable parent.
**Proof** a new mixture needs no new class for each pair.

## Correct use of inheritance
**When** you write `extends`.
**Do** check that every promise of the parent holds in the child, for every caller, always. The parent is made for it: documented, small, or closed. Otherwise final.
**Avoid** a square that is a rectangle until someone sets the width; overriding a method into doing nothing.
**Security** A child class can switch off a parent's check. Close the methods that protect.
**Unless** sealed families in a closed module: useful with checked matching.
**Proof** run the parent's tests on the child.

## Polymorphic dispatch
**When** the same `switch` over a kind stands in several places.
**Do** give each kind its own implementation, chosen once at the entrance.
**Avoid** polymorphism for one `if`; a kind that must know all others.
**Security** Each new kind must answer "who may use this?", or it does not compile.
**Unless** operations are added often and kinds never: then keep the kinds as data and let the compiler check completeness.
**Proof** a new kind is one new file; a search for the old `switch` finds nothing.

## Limited object knowledge
**When** an object needs many others to do a small thing.
**Do** talk to direct neighbours only. Ask for the result, not for the way to it. Join partners that always come together. Tell with an event when you need no answer.
**Avoid** chains of dots; a mediator that knows everything.
**Security** Who passes on a whole object passes on its secrets. Pass the id and the two fields.
**Unless** walking through plain data.
**Proof** the constructor has at most four or five partners; a test does not build half the system.

## Workflow coordinators
**When** a class both decides who does what in which order and does it.
**Do** one coordinates in the words of the use case; the others each do their part and do not know each other. Agree on the messages first.
**Avoid** a coordinator with rules inside; parts that call back to the coordinator in secret.
**Security** The coordinator checks permission before the first step, not after the third.
**Unless** two steps: just write them.
**Proof** the order changes with no part changing; a part changes and the order does not.

## Swappable implementations
**When** something will be exchanged: a supplier, an algorithm, an old module.
**Do** write down what is expected (also errors, speed, order) as contract tests. One door in. Create it in one place. Try the replacement beside the old one on real input and compare.
**Avoid** a replaceable thing with one leaking type; making everything replaceable.
**Security** Compare refusals as well: the new part must say no in all cases in which the old one did.
**Unless** throwing it away and writing anew takes a day.
**Proof** the contract tests pass for a second, simple version.
