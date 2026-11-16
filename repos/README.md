# Per-repository overlays

Personal repositories keep their own rules and configuration deltas here, one folder per repository, instead of inside the repository itself. A consuming repository references the common configuration plus its own folder here.

- Folder name is the repository name (for example `presentations/`).
- An overlay holds only what differs from the common configuration: extra rules, changed values, extra ast-grep rule directories.
- When a rule in an overlay turns out to be right for every repository, promote it to the common configuration and remove it from the overlay.
- Team repositories are not kept here. Their rules stay inside the team repository (see `docs/consumption.md`).
