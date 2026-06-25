# -*- coding: utf-8 -*-
"""
反渲染审阅页生成器(pipeline v3 阶段2 / Gate 2 工具)v2

用法:
    python tools/gen_review_html.py docs/<app>-replication/spec.json

v2 改进(来自淘宝试跑的操作员反馈:"很多英文,没看懂要确认啥,负担重"):
- 每条交互渲染成一句白话:「点击【结算】 → 进入确认订单页」,不再展示 transitionId/actionId/source 等技术列
- 技术细节默认隐藏,顶部开关可展开(给 AI 复核用,操作员不需要)
- 默认只展开 P0 节点和含 AI 推断的节点;P1/P2 折叠,想看再点
- 顶部一句话说明审阅任务

读取 spec.json,生成同目录 review.html;审阅进度存 localStorage,可导出 review-verdicts.json。
"""
import json
import sys
import html
from pathlib import Path

GESTURE_ZH = {
    "tap": "点击", "swipe-left": "左滑", "swipe-right": "右滑",
    "long-press": "长按", "type": "输入", "type+tap": "输入并发送",
    "back": "按返回", "double-tap": "双击", "pull-down": "下拉",
}

def esc(s):
    return html.escape(str(s), quote=True)

def sentence(it):
    """把一条交互渲染成白话句子"""
    g = GESTURE_ZH.get(it.get("gesture", ""), it.get("gesture", ""))
    el = it.get("element", "")
    eff = it.get("effect")
    if eff == "nav":
        tail = f"进入「{it.get('target','')}」页"
    elif eff == "state":
        tail = it.get("stateChange", "状态变化")
    else:
        tail = it.get("stateChange", "无响应(暂不实现)")
    return f"{g}【{el}】 → {tail}"

