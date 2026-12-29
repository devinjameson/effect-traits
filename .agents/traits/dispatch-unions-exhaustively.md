---
name: dispatch-unions-exhaustively
subject: Application-owned TypeScript that selects behavior by case.
requirement: Do not use switch. For full dispatch on a closed union use its own
  matcher or typed handler record; otherwise use an exhaustive Effect match
  (Match.tagsExhaustive for tagged values). Choosing between ordinary cases
  counts even with just two, as when Option.match chooses between creating and
  editing. See `match-query-results` for Effect UI queries. A single
  guard can be an if when it stops work, such as rejecting a missing input.
  For partial dispatch on a tagged union use Match.tag for the selected
  cases and Match.orElse for the shared fallback. This applies to ternaries
  and if/else chains as well as switch. Use Match.when for a nested case.
applicability: An open set the application doesn't own, such as the node types
  of a parser's AST or an external protocol's method names, has no exhaustive
  form; handle the cases it needs and name the fallback, as for a partial
  match.
purpose: Case analysis should show whether a new variant requires a decision.
---

```diff
- return result._tag === "Succeeded" ? closeForm() : showProblem(result)
+ return Match.value(result).pipe(
+   Match.tag("Succeeded", () => closeForm()),
+   Match.orElse((failure) => showProblem(failure))
+ )
```
