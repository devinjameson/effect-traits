# `effect/keep-effect-import-names`

Enforces the trait [`keep-effect-import-names`](../../.agents/traits/keep-effect-import-names.md) for values. Recommended severity: `error`.

## What it reports

- An import from `effect` or `effect/…` that renames a module whose name is also a JavaScript global or a TypeScript global type: `Array`, `BigInt`, `Boolean`, `Function`, `Iterable`, `Number`, `Record`, `RegExp`, `Request`, `String` and `Symbol`. Both forms count: `import { Array as Arr } from "effect"` and `import * as Arr from "effect/Array"`.
- An unqualified use of the native `Array`, `BigInt`, `Boolean`, `Function`, `Number`, `RegExp`, `Request`, `String` or `Symbol` as a value, in a file where nothing declares that name: `Array.isArray(x)`, `String(n)`, `items.filter(Boolean)`, `new RegExp(…)`. Write `globalThis.Array.isArray(x)`.

## Why

Each name has one meaning everywhere: `Array` is Effect's module, and `globalThis.Array` is the native constructor. A reader doesn't have to check a file's imports to know which one a line calls, and moving code between files never changes what it calls.

## Examples

```ts
// Reported
import { Array as Arr } from "effect"
if (Array.isArray(input)) { … }
const label = String(count)

// Allowed
import { Array } from "effect"
Array.head(items)
globalThis.Array.isArray(input)
const label = globalThis.String(count)
```

## Exceptions

- A local binding named like a global (`const String = …`, a parameter) is the binding's, not the global's.
- Property names (`object.Array`, `{ Number: 1 }`) and imports from anywhere but Effect are not checked.

## Left to review

Type positions. `Array<T>` and `Record<K, V>` in a type are not reported, because Effect's own code writes `Array<T>` and the trait's wording for types is not settled. Review still applies the trait to types it names explicitly, such as `globalThis.Record<string, number>`.
