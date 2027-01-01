# Catalog

English | [日本語](CATALOG.ja.md)

## Base configurations

| Name | Path | Covers |
| --- | --- | --- |
| oxlint base | `oxlint/base.json` | JavaScript and TypeScript in everyday development |
| textlint base | `textlint/base.json` | Japanese prose in slides and thesis writing |
| markdownlint base | `markdownlint/base.json` | Markdown structure |
| stylelint base | `stylelint/base.json` | CSS token discipline, specificity cap, and `!important` ban across web apps |

## Per-repository overlays

| Repository | Path | Notes |
| --- | --- | --- |
| presentations | `repos/presentations/` | First consumer, starting with textlint. Contents added when consumption starts |

## Custom rules

None yet. Rules are added one failure at a time; see `AGENTS.md` for the procedure.
