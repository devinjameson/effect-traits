# `effect/spell-out-application-names`

Enforces part of [spell-out-application-names](../../.agents/traits/spell-out-application-names.md) at severity `error`.

## What it reports

Variables, parameters and catch bindings named with one ASCII letter, including destructured aliases.

## Why

A callback can be short and still make the reader guess whether `p` is a project, a person or a permission.

## Examples

```ts
// Reported
Array.findFirst(projects, (p) => p.projectId === projectId)

// Allowed
Array.findFirst(projects, (project) => project.projectId === projectId)
Array.map(projects, ({ projectId }) => projectId)
```

## Exceptions

The rule allows `h` as a parameter for Effect UI views. It ignores property keys, imports and type parameters.

## Left to review

Check that `h` is a view helper and that longer names use full words. For example, `maybeRepo` should be `maybeRepository`. Check names outside variable and parameter bindings, including fields and functions.
