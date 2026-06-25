# -*- coding: utf-8 -*-
"""
元素普查比对(pipeline v3 §6.1 渠道② 机器部分)

校验 census.json 并生成缺口报告:
- matchedId 必须真实存在于 spec(防 VLM 幻觉)
- matchedId 为 null 的条目 → 缺失候选清单(按节点分组)
用法: python tools/element_census/diff_census.py docs/<app>-replication/
"""
import json
import sys
from pathlib import Path

base = Path(sys.argv[1]).resolve()
spec = json.loads((base / "spec.json").read_text(encoding="utf-8"))
census = json.loads((base / "census.json").read_text(encoding="utf-8"))

spec_ids = {}
node_ids = set()
for node in list(spec.get("chrome", [])) + list(spec.get("nodes", [])):
    node_ids.add(node["id"])
    for it in node.get("interactions", []):
        tid = it.get("transitionId") or it.get("actionId")
        if tid:
            spec_ids.setdefault(tid, []).append(node["id"])

errors, gaps = [], {}
for e in census:
    if e["nodeId"] not in node_ids:
        errors.append(f"census 引用了不存在的节点: {e['nodeId']}({e['element']})")
    if e.get("wontfixDeclared"):
        continue  # spec 已显式 wontfix
    mid = e.get("matchedId")
    if mid:
        if mid not in spec_ids:
            errors.append(f"matchedId 不存在于 spec: {mid}({e['nodeId']} / {e['element']})")
    else:
        gaps.setdefault(e["nodeId"], []).append(e)

lines = [
    "# 元素普查缺口报告(生成视图)",
    "",
    f"> spec {spec['specVersion']} | census 条目 {len(census)},缺失候选 {sum(len(v) for v in gaps.values())}",
    "> 处置规则:每条要么进 spec interactions,要么显式 wontfix,不允许留空。",
    "",
]
for nid in sorted(gaps):
    lines.append(f"## {nid}")
    lines.append("")
    lines.append("| 元素 | 证据 | 推测行为 |")
    lines.append("|------|------|----------|")
    for e in gaps[nid]:
        lines.append(f"| {e['element']} | {e['evidence']} | {e.get('guessedBehavior','')} |")
    lines.append("")

out = base / "census-gaps.md"
out.write_text("\n".join(lines), encoding="utf-8")
print(f"census: {len(census)} entries, gaps: {sum(len(v) for v in gaps.values())}, report: {out}")
if errors:
    print(f"ERROR ({len(errors)}):")
    for e in errors:
        print(" -", e)
    sys.exit(1)
