# -*- coding: utf-8 -*-
"""
绑定覆盖 lint(pipeline v3 静态 gate 增补)

灭一类 bug:JSX 元素上先展开手势绑定 `{...bind*(...)}`,后面又写
`onClick={...}` —— 当后者为 undefined/其他处理器时会覆盖绑定的 onClick,
元素变成"带标签的死交互"(淘宝试跑中出现 3 次:SwipeBtn/PrimaryBtn/SettingsPage)。

规则:同一个 JSX 开标签内,`{...bind` 之后不允许再出现 `onClick=`。
合法写法:把 onClick 并进展开对象,或用 `{...(x ? {onClick} : {})}` 条件展开。

用法: python tools/lint_binding_override.py <app目录> [...]
"""
import re
import sys
from pathlib import Path

PATTERN_BIND = re.compile(r"\{\s*\.\.\.\s*(?:\()?bind")
PATTERN_ONCLICK = re.compile(r"\bonClick\s*=")


def scan_file(path: Path) -> list[tuple[int, str]]:
    text = path.read_text(encoding="utf-8")
    hits = []
    # 逐个 JSX 开标签粗扫:从 '<' 到匹配的 '>'(忽略字符串里的 '>',粗粒度足够)
    for m in re.finditer(r"<[A-Za-z][^<>]*(?:\{[^{}]*\}[^<>]*)*>", text, re.S):
        seg = m.group(0)
        bind_pos = PATTERN_BIND.search(seg)
        if not bind_pos:
            continue
        after = seg[bind_pos.end():]
        oc = PATTERN_ONCLICK.search(after)
        if oc:
            line = text[: m.start() + bind_pos.end() + oc.start()].count("\n") + 1
            hits.append((line, seg.strip().splitlines()[0][:80]))
    return hits


def main():
    roots = [Path(p) for p in sys.argv[1:]]
    if not roots:
        print(__doc__)
        sys.exit(2)
    bad = 0
    for root in roots:
        for f in sorted(root.rglob("*.tsx")):
            for line, snippet in scan_file(f):
                bad += 1
                print(f"ERROR {f}:{line}: 绑定展开后又写 onClick=(会覆盖绑定处理器)\n"
                      f"    {snippet}")
    if bad:
        print(f"\n{bad} 处违规")
        sys.exit(1)
    print("OK: 无绑定覆盖违规")


if __name__ == "__main__":
    main()
