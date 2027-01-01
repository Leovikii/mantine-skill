# mantine-skill

![Version](https://img.shields.io/badge/version-0.1.0--dev.7-cba6f7?style=flat-square)

An AI agent skill for designing, building, and auditing **Mantine** UIs. Supports `@mantine/core` WebUIs and desktop/WebView GUIs (Electron, Tauri, Wails); automatically reports unsupported stacks when a repository uses another UI library.

## Modes

- **Design & Build**: Verify APIs against the installed version, reuse project patterns and check desktop and narrow layouts.
- **Audit**: Read-only review of an existing Mantine project against layout, token, interaction, and a11y rules, producing a priority-ranked (`P0`/`P1`/`P2`) optimization plan.

## Structure

```text
mantine-skill/
├── SKILL.md                      # Entry point: scope, workflow, defaults and verification
├── AGENTS.md                     # Repo contribution & release rules
├── references/
│   ├── design-rules.md           # Layout, interaction, button tiers, motion, and a11y spec
│   └── theme-catppuccin.md       # Optional dark glassmorphism theme reference
└── templates/
    ├── theme.ts                  # Mantine createTheme starter & soft light variant resolver
    ├── tokens.css                # Surfaces, frosted fixed chrome, anchored modals, reduced motion
    └── patterns.tsx              # AppModal, CardGrid, CardFooter, ActionBar, PresetNumber
```

## Install (Global Skill)

**Windows (PowerShell, from the repository root)**
```powershell
New-Item -ItemType Directory -Force "$HOME\.gemini\config\skills" | Out-Null
New-Item -ItemType Junction -Path "$HOME\.gemini\config\skills\mantine-skill" -Target (Get-Location).Path
```

**macOS / Linux:**
```bash
mkdir -p ~/.gemini/config/skills
ln -s /path/to/mantine-skill ~/.gemini/config/skills/mantine-skill
```

In a project's `AGENTS.md`, add one line: follow global `mantine-skill` for UI work, and keep only project-specific navigation, branding, and exceptions in `docs/design.md`.

## Versioning

SemVer `MAJOR.MINOR.PATCH[-dev.N]`:
- Current: **`0.1.0-dev.7`**
- Increment `-dev.N` during development; release `0.1.0` once stabilized.
