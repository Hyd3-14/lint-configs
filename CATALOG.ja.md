# カタログ

[English](CATALOG.md) | 日本語

## 共通設定

| 名前 | パス | 対象 |
| --- | --- | --- |
| oxlint base | `oxlint/base.json` | 普段の開発の JavaScript と TypeScript |
| oxlint react | `oxlint/react.json` | React リポ用。`src/shared/effects/` の外での `useEffect` / `useLayoutEffect` / `useInsertionEffect` の直接 import を禁止する。サンプルは `oxlint/samples/react-useeffect/` |
| textlint base | `textlint/base.json` | スライドと卒論の日本語の文章 |
| markdownlint base | `markdownlint/base.json` | Markdown の構造 |

## リポごとの上乗せ

| リポジトリ | パス | 備考 |
| --- | --- | --- |
| presentations | `repos/presentations/` | 最初の消費側。textlint から始める。中身は取り込み開始時に足す |

## カスタムルール

| 名前 | パス | 対象 |
| --- | --- | --- |
| no-direct-useeffect | `ast-grep/rules/no-direct-useeffect.yaml` | `oxlint/react.json` の import 禁止を迂回する `React.useEffect` / `React.useLayoutEffect` / `React.useInsertionEffect` の呼び出しを検出する。テストは `ast-grep/rule-tests/no-direct-useeffect.yaml` |
