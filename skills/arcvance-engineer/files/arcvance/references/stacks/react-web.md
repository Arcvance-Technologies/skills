# React and Next.js

Find the installed version first: caching, `params` and request interception changed between major versions of Next.js. Read its docs, often shipped in `node_modules/next/dist/docs`.

**Write**
- Server components by default. `'use client'` as far down as possible, only for state, effects and browser things. Only plain data crosses the border: a whole user object passed down is published.
- Fetch on the server, beside its use, in parallel. A chain of awaits is a slow page. Stream the slow part behind `Suspense` with a skeleton of the same size.
- **State lives in one place**: in the address if it should survive a reload or be shared (filter, tab, page); in the server cache if it comes from there; in the component if nobody else cares; global last.
- What can be calculated is not stored. An effect is for something outside React; not for calculating, not for answering a click.
- Keys are ids, not positions. Reset a component with a new key, not with an effect.
- Forms: a real `<form>`, labels, the error at the field and read aloud, what was typed stays after an error, the button locked while sending. Works before JavaScript where the framework allows.
- **Every server action is a public address.** Check sign-in, permission and input inside each one.
- Say for each piece of data how old it may be, and what makes it new after a change.
- Real elements: `button`, `a`, `dialog`. Focus goes into a dialog and back. Images with size and `alt`. Respect `prefers-reduced-motion`.

**Test** what a person sees: find by role and name, act, expect text. The network is replaced at its edge. Full journeys belong in Playwright.

**Safe**: no key in a `NEXT_PUBLIC_` name; `server-only` on modules with secrets; no `dangerouslySetInnerHTML` without a cleaner; check redirect targets; never rely on the proxy or middleware alone for permission.

**Packages**: every client package runs in your customer's browser with their session. Few, locked, and a Content-Security-Policy that names who may run.

**Check**: types · lint with the hooks and accessibility rules · tests · production build, its warnings read · the page in a browser with the console open, at 360 px, by keyboard.

**Review for**: an effect that copies props into state · an effect without clean-up or with an old value · a client component at the top of a page · layout jumps · a missing empty, error or loading state · a list of thousands drawn whole · `useMemo` with no measurement · text that differs between server and browser (dates, chance).
