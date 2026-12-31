# lint-configs

English | [日本語](README.ja.md)

Shared lint configurations and custom rules, consumed across repositories at a pinned commit.

This repository is the canonical source for the lint setup used in personal development, slide decks, and thesis writing. Dotfiles and individual repositories do not keep their own copies of the shared parts; they pin this repository and reference or copy from it.

## Contents

| Directory | What it holds |
| --- | --- |
| `oxlint/` | Base configuration for oxlint (JavaScript and TypeScript) |
| `textlint/` | Base configuration for textlint (Japanese prose) |
| `ast-grep/` | Structural pattern rules (`rules/`) and their tests (`rule-tests/`) |
| `markdownlint/` | Base configuration for markdownlint |
| `stylelint/` | Base configuration for Stylelint (CSS tokens, specificity, `!important`) |
| `repos/` | Per-repository overlays for personal repositories: their own rules and configuration deltas, kept here instead of in each repository |
| `templates/` | Thin per-repository config files that reference the shared base |
| `docs/` | How repositories consume this repository |

See [CATALOG.md](CATALOG.md) for the list of configurations and rules.

## How rules get added

A rule is added when a real failure has happened and the cheaper fixes do not cover it. Before adding a rule, work through these questions in order:

1. Can the code be redesigned so this failure cannot happen?
2. Can a type or an existing lint rule catch it automatically?
3. Can the agent catch it by running and checking its own work?
4. Does it really need a new rule?

Each custom rule records the failure it came from in one line, and ships with a test. See `AGENTS.md` for the working rules of this repository.

## Consumption

Repositories consume this repository at a pinned commit. Team repositories do not reference this repository; rules they need are abstracted and copied into their own configuration. Details are in [docs/consumption.md](docs/consumption.md).
