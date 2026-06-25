# 卡皮记账 · Gate4 人工走查发现 (Stage4 ✅ 已修复)

> **状态(2026-06-15):Stage4 全部 11 修复项已落地,spec 升 v1.1.0,五道 gate 复绿。**
> - spec.json → v1.1.0(回写遗留 search.query.submit + F3/F5/F6/F7 语义:新增 bill.amountEdit / stats.rangePick / profile.genderPick 节点;home.budget.open / drawer.checkin.open / billDetail.amount.open / stats.customRange.open / profile.gender.open transitions)。
> - gate 结果:consistency 63/63 transitions + 85/85 actions(0 err/0 warn);build_nav 0 ERROR/0 WARN(85/85 reachable);tsc Kapi 0 错;lint Kapi 0 错(仓库另有 22 个其他 app 的历史 Date 违规,非本次范围);runtime_walkthrough 10/10 + 0 console/pageerror(新增 F1/F2/F3/F4 断言 W4/W6/W7)。
> - 落点改动:StatsPage(F1/F2/F5/F9/F10a)、BillDetailPage(F3)、HomePage(F4/F8)、AiChatPage(F8/F10b)、ProfilePage(F6/F10c)、SheetHost(新增 amountEdit/statsRange/genderPick 弹层、drawer.checkin、cap nowrap)、ui.tsx(TopTabs/CategoryIcon 彩色/TopBar right 加宽)、derive.ts(periodRange/rangeBills)、types/state(_statsRange)。
>
> 以下为原始发现清单(留档)。

> 管线 v3 Stage3 五道机器 gate 已全绿(consistency/build_nav/tsc/lint/runtime),本文件是 **Gate4 人工走查** 的发现清单 + 修复方案,供新会话执行 Stage4 迭代。
>
> **怎么用本文件(新会话冷启动):**
> 1. 读 `docs/kapi-replication/spec.json`(冻结 v1.0.0,单一事实源)+ `design-tokens.md`(色板/口径)
> 2. 读本文件(按优先级逐条改)
> 3. 原始标注:`trial_apps/mobilegym/apps/Kapi/docs/kapi-replication/gate4-feedback .json`(注意文件名含一个空格;16 条,feedback_overlay.js 导出)
> 4. 实现根目录:`trial_apps/mobilegym/apps/Kapi/`
> 5. 每改一层,重过五道 gate(见文末「回归」)
>
> **铁律(管线 §8,必须守):** ①可见=可点(实现/移除/明确 toast,杜绝死区);②同组一致;③宁可不做不要做错。
> **spec 纪律:** 凡涉及交互语义变更(新增 action / sheet / 改 behavior),先回写 spec 再写码;升版号。

---

## 一、汇总(16 条 → 11 个修复项,部分合并同因)

| # | 优先级 | 类型 | 一句话 | 落点文件 |
|---|---|---|---|---|
| F1 | P0 | 死交互 | stats 周/月/年 tab 只高亮不换数据 | `pages/StatsPage.tsx` |
| F2 | P0 | 死交互 | stats 左右翻页箭头点了没反应 | `pages/StatsPage.tsx` |
| F3 | P0 | 死交互 | 账单详情「实付金额」应可改,现不可点 | `pages/BillDetailPage.tsx` + spec |
| F4 | P0 | 死交互 | 首页「月预算剩余」应跳预算管理 | `pages/HomePage.tsx` + 声明 |
| F5 | P1 | 逻辑错 | stats 自定义日期应弹日历,而非裸输入框 | `pages/StatsPage.tsx` + spec |
| F6 | P1 | 逻辑错 | 我的页「性别」应弹选择(男/女/保密),非输入框 | `pages/ProfilePage.tsx` + spec |
| F7 | P1 | 逻辑错 | 抽屉「打卡日历」格应跳日历,与看预算日历一致 | `navigation.declaration.ts` + `components/SheetHost.tsx` |
| F8 | P1 | 样式 | AI 助手 记录/AI助手 切 tab 顶部按钮位置跳动、无动画 | `pages/HomePage.tsx` + `pages/AiChatPage.tsx` |
| F9 | P2 | 样式 | 多处文字换行:stats 总账本、记账「总账本」胶囊 | `pages/StatsPage.tsx` + `components/SheetHost.tsx` |
| F10 | P2 | 样式 | stats 顶卡数字太大太挤(¥12,600.00);AI 气泡超框;我的页字段缺编辑图标 | `StatsPage.tsx`/`AiChatPage.tsx`/`ProfilePage.tsx` |
| F11 | P2 | 素材 | 分类编辑网格图标是黑白线条,真机是彩色 | `components/SheetHost.tsx` + `res/icons.tsx`(可选 gpt-image-2) |

---

## 二、逐条详情

