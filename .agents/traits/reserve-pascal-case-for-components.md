---
name: reserve-pascal-case-for-components
subject: Names of Effect UI components and of view helper functions.
requirement: Name a component, which `make` builds and a view mounts with `key`
  and `props`, in PascalCase, such as `RacePage`. Name a view helper, a plain
  function that returns markup into its caller's view, in lowerCamelCase, such
  as `raceBar(h, racing)`.
purpose: A reader can tell at a call site whether it mounts a child with its own
  Model and messages or inlines markup into the current view.
---
