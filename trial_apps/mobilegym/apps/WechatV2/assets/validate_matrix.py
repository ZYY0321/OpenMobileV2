"""
validate_matrix.py
验证交互矩阵（03-interaction-matrix.md）中的 Transition ID
都在 navigation.declaration.ts 中声明。
"""
import re
from pathlib import Path

ROOT = Path(__file__).parent.parent
# apps/WechatV2 -> trial_apps/mobilegym -> trial_apps -> OpenMobileV2 -> docs
DOCS = ROOT.parent.parent.parent.parent / "docs" / "wechat-replication"

nav_text = (ROOT / "navigation.declaration.ts").read_text(encoding="utf-8")
matrix_path = DOCS / "03-interaction-matrix.md"

if not matrix_path.exists():
    print(f"ERROR: matrix file not found: {matrix_path}")
    exit(1)

matrix_text = matrix_path.read_text(encoding="utf-8")

# 从矩阵表格提取所有 backtick 包裹的 ID（transition 或 action）
matrix_ids = set(re.findall(r'`([a-z][a-z0-9.]+)`', matrix_text))
matrix_ids = {i for i in matrix_ids if '.' in i and len(i) > 5}

# navigation.declaration.ts 中声明的所有 ID（transitions + actions 均有 id: 'xxx'）
declared_ids = set(re.findall(r"id:\s*'([^']+)'", nav_text))

missing = matrix_ids - declared_ids

print(f"Matrix IDs      : {len(matrix_ids)}")
print(f"Declared IDs    : {len(declared_ids)}")

if missing:
    print(f"\nERROR: {len(missing)} ID(s) in matrix but not declared:")
    for i in sorted(missing):
        print(f"  {i}")
    exit(1)
else:
    print("OK: all matrix IDs are declared in navigation.declaration.ts")
