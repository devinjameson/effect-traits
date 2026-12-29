---
name: name-booleans-as-questions
subject: Application-owned boolean variables, fields, schema fields, parameters,
  predicates and type guards, including `Schema.is` bindings.
requirement: >-
  Name the positive case so the name reads as a yes/no question about its
  subject. Start with a verb such as `is`, `has`, `can`, `should` or `did`,
  or use a verb that describes what the subject does, such as `contains`,
  `supports` or `startsTurn`. Use one name for the same fact across modules.
applicability: >-
  Keep names fixed by outside protocols, APIs and library options, and props
  that forward a DOM or ARIA attribute unchanged, such as `disabled` or
  `checked`. A local boolean read from one of these follows the rule.
  Event callbacks keep `on…` and Option bindings keep `maybe…`.
purpose: >-
  A reader can tell whether a name denotes a value or a test of that value
  and which branch a true result selects.
---

```diff
- const snapshot = Schema.is(Schema.Struct({
+ const isTaskSnapshot = Schema.is(Schema.Struct({

- let notified = false
+ let hasTaskNotification = false

- const turnStarted = Schema.is(Schema.Union([
+ const startsTurn = Schema.is(Schema.Union([
```
