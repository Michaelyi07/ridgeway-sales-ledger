# 来源、授权与边界 · 全渠道销售漏斗
本题由 AI 前端开发代理 OpenAI Codex 根据全渠道销售月末对账的业务场景从零设计与实现。题面采用项目委托的写法，输入为自行构造的合成数据。项目不以第三方真实委托或真人从业履历作为来源。未使用真实生产数据、个人隐私或有效凭证。

|包内路径|制作方式与工具|授权用途|
|---|---|---|
|brief/task.md|Codex 按业务情境撰写的独立任务|A|
|inputs/sales.json|Codex 用 JavaScript 构造合成记录、编号与日期|A|
|inputs/fields.md、inputs/design.md|Codex 编写字段约束和文本布局草图|A|
|reference/index.html|Codex 编写网页、样式、原生计算和 SVG 图形|A|
|serve.mjs|Codex 编写回环静态服务|A|
|rubric/checklist.md、rubric/expected.csv|Codex 编制二元标准并复核数字|A|
|README.md、SOURCES.md|Codex 编写使用和来源说明|A|

A 表示交付方对有权授权的本题原创部分，允许接收方复制、用于 AI 模型训练与评测、改写加工及使用衍生成果。未引用外购或开源素材、图片、外部脚本、图标库或网络字体。系统字体仅按名称调用。Node.js 标准库与 Chromium 是用户自备运行环境，未打包，按各自许可使用。


## 验证材料（同属 A）
reference/evidence 下的 PNG 为本题网页在 Chromium 的原始截图，checks.json 为本地 Python Playwright 自动化记录的分发副本，仅省去本机回环地址字段。main 为主测，supplement 为补测。main 中的 CSV 由本题页面直接导出。未分发浏览器或测试框架。
