# Technology choice

Early, because it decides what design can promise. Only four choices; database, hosting and the rest belong to `system-architecture.md`.

1. **What is given.** Systems the client must keep, who looks after the product after launch, what the team knows well. Ask before recommending.
2. **The stack family** for each platform: language, framework, kind of backend. Prefer the one the team has shipped with. Something new needs a reason the client would pay for.
3. **The component library** for the screens: maintained, accessible, themeable, covers the difficult parts this product needs (tables, dates, uploads).
4. **How design is shown**:
   - **In the real app** (usual): design sessions build the real screens on sample data; the backend is connected later. Nothing is drawn twice.
   - **In a separate preview**: a throwaway click-through. Choose it when somebody else builds the product, the stack cannot run in a browser, or the existing app cannot run on sample data.
5. **The API style**, only for the first way: what follows naturally from the stack, with a written contract both sides build against.

For every choice say **what it cannot do for this project**, before it is chosen, with the page and date you read. A limit that breaks a requirement is never accepted quietly: the choice changes, or the owner changes the requirement.

Existing code answers most of this. Confirm it; replacing it is its own decision, with the cost of moving.

**Safe**: Choose only what still gets security fixes for as long as the client will use it; note the end date. Check who maintains it and what it brings along.

**Record** `technology-choice project`: Choices (with what was turned down and why), Limits.
