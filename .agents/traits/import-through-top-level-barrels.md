---
name: import-through-top-level-barrels
subject: Top-level source folders that other folders import from, such as
  components, services, domain and queries, and the imports of their modules.
requirement: Give each such folder a barrel, an `index.ts` that re-exports the
  folder's public values by name, or as a namespace with `export * as` when
  each module is a set of functions such as `Run.make`, and one `#` alias for
  it in package.json `imports`. From outside the folder, import through its
  alias, such as `import { Drift, titlebar } from "#components"`, not by a
  relative path into its files and not through a per-file wildcard alias such
  as `#components/*`. Inside the folder, import a sibling by its relative path,
  never through the folder's own barrel or alias.
applicability: Only top-level folders get a barrel. A component's own folder
  keeps the file named for the component as its entry point rather than adding
  an index.ts. Pages get no barrel, since only the app's root component imports
  them, by relative path.
purpose: Callers see one public surface per folder, while files such as a
  component's definition and update stay internal. Importing a folder's own
  barrel from inside it loads the importing module again, an import cycle that
  can leave values undefined at load time.
---
```jsonc
// package.json
"imports": {
  "#components": "./client/components/index.ts",
  "#domain": "./domain/index.ts",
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

// client/App.ts: pages have no barrel
import { RacePage } from "./pages/race/RacePage.ts"
```
