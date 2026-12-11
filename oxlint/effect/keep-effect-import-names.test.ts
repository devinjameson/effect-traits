import { tester } from "../tester.ts"
import rule from "./keep-effect-import-names.ts"

tester.run("keep-effect-import-names", rule, {
  valid: [
    `import { Array, Record } from "effect"`,
    `import * as Array from "effect/Array"`,
    `import { Effect as E } from "effect"`,
    `import { Array as A } from "./local.ts"`,
    `globalThis.Array.isArray(input)`,
    `const items: Array<number> = []`,
    `type Counts = Record<string, number>`,
    `const xs = [] as Array<string>`,
    `import { Array } from "effect"
Array.head(items)`,
    `const String = (s: string) => s
String("x")`,
    `object.Array`,
    `const value = { Number: 1 }`
  ],
  invalid: [
    {
      code: `import { Array as Arr } from "effect"`,
      errors: [{ message: /Import `Array` from Effect as `Array`, not `Arr`/ }]
    },
    {
      code: `import * as Arr from "effect/Array"`,
      errors: [{ message: /Import "effect\/Array" as `Array`/ }]
    },
    {
      code: `import { Record as R } from "effect"`,
      errors: 1
    },
    {
      code: `Array.isArray(input)`,
      errors: [{ message: /globalThis\.Array/ }]
    },
    {
      code: `const s = String(value)`,
      errors: [{ message: /globalThis\.String/ }]
    },
    {
      code: `items.filter(Boolean)`,
      errors: 1
    },
    {
      code: `new RegExp("a+")`,
      errors: 1
    }
  ]
})
