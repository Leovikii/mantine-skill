# mantine-skill

![Version](https://img.shields.io/badge/version-0.1.0--dev.4-f5c2e7?style=flat-square)

An AI agent skill for designing, building, and auditing **Mantine** UIs. Supports `@mantine/core` WebUIs and desktop/WebView GUIs (Electron, Tauri, Wails); automatically reports unsupported stacks when a repository uses another UI library.

## Modes

- **Design & Build**: Check official `llms.txt` → outline structure → apply verified theme/CSS/component templates → run desktop & mobile visual self-check.
- **Audit**: Read-only review of an existing Mantine project against layout, token, interaction, and a11y rules, producing a priority-ranked (`P0`/`P1`/`P2`) optimization plan.

## Structure

```text
mantine-skill/
├── SKILL.md                      # Entry point: scope check, two modes, hard rules, anti-patterns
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

**Windows (PowerShell):**
```powershell
New-Item -ItemType Directory -Force "$HOME\.gemini\config\skills" | Out-Null
New-Item -ItemType Junction -Path "$HOME\.gemini\config\skills\mantine-skill" -Target "C:\Users\vki\Documents\GitHub\mantine-skill"
```

**macOS / Linux:**
```bash
mkdir -p ~/.gemini/config/skills
ln -s /path/to/mantine-skill ~/.gemini/config/skills/mantine-skill
```

In a project's `AGENTS.md`, add one line: follow global `mantine-skill` for UI work, and keep only project-specific navigation, branding, and exceptions in `docs/design.md`.

## Versioning

SemVer `MAJOR.MINOR.PATCH[-dev.N]`:
- Current: **`0.1.0-dev.4`** (fourth development build of `0.1.0`)
- Increment `-dev.N` during development; release `0.1.0` once stabilized.
