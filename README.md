# 全渠道销售漏斗 · 1.0
销售分析 · Visual Coding 数据看板 · 困难

仅发题时分发 brief/task.md 与整个 inputs 文件夹。参考方保留 reference/index.html、serve.mjs、rubric 文件夹和 SOURCES.md。数据与界面为中文，采用合成业务快照。

## 构建与操作
1. 全包解压，进入本文件所在目录。使用 Node.js 22 和支持现代 JavaScript 的 Chromium。无 npm 依赖、无需安装脚本或编译，HTML 内含原生 JS、CSS 与 SVG。
2. 在终端执行 `node serve.mjs`，保持进程运行。将打印的本机地址连同随机端口复制到浏览器，打开根路径。服务只监听回环地址，仅提供页面与 inputs/sales.json。不要直接双击 reference 内源文件。
3. 选择 S01、一月，对比订单日与现金流，再切二月，展开明细，点官网并导出。清空筛选回到全期。
4. 用 Ctrl+C 停止。测试其他合规样本时在副本按字段字典改 JSON 后刷新。无需联网、账号或数据库。适用范围是题内可信、结构合法的固定输入，不接生产系统。

## 选题设计
难点是同一行货款存在多个包裹、多次退款和多套日期。把收款与退款拆为事件后再与按行归属的口径对账。区别于单月汇总或按品类排名题，转换口径还改变行的含义、数量与漏斗分母。

rubric/checklist.md 为逐条判据，rubric/expected.csv 为计算基准。参考程序只读输入，不访问评分材料。


## 复验记录
reference/evidence 中收录桌面和窄屏截图及检查数据。checks.json 中 equal 表示实测值与预期值是否相等。故意给错的反例标为 intentionalMismatch，只有 equal 为 false 才通过该反证。自动检查金额以分计，数值表以元计。
