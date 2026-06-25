import re
from pathlib import Path

ROOT = Path(__file__).parent.parent
nav_text = (ROOT / "navigation.declaration.ts").read_text(encoding="utf-8")
app_text = (ROOT / "WechatV2App.tsx").read_text(encoding="utf-8")

declared = set(re.findall(r"path:\s*'([^']+)'", nav_text))
registered_raw = re.findall(r'path="([^"]+)"', app_text)
registered = set(p for p in registered_raw if not p.startswith("*"))

# Tab 路由由 CSS display 管理（不走 React Router Routes），属正常
TAB_ROUTES = {"/", "/contacts", "/discover", "/me"}
# 路由注册豁免（框架用路由）
EXEMPT = {"/auth/login", "/auth/register", "/*"} | TAB_ROUTES
missing = declared - registered - TAB_ROUTES
extra   = registered - declared - EXEMPT

print(f"Declared routes  : {len(declared)}")
print(f"Registered routes: {len(registered)}")

if missing:
    print("MISSING (declared but not registered):")
    for r in sorted(missing):
        print(f"  {r}")
else:
    print("OK: All declared routes are registered")

if extra:
    print("EXTRA (registered but not in navigation.declaration):")
    for r in sorted(extra):
        print(f"  {r}")
