# TasteLab

**Pick the UI you prefer. Give your coding agent a design skill.**

[Try TasteLab](https://jsdayuan.github.io/tastelab/) · [Open a sample dashboard profile](https://jsdayuan.github.io/tastelab/#v1/dashboard/abbbbaaaabaa) · [简体中文](README.zh-CN.md)

[![Choose between two heading styles on the same mountain photograph](public/cover.png)](https://jsdayuan.github.io/tastelab/)

Choose a scenario and compare 12 pairs of rendered interfaces. Click a design or press **A** or **B**. Leave a question open if neither fits. Each scenario keeps its own progress in your browser.

| Scenario | Specific choices |
| --- | --- |
| Website | Hero composition, alignment, navigation, section labels |
| Dashboard | Navigation, status indicators, data rows, charts |
| Store | Product layout, variant picker, price placement, image framing |
| Mobile | Tab labels, cover, lists, quick actions |

Fine-tune individual choices and switch previews to see how the same visual preferences work across screens. The skill stays scoped to your original scenario.

![Editable design preferences and preview](docs/result.webp)

## Use the result

1. Download the kit and unzip it. Move the complete folder, for example `tastelab-dashboard/`, into [Codex project skills](https://developers.openai.com/codex/skills/) at `.agents/skills/` or [Claude Code project skills](https://code.claude.com/docs/en/skills) at `.claude/skills/`.
2. Start a session in the project. Try “Use the tastelab-dashboard skill to restyle the orders page. Keep its filters and approval behavior intact.”
3. Open `examples/dashboard.html` locally to inspect the visual reference. For other tools, attach `DESIGN.md` and `assets/theme.css` to the task.

## How it works

Eight common choices cover typography, scale, color mode, accent, corners, density, elevation and buttons. Four more target each scenario. Each pair changes one design decision. The site maps choices directly to rules without a model, account or API key. Skipped choices remain open. Theme values for those fields are illustrative defaults. AI output varies by tool and project.

The ZIP includes `SKILL.md`, `DESIGN.md`, CSS variables, a Tailwind v4 theme, JSON tokens and four offline HTML visual examples with local fonts. The examples are static design references. The interface supports English and Chinese. Agent instructions are in English.

Nothing is uploaded by the generator. Share links encode the scenario and choices in the URL fragment. Anyone with the link can read them. Shared profiles are separate from saved answers. You can also save a PNG card.

## Develop

Use Node.js 24 and pnpm 10.33.0.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm check
pnpm dev
```

To contribute a pair, use the same content on both sides, isolate one decision and include a corresponding rule and example. Keep existing v1 answer positions stable. Feedback and examples of how your agent used a profile are welcome in [Issues](https://github.com/jsdayuan/tastelab/issues).

MIT · Generated sample photography · [Font and icon licenses](public/licenses)
