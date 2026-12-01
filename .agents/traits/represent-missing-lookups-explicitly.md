---
name: represent-missing-lookups-explicitly
subject: Application models and TypeScript lookups where an item may be missing.
requirement: Use Option when absence belongs to the model or callers need to
  carry, transform or match a possibly missing result. For a simple presence
  test, use a predicate directly. Do not invent a sentinel, assert away
  legitimate absence, or change a required wire representation.
purpose: Readers can see how missing data is handled without wrapping a yes/no
  question in Option.
---
