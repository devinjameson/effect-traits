import { tester } from "../tester.ts"
import rule from "./dispatch-unions-exhaustively.ts"

tester.run("dispatch-unions-exhaustively", rule, {
  valid: [
    `Match.value(shape).pipe(Match.tagsExhaustive({ Circle: () => 1, Square: () => 2 }))`,
    `Shape.$match(shape, { Circle: () => 1, Square: () => 2 })`,
    `if (shape._tag === "Circle") { draw(shape) }`,
    `if (outcome._tag !== "Succeeded") { return failure(outcome) }`,
    `if (ready) { send() } else { wait() }`,
    `const label = enabled ? "Yes" : "No"`,
    `const same = first._tag === second._tag ? 1 : 0`,
    `Match.value(outcome).pipe(Match.tag("Succeeded", close), Match.orElse(showProblem))`
  ],
  invalid: [
    {
      code: `outcome._tag === "Succeeded" ? close() : retry(outcome)`,
      errors: [{ message: /Match.orElse/ }]
    },
    {
      code: `if (outcome._tag === "Succeeded") { close() }
        else if (outcome._tag === "Refused" && isConflict(outcome.failure)) { warn() }
        else { retry() }`,
      errors: 1
    },
    {
      code: `if ("Failed" !== result._tag) { show(result) } else { retry() }`,
      errors: 1
    },
    {
      code: `if (result._tag === "A") { a() } else if (result._tag === "B") { b() }`,
      errors: 1
    },
    {
      code: `switch (shape._tag) { case "Circle": return 1; default: return 2 }`,
      errors: [{ message: /dispatch-unions-exhaustively/ }]
    },
    {
      code: `function f(n: number) { switch (n) { case 1: break } }`,
      errors: 1
    }
  ]
})
