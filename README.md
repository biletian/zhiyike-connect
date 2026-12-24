<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/banner-dark.jpg">
    <img src="docs/readme/banner-light.jpg" alt="知一刻 Zhiyike v4.0 — AI 资讯，一事一卡" width="100%">
  </picture>
</p>

<p align="center">
  <strong>AI 资讯，一事一卡 · 为个人判断服务，不制造热点</strong>
</p>

<p align="center">
  <a href="https://zhiyike.cn/">🌐 官网 Site</a> ·
  <a href="https://zhiyike.cn/2026/">⏳ 2026 年度时间轴 Timeline</a> ·
  <a href="https://zhiyike.cn/daily/">📰 每日日报 Daily</a> ·
  <a href="https://zhiyike.cn/products/">🧩 产品档案 Products</a> ·
  <a href="https://zhiyike.cn/concepts/">🧠 概念库 Concepts</a> ·
  <a href="https://zhiyike.cn/mcp">⚡ MCP</a> ·
  <a href="https://zhiyike.cn/rss.xml">📡 RSS</a> ·
  <a href="https://zhiyike.cn/podcast.xml">🎙️ 播客 Podcast</a> ·
  <a href="https://github.com/biletian/awesome-ai-news-sources-zh">📚 195+ 信源清单</a>
</p>

<p align="center">
  <a href="https://github.com/biletian/zhiyike-connect/stargazers"><img src="https://img.shields.io/github/stars/biletian/zhiyike-connect?style=flat-square&color=C8252C" alt="GitHub stars"></a>
  <a href="https://glama.ai/mcp/connectors/cn.zhiyike/zhiyike"><img src="https://glama.ai/mcp/connectors/cn.zhiyike/zhiyike/badges/score.svg" alt="Zhiyike MCP connector"></a>
  <a href="https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.biletian/zhiyike"><img src="https://img.shields.io/badge/MCP_Registry-io.github.biletian%2Fzhiyike-2ea44f?style=flat-square" alt="MCP Registry"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/biletian/zhiyike-connect?style=flat-square" alt="License: MIT"></a>
  <a href="https://github.com/biletian/zhiyike-connect/releases/latest"><img src="https://img.shields.io/github/v/release/biletian/zhiyike-connect?style=flat-square" alt="Release"></a>
