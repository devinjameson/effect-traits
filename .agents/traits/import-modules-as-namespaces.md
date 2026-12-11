---
name: import-modules-as-namespaces
subject: Imports of exports whose names only mean something next to their
  module's name, such as `layer`, `make`, `layerNoDeps`, `fromArgument`,
  `$match`, `routes` or `handler`.
requirement: Import the module as a namespace named after it (`import * as
  Database from "./Database.ts"`) and call through it
  (`Database.fromArgument(arg)`). Don't import such exports by name or alias
  them (`layer as nodeServerLayer`).
applicability: Effect's barrel imports (`import { Effect, Layer } from
  "effect"`) already import namespaces and comply. An export whose name says
  what it is on its own (`decideEditDeck`, `canViewDeck`, `Accounts`) may be
  imported by name, including a module's namesake type or service.
purpose: "The call site keeps the context the module name carries:
  `Database.fromArgument(arg)` says what is read; `fromArgument(arg)` doesn't."
---
```diff
- import { $match, type Database, fromArgument } from "./Database.ts"
- const db = fromArgument(arg)
+ import * as Database from "./Database.ts"
+ const db = Database.fromArgument(arg)
```
