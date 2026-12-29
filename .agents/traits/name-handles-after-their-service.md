---
name: name-handles-after-their-service
subject: Local handles yielded from Effect services and queries.
requirement: >-
  Name a local handle with the full service or query name in lower camel case.
  `SessionStore` is `sessionStore`, and `ListMessages` is `listMessages`.
  For a namespaced tag use the tag's own name, as in `fileSystem` for
  `FileSystem.FileSystem`. For an Option, prefix the full name with `maybe`
  as in `maybeGitHubApp`. Keep member names when destructuring, as in
  `const { get } = yield* SessionStore`.
applicability: >-
  This applies wherever a service or query is yielded from context.
  Keep `sql` for `SqlClient.SqlClient` so tagged templates follow the library's
  convention and tools that look for the `sql` tag can find the queries.
purpose: >-
  A handle identifies its capability at the call site, so a reader can find the
  declaration and distinguish services without tracing the yield.
---

```diff
- const store = yield* SessionStore
+ const sessionStore = yield* SessionStore

- const query = yield* ListMessages
+ const listMessages = yield* ListMessages

- const fs = yield* FileSystem.FileSystem
+ const fileSystem = yield* FileSystem.FileSystem
```
