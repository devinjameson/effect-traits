---
name: prefer-direct-types
subject: TypeScript annotations and aliases for application data.
requirement: Use the named type directly, or let TypeScript infer it. If an
  owned model or schema defines the type but does not expose a name for it, name
  it once there. Only compute a type with indexed access, Extract, or another
  utility when a direct type or inference cannot express the required
  relationship.
applicability: Effect's own ways of naming a type count as direct, such as a
  service's shape as `Tag["Service"]`, a schema's type as `typeof
  MySchema.Type`, and the element of a constant list that defines the type as
  `(typeof list)[number]`.
  Type a standalone component props fixture at its declaration with
  `Component.Props<typeof Editor>` so fields receive contextual types and
  errors surface there without an `as const` assertion.
purpose: Readers should see which concept a function accepts, not how to find it
  inside another type.
---
