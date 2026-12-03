---
name: import-through-top-level-barrels
subject: Imports of modules from a top-level source folder, such as components
  or services, that has a barrel (an index.ts re-exporting its public modules)
  and a `#` alias for it in package.json `imports`.
requirement: From outside the folder, import through its alias, such as
  `import { Drift, titlebar } from "#components"`, not by a relative path into
  its files. Inside the folder, import a sibling by its relative path, never
  through the folder's own barrel or alias. A barrel re-exports the folder's
  public values by name, or as a namespace with `export * as` when each module
  is a set of functions such as `Run.make`.
applicability: Only top-level folders get a barrel. A component's own folder
  keeps the file named for the component as its entry point rather than adding
  an index.ts.
purpose: Callers see one public surface per folder, while files such as a
  component's definition and update stay internal. Importing a folder's own
  barrel from inside it loads the importing module again, an import cycle that
  can leave values undefined at load time.
---
```jsonc
// package.json
"imports": {
  "#components": "./client/components/index.ts",
  "#services": "./client/services/index.ts"
}
```

```ts
// client/components/index.ts
export { Drift } from "./drift/Drift.ts"
export { titlebar } from "./titlebar.ts"

// client/pages/race/view.ts: outside the folder, use the alias
import { Drift, titlebar } from "#components"

// client/components/drift/view.ts: inside the folder, use the relative path
import { titlebar } from "../titlebar.ts"
```
