# AGENTS.md

Working rules for this repository. They apply to every agent working here.

## What this repository is

- The canonical source of shared lint configurations and custom rules (oxlint, textlint, ast-grep, markdownlint).
- Consumers pin a commit. There are no releases yet; add tags only when a consumer needs them.

## Adding a rule

1. Start from a real failure. Write down, in one line, what failed and where. That line stays with the rule as its origin note.
2. Before writing a rule, check the cheaper fixes in order: redesign so the failure cannot happen; a type or an existing rule that already catches it; a check the agent can run on its own work. Add a rule only for what remains.
3. Ship a test with every custom rule. ast-grep rules use `sg test` fixtures under `ast-grep/rule-tests/`. Config changes for oxlint and textlint include a small sample that passes and one that fails.
4. Register the rule in `CATALOG.md` and `CATALOG.ja.md` in the same change.

## Conventions

- One rule per file under `ast-grep/rules/`, named after what it forbids or requires.
- Base configurations stay minimal and general.
- Personal rules are centralized here, including rules that only make sense for one repository. Those go under `repos/<repository-name>/`, not into the common configuration and not into the repository itself. When such a rule turns out to be right for every repository, promote it to the common configuration.
- Team repositories are the exception: their rules stay inside the team repository.
- Adding a rule is one piece of work together with bumping the pin in each consuming repository that should receive it. A rule that no consumer has picked up is not finished.
- Origin notes may name the concrete failure while this repository is private. If a rule is ever extracted to a public place, abstract the note first: drop proper nouns and numbers, keep the failure pattern.
- Commit messages: `<area>: <summary>` (for example `ast-grep: forbid direct hover definitions outside the shared stylesheet`).
