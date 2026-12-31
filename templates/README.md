# Templates

Thin per-repository configuration files. Copy the ones a repository needs into its root and adjust the paths if the deployment location differs.

The templates assume dotfiles has deployed this repository to `~/.config/lint-configs/` on the machine. Where a tool does not follow `extends` or the deployed path, copy the base configuration into the repository instead and pin it there.

| File | Goes to | References |
| --- | --- | --- |
| `.oxlintrc.json` | repository root | `oxlint/base.json` |
| `.textlintrc.json` | repository root | `textlint/base.json` |
| `sgconfig.yml` | repository root | `ast-grep/rules/` |
| `stylelint.config.mjs` | repository root or `web/` | `stylelint/base.json` |
