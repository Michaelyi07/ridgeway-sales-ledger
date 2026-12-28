# 来源、授权与边界 · 全渠道销售漏斗
月末对账时，一笔订单可能拆成多个包裹，退款也可能跨月发生。选取 S01，对照一月与二月的订单日和现金流视图，再从官网渠道下钻，能查清汇总额与明细行数为何一起变化。

采用自拟业务情境和合成数据，未使用真实生产数据、个人隐私或有效凭证。制作时使用 OpenAI Codex 编写题面、构造示例输入、实现参考代码并编制验收判据。

|包内路径|制作方式与工具|授权用途|
|---|---|---|
|brief/task.md|按业务情境撰写的独立任务|A|
|inputs/sales.json|用 JavaScript 构造合成记录、编号与日期|A|
|inputs/fields.md、inputs/design.md|编写字段约束和文本布局草图|A|
|reference/index.html|编写网页、样式、原生计算和 SVG 图形|A|
|serve.mjs|编写回环静态服务|A|
|rubric/checklist.md、rubric/expected.csv|编制二元标准并复核数字|A|
|README.md、SOURCES.md|编写使用和来源说明|A|

A 表示交付方对有权授权的本题原创部分，允许接收方复制、用于 AI 模型训练与评测、改写加工及使用衍生成果。未引用外购或开源素材、图片、外部脚本、图标库或网络字体。系统字体仅按名称调用。Node.js 标准库与 Chromium 是用户自备运行环境，未打包，按各自许可使用。


## 验证材料（同属 A）
reference/evidence 下的 PNG 为本题网页在 Chromium 的原始截图，checks.json 为本地 Python Playwright 自动化记录的分发副本，仅省去本机回环地址字段。main 为主测，supplement 为补测。main 中的 CSV 由本题页面直接导出。未分发浏览器或测试框架。
