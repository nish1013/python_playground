# Python, step by step — for TypeScript developers

A runnable guide to Python for people who already write TypeScript. Read it
straight down: every step is one idea, a few lines of code, and a button. Edit
the code, run it, see what changes.

**Python runs in your browser.** There is no backend and nothing is uploaded.

## Why

Most Python tutorials assume you are new to programming. If you already write
TypeScript you do not need to be told what a variable is — you need to know
that an empty list is falsy, that the ternary reads inside out, that type hints
are not checked, and that `.replace()` replaces every match rather than the
first. This guide covers the differences, in the order you meet them.

84 steps across 11 parts:

| Part | Covers |
| --- | --- |
| 1 · First steps | print, comments, variables, f-strings, numbers, strings |
| 2 · Making decisions | indentation, `elif`, the reversed ternary, **empty list is falsy** |
| 3 · Lists | indexing, slicing, comprehensions, `sorted`, **`.sort()` returns None** |
| 4 · Loops in depth | `while`, `for…else`, **loops leak but comprehensions do not** |
| 5 · Dicts | **missing keys raise**, `.items()`, **dicts ordered, sets not** |
| 6 · Functions | named arguments, keyword-only, **the mutable default trap**, closures |
| 7 · None and types | `None`, **no `?.`**, **type hints do nothing**, `is` vs `==` |
| 8 · Classes | `__init__`, `self`, `@property`, **shared class attributes** |
| 9 · Traps for a TypeScript developer | `[[]] * 3`, aliasing, **late-binding closures**, `as e` is deleted |
| 10 · The real thing | Pydantic, `try`/`except`/`else`, `raise … from`, `with`, `async` |
| 11 · Generators and streaming | `return` vs `yield`, async generators, NDJSON, SSE |

Each step has a collapsed **Going further** note with the practical next
material — other forms, related built-ins, the variant you will want soon.

## Running it

Node 20.9 or newer (`.nvmrc` pins it):

```sh
nvm use
npm install
npm run dev
```

Then open <http://localhost:3000>. To check a production build the way it is
deployed:

```sh
npm run build && npm start
```

## How it works

Python is [Pyodide](https://pyodide.org) — CPython compiled to WebAssembly —
loaded from a CDN on the first Run and executed in a Web Worker. The worker
keeps the page responsive and gives a way to stop an infinite loop, which is
otherwise impossible to interrupt in a browser.

Because everything runs client-side, hosting is a static deploy: no functions,
no per-execution cost, and no way for a visitor's code to reach anything but
their own tab.

```
content/steps.json     the guide, as data
src/app/               the page and one step block
src/components/        the editable, syntax-highlighted code block
src/lib/guide/         step types and grouping
src/lib/python/        the runtime abstraction and its Worker implementation
scripts/verify-steps.mjs
```

One thing worth knowing: the page runs your code inside an event loop, so
`await` works at the top level. In a script you would wrap it in
`asyncio.run(...)`. The two async steps say so.

## Nothing here can be wrong for long

`npm run verify` runs **every step** through the same Pyodide build the browser
loads and asserts it prints exactly what the step claims. A step whose output
drifts fails the build rather than quietly misleading someone.

```sh
npm run check   # lint, types, unit tests, and all 84 steps
```

## Contributing

Corrections and new steps are welcome. A step is one idea, at most twelve lines
of code, and must state its exact output — `npm run verify` will hold you to it.

## Licence

Apache 2.0 — see [LICENSE](LICENSE).
