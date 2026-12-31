# Repository Guidelines

## Git & Releases

- Use concise English for all commit messages, pull requests, release titles, and changelogs.
- Merge PRs into `main` via merge commit using the PR title; generate release notes from the first-parent merge history.
- Follow SemVer (`MAJOR.MINOR.PATCH[-dev.N]`). Keep the version in `SKILL.md` and `README.md` in sync before tagging or releasing.

## Skill Maintenance

- Keep `SKILL.md` concise; place detailed guidelines in `references/` and reusable code in `templates/`.
- Keep all rules and templates domain-neutral and strictly scoped to Mantine (`@mantine/core`) WebUIs and desktop/WebView GUIs.
- Never commit project-specific branding, secrets, or business logic.
- When a real project uncovers a recurring Mantine layout, styling, or version issue, distill it into one rule in `SKILL.md` or fix the matching file in `templates/`.
