# Product structure: what most features depend on

Runs when `business-goals` named a core. A wrong structure here is paid for in every feature, so it is tested before anything is written on top of it. Talk about things and rules, never tables or keys: "a question belongs to exactly one topic".

1. **Collect real cases**, at least ten: from the client's own spreadsheets, price lists, forms and stories. Take the odd ones first: the exception, the correction, the merge, the thing that changed halfway, the biggest one. Made-up cases prove only what you already thought.
2. **Draft two or three structures that truly differ**: not the same one with other names. Each in six lines: what the things are, how they belong together, what is fixed, what may vary, who may change it.
3. **Run every case through every structure.** A table: case by structure, with *fits*, *bends* (how), *breaks* (why). Let the breaks speak.
4. **Recommend one**, with what it gives up. The owner chooses.
5. **Attack the choice.** A fresh agent gets the structure and the cases, not your reasons, and tries to break it: ten times the size, two people at once, a correction a year later, a rule that changes on 1 January while old records must keep the old one, a second branch, the report the boss will ask for. Each hit: change the structure, or accept it in writing.
6. **What it means for features**: rules each one must follow, in single lines.

**Safe**: Say for each thing who owns it and who may see it. If two customers share one structure, show what keeps them apart, and make one case try to cross it.

**Record** `product-structure project`: Structure, Cases, Rejected, What it means.

**When a later requirement does not fit**: it is a new case. Run it through again before bending the feature. If the structure must change, `D reopen product-structure project "<case>"`.
