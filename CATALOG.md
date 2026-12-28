# Catalog

English | [日本語](CATALOG.ja.md)

## Base configurations

| Name | Path | Covers |
| --- | --- | --- |
| oxlint base | `oxlint/base.json` | JavaScript and TypeScript in everyday development |
| oxlint react | `oxlint/react.json` | React repositories: forbids direct `useEffect` / `useLayoutEffect` / `useInsertionEffect` imports outside `src/shared/effects/`; samples in `oxlint/samples/react-useeffect/` |
| textlint base | `textlint/base.json` | Japanese prose in slides and thesis writing |
| markdownlint base | `markdownlint/base.json` | Markdown structure |

## Per-repository overlays

| Repository | Path | Notes |
| --- | --- | --- |
| presentations | `repos/presentations/` | First consumer, starting with textlint. Contents added when consumption starts |

## Custom rules

| Name | Path | Covers |
| --- | --- | --- |
| no-direct-useeffect | `ast-grep/rules/no-direct-useeffect.yaml` | Catches `React.useEffect` / `React.useLayoutEffect` / `React.useInsertionEffect` calls that bypass the import ban in `oxlint/react.json`. Tests in `ast-grep/rule-tests/no-direct-useeffect.yaml` |
