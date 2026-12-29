---
name: explain-surprises-not-statements
subject: Comments in application code, doc comments included.
requirement: Keep comments rare. Keep a comment only when it points out
  genuinely surprising behavior the code can't show, such as a platform or
  library quirk, a timing or ordering constraint, a workaround and its reason,
  or an invariant that isn't visible where it matters. Remove comments that
  narrate or restate the code, summarize functions or branches, label sections,
  leave inline issue or decision prose, or document ordinary behavior, doc
  comments included, and prefer a precise name or clearer structure. A kept
  explanation states the constraint or quirk, why this step is needed and what
  could break without it. For a race, say which events can interleave,
  what the obvious implementation would do and how this step prevents it.
  On a declaration, explain the invariant callers rely
  on and what fails if it is broken. Keep it concise in whatever form reads
  best. Finish a comment that only states a fact or remove it.
applicability: Tool directives such as lint and type-check suppressions,
  `/// <reference>` lines and license headers aren't explanatory comments and
  stay. Files copied unchanged from another project keep their comments. A bare
  reference to an outside source the code must follow, such as a specification
  section, a requirement ID or the upstream code a port reproduces, stays,
  trimmed to the reference; prose around it follows the requirement. Public API
  JSDoc on published library exports is governed by its own documentation rules;
  internal comments inside libraries still follow this rule.
purpose: Rare comments stand out as real warnings carrying knowledge a careful
  reader couldn't recover from the code. Narration and routine documentation go
  stale and bury the few comments that matter.
---

```diff
- // Monitor types vary. Only remote agents outlive the Run.
+ // Claude varies the task type by Monitor source. Treat unknown types as local
+ // so the Run does not end while a Monitor is still running.
  localTasks = Array.filter(frame.tasks, (task) => task.task_type !== "remote_agent")

- // A live update must not change the expectation.
+ // Someone can move the Issue while the picker is open. Send the Stage
+ // seen on open so the server rejects a move that would overwrite theirs.

- /** A driver belongs to one Run, which may span several CLI turns. */
  export interface Driver {
```