</p>

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-biletian-zhiyike-connect-da330d36/badge.svg)](https://www.tensorblock.co/mcp/servers/github-biletian-zhiyike-connect-da330d36)

---

**知一刻（Zhiyike）** 是一个免费、只读、无需账号与 API Key 的中文 AI 资讯台：每天从 **195+ 公开一手信源** 核实整理 AI 行业动态、产品更新、官方文档与深度概念词条，坚持 **「一事一卡，保留原始出处」**。支持中、英、日、韩四语阅读，可通过 **网页（v4.4）、《2026 AI 圈大事件全景时间轴》年度特辑、《知一刻早咖啡》每日播客、远程 MCP、Skill 与 RSS** 直接接入你的日常工作流与 AI Agent。

> **Zhiyike (知一刻)** is a free, read-only desk for verified AI news (ZH/EN/JA/KO): one card per real event, with primary sources preserved. Explore the web desk (v4.4), the interactive [2026 AI Chronicle Timeline](https://zhiyike.cn/2026/), daily AI Morning Espresso podcast, remote Streamable HTTP MCP, Skill, or RSS — no account and no API key required.

<p align="center">
  <a href="https://biletian.github.io/zhiyike-connect/film/"><img src="docs/film/cover.jpg" alt="播放知一刻宣传片《咖啡还热着》（01:50）" width="100%"></a>
  <br>
  <a href="https://biletian.github.io/zhiyike-connect/film/">观看知一刻宣传片《咖啡还热着》 · 01:50 · Watch the film</a>
</p>

---

## ⚡ 10 秒接入 · Install in One Copy

### 1. Remote MCP（推荐 · 零密钥）

`https://zhiyike.cn/mcp` · Streamable HTTP · No API Key

适用于 **Claude Desktop / Cursor / Windsurf / Cherry Studio / Antigravity** 等主流客户端：

```json
{
  "mcpServers": {
    "zhiyike": {
      "url": "https://zhiyike.cn/mcp"
    }
  }
}
```

若客户端需要显式指定传输方式，请添加 `"type": "http"`（Streamable HTTP，非 SSE）。**Claude Code** 一行命令接入：

```bash
claude mcp add --transport http zhiyike https://zhiyike.cn/mcp
```

也可以直接复制下面这句话发给你的 AI 助手：

> 请帮我添加并连接知一刻只读 MCP，地址：https://zhiyike.cn/mcp，连接方式：Streamable HTTP。
>
> 复制即可。保存地址不算接通，客户端列出六个只读工具才算连上。

### 2. Agent Skill（Python 3.10+）

Skill 不修改你的 MCP 配置，仅需 Python 3.10+ 及访问 `https://zhiyike.cn` 的网络环境。v1.4.0 仅新增播客 RSS 与网站能力说明，已安装的 Skill 无需更新。

- 安装指南：<https://zhiyike.cn/skills/install.html>
- 官方下载：<https://zhiyike.cn/skills/zhiyike-reader.zip>
- [从 GitHub 下载 Skill](https://github.com/biletian/zhiyike-connect/releases/download/v1.4.0/zhiyike-reader.zip)
- SHA-256：`78b91793e3fd971e151d332cbd453ce205dcab470f2e43bbe5149b44de8d120f`（8149 bytes）

### 3. RSS 订阅

- 推荐订阅 <https://zhiyike.cn/rss.xml>
- [GitHub 备用地址](https://raw.githubusercontent.com/biletian/zhiyike-connect/main/rss.xml) 可能稍晚更新，两个地址选一个即可。

**v1.3.1 · 2026-12-14**　修复了部分阅读器只显示一句摘要、文末链接打开首页的问题。

在 Folo 的文章列表里选中新闻，就能在阅读区直接看知一刻的解读和核心要点。有配图的新闻也会显示图片。点击「信息源」可读发布者原文，点击文末「在知一刻查看完整卡片」可打开这条新闻的详情页。

**已订阅的用户无需重新订阅。** 订阅地址和文章编号保持不变。Folo 已保存的旧文章可能仍显示短版，可以打开一篇新收到的新闻查看效果。

> **RSS update · Dec 14, 2026** — Read Zhiyike’s analysis, key points and available images directly in Folo. The source link opens the publisher’s article. The footer now opens the matching Zhiyike story. Keep your existing subscription. Older entries may still show the short summary.

### 4. 《知一刻早咖啡》播客订阅 · Daily Podcast RSS

- **播客 RSS 地址**：<https://zhiyike.cn/podcast.xml>
- **更新时间**：每个工作日早上 `08:20`（北京时间）准时更新，每期约 8 分钟（5 条高密度 AI 科技短讯 + 1 个深度轻解读）。
- **收听方式**：可直接在 [知一刻首页](https://zhiyike.cn/) 右上角黑胶唱机卡片收听（支持跨页悬浮连续播放），或将上述 RSS 地址粘贴到 **苹果播客（Apple Podcasts）、小宇宙、Pocket Casts、Overcast** 等播客客户端订阅。

> **Daily AI Podcast (`Morning Espresso`)** — New 8-minute Mandarin AI briefing every weekday at 08:20 (UTC+8): 5 high-signal AI news updates plus 1 focused deep dive. Listen on [zhiyike.cn](https://zhiyike.cn/) or subscribe via `https://zhiyike.cn/podcast.xml` in Apple Podcasts / Pocket Casts.

---

## ✨ v4.4 全新界面一览 · Interface Showcase

### 今日动态 · 轻画廊首页（Verified Daily Feed）
<p align="center">
  <img src="docs/readme/home.png" alt="知一刻 v4.4 今日动态首页（含 2026 年度特辑封面与早咖啡播客）" width="100%">
</p>

### ⏳ 《2026 AI 圈大事件全景时间轴》年度特辑 · [zhiyike.cn/2026/](https://zhiyike.cn/2026/)
> 25 项现象级大事件 · 105 个多源核验节点 · 31 家官方品牌徽标 · 支持月份/阵营/关键词交互筛选、因果脉络翻阅与 3200px 超清全景长图保存。
<p align="center">
  <a href="https://zhiyike.cn/2026/"><img src="docs/readme/timeline-2026.png" alt="2026 AI 圈大事件全景时间轴｜知一刻年度全景特辑" width="100%"></a>
</p>

### 核心频道矩阵 · Core Channels

<table>
  <tr>
    <td width="50%">
      <strong>📰 知一刻日报 · 月历回溯 &amp; 一键分享卡</strong><br>
      每天早 8 点定格一期，支持月历按期检索，一键生成微信长图与小红书 3:4 组图。<br><br>
      <img src="docs/readme/daily.png" alt="知一刻 v4.0 日报与月历选择器" width="100%">
    </td>
    <td width="50%">
      <strong>📄 单条深读 · 一事一卡 &amp; 关键细节拆解</strong><br>
      保留全部原始出处链接，提炼核心要点、关键细节与受众判断，支持一键生成高清分享卡。<br><br>
      <img src="docs/readme/detail.png" alt="知一刻 v4.0 单条新闻详情页" width="100%">
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>🧩 AI 产品档案 · 115+ 厂商时间线</strong><br>
      把散落在新闻流里的模型与产品更新沉淀到对应厂商名下，随时追溯历史版本。<br><br>
      <img src="docs/readme/products.png" alt="知一刻 v4.0 AI 产品档案" width="100%">
    </td>
    <td width="50%">
      <strong>🧠 AI 概念库 · 61 篇五步聊透词条</strong><br>
      从大白话定义、运作机制、现实应用、避坑对比到关联图谱，系统化拆解核心 AI 术语。<br><br>
      <img src="docs/readme/concepts.png" alt="知一刻 v4.0 AI 概念库" width="100%">
    </td>
  </tr>
</table>

### MCP / Skill / RSS 可视化接入中心
<p align="center">
  <img src="docs/readme/connect.png" alt="知一刻 v4.0 MCP 接入页" width="100%">
</p>

---

## 🏗️ 核实与去重架构 · How It Works

```mermaid
flowchart LR
    A["193+ 公开信源<br/>官网 / X / 媒体 / 论文 / GitHub"] --> B["内容清洗与软文拦截<br/>去标题党 / 挡水文与展会通稿"]
    B --> C["72h 跨天事件去重<br/>中英文品牌别名归一化 + 语义裁判"]
    C --> D["逐条原文核实<br/>核对时间、数据与原始出处"]
    D --> E["一事一卡公开库<br/>Web · Podcast · MCP · Skill · RSS"]
```

- **一事一卡（One Card Per Event）**：多家媒体报道同一事件自动归并成一张卡片，只补充新事实与出处，不刷屏重复。
- **宁缺毋滥（Strict Verification Gate）**：未读到原文、事实冲突、纯公关通稿或无实质信息的条目留在内部队列，不进入公开站与 MCP。
- **纯粹只读（Read-Only & Zero-Key）**：MCP、Skill、RSS 与网站共享同一套公开核实数据，无需登录，不会修改任何数据。

---

## 🛠️ 6 个只读 MCP 工具 · MCP Tools

| Tool | 说明（中文） | Description (EN) | Access |
| :--- | :--- | :--- | :--- |
| `list_news` | 按日期或关键词检索已核实 AI 新闻 | Published news by date or keyword | `read-only` |
| `get_news_detail` | 获取单条事件完整正文、要点与全部出处 | One story plus all primary sources | `read-only` |
| `search_library` | 检索公开 AI 产品档案与 61 篇深度概念词条 | Public AI products or concepts | `read-only` |
| `list_reports` | 获取每日/每周/每月简报期号索引 | Daily, weekly & monthly report index | `read-only` |
| `get_report` | 读取指定一期完整日报或周报内容 | Full content of one report issue | `read-only` |
| `github_trending` | 获取每日/每周 GitHub AI 开源热榜快照 | Saved GitHub AI day/week snapshot | `read-only` |

---

## 🔗 相关链接 · Links & Related

- **知一刻官网**：<https://zhiyike.cn/>
- **《2026 AI 圈大事件全景时间轴》年度特辑**：<https://zhiyike.cn/2026/>
- **《知一刻早咖啡》播客 RSS**：<https://zhiyike.cn/podcast.xml>
- **195+ 中文 AI 信源清单（CC0 开源）**：[biletian/awesome-ai-news-sources-zh](https://github.com/biletian/awesome-ai-news-sources-zh)
- **Official MCP Registry**：<https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.biletian/zhiyike>（`io.github.biletian/zhiyike`）
- **Glama MCP Directory**：<https://glama.ai/mcp/connectors/cn.zhiyike/zhiyike>
- **Showcase Page · 展示页**：<https://biletian.github.io/zhiyike-connect/>
- [**Release v1.4.0 · 《知一刻早咖啡》播客 RSS 上线与四语升级**](https://github.com/biletian/zhiyike-connect/releases/tag/v1.4.0)

---

## 📈 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=biletian/zhiyike-connect&type=Date)](https://www.star-history.com/#biletian/zhiyike-connect&Date)
