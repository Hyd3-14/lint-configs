# カタログ

[English](CATALOG.md) | 日本語

## 共通設定

| 名前 | パス | 対象 |
| --- | --- | --- |
| oxlint base | `oxlint/base.json` | 普段の開発の JavaScript と TypeScript |
| textlint base | `textlint/base.json` | スライドと卒論の日本語の文章 |
| markdownlint base | `markdownlint/base.json` | Markdown の構造 |
| stylelint base | `stylelint/base.json` | Web アプリ共通の CSS トークン強制・詳細度上限・`!important` 禁止 |

## リポごとの上乗せ

| リポジトリ | パス | 備考 |
| --- | --- | --- |
| presentations | `repos/presentations/` | 最初の消費側。textlint から始める。中身は取り込み開始時に足す |

## カスタムルール

まだない。ルールは失敗が起きるたびに 1 件ずつ足す。手順は `AGENTS.md` にある。
