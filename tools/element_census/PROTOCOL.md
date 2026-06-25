# 元素普查协议(pipeline v3 §6.1 渠道②)

> **目的**:发现"截图里看得见、但 spec 没声明"的可交互元素——补 coverage gate 的盲区
> (coverage 只验证"spec 声明了的都实现了",不验证"截图里有的都声明了")。
> **执行者**:任何有视觉能力的 agent(coding agent 本体 / VLM API 均可)。
> **时机**:V1 spec 冻结后跑一次;之后每轮迭代若有新截图,增量跑。

## 步骤

1. **枚举**:对编目(00a-capture-catalog.md)中的每张截图,列出所有"看起来可交互"的元素:
   按钮、图标、输入框、可点行、开关、可滑区域。判断标准是**视觉可供性**(affordance),
   不是猜测它有没有功能。
2. **归属**:每个元素标注它属于哪个 spec 节点(nodeId)。
3. **匹配**:对照该节点的 `interactions`,语义匹配(元素名不必逐字相同):
   - 匹配到 → 填 `matchedId`
   - 匹配不到 → `matchedId: null`(这就是缺失候选)
4. **输出** `census.json`,跑 `diff_census.py` 生成缺口报告。
5. **处置**:缺失候选逐条进 spec(新 interaction 或显式 wontfix),禁止留空。

## census.json 条目格式

```json
{
  "nodeId": "cart.main",
  "element": "顶栏搜索图标",
  "evidence": "IMG_8698",
  "guessedBehavior": "在购物车内搜索商品",
  "matchedId": null
}
```

## 注意

- 装饰性元素(纯展示角标、分割线)不录;拿不准就录,宁多勿漏
- 同一元素在多张截图出现只录一次,evidence 取最清晰一张
- 系统级元素(状态栏、OS 手势条)不录
