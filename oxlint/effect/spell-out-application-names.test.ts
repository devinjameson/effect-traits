import { tester } from "../tester.ts"
import rule from "./spell-out-application-names.ts"

tester.run("spell-out-application-names", rule, {
  valid: [
    `Array.findFirst(projects, (project) => project.projectId === projectId)`,
    `const { p: project } = payload`,
    `const view = (h, model) => h.p.children(model.title)`,
    `const update = ($, _) => $.model`,
    `const identity = <A>(value: A) => value`,
    `import { X } from "lucide"`
  ],
  invalid: [
    {
      code: `Array.findFirst(projects, (p) => p.projectId === projectId)`,
      errors: [{ message: /spell-out-application-names/ }]
    },
    { code: `const p = project`, errors: 1 },
    { code: `const h = host`, errors: 1 },
    { code: `function load({ repository: r }, p = project) { return [r, p] }`, errors: 2 },
    { code: `for (const [k, v] of entries) { save(k, v) }`, errors: 2 },
    { code: `try { load() } catch (e) { log(e) }`, errors: 1 }
  ]
})
