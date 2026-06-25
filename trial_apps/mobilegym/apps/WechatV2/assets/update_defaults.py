"""
生成完图片后运行这个脚本，把 defaults.json 里的图片路径更新为本地生成的版本。
路径格式：/@app-assets/WechatV2/assets/avatars/xxx.jpg
"""
import json
from pathlib import Path

BASE = Path(__file__).parent
DEFAULTS_PATH = BASE.parent / "data" / "defaults.json"
ASSET_PREFIX = "/@app-assets/WechatV2"

def asset(rel: str) -> str:
    return f"{ASSET_PREFIX}/{rel}"

def main():
    data = json.loads(DEFAULTS_PATH.read_text(encoding="utf-8"))

    # ─ 头像映射 ─
    AVATAR_MAP = {
        "xiaoming001":        asset("avatars/xiaoming.jpg"),
        "wxid_boss_007":      asset("avatars/boss.jpg"),
        "wxid_zhangwei_888":  asset("avatars/zhangwei.jpg"),
        "wxid_wangfang_123":  asset("avatars/wangfang.jpg"),
        "wxid_lina_456":      asset("avatars/lina.jpg"),
        "wxid_zhaomin_999":   asset("avatars/zhaomin.jpg"),
        "wxid_chengjing_321": asset("avatars/chenjing.jpg"),
        "wxid_yangjie_777":   asset("avatars/yangjie.jpg"),
    }

    # 更新 user 头像
    if data["user"]["wxid"] in AVATAR_MAP:
        data["user"]["avatar"] = AVATAR_MAP[data["user"]["wxid"]]

    # 更新联系人头像（只更新有对应文件的）
    for c in data["contacts"]:
        if c["wxid"] in AVATAR_MAP:
            avatar_path = BASE / "avatars" / (AVATAR_MAP[c["wxid"]].split("/")[-1])
            if avatar_path.exists():
                c["avatar"] = AVATAR_MAP[c["wxid"]]

    # ─ 朋友圈图片映射 ─
    MOMENT_IMAGES = {
        "moment_002": [  # 李娜的成都火锅
            asset("moments/hotpot_1.jpg"),
            asset("moments/hotpot_2.jpg"),
            asset("moments/hotpot_3.jpg"),
        ],
        "moment_003": [  # 赵敏的杭州日落
            asset("moments/sunset_hangzhou_1.jpg"),
            asset("moments/sunset_hangzhou_2.jpg"),
        ],
        "moment_005": [  # 王芳的戚风蛋糕
            asset("moments/cake_1.jpg"),
            asset("moments/cake_2.jpg"),
        ],
        "moment_007": [  # 马光的广州早茶
            asset("moments/guangzhou_dimsum_1.jpg"),
            asset("moments/guangzhou_dimsum_2.jpg"),
            asset("moments/guangzhou_dimsum_3.jpg"),
            asset("moments/guangzhou_dimsum_4.jpg"),
        ],
    }

    for m in data["moments"]:
        if m["id"] in MOMENT_IMAGES:
            # 只更新实际存在的文件
            new_images = []
            for img_path in MOMENT_IMAGES[m["id"]]:
                filename = img_path.split("/")[-1]
                local = BASE / "moments" / filename
                if local.exists():
                    new_images.append(img_path)
            if new_images:
                m["images"] = new_images

    DEFAULTS_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    print("OK: defaults.json updated")

if __name__ == "__main__":
    main()
