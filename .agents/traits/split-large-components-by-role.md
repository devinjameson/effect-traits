---
name: split-large-components-by-role
subject: Effect UI components large enough that reading one file is overwhelming.
requirement: When a component's file grows hard to take in, typically past about
  150 lines or once it has its own commands or subscriptions alongside a
  substantial view, give it a folder with one file per role. `definition.ts`
  holds its schemas and the definition from `Component.define` or
  `Html.component`. `init.ts`, `commands.ts`, `update.ts`, `subscriptions.ts`
  and `view.ts` hold the pieces built with the definition's helpers, such as
  `Def.init` and `Def.update`, leaving out any role it lacks. A file named for
  the component only assembles them. It calls `make` with those pieces and
  provides its services, with no role written inline. Keep a small component in
  one file.
purpose: A reader can open the one role they care about, and every split
  component is laid out the same way.
---
