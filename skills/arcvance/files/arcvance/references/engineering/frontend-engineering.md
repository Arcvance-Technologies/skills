# Frontend engineering

## Component boundaries
**When** a component grows, or the same part appears a third time.
**Do** one job each; those that fetch and decide apart from those that show. Pass children instead of ten switches. Names from the business, not from the look.
**Avoid** `Card` with fourteen boolean options; splitting by number of lines.
**Security** What a component receives in the browser is public: never hand over the whole record and show half.
**Unless** used once and easy to read.
**Proof** it can be shown alone with sample data.

## State ownership
**When** two places show different truths.
**Do** ask for each piece: does the server own it (a query cache), the address (filters, page, tab), the form, or this component? Keep it as low as possible, calculate what can be calculated.
**Avoid** copying server data into a global store; an effect that keeps two states equal.
**Security** Clear everything at sign-out: the next person on this computer must see nothing.
**Unless** a value the whole app needs, such as language.
**Proof** reload and the back button give the same screen.

## Data fetching and freshness
**When** a screen needs data from outside.
**Do** design loading, empty, error, old and no permission. Start requests together, not one after another; cancel those nobody needs; ignore an old answer that arrives late.
**Avoid** a full-page spinner for each small thing; fetching in a chain of nested components.
**Security** The server decides what comes back; a filter in the browser protects nothing.
**Unless** the page can be made on the server: then do that.
**Proof** slow line, no line, double click: the screen stays right.

## Forms and validation
**When** people type.
**Do** labels that stay, the right keyboard and `autocomplete`, a check on leaving the field, the message beside it saying how to fix it. Keep what was typed after an error. Same rules on the server, from one schema where possible.
**Avoid** a disabled button without a reason; clearing the form; blocking paste.
**Security** Browser checks are for comfort, server checks for safety. Never send a field the user may not set.
**Unless** never.
**Proof** fill it in with the keyboard only, wrongly, on a phone.

## Responsive layout
**When** it is seen on more than one width.
**Do** phone, tablet and computer each designed: one column, two, then the full width. Let content decide the breaks; container queries for parts that live in different places; units that grow with the text size.
**Avoid** a stretched phone on a tablet; hiding functions on small screens; fixed heights around text.
**Security** Two versions of a menu must follow the same permissions.
**Unless** a device with one fixed screen.
**Proof** 320, 390, 820 and 1280 pixels, text at 200%, the longest language.

## Accessible components
**When** you build anything people operate.
**Do** the real element first (`button`, `a`, `dialog`, `label`); then keyboard, visible focus, a name, a state. After a dialog closes, focus returns. Tell changes to a screen reader.
**Avoid** a clickable `div`; ARIA to mend wrong HTML; colour as the only sign.
**Security** A time limit on a session warns first and lets people extend it.
**Unless** purely decorative: then hide it from screen readers.
**Proof** the automatic check, then the main journey with keyboard only and once with a screen reader.

## Design tokens and consistency
**When** the third shade of the same blue appears.
**Do** colours, sizes, spacing and corners as named variables by purpose (`primary`, `danger`), light and dark from the same names; one library of parts.
**Avoid** `blue-2`; values typed into a component; a second library beside the first.
**Security** Themes that customers can set: check the values, or a colour field becomes a place for code.
**Unless** a page that lives a week.
**Proof** change the main colour in one place, and look at every screen.

## Rendering strategy
**When** you choose where the page is made.
**Do** per page: fixed at build for what is the same for all; on the server for what is personal or must be found; in the browser for what reacts at once. Send JavaScript only for the parts that move.
**Avoid** one way for the whole site by habit; a blank page until the script has run.
**Security** A page made for one user must never land in a shared cache. Data built into the page is readable by all who get it.
**Unless** an internal tool: the simplest way the team knows.
**Proof** the page shows its content without JavaScript where search engines matter.

## Frontend error handling
**When** something breaks at the user's end.
**Do** a boundary around each large part, a way on (try again, go back, contact), a report with version and steps. Old tabs after a deploy: load the new version kindly.
**Avoid** a white page; "Something went wrong" and nothing else; swallowing it.
**Security** Reports without typed text, tokens or full addresses.
**Unless** never.
**Proof** break a part on purpose: the rest works, and you got the report.

## Translation and local formats
**When** a second language or country is likely.
**Do** texts outside the code as whole sentences with places for values; plural rules, dates, numbers and money through the platform (`Intl`); room for words that are 40% longer; `dir="rtl"` tried early.
**Avoid** gluing sentences together; flags for languages; text in pictures.
**Security** Translations are input too: escape them, and accept no HTML from them.
**Unless** surely one language for ever: still format dates and money properly.
**Proof** an invented long language shows every forgotten text and every cut-off word.
