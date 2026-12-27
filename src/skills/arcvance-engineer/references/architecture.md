# Architecture

## Lifecycle-aware architecture
**When** you set the shape of a system.
**Do** plan for building, testing, deploying, running at night, changing in year three, and switching off. Ask who does each and how often. The dearest one shapes it: usually change.
**Avoid** a diagram that only shows the finished state; tuning for load you do not have.
**Security** Plan for the stages attackers like: how a hole is patched in a day, how old data and old servers disappear.
**Unless** it lives for a few weeks.
**Proof** for each stage, a sentence about how the design helps, and what it costs.

## Business logic isolation
**When** business rules sit among HTTP, SQL and vendor calls.
**Do** ask of each line: would it be true with pen and paper? Then it is a rule and goes to the middle. The rest serves it from outside. Data crosses in the form the middle likes.
**Avoid** five layers that pass the same object on; a "domain" folder full of database annotations.
**Security** Who may do what is a business rule: in the core, tested without a web server.
**Unless** it only stores and shows: a thin app needs no core.
**Proof** the rules run in a test in milliseconds, without anything started.

## System boundary mapping
**When** two parts change for different reasons, at a different pace, or by different people.
**Do** draw the line there, decide who may know whom, define what crosses. Full border (own unit), half (interface in the same unit), or only a marked place: choose what the need pays for.
**Avoid** borders by technical layer only; paying for a full one everywhere; none, "for now".
**Security** Every border is a place to distrust: who is calling, is it allowed, is it well formed? Draw where trust changes.
**Unless** you are not sure: a marked place, and watch it.
**Proof** the import check keeps it; the last changes seldom crossed it.

## Module and service decomposition
**When** you decide what becomes a module or service.
**Do** look at history: what changes together? At language: where does "customer" change its meaning? At data: who alone may write it? Cut where the least traffic is.
**Avoid** one service per table; cuts along the team chart of this month.
**Security** Keep the most sensitive data (payment, health, passwords) in the smallest part, with the fewest readers.
**Unless** law, load or security demands its own unit.
**Proof** a usual feature touches one module; the number of calls across is low.

## Domain-based folder structure
**When** the top folders say `controllers`, `models`, `services`.
**Do** the top level names the business: `booking`, `payments`, `reminders`; technology one level below.
**Avoid** renaming only; every feature with its own habits inside; fighting the framework's fixed places.
**Security** A folder for `access` that one finds at once is worth more than checks spread everywhere.
**Unless** very small.
**Proof** a stranger reads the folder list and says what the product does.

## Framework independence
**When** its types appear in your rules, or an upgrade frightens you.
**Do** keep it at the edge: handlers translate, then call your code. Use its strengths there fully. Know what leaving would cost.
**Avoid** your own framework around the framework; inheriting its base classes in the core.
**Security** Use the framework's own protection (forms, sessions, escaping) before your own, and follow its security notices.
**Unless** the app is mostly the framework's own job, such as an admin tool.
**Proof** search the core for its imports: none. An upgrade changes the edge only.

## Persistence isolation
**When** rules speak in tables, or screens in rows.
**Do** the core asks for what it needs ("free slots on Friday"); one place turns that into good SQL. Use the real strengths of your database there: constraints, transactions, indexes.
**Avoid** a general repository that can do everything and nothing well; pretending you will change it next week; rules hidden in triggers.
**Security** An account per part, with only its tables. Rules for separating customers also in the database, as a second wall.
**Unless** reports: write them straight against the data.
**Proof** the schema can change with no rule touched; the constraints still hold if the code is wrong.

## Team autonomy
**When** several people or teams work on one system.
**Do** each part has one owner, a published contract, its own tests, and a stand-in for others. Changes to the contract: add first, remove later.
**Avoid** a shared module everyone must edit; a meeting for each change; contracts by word of mouth.
**Security** Agree who patches shared parts and how fast. A hole with no owner stays open.
**Unless** three people at one table.
**Proof** count last month's changes that waited for another team.

## Independent releases
**When** releases are big, rare and feared, or must happen in a fixed order.
**Do** every change works with the version before and after on the other side. Contract tests in the pipeline. Unfinished work behind a switch. Each part shows its version.
**Avoid** "deploy these four together"; a shared table that ties the parts; services that can only be tested all at once.
**Security** Being able to ship one part in an hour is your defence when a hole becomes known. Services prove who they are to each other.
**Unless** one unit is enough: then deploy that often.
**Proof** deploy one part on a normal afternoon, and take it back.

## Architecture testability
**When** a rule can only be checked by starting everything.
**Do** put decisions where they can be called directly, waiting and outside things behind narrow doors. Set a time: all rules in seconds. Add tests for the architecture itself: directions, size, start time.
**Avoid** doors only tests use; stand-ins for your own core.
**Security** Make "every route refuses strangers" an architecture test that lists the routes by itself.
**Unless** the value lies in the joining: test that for real.
**Proof** a new developer has the first green run in ten minutes; most bugs can be shown without a browser.

## Modular monolith first
**When** someone says microservices, queue or second database.
**Do** first good modules in one program, one deployment, one database. Split off a part when it has its own load, its own safety need, or its own team, and that hurts today. Count the price: network, versions, tracing, night duty, data that no longer agree.
**Avoid** splitting to force order, it becomes spread disorder; services that call each other in a row.
**Security** Every split adds keys, network and doors to guard. One system has one front door.
**Unless** a hard need from the start: other hardware, isolation, law.
**Proof** the reason is a number or a name, not a wish; the module was cleanly cut before it was moved.
