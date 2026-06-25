# -*- coding: utf-8 -*-
"""
合同驱动交互爬虫 v2(pipeline v3 隐藏缺陷发现工具,渠道④)

原理:mobilegym 合同要求所有可交互元素带 data-action/data-trigger 标签,
且每类标签有可断言的预期效果:
  - data-trigger → 点击后界面必须变化(导航/弹层)
  - data-action  → 点击后 app 状态或界面必须变化
爬虫在 app 内**漫游**:哪个屏幕有未测元素就测哪个,每次执行声明手势
(tap/longPress/fill)后三通道断言(状态 JSON / 界面签名 / 控制台报错),
全无变化 → NO_EFFECT 入报告。被 replace 型跳转甩出 app 时自动重进。
替代"人工乱点"。

误报说明(报告供 AI 复核,不直接判死):
  - select 类点到当前已选项 → 无变化属正常(已用"取最后一个实例"启发式降低)
  - 容器级装饰绑定(如步进器外壳) → 应修打标位置
复核后的预期项放 baseline JSON({"id": "原因"}),后续运行不再报告。

用法: python tools/contract_crawler.py --app taobao [--out report.md] [--baseline xx.json]
"""
import argparse
import asyncio
import hashlib
import json
import random
import sys
from pathlib import Path

from playwright.async_api import async_playwright

MAX_CLICKS = 260
NO_NEW_LIMIT = 35       # 连续 N 次漫游未发现新元素则收工
SETTLE_MS = 750

ENUM_JS = """
() => {
  const out = [];
  for (const e of document.querySelectorAll('[data-action],[data-trigger]')) {
    if (e.offsetParent === null) continue;
    out.push({
      kind: e.dataset.action ? 'action' : 'trigger',
      id: e.dataset.action || e.dataset.trigger,
      gesture: e.dataset.actionType || e.dataset.triggerType || 'tap',
      tag: e.tagName,
      disabled: !!e.disabled,
    });
  }
  return out;
}
"""

IDS_JS = """
() => [...document.querySelectorAll('[data-action],[data-trigger]')]
  .filter(e => e.offsetParent !== null)
  .map(e => e.dataset.action || e.dataset.trigger)
  .sort().join('|')
"""

TEXT_JS = "() => (document.body.innerText || '').slice(0, 1500)"


