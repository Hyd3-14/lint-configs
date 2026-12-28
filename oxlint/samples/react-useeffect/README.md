# react-useeffect のサンプル

`oxlint/react.json` の検証用。消費側のリポで次の配置にして oxlint を実行すると結果が分かれる。

- `fail.tsx` を `src/` 側に置く: `eslint(no-restricted-imports)` の error になり、代替一覧のメッセージが出る
- `pass.tsx` を `src/shared/effects/useEventListener.ts` として置く: 許可リスト側のため error にならない

検証済み: 2026-12-11、oxlint 1.96.0 で上記のとおり分かれることを確認した。
