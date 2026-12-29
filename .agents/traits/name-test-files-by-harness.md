---
name: name-test-files-by-harness
subject: TypeScript test files in Effect UI applications.
requirement: >-
  Put the harness before .test.ts. Use .story.test.ts for Story,
  .scene.test.ts for Scene, .command.test.ts for a Command tested against
  its service, .play.test.ts for Play and .e2e.test.ts for a journey
  against the running application in a real browser. Use .test.ts for
  ordinary tests.
applicability: >-
  Choose the harness that drives the test. A Scene that inspects a Command
  is still a Scene. Directory placement follows the project's test layout.
purpose: Readers can tell which environment a test needs from its filename.
---

```text
Composer.scene.test.ts
Composer.play.test.ts
Issues.e2e.test.ts
```
