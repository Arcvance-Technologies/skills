# UI and UX design of a feature

Ask as in `discovery-interview.md`; build as in `proof-of-concept.md` or, in the real app, on sample data. Sources: the feature's goals, the journeys, the core, foundation's limits, and every earlier design. Rules for screens: `${CLAUDE_PLUGIN_ROOT}/skills/arcvance/references/ui-rules.md`.

**The first feature also settles the character**: who it should feel made for, three words it is and three it is not, colour, type, spacing, corners, movement, tone of the words. Show the first real screen in **five** looks that differ in theme, main colour and arrangement, never mood boards; the owner picks one or mixes. Later features follow it.

**How to draw**: Steps 1 and 2 of `${CLAUDE_PLUGIN_ROOT}/skills/arc-design/SKILL.md` with its tool, in `.arcvance/deliver/design` (features as `covers`, requirement ids too). It makes the PDFs and refuses pale text, small targets and sideways scrolling. A project that has a look keeps it.

For each feature, in this order:
1. **Flows**: from the journey to screens. Fewest screens that keep each one about one thing.
2. **Screens**: what each is for, the one main action, what comes first and why. **Each on phone, tablet and computer**, its states too.
3. **States**: empty, loading, error, partly filled, too much, no permission, offline where it matters. The first use is a state too. Write the real words for each.
4. **Behaviour**: what happens on tap, on wait, on undo, on two people at once.
5. **Access**: keyboard path, focus, names for the screen reader, contrast, target size, no meaning by colour alone.
6. **Parts**: use what exists. A new part needs a reason and belongs to the library, not to the screen.

Ask in pictures whenever words would do badly. **The client sees it late, the owner sees it now**: get a yes on each screen before drawing the next.

A wish that changes what the feature does is a requirement, not design: back to `business-goals`.

**Safe**: Hiding a button protects nothing: mark what the server must refuse. An error never tells whether an address is registered. Dangerous actions show what will be lost.

**Record** `ui-ux-design <feature>`: Flows, Screens (each with its file or address and requirement ids), States, Access, Decisions.
**Good when** the developer would not have to invent one word or one state.