def main():
    spec_path = Path(sys.argv[1] if len(sys.argv) > 1 else "docs/taobao-replication/spec.json").resolve()
    spec = json.loads(spec_path.read_text(encoding="utf-8"))
    out_path = spec_path.parent / "review.html"
    rel_root = "../../" + spec.get("evidenceRoot", "")

    # 节点 id → 中文标题,用于把 nav 目标翻成中文
    nodes = list(spec.get("chrome", [])) + list(spec.get("nodes", []))
    title_of = {n["id"]: n.get("title", n["id"]) for n in nodes}

    cards = []
    for node in nodes:
        nid = node["id"]
        prio = node.get("priority", "P2")
        has_inferred = any(
            str(it.get("source", "")).startswith("inferred")
            for it in node.get("interactions", [])
        ) or "inferred" in node.get("evidence", [])
        expanded = prio == "P0" or has_inferred

        imgs = [e for e in node.get("evidence", []) if e.startswith("IMG_")]
        img_html = "".join(
            f'<a href="{esc(rel_root + i + ".PNG")}" target="_blank">'
            f'<img src="{esc(rel_root + i + ".PNG")}" loading="lazy" title="{esc(i)}"></a>'
            for i in imgs
        ) or '<div class="noimg">这一页没有截图——整页是 AI 推断的,请回想真实淘宝里它长什么样,逐条判断下面的描述</div>'

        rows = []
        for idx, it in enumerate(node.get("interactions", [])):
            key = f"{nid}::{idx}"
            src = str(it.get("source", ""))
            inferred = src.startswith("inferred")
            sent = sentence(it)
            # nav 目标翻中文
            tgt = it.get("target")
            if it.get("effect") == "nav" and tgt in title_of:
                sent = sent.replace(f"「{tgt}」", f"「{title_of[tgt]}」")
            tech = f"id: {it.get('transitionId') or it.get('actionId') or '—'} | 来源: {src} | 优先级: {it.get('priority','')}"
            rows.append(f"""
<tr class="{'inferred' if inferred else ''}">
  <td class="num">{idx+1}</td>
  <td class="sent">{esc(sent)}{' <span class="inf">AI推断,重点看</span>' if inferred else ''}
      <div class="tech">{esc(tech)}</div></td>
  <td class="verdict" data-key="{esc(key)}">
    <label><input type="radio" name="{esc(key)}" value="ok">符合</label>
    <label><input type="radio" name="{esc(key)}" value="wrong">不符</label>
    <label><input type="radio" name="{esc(key)}" value="unsure">没用过/不确定</label>
    <input type="text" class="note" placeholder="不符的话,真实是怎样?" data-note="{esc(key)}">
  </td>
</tr>""")

        cards.append(f"""
<section class="card prio-{esc(prio)}" id="{esc(nid)}">
  <details {'open' if expanded else ''}>
  <summary><b>{esc(node.get('title',''))}</b>
      <span class="badge">{esc(prio)}</span>
      {'<span class="badge warn">含AI推断</span>' if has_inferred else ''}
      <span class="tech">{esc(nid)} · {esc(node.get('route',''))}</span></summary>
  {f'<p class="note-line">📌 {esc(node["note"])}</p>' if node.get('note') else ''}
  <div class="body">
    <div class="shots">{img_html}</div>
    <div class="right">
      <table><tbody>{''.join(rows)}</tbody></table>
      <div class="missing">
        <label>这一页真实淘宝还有什么重要操作是上面没写的?(没有就留空)</label>
        <textarea data-missing="{esc(nid)}"></textarea>
      </div>
    </div>
  </div>
  </details>
</section>""")

    page = f"""<!DOCTYPE html>
<html lang="zh"><head><meta charset="utf-8">
<title>核对清单 — {esc(spec.get('app',''))} {esc(spec.get('specVersion',''))}</title>
<style>
body{{font-family:system-ui,'Microsoft YaHei',sans-serif;margin:0;background:#f5f6f7;color:#111}}
header{{position:sticky;top:0;background:#fff;border-bottom:2px solid #FF5000;padding:10px 16px;z-index:9}}
h1{{font-size:16px;margin:0 0 4px}} .task{{font-size:13px;color:#555}}
.bar{{display:flex;gap:14px;align-items:center;margin-top:6px;flex-wrap:wrap}}
.card{{background:#fff;margin:12px;border-radius:10px;padding:6px 16px;box-shadow:0 1px 3px rgba(0,0,0,.08)}}
summary{{font-size:15px;padding:8px 0;cursor:pointer}}
.badge{{font-size:11px;background:#FF5000;color:#fff;border-radius:8px;padding:1px 8px;margin-left:6px}}
.badge.warn{{background:#c60}}
.body{{display:flex;gap:14px;align-items:flex-start;padding-bottom:10px}}
.shots{{flex:0 0 300px;display:flex;flex-wrap:wrap;gap:6px;max-height:540px;overflow-y:auto}}
.shots img{{width:142px;border:1px solid #ddd;border-radius:8px}}
.noimg{{color:#c60;background:#FFF1E8;padding:14px;border-radius:8px;font-size:13px;line-height:1.5}}
.right{{flex:1;min-width:0}} table{{width:100%;border-collapse:collapse;font-size:13.5px}}
td{{border-bottom:1px solid #eee;padding:7px 6px;vertical-align:top}}
tr.inferred{{background:#FFF7EC}} td.num{{color:#999;width:22px}}
.sent{{line-height:1.5}} .inf{{color:#c60;font-size:11px;border:1px solid #c60;border-radius:6px;padding:0 4px;margin-left:4px}}
.tech{{display:none;color:#999;font-size:11px;margin-top:2px}}
body.showtech .tech{{display:block}}
.verdict{{width:330px}} .verdict label{{margin-right:6px;white-space:nowrap;font-size:13px}}
.note{{width:95%;margin-top:4px;font-size:12px;padding:2px 6px}}
.missing textarea{{width:98%;height:40px;margin-top:4px;font-size:13px}}
.missing label{{font-size:13px;color:#c60;font-weight:600}}
.note-line{{font-size:12px;color:#888;margin:2px 0 8px}}
button{{background:#FF5000;color:#fff;border:none;border-radius:14px;padding:6px 16px;cursor:pointer;font-size:13px}}
button.plain{{background:#eee;color:#333}} #prog{{font-size:13px;color:#555}}
</style></head><body>
<header>
  <h1>📋 核对清单:{esc(title_of.get('home.feed','') and spec.get('app',''))} 复刻范围 <small>{esc(spec.get('specVersion',''))}</small></h1>
  <div class="task">你的任务只有一个:<b>对照左边截图(或打开手机上的真实 App),判断每句描述是否符合真实情况。</b>
  默认只展开了最重要的部分;橙色底的行是 AI 猜的,最值得你看。</div>
  <div class="bar">
    <span id="prog"></span>
    <button id="export">完成,导出结果</button>
    <button class="plain" id="expandAll">展开全部</button>
    <button class="plain" id="techToggle">显示技术细节(给AI看的,可忽略)</button>
  </div>
</header>
{''.join(cards)}
<script>
const LS='specReview::{esc(spec.get("app",""))}';
const state=JSON.parse(localStorage.getItem(LS)||'{{}}');
function save(){{localStorage.setItem(LS,JSON.stringify(state));prog();}}
document.querySelectorAll('input[type=radio]').forEach(r=>{{
  const k=r.name;if(state[k]&&state[k].v===r.value)r.checked=true;
  r.addEventListener('change',()=>{{state[k]=state[k]||{{}};state[k].v=r.value;save();}});}});
document.querySelectorAll('input.note').forEach(n=>{{
  const k=n.dataset.note;if(state[k]&&state[k].n)n.value=state[k].n;
  n.addEventListener('input',()=>{{state[k]=state[k]||{{}};state[k].n=n.value;save();}});}});
document.querySelectorAll('textarea[data-missing]').forEach(t=>{{
  const k='missing::'+t.dataset.missing;if(state[k])t.value=state[k];
  t.addEventListener('input',()=>{{state[k]=t.value;save();}});}});
function prog(){{
  const total=document.querySelectorAll('td.verdict').length;
  const done=Object.keys(state).filter(k=>!k.startsWith('missing::')&&state[k].v).length;
  document.getElementById('prog').textContent=`已核对 ${{done}} / ${{total}}`;}}
prog();
document.getElementById('export').onclick=()=>{{
  const blob=new Blob([JSON.stringify(state,null,2)],{{type:'application/json'}});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='review-verdicts.json';a.click();}};
document.getElementById('expandAll').onclick=()=>document.querySelectorAll('details').forEach(d=>d.open=true);
document.getElementById('techToggle').onclick=()=>document.body.classList.toggle('showtech');
</script></body></html>"""

    out_path.write_text(page, encoding="utf-8")
    n_inter = sum(len(n.get("interactions", [])) for n in nodes)
    print(f"OK: {out_path}")
    print(f"   nodes={len(nodes)} interactions={n_inter}")

if __name__ == "__main__":
    main()
