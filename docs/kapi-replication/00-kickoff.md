# 卡皮记账 复刻项目 — 启动简报

> 新会话启动指令:`读 docs/kapi-replication/00-kickoff.md,开始执行`
> 前置条件:用户已把手机截图放入 `trial_apps/卡皮记账/`(没有则先输出补拍指导,停在 Stage 0)

## 项目背景(一段话,不需要读淘宝会话历史)
mobilegym(`trial_apps/mobilegym/`)是浏览器 Android 模拟器,用于 GUI agent 训练/评测。
已用「文档驱动复刻管线」完成第一个精品 app(Taobao,见 `docs/taobao-replication/`)。
本项目是管线的**第二次完整执行**,目的:① 产出卡皮记账 mock app;② 验证管线可复制性,
记录所有"淘宝没踩过的新坑"到管线文档。

## 必读文件(按序,读完再动手)
1. `docs/app-replication-pipeline-v3.md` — 管线 SOP 全文(含 §8 三条铁律、§9 反馈采集协议)
2. `trial_apps/mobilegym/AGENTS.md` + `apps/` 下任一 manifest — 开发合同(DOM tagging/actionId/导航声明)
3. `docs/taobao-replication/spec.json` — spec 格式参照(source 证据分级:截图/qa:Qn/inferred)
4. `docs/taobao-replication/00-screenshot-checklist.md` — 截图采集协议 v2(给用户的补拍指导用它)

## 与淘宝项目的差异点(提前定调)
- 体量小得多:记账 app 功能统一(记一笔/账本/统计/预算/分类),预计 spec 节点 ≤ 20
- **不需要再发明工具**:census、contract_crawler、lint_binding_override、feedback_overlay、
  gen_review_html、图片生成管线(tools/ 下全有)直接复用;不适配再改
- 合成数据原则不变:截图里的真实账目/金额/昵称一律替换,截图不外传
- 图片生成:gpt-image-2 管线(参照 `apps/Taobao/assets/gen_item_images.py`,
  env TOKENHUB_API_KEY);记账 app 图片需求少(头像/分类icon 可 SVG),按需采用

## 阶段与 gate(完整走,新坑记录到 pipeline 文档)
- Stage 0 截图采集:用户拍图 → AI 出补拍清单(交互闭环优先:每个表单的提交前后、每个弹层)
- Stage 1 聚类与答疑:capture-catalog + questions(用户填答案)
- Stage 2 spec 定稿:spec.json(单一事实源)+ 用户用 review.html 审核 → 冻结 v1.0
- Stage 3 实现:合同优先;gate = lint + tsc + 官方分析 0 ERROR + coverage 100% + 运行时走查
- Stage 4 人工走查:feedback_overlay 标注 → 导出 JSON → AI 解码修复(铁律①②③执行)
- Stage 5 bench 任务套件:bench_env/task/kapi/(参照 taobao 套件 + 三个 skill 文档)

## 上下文管理纪律(本会话执行)
- 每个 Stage 结束:产出落盘到 `docs/kapi-replication/`,会话内不复述长内容
- 大范围代码扫描派子代理,主对话只收结论
- gate 输出只看尾部摘要,不全文粘贴
