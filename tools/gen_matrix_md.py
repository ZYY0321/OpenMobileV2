# -*- coding: utf-8 -*-
"""
交互矩阵生成器(pipeline v3 文档工具)

从 spec.json + 代码扫描生成 03-interaction-matrix.md(只读视图,禁止手改)。
状态来自机器事实:代码中存在 data-trigger/data-action 绑定 → ✅;否则 ⬜;wontfix → ❌。

用法: python tools/gen_matrix_md.py docs/taobao-replication/spec.json trial_apps/mobilegym/apps/Taobao
"""
import json
import re
import sys
from pathlib import Path

spec_path = Path(sys.argv[1]).resolve()
app_dir = Path(sys.argv[2]).resolve()
spec = json.loads(spec_path.read_text(encoding="utf-8"))

code_ids = set()
for f in list(app_dir.rglob("*.tsx")) + list(app_dir.rglob("*.ts")):
    if f.name == "navigation.declaration.ts":
        continue
    text = f.read_text(encoding="utf-8")
    code_ids |= set(re.findall(r"bind(?:Tap|LongPress|DoubleTap)\(\s*'([^']+)'", text))
    code_ids |= set(re.findall(r"kind:\s*'action',\s*id:\s*'([^']+)'", text))
    code_ids |= set(re.findall(r"\bgo\(\s*'([^']+)'", text))

lines = [
    f"# {spec['app']} 交互可达性矩阵(生成视图)",
    "",
    f"> 由 `tools/gen_matrix_md.py` 从 spec {spec['specVersion']} + 代码扫描生成,**手改无效**。",
    "> 状态:✅ 代码中存在绑定 / ⬜ 未实现 / ❌ wontfix。",
    "",
]
stats = {"✅": 0, "⬜": 0, "❌": 0}
for node in list(spec.get("chrome", [])) + list(spec.get("nodes", [])):
    rows = []
    for it in node.get("interactions", []):
        tid = it.get("transitionId") or it.get("actionId")
        prio = it.get("priority", "P2")
        if prio == "wontfix":
            st = "❌"
        elif tid and (tid in code_ids or tid == "system.back"):
            st = "✅"
        else:
            st = "⬜"
        stats[st] += 1
        effect = it.get("target") or it.get("stateChange") or ""
        rows.append(
            f"| {it.get('element','')} | {it.get('gesture','')} | {effect[:40]} | "
            f"`{tid or '—'}` | {prio} | {it.get('source','')} | {st} |"
        )
    if not rows:
        continue
    lines.append(f"## {node['id']} — {node.get('title','')}({node.get('priority','')})")
    lines.append("")
    lines.append("| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |")
    lines.append("|------|------|------|----|---|------|------|")
    lines.extend(rows)
    lines.append("")

lines.insert(4, f"**总计**:✅ {stats['✅']} / ⬜ {stats['⬜']} / ❌ {stats['❌']}")
lines.insert(5, "")

out = spec_path.parent / "03-interaction-matrix.md"
out.write_text("\n".join(lines), encoding="utf-8")
print(f"OK: {out}  ✅{stats['✅']} ⬜{stats['⬜']} ❌{stats['❌']}")