### F1 · stats 周期 Tab 只换高亮不换数据 〔P0 死交互〕
- **标注**:点「周」「年」——「没跳转周统计 / 没跳转」(2 条合并)
- **根因**:`pages/StatsPage.tsx:17` 有 `period` state,`:52` tab 点击 `setPeriod(p.id)` 生效,但 `:22-26` 的 `mBills/expense/income/cats/ranks` 全部走 `monthBills(...)`,**与 period 无关**。所以 UI 高亮变了,数据永远是「本月」。违背铁律①(看着切了其实没切)。
- **修复**:在 `components/derive.ts` 加按 period 过滤的取数函数(week=本周一→今天;month=本月;year=本年;custom=选定区间),`StatsPage` 依据 `period` 选数据源。`:62` 的范围标签「6/2026」也要随 period/翻页动态算(现写死)。
- **spec**:`stats.period.select.tab` 语义不变(仍是 select),无需升版;若新增「周/年取数」属于实现细节。

### F2 · stats 左右翻页箭头死按钮 〔P0 死交互〕
- **标注**:两个 svg 箭头「点了没反应」(2 条合并)
- **根因**:`pages/StatsPage.tsx:61` 和 `:63` 都是 `bindAction('stats.range.select.shift', () => undefined, ...)` —— **回调是空的**。直接违背铁律①。
- **修复**:维护一个 `rangeOffset` state(prev=−1/next=+1),与 F1 的取数函数联动(按 period 平移周/月/年窗口),并更新 `:62` 范围标签。next 不应越过当前真实期(可禁用或到顶 toast)。

### F3 · 账单详情「实付金额」应可编辑 〔P0 死交互〕
- **标注**:`-¥1,500.00`「应该可以修改账单金额的」
- **根因**:`pages/BillDetailPage.tsx:53` 实付金额 `Row chevron={false}`,纯展示无绑定。真机点金额进数字键盘改额。
- **修复**:把金额行做成可点 → 复用记账数字键盘弹层(`?sheet=record` 的 Keypad,或新开 `?sheet=amountEdit` 小键盘弹层),改完 `updateBill(id, { amount })`。建议复用 `components/Keypad.tsx` 避免重复。
- **spec**:**需回写** —— 新增 `billDetail.amount.open`(transition,to `?sheet=...`)或 `billDetail.amount.input.value`(action)。先改 spec 再写码,升 v1.1.0。

### F4 · 首页「月预算剩余」应跳预算管理 〔P0 死交互〕
- **标注**:「月预算剩余」「应该跳到预算管理」
- **根因**:`pages/HomePage.tsx:63-77` 预算块整块不可点(只有 `:53` 的「统计 ›」和 `:78`「今日可用」圈、`:90`「资产管理」可点)。预算数字本身是死区。
- **修复**:给「月预算剩余」数字块加 `bindTap('home.budget.open')` → `/budget`。注意别和 `:69` 的「眼睛」隐藏金额按钮(`home.amount.toggle.visible`)冲突,眼睛要 `stopPropagation`。
- **声明**:**需新增** transition `home.budget.open`(from `/` to `/budget`)—— 当前只有 `drawer.budget.open` 从抽屉进。补进 `navigation.declaration.ts` 的 transitions,重跑 build_nav。

### F5 · stats 自定义日期应弹日历 〔P1 逻辑错〕
- **标注**:「自定义起止日期,应该是弹出日历进行选择,而不是直接写」
- **根因**:`pages/StatsPage.tsx:66-73` 用了一个裸 `<input data-action="stats.customRange.input.value">`,让用户手打日期串。
- **修复**:改成点击胶囊 → 弹日历选择弹层(可复用 `?sheet=datePick` 的 `DatePickSheet`,或做区间版 datePick)。选完回填区间。
- **spec**:**需回写** —— `stats.customRange.input.value`(input)语义改为 `stats.customRange.open`(transition 到日历 sheet)。先改 spec,升版。

### F6 · 我的页「性别」应弹选择而非输入 〔P1 逻辑错〕
- **标注**:「不应该是编辑,而是跳出性别选择,男,女,或保密」
- **根因**:`pages/ProfilePage.tsx:40` 用通用 `editRow('性别', 'gender', ...)` 渲染成自由文本 `<input data-action="profile.field.input.value">`。
- **修复**:性别行单独渲染为可点行 → 弹底部选择(男/女/保密),选中 `updateProfile('gender', v)`。昵称/手机仍用 input。
- **spec**:**需回写** —— 性别从 `profile.field.input.value` 拆出 `profile.gender.select.option`(select,options=[男,女,保密])。

### F7 · 抽屉「打卡日历」格应跳日历 〔P1 逻辑错〕
- **标注**:抽屉里某展示格「其实这个跳转的跟看预算日历是一致的」
- **根因**:`navigation.declaration.ts:37` 有 `drawer.stats.noop`(behavior:'other',展示型死格),`components/SheetHost.tsx`(DrawerSheet)里对应那块没接跳转。用户期望它跳「打卡/预算日历」。
- **修复**:把该格从 noop 升级为 transition。已有 `calendar.month`(`/all`?需确认路由)与 `budget.day.select.date`。确认「看预算日历」实际目标(大概率是 `/budget` 的日预算视图或 `calendar` 路由),让抽屉这格跳同一处,满足铁律②同组一致。
- **声明/spec**:noop→transition 是语义变更,**需回写 spec + 声明**,升版。

