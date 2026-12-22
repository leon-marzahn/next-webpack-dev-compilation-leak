# next dev (webpack) keeps every compilation alive

`next dev --webpack` keeps each webpack `Compilation` that adds or re-adds an on-demand entry. The heap grows with every route that compiles, or compiles again after Next unloads it.

## Run it

```bash
npm install
npx playwright install chromium
npm run repro
npm run repro:fixed
```

`scripts/measure.mjs` starts `next dev --webpack` with the inspector on, then makes 5 passes. Each pass opens the 30 routes in Chromium, parks the browser on `about:blank` for 15 s so Next unloads them (`onDemandEntries.maxInactiveAge` is 5 s in `next.config.mjs`), forces a GC, and counts live `Compilation` objects with `Runtime.queryObjects`.

`repro:fixed` sets `experiments.cacheUnaffected: false` in the `webpack` hook.

## What I see

Next 16.4.6, Node 26.15.1, macOS on Apple silicon:

```
cacheUnaffected: on (Next default)
pass 1: heapUsed after GC 390 MB, live Compilation objects 33
pass 2: heapUsed after GC 557 MB, live Compilation objects 64
pass 3: heapUsed after GC 704 MB, live Compilation objects 95
pass 4: heapUsed after GC 864 MB, live Compilation objects 126
pass 5: heapUsed after GC 1021 MB, live Compilation objects 157

cacheUnaffected: off
pass 1: heapUsed after GC 210 MB, live Compilation objects 3
pass 2: heapUsed after GC 240 MB, live Compilation objects 5
pass 3: heapUsed after GC 234 MB, live Compilation objects 7
pass 4: heapUsed after GC 241 MB, live Compilation objects 9
pass 5: heapUsed after GC 259 MB, live Compilation objects 11
```

Pass 1 gives the same counts on every run. Later passes grow only when Next unloads the routes, and in some runs it stops unloading them after pass 2. The count then holds at 64.

Saving a file doesn't add retained compilations in either mode.
