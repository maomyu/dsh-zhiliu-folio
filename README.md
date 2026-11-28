# 知流 Folio · DeepSeek Harness 插件

把「收藏 → 判断 → 选题 → 成稿 → 复盘」收进一条本机知识流。

原项目是 AI Studio 上的独立 Web App（知流 Folio）。这里按 DSH 的扩展方式重写：知识库在宿主进程里，Agent 通过工具读写；界面是 DSH 主区的一个工作台页面；对话仍用 DSH 原生会话，不再自带聊天后端，也不再依赖 Firebase / Gemini Key。

![今日选题](docs/screenshots/today.png)

## 它做什么

| 页面 | 你在这里做的事 |
|---|---|
| 今日选题 | 一天最多三条候选：主线 + 探索；每条绑定资料库条目，写清切入角度与「为什么是现在」 |
| 成品台 | 一篇 X 串推（thread），可选开头、看事实锚点、记录发布与效果 |
| 关注分类 | 按现行 / 待复核 / 已过时筛选资料，读摘要、置顶、改追踪频率 |
| 演进 | 新资料替代旧结论：提案 → 接受或保留，旧条目退场但不删除 |
| 复盘 | 播放、互动、增粉、线索与「效果 / 人工分钟」的杠杆 |

对话就在工作台左边：左边是 DSH 原生对话，右边是资料、选题与成稿。换选题、写成稿、巡检、复盘这些按钮只把话写进输入框，你按回车才发送。

## 对话在工作台里

侧栏点「知流 Folio」打开的是同一篇对话：左栏原生对话、右栏工作台，中间可拖动。右上「新对话」在同一个工作台里换一篇新对话，右栏资料不丢。

## Agent 工具

安装后在任何对话里都能用，直接说人话即可：

`folio_status` · `folio_capture` · `folio_search` · `folio_read` · `folio_update` · `folio_evolve` · `folio_propose` · `folio_deliverable` · `folio_reward` · `folio_persona`

工具只读写本机知识库，不代取平台数据、不生成图、不发布。取原文、转录、出图和发布仍归各自的工作台。

## 安装

插件包：`dsh-zhiliu-folio-<版本>.tgz`。

在 DSH 的「插件」里从本地安装这个 tgz，或在 profile 的依赖里登记：

```json
"dsh-zhiliu-folio": "file:/绝对路径/dsh-zhiliu-folio-0.1.3.tgz"
```

`dsh.profile.bundles` 里需要有 `dsh-zhiliu-folio`。安装后刷新页面，左侧出现「知流 Folio」。

要求：DSH `>=0.2.2-rc.3 <0.3.0`，Node `>=22.15`。

## 数据

全部在一个 JSON 文件里：

```
~/.dsh/zhiliu-folio/data.json
```

- 原子写入，写入排队；坏文件会先改名成 `data.json.broken-<时间戳>`，不会被静默覆盖。
- 第一次打开会放一组带「示例」标记的数据，右上角「清空示例」可一键移除。
- 没有云同步；备份就是复制这个文件。

## 设计

- 纸张与朱砂：暖纸底、衬线标题、朱砂强调，跟随 DSH 的深浅色（`light-dark()`）。
- 五个页面共享同一套留白、hairline 与编号节奏；空状态说清楚下一步做什么。
- 面板根节点与浮层（收录、详情抽屉）共享同一组 token，浮层不依赖面板 DOM。

## 开发

```bash
npm install            # 只装 esbuild / react 做构建与预览
npm run build          # dist/client.js（宿主只给 react 与 react-dom）
npm run check          # node --check
npm test               # 存储层行为测试
node scripts/preview.mjs   # 生成 /tmp/folio-preview/index.html，用浏览器打开看样式
npm pack
```

Host 半边是 `src/host.js`：注册 Typert Remote 服务 `folio`、给每个 Agent 注册工具、注入路由提示。Client 半边是 `src/client.jsx`：侧栏入口 + `main` 插槽页面。

## 已知边界

- 还没有文件上传（音视频、PDF 先由别的工作台转录或读取，再把文字收进来）。
- 选题「换一批」与写成稿依赖 DSH 的新会话预填，不直接替用户提交。
- 示例数据只用于演示，不代表任何真实报道或指标。

## 许可

MIT
