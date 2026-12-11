---
name: choose-pipes-by-step-count
subject: TypeScript code that applies Effect-style functions to a value, with
  `pipe(value, …)` or `value.pipe(…)`.
requirement: Choose the form by the number of steps applied to the value. One
  step is a direct data-first call, such as `Option.match(maybeDeck, {…})`
  rather than `pipe(maybeDeck, Option.match({…}))` and `Stream.runHead(stream)`
  rather than `stream.pipe(Stream.runHead)`. Two steps nest only when the outer
  call takes no argument besides the inner call, such as
  `Stream.runHead(Stream.filter(stream, isReady))` or
  `Array.getSomes(Array.map(calls, proposedChangeOf))`; otherwise they are a
  pipe of data-last steps, or, when the middle value has a domain name worth
  reading, bind it to that name and apply the second step to it. Three or more
  steps are one pipe of data-last steps. Never nest a call whose own arguments
  would end up after the inner call's lines. Give an application-owned function used as a
  pipe step a data-last form with `Function.dual`.
applicability: One step on a subject that spans several lines, such as an
  `Effect.gen` or `Effect.fn` body, a `Layer.mergeAll(...)` or a multi-line
  object, stays `subject.pipe(step)`, so the step's arguments sit next to its
  name instead of below the body. A call that builds a value rather than
  transforming one, such as `Effect.gen(...)`, `Option.some(...)` or a
  constructor, is not a step. `sequence-effects-with-gen` decides when effects
  that run in order become a generator; this rule decides how the remaining
  calls are written.
purpose: One clear rule for every call site. A one-step pipe is ceremony
  around a single call. Nesting two calls that both take arguments reads
  inside out and separates the outer function from its own arguments; a pipe
  keeps each step's arguments next to its name, reads in the order it runs and
  infers the types a nested call has to annotate. A named intermediate value
  is the better choice only when its name tells the reader something.
---

```ts
// One step
// Avoid
pipe(verdict, Policy.Verdict.$match({ Allowed: …, Denied: … }))
client.verifyEmail(commandId, { token }).pipe(Effect.orDie)
// Prefer
Policy.Verdict.$match(verdict, { Allowed: …, Denied: … })
Effect.orDie(client.verifyEmail(commandId, { token }))

// One step on a multi-line subject stays a pipe
Effect.gen(function*() {
  // …
}).pipe(Effect.withSpan("AddComment"))

// Two steps
// Avoid: filter's predicate ends up far from it, and toRow far from map
Array.map(Array.filter(decks, (deck) => !deck.deleted), toRow)
// Prefer
pipe(decks, Array.filter((deck) => !deck.deleted), Array.map(toRow))
// Also fine, when the middle value has a name worth reading
const visible = Array.filter(decks, (deck) => !deck.deleted)
return Array.map(visible, toRow)
// Fine: the outer call takes nothing else
Stream.runHead(Stream.filter(stream, isReady))
Array.getSomes(Array.map(calls, proposedChangeOf))

// Three or more steps
pipe(rival, Run.advanceTo(tick), Run.turn(steer), Run.score)
```
