// References the shared base deployed by dotfiles (~/.config/lint-configs/).
// For public or CI-standalone repositories where ~/.config/lint-configs/ is not
// present, copy stylelint/base.json rules into this file and pin the commit SHA.
export default {
  extends: ["~/.config/lint-configs/stylelint/base.json"],
  overrides: [
    {
      files: ["**/tokens.css"],
      rules: {
        "color-no-hex": null,
        "color-named": null,
        "function-disallowed-list": null,
      },
    },
  ],
};
