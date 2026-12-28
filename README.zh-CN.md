# TasteLab

**选出你偏爱的界面，生成给 AI 编程助手的设计 Skill。**

[开始测试](https://jsdayuan.github.io/tastelab/) · [查看后台结果示例](https://jsdayuan.github.io/tastelab/#v1/dashboard/abbbbaaaabaa) · [English](README.md)

[![在同一张照片上比较两种标题字体](public/cover.png)](https://jsdayuan.github.io/tastelab/)

选定场景后，点击喜欢的界面或按 **A**、**B**。每个场景 12 组对比，进度保存在当前浏览器。没有明确偏好的题可以跳过。

| 场景 | 专属偏好 |
| --- | --- |
| 品牌官网 | 首屏构图、对齐、导航、小标题 |
| 后台系统 | 导航、状态、表格行、趋势图 |
| 电商 | 商品布局、规格、价格、图片 |
| 移动端 | 底部导航、封面、列表、快捷操作 |

完成后可逐项调整偏好。切换预览能看到同一套风格在其他界面上的效果，Skill 仍然适用于原场景。

![偏好调整与页面预览](docs/result.webp)

## 使用方法

1. 下载并解压设计包，将完整的场景文件夹（例如 `tastelab-dashboard/`）放进项目的 [Codex](https://developers.openai.com/codex/skills/) 目录 `.agents/skills/` 或 [Claude Code](https://code.claude.com/docs/en/skills) 目录 `.claude/skills/`。
2. 在项目里开启新会话，试试「使用 tastelab-dashboard 重新设计订单页，保留原有筛选和审批逻辑」。
3. 本地打开 `examples/dashboard.html` 查看效果。也可以将 `DESIGN.md` 和 `assets/theme.css` 交给其他开发工具。

## 生成方式

通用题覆盖字体、标题尺寸、明暗、强调色、圆角、密度、层次和按钮。另有四道场景专属题。每组比较一个设计决策，直接将选择映射为规则。无需账号、模型和 API Key。跳过的项目保留为开放决策，示例主题使用默认值。实际生成的界面受模型和项目影响。

压缩包包含 `SKILL.md`、`DESIGN.md`、CSS 变量、Tailwind v4 主题、JSON 设计变量、四份可离线打开的静态 HTML 视觉示例和字体。操作界面提供中英文，Skill 以英文输出。

生成器不上传答案。分享链接在 URL 片段中包含场景和答案，持有链接即可查看。打开分享副本不会覆盖本地进度。也可以保存 PNG 名片。

## 开发

使用 Node.js 24 和 pnpm 10.33.0。

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm check
pnpm dev
```

贡献新题时请保持两侧内容一致，聚焦一个设计决策，补充对应规则和示例，保留 v1 答案顺序。欢迎在 [Issues](https://github.com/jsdayuan/tastelab/issues) 分享实际使用反馈。

MIT · 示例照片由 AI 生成 · [字体和图标许可](public/licenses)
