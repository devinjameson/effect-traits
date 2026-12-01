# Effect Traits

Reusable [Traits](https://traits.sh/) for Effect and Effect UI projects. Each Markdown file in `.agents/traits/` contains one approved coding preference. Adopt only the rules that fit your project.

## Using the rules in a project

1. Choose a commit from this repository and the rules you want. To inspect a rule at that exact revision, use `git -C ~/Repos/effect-traits show <commit>:.agents/traits/<name>.md`.
2. Copy those files into the consuming project's `.agents/traits/`. Keep their filenames and contents intact. If a name already exists, review the diff rather than overwriting it. Leave unrelated project rules alone.
3. Commit the selected files with the consuming project and record the source commit there, outside `.agents/traits/`. Updating is explicit: pick a newer commit and review the changes. No symlink or global Traits installation is required to share the files.

Propose new rules where the example arose. Promote a rule here only after its wording is approved and it makes sense beyond that project. Provider configuration, credentials, the SQLite database, and review history stay local; this repository is a rule collection, not a configured Traits service.
