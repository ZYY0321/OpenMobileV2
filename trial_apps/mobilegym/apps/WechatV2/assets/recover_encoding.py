"""尝试逆向修复 PowerShell GBK/UTF-8 双重编码损坏"""
from pathlib import Path

src = Path(__file__).parent.parent / "data" / "defaults.json"
raw = src.read_bytes()

# PowerShell 用 CP936 读 UTF-8 文件后用 UTF-8 写回
# 逆操作：用 UTF-8 读（已是）→ 用 CP936 编码 → 用 UTF-8 解码
try:
    # 去除 UTF-8 BOM（PowerShell Set-Content -Encoding utf8 会加 BOM）
    if raw.startswith(b'\xef\xbb\xbf'):
        raw = raw[3:]
    text = raw.decode('utf-8')
    recovered = text.encode('cp936', errors='surrogateescape').decode('utf-8', errors='replace')
    # 验证是否合法 JSON
    import json
    json.loads(recovered)
    src.write_text(recovered, encoding='utf-8')
    print("OK: encoding recovered and JSON is valid")
except Exception as e:
    print(f"FAIL: {e}")
