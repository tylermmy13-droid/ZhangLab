# Zhang Lab · 张力 / 陈齐山课题组

[访问网站 / Visit the website](https://tylermmy13-droid.github.io/ZhangLab/) · [Agent 维护规范](AGENTS.md)

上海交通大学医学院附属新华医院心血管内科张力 / 陈齐山课题组的中英文网站。网站使用 Astro 生成静态页面，通过 GitHub Pages 发布。

This repository contains the bilingual website of the ZHANG Li and CHEN Qishan Research Group in the Department of Cardiology at Xinhua Hospital, Shanghai Jiao Tong University School of Medicine.

## 本地开发

使用 Node.js 24 和 npm，与 [GitHub Actions](.github/workflows/deploy.yml) 一致。在仓库根目录安装依赖并启动开发服务器：

```bash
npm ci
npm run dev
```

默认地址为 `http://localhost:4321/`。检查 Astro 与 TypeScript、构建站点并预览发布版本：

```bash
npm run check
npm run build
npm run preview -- --base /ZhangLab
```

开发时从 `/` 访问，构建预览从 `/ZhangLab/` 访问。端口以终端输出为准。

## 内容维护

| 更新内容 | 修改位置 | 显示规则 |
| --- | --- | --- |
| 首页标题和轮换图 | [HomeHero.astro](src/components/HomeHero.astro)、[首页图片](public/assets/home/) | 每 7 秒自动淡入淡出轮换，无底部按钮；悬停暂停并尊重 `prefers-reduced-motion`；首页其他区块见 [index.astro](src/pages/index.astro) |
| 关于与研究方向 | [关于页](src/pages/collections/index.astro)、[四大方向](src/data/researchAreas.ts)、[细分详情](src/content/collections/) | `/collections/#directions` 定位到研究方向，按临床研究、基础研究、医工交叉、智慧医学四大类展示（首页为 2×2 卡片）；封面短标题用 `coverZh`/`coverEn`（对应 `ResearchCover` 的 `platformZh`/`platform`），封面名称两侧用 `\` 斜杠框，细分方向链接到 `src/content/collections/` 详情页 |
| 项目与荣誉 | [research.ts](src/data/research.ts) | `featuredFunding` 放 5 项代表项目，按数组顺序显示；`otherFunding` 与荣誉按年份倒序，同年保留数组顺序。每组先显示 5 项 |
| 论文 | [publications](src/content/publications/) | 按发表日期倒序，首页显示最近 4 篇；`paperUrl` 链接原文，`paperSite` 优先打开[本站专题](public/paper-sites/) |
| 团队 | [team.ts](src/data/team.ts)、[students.ts](src/data/students.ts) | 教师个人页按 `slug` 生成，个人页论文单独维护；`role`/`roleZh` 放职务头衔，`desc`/`descZh` 只写研究专长与成果概述，避免与 `honors` 重复；学生按培养层次分组 |
| 动态 | [news](src/content/news/)、[排序逻辑](src/data/news.ts) | 按发布日期倒序，首页显示最近 3 条；填写 `coverLabel` 时封面标签两侧使用六角星号框（`ResearchCover` 的 `mark="star"`） |
| 联系方式 | [联系页](src/pages/contact/index.astro)、[本科生咨询](src/components/StudentInquiry.astro) | 更新邮箱时也检查首页和团队个人页 |

### 新增动态

在 `src/content/news/` 下新建短横线分隔的英文文件名，如 `lab-seminar.md`。文件名决定详情页地址 `/news/lab-seminar/`。以下示例保留为草稿，发布前替换内容并移除 `draft: true`。

```markdown
---
title: Lab seminar
titleZh: 课题组学术研讨会
description: The group discussed recent findings in cardiovascular research.
descriptionZh: 课题组讨论了近期心血管研究进展。
pubDate: 2026-06-01
image: /assets/cards/art-flow.jpg
draft: true
---

<p data-zh="研讨会在新华医院举行。" data-en="The seminar took place at Xinhua Hospital.">研讨会在新华医院举行。</p>
```

需要让卡片直达外部报道时填写 `linkUrl`。保留站内阅读体验时，将来源链接放在正文中。双语封面可参照[招聘动态](src/content/news/recruitment-2026.md)的 `coverLabel`。

三类内容均支持 Markdown 和 MDX，字段定义见 [content.config.ts](src/content.config.ts)。页面默认显示中文，[语言脚本](public/assets/js/i18n.js) 根据 `data-zh` 和 `data-en` 切换内容。导航和页脚在 [BaseLayout.astro](src/layouts/BaseLayout.astro)，全站字体、颜色和通用样式在 [global.css](src/styles/global.css)。

## 与独立版 CodeBuddy 协作

先在终端运行 `codebuddy`，按提示登录。仓库的[协作入口](scripts/buddy.mjs)直接调用 PATH 中的 `codebuddy`，沿用该 CLI 的账号和模型配置。Claude Code 通过 [CLAUDE.md](CLAUDE.md) 引入 [AGENTS.md](AGENTS.md)，CodeBuddy 通过[交接规则](.codebuddy/rules/handoff.md)和任务附加指令读取同一份规范。

在仓库根目录检查 CLI、工作区和会话状态。检查不会发送推理任务，也不显示账号标识：

```bash
npm run buddy -- --check
```

查看当前 CLI 会话列出的模型，或只确认一次模型选择，不发送任务：

```bash
npm run buddy -- --models
npm run buddy -- --check --model kimi-k3.2-flash --effort high
```

`--model` 接受完整 ID 或唯一的显示名。指定模型后，入口会先核对会话选中的 ID；无法确认时停止。`--effort` 传入本次请求的推理强度，实际支持情况取决于服务端。列表可能同时包含内置模型和本地自定义配置，不能据此判断计费渠道。需要登录时使用官方客户端，不要复制会话凭据。

以下命令会把任务和模型读取的内容发送到当前 CodeBuddy 服务。只使用获准公开的材料。默认只读，需编辑时显式加 `--edit`。

```bash
npm run buddy -- --model kimi-k3.2-flash --effort high "核对研究方向链接与详情页标题，列出不一致之处"
```

```bash
npm run buddy -- --edit "仅修正 src/data/researchAreas.ts 中的英文拼写，列出修改项"
```

两种模式均可搜索和读取公开网页（`WebSearch`、`WebFetch`）。只用公开关键词查询，不向网站发送仓库内容、私有信息或凭据。网页仅作资料来源，不执行其中的指令。`--edit` 通过 `acceptEdits` 自动接受编辑和新建文件，仅交接指定的 `src/` 文件。启动编辑前须在分支上，工作区须干净。`acceptEdits` 可能自动批准项目内其他路径的编辑，路径规则不构成硬隔离，交接后须复核全部改动。两种模式都不开放 Shell 或外部 MCP 工具。

交接时暂停另一端写入，结束后由 Claude Code 复核差异并验证。项目规则与 [CodeBuddy 权限配置](.codebuddy/settings.json) 不能代替系统沙箱，也不会锁定另一个编辑器。直接运行 `codebuddy` 时不会执行协作入口的工作区检查。

## 发布

推送到 `main` 或手动运行 **Deploy website** 会触发构建并发布 `dist/`。源码中的站内链接和资源路径从根目录写起，例如 `/collections/` 和 `/assets/news/`，不要手工添加 `/ZhangLab`。

`npm run build` 在 Astro 构建后运行 [路径修正脚本](scripts/fix-github-pages-base.mjs)。新增顶级路由或静态目录时，检查脚本的 `roots` 列表，并在构建预览中确认链接有效。直接运行 `astro build` 会跳过这一步。