### F8 · 记录/AI助手 切 tab 顶部跳动、无动画 〔P1 样式〕
- **标注**:「切换tab的时候,两个键在顶部位置应该不变的,而且没有任何跳转动画现在」
- **根因**:两个页的顶部切换器布局不一致 —— `pages/HomePage.tsx:38-47` 顶栏是 `[菜单] 记录 AI助手 …… [搜索][账本]`(左对齐,带菜单/搜索);`pages/AiChatPage.tsx:27-30` 是 `居中 [记录][AI助手]`。切换时「记录/AI助手」两字位置发生跳变,且 `/`↔`/ai` 是两条路由硬切无过渡。
- **修复**:把「记录 / AI助手」做成位置固定的共享切换器(两页同一坐标渲染),仅高亮态变化;可加轻微淡入。注意这是 P1 视觉一致性,改动稍大,排在 P0 之后。

### F9 · 文字换行(总账本胶囊)〔P2 样式〕
- **标注**:stats 右上「总账本」「这个字都换行了」;记账弹层「总账本」「字都换行了」(2 条)
- **根因**:`pages/StatsPage.tsx:44`(stats 顶栏账本按钮)与 `components/SheetHost.tsx:112`(记账属性胶囊 `record.ledger.open`)宽度受限,中文「总账本」被挤换行。
- **修复**:两处按钮加 `whitespace-nowrap`(必要时 `shrink-0` / 缩字号 / 截断)。低风险纯样式。

### F10 · 拥挤/溢出/缺图标(3 小项)〔P2 样式〕
- **F10a** `pages/StatsPage.tsx:75-79` 顶卡支出/收入/结余三列 `text-[20px]`,大额(¥12,600.00)太挤 → 数字按位数自适应字号或允许缩放/换行布局。
- **F10b** `pages/AiChatPage.tsx:39-42` AI 气泡:外层 `self-start max-w-[88%]` 含头像+内容,内层气泡 div 无宽度约束 → 长文「超出边框」。修:内容列加 `min-w-0 flex-1`,气泡 `break-words`。
- **F10c** `pages/ProfilePage.tsx:12-23` 字段行右侧应有编辑图标(铅笔)提示可改 → editRow 末尾补 `IcEdit`(注意 F6 已把性别拆出,此处仅昵称/手机)。

### F11 · 分类编辑图标黑白 〔P2 素材〕
- **标注**:分类网格图标「不应该是黑白的,实在不行找gptimage2生成素材」
- **根因**:`components/SheetHost.tsx:260-266`(CategoryEditSheet 的 edit 网格)用 `CategoryIcon`,其底层 `CategoryGlyph`(`res/icons.tsx` 的 ICON_REGISTRY)是 **currentColor 单色线条**,真机是彩色扁平图标。`components/CategoryGrid.tsx:60` 记账选分类网格同源,一并核对。
- **修复(二选一)**:① 让 `CategoryIcon` 用 `color` 做底色圆 + 反白/彩色 glyph(纯 CSS,免外部素材,优先);② 用 gpt-image-2 生成彩色分类图标位图存 `assets/`(脚本参考仓库 `gen_item_images.py`,key 已批准持久化;**截图含真实信息,只生成通用分类图标,不外传任何个人数据**)。建议先试①。

---

## 三、执行顺序建议
1. **先 spec 后码**:F3/F5/F6/F7 涉及 spec 语义变更 → 一次性回写 `spec.json` 升 **v1.1.0**(同时补上 v1.0.0 遗漏的 `search.landing→search.result` transition,见 memory 遗留①),再开始改码。
2. **P0 先行**(F1/F2/F3/F4):死交互最伤,优先清。
3. **P1**(F5/F6/F7/F8)。
4. **P2**(F9/F10/F11):纯样式/素材收尾。

## 四、回归(每改完重过五道 gate)
```bash
cd trial_apps/mobilegym
node scripts/check_navigation_declaration_consistency.mjs Kapi --actions
node scripts/build_nav_artifacts.mjs Kapi          # 0 ERROR / 0 WARN
npx tsc --noEmit
npm run lint                                        # exit 0
# 模拟器 :3000 跑起来后:
python apps/Kapi/assets/runtime_walkthrough.py     # 全绿 + 0 console error
```
> 新增交互记得给 `runtime_walkthrough.py` 补对应断言(尤其 F1/F2/F3/F4 的状态变化),否则死交互会再溜回去。

## 五、注意
- 所有用户可见文案用中文白话,别夹英文术语。
- 数字键盘/日历/选择弹层尽量**复用已有共享组件**(Keypad/DatePickSheet/SheetShell),别重造,省 token 也守同组一致。
- 改 sheet 内容(共享组件)→ 一致性校验器不校验其 from/usage-route,只校验 used 必须 declared + actionId 命名(≥3 段)。
- 绑定 id 必须**字面量**;长按用 `bindLongPress`(transition)/`bindActionLong`(action)。
