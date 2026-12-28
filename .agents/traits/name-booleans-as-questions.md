---
name: name-booleans-as-questions
subject: Boolean variables, fields, parameters, predicates and type guards.
requirement: >-
  When the application owns the name, phrase a boolean as a yes/no question
  that describes the value (`isConnected`, `hasReply`, `canRetry`, `shouldSend`).
  Use the same form for a predicate or type guard. Keep names dictated by an
  external protocol, library, DOM or public API unchanged.
applicability: >-
  A boolean's name may describe a domain fact rather than its implementation.
  Do not add a prefix to a name supplied by an external protocol or API, or to
  a DOM-mirroring prop such as `disabled` or `checked`.
purpose: >-
  A question-shaped name tells the reader that the value is true or false and
  makes a condition read like the decision it answers.
---

```diff
- const connected = socket.readyState === WebSocket.OPEN
+ const isConnected = socket.readyState === WebSocket.OPEN

- const hasTasks = tasks.length > 0
+ const hasTasks = tasks.length > 0

- const unreachable = (error: Error) => error.name === "Unreachable"
+ const isUnreachable = (error: Error) => error.name === "Unreachable"
```
