# Effect Traits

Reusable [Traits](https://traits.sh/) for Effect and Effect UI projects. Each Markdown file in `.agents/traits/` contains one approved coding preference. Adopt only the rules that fit your project.

## The rules

62 rules, each in `.agents/traits/<name>.md` with its full requirement, scope, purpose and examples. A rule added or renamed in `.agents/traits/` gets its line here in the same commit.

### Imports and modules

- [`import-modules-as-namespaces`](.agents/traits/import-modules-as-namespaces.md): Import every project module as a namespace, so each call site names its module (`Assistant.WriteSlide`); never alias a module or a package's member.
- [`import-folders-through-barrels`](.agents/traits/import-folders-through-barrels.md): Give each folder others import from an `index.ts` of namespaces and one `#` alias; import through it from outside.
- [`keep-effect-import-names`](.agents/traits/keep-effect-import-names.md): Keep Effect's names (`Array`, `Record`) unaliased, and qualify the native ones with `globalThis`.
- [`give-each-job-its-own-module`](.agents/traits/give-each-job-its-own-module.md): Move logic that isn't a module's own job into a module named for that job; wiring modules only wire.
- [`share-domain-lookups`](.agents/traits/share-domain-lookups.md) — Share a repeated lookup in its domain module and let each view handle a missing result.
- [`declare-each-list-once`](.agents/traits/declare-each-list-once.md): Declare each area's collection once and build larger ones by merging; never keep a second list.

### Naming

- [`spell-out-application-names`](.agents/traits/spell-out-application-names.md) — Spell out names even in short callbacks and tests, such as `project` and `maybeRepository`.
- [`name-options-by-purpose`](.agents/traits/name-options-by-purpose.md): Name options for what they're for from the caller's side, paired with their counterparts, in Effect's words.
- [`name-booleans-as-questions`](.agents/traits/name-booleans-as-questions.md): Name application-owned booleans and their predicates as yes/no questions.
- [`name-repository-lookups-by-result`](.agents/traits/name-repository-lookups-by-result.md) — Distinguish boolean questions, optional finds and required gets.
- [`name-handles-after-their-service`](.agents/traits/name-handles-after-their-service.md): Name service and query handles with their full lower-camel-case name.
- [`name-composed-definitions`](.agents/traits/name-composed-definitions.md): Compose where a definition is declared, name the result, and have call sites use the name.
- [`name-domain-decisions`](.agents/traits/name-domain-decisions.md): Give a nontrivial decision in a handler a domain name when it explains the handler better than the mechanics.
- [`name-option-bindings-maybe`](.agents/traits/name-option-bindings-maybe.md): Name an `Option` binding `maybeX`.
- [`name-parameters-with-an-object`](.agents/traits/name-parameters-with-an-object.md): Past a function's main subject, pass related parameters as one named-field object.
- [`name-derived-model-values-next`](.agents/traits/name-derived-model-values-next.md): Name a computed replacement for a Model field `nextField`.
- [`name-ui-messages-as-facts`](.agents/traits/name-ui-messages-as-facts.md): Name messages as verb-first, past-tense facts (`SubmittedSlideForm`, not `SaveDeck`).
- [`name-test-harnesses-by-kind`](.agents/traits/name-test-harnesses-by-kind.md): Name a test's harness binding `story`, `scene` or `play` after its kind.
- [`name-tests-for-behaviour`](.agents/traits/name-tests-for-behaviour.md) — Begin with a verb and describe the observable result and its condition.
- [`name-test-files-by-harness`](.agents/traits/name-test-files-by-harness.md) — Use harness suffixes including `.e2e.test.ts` for real browser journeys.
- [`reserve-pascal-case-for-components`](.agents/traits/reserve-pascal-case-for-components.md): Use PascalCase only for components.
- [`write-literal-values-in-pascal-case`](.agents/traits/write-literal-values-in-pascal-case.md): Write a string literal value the app defines in PascalCase, like a `_tag`; keep an outside token's own spelling.

### Effect code

- [`choose-pipes-by-step-count`](.agents/traits/choose-pipes-by-step-count.md): One step is a direct call; two or more steps are one pipe, starting from the value.
- [`use-named-combinators`](.agents/traits/use-named-combinators.md): When a match, flatMap or ternary rebuilds a function Effect exports (`getSomes`, `toArray`, `getOrNull`, `fromResult`), call it.
- [`give-each-step-one-job`](.agents/traits/give-each-step-one-job.md): A step filters, transforms or collects, never two at once: `filter` then `map`, not `[x]`/`[]` from a flatMap.
- [`sequence-effects-with-gen`](.agents/traits/sequence-effects-with-gen.md): When steps run in order and later ones read earlier results, use `Effect.gen`, `Option.gen` or `Result.gen`, and bind each `yield*` before using it.
- [`prefer-effect-array-helpers`](.agents/traits/prefer-effect-array-helpers.md): Use Effect's `Array` helpers instead of native length checks and loops.
- [`read-time-and-randomness-through-effect`](.agents/traits/read-time-and-randomness-through-effect.md): Read time through `Clock` and randomness through `Random` or `SecureRandom`, never the globals.
- [`fake-effect-boundary-services`](.agents/traits/fake-effect-boundary-services.md): In tests, fake Effect's boundary service (`HttpClient`, `WebSocketConstructor`) and run your own services on it for real; never rebuild the far side.
- [`test-effects-with-effect-vitest`](.agents/traits/test-effects-with-effect-vitest.md): Test Effect code with `@effect/vitest`'s `it.effect` and `assert`, never by running the Effect yourself in a plain `vitest` test.
- [`test-each-behaviour-at-its-cheapest-depth`](.agents/traits/test-each-behaviour-at-its-cheapest-depth.md): Keep a test only if some change fails it while the closest cheaper test passes; no targets by count.
- [`tag-each-failure-reason`](.agents/traits/tag-each-failure-reason.md): Give each distinct failure its own tagged error carrying what a caller needs.
- [`match-failures-by-tag`](.agents/traits/match-failures-by-tag.md): Tell failures apart with `catchTag` or an exhaustive tag match, never an `instanceof` chain with a fallback.
- [`represent-missing-lookups-explicitly`](.agents/traits/represent-missing-lookups-explicitly.md): Use `Option` for a value that may be absent, not `undefined` or `null`.
- [`make-data-types-pipeable`](.agents/traits/make-data-types-pipeable.md): In a library, make public data types `Pipeable` and their refinements dual.
- [`keep-predicates-pure`](.agents/traits/keep-predicates-pure.md): A predicate only computes from its arguments and what it closes over.
- [`prefer-effect-predicates`](.agents/traits/prefer-effect-predicates.md) — Use matching Effect predicates for runtime type checks.
- [`name-each-default-as-a-layer`](.agents/traits/name-each-default-as-a-layer.md): Make each host choice a named layer, including "none"; no hidden default and nothing chosen by omission.

### Types and unions

- [`prefer-direct-types`](.agents/traits/prefer-direct-types.md): Use the named type or inference; compute a type only when nothing direct can express it.
- [`derive-tagged-constructors`](.agents/traits/derive-tagged-constructors.md): Define a union's cases once and derive their constructors.
- [`dispatch-unions-exhaustively`](.agents/traits/dispatch-unions-exhaustively.md): Dispatch on a union with an exhaustive match, never `switch`.
- [`prefer-union-variant-guards`](.agents/traits/prefer-union-variant-guards.md): Use the union's guard instead of comparing `_tag`.
- [`qualify-variant-constructors`](.agents/traits/qualify-variant-constructors.md): Call a variant's constructor through its union (`Message.SubmittedSlideForm`).
- [`constrain-match-results-once`](.agents/traits/constrain-match-results-once.md): Constrain a match's result type once, at the match, and let the branches infer.
- [`model-exclusive-phases-as-variants`](.agents/traits/model-exclusive-phases-as-variants.md): Model mutually exclusive phases as a Schema union with each phase's data on its variant.
- [`declare-the-stored-shape-first`](.agents/traits/declare-the-stored-shape-first.md): Declare the narrowest schema and build wider ones by adding to it, never by subtracting fields.

### Effect UI components

- [`match-query-results`](.agents/traits/match-query-results.md) — Match a query's states once. Combine queries with `AsyncResult.all` when the view needs their results together and handles their failures alike.
- [`build-view-pieces-as-fragments`](.agents/traits/build-view-pieces-as-fragments.md): Build view pieces with `Def.fragment`, named in lowerCamelCase.
- [`compose-views-by-visible-role`](.agents/traits/compose-views-by-visible-role.md): Extract a view's regions into functions named for what they show, so the parent reads as the screen.
- [`split-large-components-by-role`](.agents/traits/split-large-components-by-role.md): Split a component into files by role once it grows past about 150 lines of non-view code.
- [`evolve-model-fields`](.agents/traits/evolve-model-fields.md): Change Model fields with `$.evolve` or `evolve`.
- [`use-null-for-a-model-without-state`](.agents/traits/use-null-for-a-model-without-state.md): Give a stateless component a `Schema.Null` Model.
- [`render-optional-children-with-and`](.agents/traits/render-optional-children-with-and.md): Render an optional child with `condition && child`.
- [`separate-update-handlers`](.agents/traits/separate-update-handlers.md): Put a blank line between `update` handlers.
- [`carry-requirements-through-view-helpers`](.agents/traits/carry-requirements-through-view-helpers.md): Make a view helper generic in its content's requirements, never `View.Content<Message, any>`.
- [`drop-command-results-nobody-reads`](.agents/traits/drop-command-results-nobody-reads.md): Run a command whose result nothing uses through `Command.asNoop`, with no message for it.

### Control flow, layout and comments

- [`avoid-nested-ternaries`](.agents/traits/avoid-nested-ternaries.md): Don't nest one ternary inside another.
- [`reserve-early-returns-for-guards`](.agents/traits/reserve-early-returns-for-guards.md): Use an early return only for a real guard or stop case.
- [`space-control-flow-by-phase`](.agents/traits/space-control-flow-by-phase.md): Separate setup, reads, guards, writes and the return with blank lines.
- [`separate-top-level-definitions`](.agents/traits/separate-top-level-definitions.md): Put a blank line between top-level definitions.
- [`separate-yields-from-the-return`](.agents/traits/separate-yields-from-the-return.md): Put a blank line between the last `yield*` and the `return`.
- [`explain-surprises-not-statements`](.agents/traits/explain-surprises-not-statements.md): Keep comments rare: only for what the code can't show.
## Linting the rules

Some traits are mechanical enough for a linter to decide. [`oxlint/rules.json`](oxlint/rules.json) maps each of them to the rule that enforces it, with the rule's recommended severity and whether it covers all of the trait or part of it. A rule set `off` contradicts its trait somewhere; its `reason` says where, and review keeps the whole trait. A trait a linter covers in full can leave code review; for a partial one, review keeps what the rule's doc lists under **Left to review**.

The rules come from three places, all run by [oxlint](https://oxc.rs/docs/guide/usage/linter) 1.96.0:

- Two JS plugins in [`oxlint/`](oxlint/), one rule per trait and named exactly after it: `effect/<trait>` for Effect traits ([`oxlint/effect.ts`](oxlint/effect.ts)) and `effect-ui/<trait>` for Effect UI traits ([`oxlint/effect-ui.ts`](oxlint/effect-ui.ts)). Each rule has its doc (`<trait>.md`: what it reports, why, examples, exceptions) and its tests (`<trait>.test.ts`) beside it.
- The Effect language service's type-aware rules (`effecttsgo/*`, from [`@effect/tsgo`](https://github.com/Effect-TS/tsgo) 0.76.2), run with `effect-tsgo oxlint --type-aware` and `oxlint-tsgolint`.
- oxlint's built-in rules (`eslint/*`).

| Trait | Rule | Severity | Covers | Checks |
| --- | --- | --- | --- | --- |
| [`avoid-nested-ternaries`](.agents/traits/avoid-nested-ternaries.md) | [`eslint/no-nested-ternary`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-nested-ternary.html) | `error` | all | A ternary inside another ternary. |
| [`read-time-and-randomness-through-effect`](.agents/traits/read-time-and-randomness-through-effect.md) | [`eslint/no-restricted-properties`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-restricted-properties.html) | `error` | part | `Date.now`, `Math.random`, `crypto.randomUUID`, `crypto.getRandomValues` and `crypto.randomBytes`. |
| [`read-time-and-randomness-through-effect`](.agents/traits/read-time-and-randomness-through-effect.md) | [`effecttsgo/global-date`](https://github.com/Effect-TS/tsgo/blob/main/docs/rules/global-date.md) | `error` | part | `new Date()` and `Date.now()` outside an Effect. |
| [`read-time-and-randomness-through-effect`](.agents/traits/read-time-and-randomness-through-effect.md) | [`effecttsgo/global-date-in-effect`](https://github.com/Effect-TS/tsgo/blob/main/docs/rules/global-date-in-effect.md) | `error` | part | `new Date()` and `Date.now()` inside an Effect. |
| [`read-time-and-randomness-through-effect`](.agents/traits/read-time-and-randomness-through-effect.md) | [`effecttsgo/global-random`](https://github.com/Effect-TS/tsgo/blob/main/docs/rules/global-random.md) | `error` | part | `Math.random()` outside an Effect. |
| [`read-time-and-randomness-through-effect`](.agents/traits/read-time-and-randomness-through-effect.md) | [`effecttsgo/global-random-in-effect`](https://github.com/Effect-TS/tsgo/blob/main/docs/rules/global-random-in-effect.md) | `error` | part | `Math.random()` inside an Effect. |
| [`read-time-and-randomness-through-effect`](.agents/traits/read-time-and-randomness-through-effect.md) | [`effecttsgo/crypto-random-uuid`](https://github.com/Effect-TS/tsgo/blob/main/docs/rules/crypto-random-uuid.md) | `error` | part | `crypto.randomUUID()` outside an Effect. |
| [`read-time-and-randomness-through-effect`](.agents/traits/read-time-and-randomness-through-effect.md) | [`effecttsgo/crypto-random-uuid-in-effect`](https://github.com/Effect-TS/tsgo/blob/main/docs/rules/crypto-random-uuid-in-effect.md) | `error` | part | `crypto.randomUUID()` inside an Effect. |
| [`sequence-effects-with-gen`](.agents/traits/sequence-effects-with-gen.md) | [`effecttsgo/yield-in-call-argument`](https://github.com/Effect-TS/tsgo/blob/main/docs/rules/yield-in-call-argument.md) | `error` | part | A `yield*` inside a call's argument list. |
| [`choose-pipes-by-step-count`](.agents/traits/choose-pipes-by-step-count.md) | [`effecttsgo/missed-pipeable-opportunity`](https://github.com/Effect-TS/tsgo/blob/main/docs/rules/missed-pipeable-opportunity.md) | `off` | part | Two or more nested calls that could be one pipe. Off: it counts constructors such as `Effect.sleep(...)` and single steps as pipe opportunities, so following it writes the one-step pipes the trait forbids. |
| [`prefer-effect-array-helpers`](.agents/traits/prefer-effect-array-helpers.md) | [`effecttsgo/prefer-effect-array`](https://github.com/Effect-TS/tsgo/blob/main/docs/rules/prefer-effect-array.md) | `warn` | part | Native array methods that Effect's `Array` module has. |
| [`dispatch-unions-exhaustively`](.agents/traits/dispatch-unions-exhaustively.md) | [`effect/dispatch-unions-exhaustively`](oxlint/effect/dispatch-unions-exhaustively.md) | `error` | part | Every `switch` and direct `_tag` comparisons in ternaries and `if/else` dispatch. |
| [`keep-effect-import-names`](.agents/traits/keep-effect-import-names.md) | [`effect/keep-effect-import-names`](oxlint/effect/keep-effect-import-names.md) | `error` | part | Aliased imports of Effect modules named like a global, and an unqualified native global used as a value in a file that imports Effect's module of that name. |
| [`prefer-effect-array-helpers`](.agents/traits/prefer-effect-array-helpers.md) | [`effect/prefer-effect-array-helpers`](oxlint/effect/prefer-effect-array-helpers.md) | `error` | part | Emptiness tests written with `.length`. |
| [`separate-yields-from-the-return`](.agents/traits/separate-yields-from-the-return.md) | [`effect/separate-yields-from-the-return`](oxlint/effect/separate-yields-from-the-return.md) | `error` | all | A generator's `return` with no blank line after its last `yield*` statement. |
| [`spell-out-application-names`](.agents/traits/spell-out-application-names.md) | [`effect/spell-out-application-names`](oxlint/effect/spell-out-application-names.md) | `error` | part | Single-letter variables, parameters and catch bindings, except the parameter `h`. |
| [`use-named-combinators`](.agents/traits/use-named-combinators.md) | [`effect/use-named-combinators`](oxlint/effect/use-named-combinators.md) | `warn` | part | Identity `Option.match` that rebuilds `Option.toArray`, `getOrNull` or `getOrUndefined`; `Result.match` that rebuilds `Effect.fromResult`; `Object.fromEntries(Object.entries(…))`. |
| [`name-test-harnesses-by-kind`](.agents/traits/name-test-harnesses-by-kind.md) | [`effect-ui/name-test-harnesses-by-kind`](oxlint/effect-ui/name-test-harnesses-by-kind.md) | `error` | all | A yielded Story, Scene or Play bound to a name that isn't `story`, `scene` or `play`, or doesn't end in its kind. |
| [`render-optional-children-with-and`](.agents/traits/render-optional-children-with-and.md) | [`effect-ui/render-optional-children-with-and`](oxlint/effect-ui/render-optional-children-with-and.md) | `warn` | part | A ternary with one empty branch passed to `.children(...)` or returned from a view or fragment. |
| [`separate-update-handlers`](.agents/traits/separate-update-handlers.md) | [`effect-ui/separate-update-handlers`](oxlint/effect-ui/separate-update-handlers.md) | `error` | part | `update` handlers with no blank line between them. |
| [`use-null-for-a-model-without-state`](.agents/traits/use-null-for-a-model-without-state.md) | [`effect-ui/use-null-for-a-model-without-state`](oxlint/effect-ui/use-null-for-a-model-without-state.md) | `error` | all | `model: Schema.Struct({})`. |

Traits not listed need judgment and stay with review.

An exemption turns a rule off for files its trait doesn't cover. The `exempt` list in `rules.json` holds the sanctioned ones, each naming one rule, the file globs and a one-line reason. Playwright specs and their helpers (`**/e2e/**`) are exempt from the time and randomness rules and the `Array` rules, because they drive a browser from Node and aren't Effect code, and their page callbacks run in the browser, where Effect isn't loaded. A project keeps its own exemptions the same way, in its own mapping file. It configures each one as an override that turns the rule off for exactly those globs. Any other override of a mapped rule is a gap in enforcement.

To use the rules in a project, copy `oxlint/` as the traits are copied (identical files, with the source commit recorded), load `effect.ts` and `effect-ui.ts` as `jsPlugins`, and enable each rule in `rules.json` at its severity, with its `options`, plus an override for each exemption you take. Effect's own oxlint plugin (`packages/tools/oxc` in Effect-TS/effect) is also named `effect`; load it under an alias such as `{ "name": "effect-oxc", "specifier": "…" }`. Run `pnpm install`, then `pnpm test` (the rule tests, and a check that `rules.json` maps every plugin rule to a trait that exists) and `pnpm check`.

## Using the rules in a project

1. Choose a commit from this repository and the rules you want. To inspect a rule at that exact revision, use `git -C ~/Repos/effect-traits show <commit>:.agents/traits/<name>.md`.
2. Copy those files into the consuming project's `.agents/traits/`. Keep their filenames and contents intact. If a name already exists, review the diff rather than overwriting it. Leave unrelated project rules alone.
3. Commit the selected files with the consuming project and record the source commit there, outside `.agents/traits/`. Updating is explicit: pick a newer commit and review the changes. No symlink or global Traits installation is required to share the files.

Propose new rules where the example arose. Promote a rule here only after its wording is approved and it makes sense beyond that project. Provider configuration, credentials, the SQLite database, and review history stay local; this repository is a rule collection, not a configured Traits service.
