# Consumption

How each kind of repository takes in these configurations. Every consumer pins a commit of this repository.

## Dotfiles

Dotfiles pins this repository by commit, the same way it pins its skill sources, and deploys the contents to `~/.config/lint-configs/` on each machine. Dotfiles keeps only the intake and deployment wiring; the configuration text lives here.

The intake mechanism (riding on the existing skill lock, or a small dedicated lock) is decided when the wiring is built.

## Personal repositories

Personal repositories do not keep their own lint rules. Their rules and configuration deltas live in this repository under `repos/<repository-name>/`, next to the common configuration.

A personal repository places a thin configuration from `templates/` at its root and references the deployed base under `~/.config/lint-configs/`: the common configuration plus its own overlay.

Where reproducibility matters more than staying current, copy the configuration into the repository instead of referencing it, and update the copy deliberately.

Version bumps travel as update pull requests, the same shape as the dotfiles skill updates. Until that automation exists, bumps are manual.

## Team repositories

Team repositories do not reference this repository, and no pointer to it is placed inside them. A rule a team repository needs is abstracted (proper nouns and numbers removed, failure pattern kept) and copied into that repository's own configuration. If this repository is ever published, consuming it as an external package is a separate decision at that time.
