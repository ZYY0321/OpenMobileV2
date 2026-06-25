"""
将 defaults.json 中所有负数偏移量时间戳（如 -3600000）转换为固定绝对时间戳。
基准：2026-06-08 12:00:00 CST（Unix ms: 1749355200000）
"""
import json, time
from pathlib import Path

DEFAULTS = Path(__file__).parent.parent / "data" / "defaults.json"

# 固定基准时间（2026-06-08 12:00:00 UTC+8）
BASE_TS = 1749355200000  # ms

def convert(obj):
    if isinstance(obj, dict):
        return {k: convert(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [convert(v) for v in obj]
    if isinstance(obj, (int, float)) and obj < 0:
        # 判断是否是时间戳偏移量（负数且绝对值 < 30天）
        if abs(obj) < 30 * 86400 * 1000:
            return BASE_TS + int(obj)
    return obj

data = json.loads(DEFAULTS.read_text(encoding="utf-8"))
data = convert(data)
DEFAULTS.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"OK: timestamps fixed in {DEFAULTS}")
