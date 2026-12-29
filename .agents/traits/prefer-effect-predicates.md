---
name: prefer-effect-predicates
subject: Runtime type checks in application code that uses Effect.
requirement: >-
  Use the matching Predicate refinement, such as isString, isNumber, isBoolean,
  isNull or isUndefined. Preserve the most specific type available through
  the API so the check only has to narrow the remaining alternatives.
applicability: >-
  Check the semantics first. Predicate.isObject excludes arrays and null,
  both of which pass a typeof object check. Keep a native check when it has
  distinct semantics, including typeof on a possibly undeclared global.
  Keep schema decoding at trust boundaries and use the union's own guards
  for variants.
purpose: A familiar predicate states exactly what the branch accepts and narrows the value for its callers.
---

```diff
- if (typeof value === "string") {
+ if (Predicate.isString(value)) {
    submit(value)
  }
```
