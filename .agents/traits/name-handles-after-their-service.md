---
name: name-handles-after-their-service
subject: Local handles yielded from Effect services and queries.
requirement: >-
  Name a local handle with the full service or query name in lower camel case.
  `SessionStore` is `sessionStore`, and `ListMessages` is `listMessages`.
  Keep member names unchanged when destructuring a handle.
applicability: >-
  This applies to handles the application names. Preserve a name required by an
  external API or protocol, and use a more specific name only when two handles
  of the same service are deliberately distinguished.
purpose: >-
  A handle identifies its capability at the call site, so a reader can find the
  declaration and distinguish services without tracing the yield.
---

```diff
- const store = yield* SessionStore
+ const sessionStore = yield* SessionStore

- const query = yield* ListMessages
+ const listMessages = yield* ListMessages

- const { get } = yield* SessionStore
+ const { get } = yield* sessionStore
```