class Crawler:
    def __init__(self, page, app_id: str):
        self.page = page
        self.app_id = app_id
        self.rng = random.Random(42)
        self.tested: dict[str, dict] = {}
        self.clicks = 0
        self.no_new = 0
        self.errors: list[str] = []

    # ---------- 基础探针 ----------

    async def state_hash(self) -> str:
        s = await self.page.evaluate(
            f"JSON.stringify(window.__SIM__.getState().apps['{self.app_id}'])")
        return hashlib.md5(s.encode()).hexdigest()

    async def effect_sig(self) -> str:
        ids = await self.page.evaluate(IDS_JS)
        text = await self.page.evaluate(TEXT_JS)
        return hashlib.md5((ids + text).encode()).hexdigest()

    async def enum_items(self) -> list[dict]:
        return await self.page.evaluate(ENUM_JS)

    async def ensure_in_app(self):
        # OS 键盘开着会遮住下半屏导致大面积"not visible",先收掉
        if await self.page.locator("[data-keyboard-active]").count() > 0:
            await self.page.evaluate("window.__OS__.handleBack()")
            await self.page.wait_for_timeout(400)
        if await self.page.evaluate(IDS_JS):
            return
        await self.page.evaluate(f"window.__OS__.openApp('{self.app_id}')")
        await self.page.wait_for_timeout(1200)

    @staticmethod
    def key(item) -> str:
        return f"{item['kind']}:{item['id']}"

    def pick_instances(self, items):
        """同一 id 取 cidx 最大实例(select 类避开默认选中的第一项)。"""
        by_key: dict[str, dict] = {}
        for it in items:
            if it["disabled"] or it["id"] == "system.back":
                continue
            by_key[self.key(it)] = it
        return by_key

    # ---------- 执行 ----------

    def locator_for(self, item):
        # 按稳定的 data-* 值定位(临时 cidx 属性会被 React 重渲染抹掉);
        # :visible + .last 对齐"取最后一个实例"启发式。
        attr = "data-action" if item["kind"] == "action" else "data-trigger"
        return self.page.locator(f'[{attr}="{item["id"]}"]:visible').last

    async def perform(self, item, record_fail: bool = True) -> bool:
        last_err = ""
        for attempt in range(2):
            loc = self.locator_for(item)
            try:
                if await loc.count() == 0:
                    raise TimeoutError("element not visible")
                if item["tag"] in ("INPUT", "TEXTAREA"):
                    await loc.fill("测试词", timeout=2500)
                elif item["gesture"] == "longPress":
                    box = await loc.bounding_box()
                    if not box:
                        raise TimeoutError("no bounding box")
                    await self.page.mouse.move(box["x"] + box["width"] / 2,
                                               box["y"] + box["height"] / 2)
                    await self.page.mouse.down()
                    await self.page.wait_for_timeout(700)
                    await self.page.mouse.up()
                else:
                    await loc.click(timeout=2500)
                self.clicks += 1
                await self.page.wait_for_timeout(SETTLE_MS)
                return True
            except Exception as e:  # noqa: BLE001
                last_err = str(e)[:90]
                # 常见失败因:残留弹层遮罩挡住目标 → 按一次返回关掉再重试
                await self.page.evaluate('window.__OS__.handleBack()')
                await self.page.wait_for_timeout(450)
        # 失败归因:若该 id 已不在当前屏(前一动作的延迟跳转把屏幕换了),
        # 不打标记,留给后续漫游再遇;仍在屏上才是真 UNCLICKABLE。
        if record_fail:
            still_here = any(self.key(x) == self.key(item)
                             for x in await self.enum_items())
            if still_here:
                self.tested[self.key(item)] = {**item, "verdict": "UNCLICKABLE",
                                               "note": last_err}
        return False

    async def test_item(self, item):
        before_state = await self.state_hash()
        before_eff = await self.effect_sig()
        err0 = len(self.errors)
        if not await self.perform(item):
            return
        state_changed = (await self.state_hash()) != before_state
        ui_changed = (await self.effect_sig()) != before_eff
        if len(self.errors) > err0:
            verdict = "ERROR"
        elif item["kind"] == "trigger":
            verdict = "EFFECT_NAV" if ui_changed else "NO_EFFECT"
        elif state_changed:
            verdict = "EFFECT_STATE"
        elif ui_changed:
            verdict = "EFFECT_UI"
        else:
            verdict = "NO_EFFECT"
        self.tested[self.key(item)] = {**item, "verdict": verdict}
        self.no_new = 0

    # ---------- 漫游主循环 ----------

    async def wander_step(self):
        """没有未测元素时随机走一步:优先 trigger 深入,偶尔返回。"""
        items = list(self.pick_instances(await self.enum_items()).values())
        triggers = [it for it in items if it["kind"] == "trigger"]
        if triggers and self.rng.random() < 0.65:
            await self.perform(self.rng.choice(triggers), record_fail=False)
        else:
            await self.page.evaluate("window.__OS__.handleBack()")
            await self.page.wait_for_timeout(400)
        self.no_new += 1

    async def run(self):
        await self.ensure_in_app()
        while self.clicks < MAX_CLICKS and self.no_new < NO_NEW_LIMIT:
            await self.ensure_in_app()
            instances = self.pick_instances(await self.enum_items())
            todo = [it for k, it in instances.items() if k not in self.tested]
            if not todo:
                await self.wander_step()
                continue
            # 先测 action(原地),再测 trigger(会离开本屏,顺势漫游过去)
            todo.sort(key=lambda x: 0 if x["kind"] == "action" else 1)
            await self.test_item(todo[0])


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--app", required=True)
    ap.add_argument("--url", default="http://localhost:3000")
    ap.add_argument("--out", default=None)
    ap.add_argument("--baseline", default=None)
    args = ap.parse_args()

    baseline: dict[str, str] = {}
    if args.baseline and Path(args.baseline).exists():
        baseline = json.loads(Path(args.baseline).read_text(encoding="utf-8"))

    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 420, "height": 900})
        crawler = Crawler(page, args.app)
        page.on("pageerror", lambda e: crawler.errors.append(f"pageerror: {str(e)[:140]}"))
        page.on("console", lambda m: crawler.errors.append(f"console: {m.text[:140]}")
                if m.type == "error" and "WMR" not in m.text and "404" not in m.text else None)

        await page.goto(args.url, wait_until="networkidle")
        await page.wait_for_timeout(2200)
        await page.evaluate(f"window.__OS__.openApp('{args.app}')")
        await page.wait_for_timeout(2200)
        await crawler.run()
        await browser.close()

    by_verdict: dict[str, list] = {}
    for k, r in sorted(crawler.tested.items()):
        if r["verdict"] in ("NO_EFFECT", "ERROR", "UNCLICKABLE") and r["id"] in baseline:
            r["verdict"] = "BASELINED"
            r["note"] = baseline[r["id"]]
        by_verdict.setdefault(r["verdict"], []).append(r)

    lines = [f"# {args.app} 合同爬虫报告(生成视图)", "",
             f"> 点击 {crawler.clicks}/{MAX_CLICKS},覆盖绑定 {len(crawler.tested)},"
             f"运行时错误 {len(crawler.errors)}", ""]
    for v in ("ERROR", "NO_EFFECT", "UNCLICKABLE",
              "EFFECT_STATE", "EFFECT_NAV", "EFFECT_UI", "BASELINED"):
        rs = by_verdict.get(v, [])
        if not rs:
            continue
        flag = " ❗" if v in ("ERROR", "NO_EFFECT", "UNCLICKABLE") else ""
        lines.append(f"## {v}{flag}({len(rs)})\n")
        lines.extend(
            f"- `{r['id']}`({r['kind']},{r['gesture']})"
            + (f" — {r['note']}" if r.get("note") else "")
            for r in rs)
        lines.append("")
    if crawler.errors:
        lines.append("## 运行时错误明细\n")
        lines.extend(f"- {e}" for e in crawler.errors[:20])

    if args.out:
        Path(args.out).write_text("\n".join(lines), encoding="utf-8")
        print(f"report → {args.out}")
    bad = sum(len(by_verdict.get(v, [])) for v in ("ERROR", "NO_EFFECT", "UNCLICKABLE"))
    print(f"覆盖 {len(crawler.tested)} 绑定 | 可疑 {bad} | 运行时错误 {len(crawler.errors)}")
    for v in ("ERROR", "NO_EFFECT", "UNCLICKABLE"):
        for r in by_verdict.get(v, []):
            print(f"  [{v}] {r['id']}" + (f" — {r.get('note','')}" if r.get("note") else ""))
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    asyncio.run(main())
