# mantine-skill

`v0.1.0-dev.1`

面向 **Mantine** 项目的 AI Agent Skill，用于规范新界面设计实现与现有项目 UI 审计优化。适用于基于 `@mantine/core` 的 WebUI 及桌面 WebView GUI（Electron / Tauri / Wails 等）；非 Mantine 项目触发时会自动提示不支持。

## 能力

- **设计 / 开发**：先查官方 `llms.txt` → 列结构 → 复用已验证的主题/样式/组件骨架 → 宽窄屏视觉自检。
- **项目审计**：只读扫描现有 Mantine 项目的主题、样式、交互与渲染问题，输出按优先级排序的优化方案。

## 目录

```text
mantine-skill/
├── SKILL.md                      # 入口：前置校验、双模式流程、硬规则与反模式
├── references/
│   ├── design-rules.md           # 布局、交互、按钮语义、动效与无障碍规范
│   └── theme-catppuccin.md       # 可选暗色磨砂主题参考（可自由换色）
└── templates/
    ├── theme.ts                  # Mantine 主题与柔和 light 变体解析器
    ├── tokens.css                # 表面材质、吸顶磨砂、弹窗与减少动效样式
    └── patterns.tsx              # AppModal / CardGrid / CardFooter / ActionBar / PresetNumber
```

## 安装（全局 Skill）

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

在具体项目的 `AGENTS.md` 中只需补一句：前端 UI 遵循全局 `mantine-skill`，仅在本项目 `docs/design.md` 记录业务导航、品牌色与例外项。

## 版本规则

采用语义化版本 `MAJOR.MINOR.PATCH[-dev.N]`：
- 当前版本：**`0.1.0-dev.1`**（`0.1.0` 首个开发版）
- 开发迭代递增 `-dev.N`，稳定后发布 `0.1.0`
