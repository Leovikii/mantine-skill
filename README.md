# mantine-skill

A reusable AI Agent Skill for designing, implementing, and reviewing **Mantine** web consoles, dashboards, and admin UIs.

It pairs a concise design specification with battle-tested Mantine theme/CSS/component templates and a browser visual self-check workflow—so agents stop improvising inconsistent layouts, colors, and modal behaviors from prose alone.

## Structure

```text
mantine-skill/
├── SKILL.md                      # Main skill entry: workflow, hard rules, anti-patterns, self-check
├── references/
│   ├── design-rules.md           # Full layout, interaction, hierarchy, motion, and a11y rules
│   └── theme-catppuccin.md       # Optional dark glassmorphism theme (Catppuccin Mocha)
└── templates/
    ├── theme.ts                  # Mantine createTheme starter + soft light variant resolver
    ├── tokens.css                # Surface materials, sticky frosted chrome, modal/a11y base CSS
    └── patterns.tsx              # Reusable AppModal, CardGrid, ActionBar, PresetNumber, states
```

## Installation (Global Skill)

Link this repository into your global Antigravity skills directory so it auto-activates on any Mantine project without polluting non-frontend workspaces.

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

## Usage in Projects

1. **Automatic**: When working in any Mantine project (creating pages, styling, building forms/modals, or reviewing UI), the agent loads `mantine-skill` on demand.
2. **Project-level override**: In each project's `AGENTS.md`, add one line such as:
   > Frontend UI follows the global `mantine-skill` guideline; only project-specific navigation, branding, and domain exceptions belong in `docs/design.md`.
3. **Continuous improvement**: Whenever a manual UI review catches a recurring layout or styling bug, fold it back into `SKILL.md` (anti-patterns) or `templates/` so future projects inherit the fix.
