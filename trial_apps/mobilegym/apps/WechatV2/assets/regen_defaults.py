"""重新生成 defaults.json（UTF-8，绝对时间戳，正确图片路径）"""
import json
from pathlib import Path

OUT = Path(__file__).parent.parent / "data" / "defaults.json"

# 基准时间：2026-06-08 各时刻（Unix ms）
T = lambda h, m=0: 1749340800000 + h * 3600000 + m * 60000
# 1749340800000 = 2026-06-08 08:00:00 UTC+8

A = lambda f: f"/@app-assets/WechatV2/avatars/{f}"
M = lambda f: f"/@app-assets/WechatV2/moments/{f}"

data = {
  "user": {
    "wxid": "xiaoming001",
    "name": "小明",
    "phone": "173****6695",
    "avatar": A("xiaoming.jpg"),
    "gender": "male",
    "region": "中国大陆 北京",
    "signature": "生活不止眼前的苟且，还有诗和远方。",
    "pat": "",
    "steps": 3842,
    "wxidChangedCount": 0,
    "beans": 0,
    "addresses": [],
    "invoices": []
  },
  "auth": {
    "session": {"loggedIn": True, "userId": "xiaoming001"},
    "registeredPhone": None,
    "pendingVerification": None,
    "trustedDevices": []
  },
  "contacts": [
    {
      "wxid": "wxid_boss_007", "name": "张老板", "nickname": "Boss",
      "avatar": A("boss.jpg"), "phone": "138****0001",
      "gender": "male", "region": "中国大陆 上海", "signature": "专注、极致、口碑、快",
      "category": "Z", "steps": 1200,
      "isStarred": True, "isBlacklisted": False, "momentsMuted": False,
      "shieldedFromMyMoments": False, "permissionMode": "default",
      "friendStatus": "friend", "tags": ["工作"],
      "aiConfig": {"enabled": True, "persona": "你是一个严格但公平的老板，说话简洁，重视效率"}
    },
    {
      "wxid": "wxid_zhangwei_888", "name": "张伟", "nickname": None,
      "avatar": A("zhangwei.jpg"), "phone": "139****0002",
      "gender": "male", "region": "中国大陆 北京", "signature": "篮球 | 健身 | 代码",
      "category": "Z", "steps": 8800,
      "isStarred": False, "isBlacklisted": False, "momentsMuted": False,
      "shieldedFromMyMoments": False, "permissionMode": "default",
      "friendStatus": "friend", "tags": ["同学", "朋友"],
      "aiConfig": {"enabled": True, "persona": "你是一个爱运动的程序员，话不多但有意思"}
    },
    {
      "wxid": "wxid_wangfang_123", "name": "王芳", "nickname": "芳芳",
      "avatar": A("wangfang.jpg"), "phone": "137****0003",
      "gender": "female", "region": "中国大陆 北京", "signature": "喜欢烘焙和旅行🌸",
      "category": "W", "steps": 5200,
      "isStarred": True, "isBlacklisted": False, "momentsMuted": False,
      "shieldedFromMyMoments": False, "permissionMode": "default",
      "friendStatus": "friend", "tags": ["朋友"],
      "aiConfig": {"enabled": True, "persona": "你是一个活泼可爱的女生，喜欢分享生活"}
    },
    {
      "wxid": "wxid_lina_456", "name": "李娜", "nickname": None,
      "avatar": A("lina.jpg"), "phone": "136****0004",
      "gender": "female", "region": "中国大陆 成都", "signature": "健身爱好者，吃货一枚",
      "category": "L", "steps": 12000,
      "isStarred": False, "isBlacklisted": False, "momentsMuted": False,
      "shieldedFromMyMoments": False, "permissionMode": "default",
      "friendStatus": "friend", "tags": ["朋友"],
      "aiConfig": {"enabled": True, "persona": "你是一个热爱生活的运动达人"}
    },
    {
      "wxid": "wxid_zhaomin_999", "name": "赵敏", "nickname": None,
      "avatar": A("zhaomin.jpg"), "phone": "135****0005",
      "gender": "female", "region": "中国大陆 杭州", "signature": "UI/UX 设计师",
      "category": "Z", "steps": 4100,
      "isStarred": False, "isBlacklisted": False, "momentsMuted": False,
      "shieldedFromMyMoments": False, "permissionMode": "default",
      "friendStatus": "friend", "tags": ["同事"],
      "aiConfig": {"enabled": True, "persona": "你是一个有审美的设计师，关注用户体验"}
    },
    {
      "wxid": "wxid_chengjing_321", "name": "陈静", "nickname": "静静",
      "avatar": A("chenjing.jpg"), "phone": "134****0006",
      "gender": "female", "region": "中国大陆 北京", "signature": "专注产品，用心生活",
      "category": "C", "steps": 6300,
      "isStarred": False, "isBlacklisted": False, "momentsMuted": False,
      "shieldedFromMyMoments": False, "permissionMode": "default",
      "friendStatus": "friend", "tags": ["同事"],
      "aiConfig": {"enabled": True, "persona": "你是一个理性认真的产品经理"}
    },
    {
      "wxid": "wxid_yangjie_777", "name": "杨杰", "nickname": None,
      "avatar": A("yangjie.jpg"), "phone": "133****0007",
      "gender": "male", "region": "中国大陆 深圳", "signature": "代码改变世界",
      "category": "Y", "steps": 2000,
      "isStarred": False, "isBlacklisted": False, "momentsMuted": False,
      "shieldedFromMyMoments": False, "permissionMode": "default",
      "friendStatus": "friend", "tags": ["同事", "技术"],
      "aiConfig": {"enabled": True, "persona": "你是一个技术宅，喜欢讨论新技术"}
    },
    {
      "wxid": "wxid_maguang_555", "name": "马光", "nickname": "老马",
      "avatar": f"https://api.dicebear.com/7.x/initials/svg?seed=MG",
      "phone": "132****0008",
      "gender": "male", "region": "中国大陆 广州", "signature": "吃遍广州",
      "category": "M", "steps": 7500,
      "isStarred": False, "isBlacklisted": False, "momentsMuted": False,
      "shieldedFromMyMoments": False, "permissionMode": "default",
      "friendStatus": "friend", "tags": ["朋友"],
      "aiConfig": {"enabled": True, "persona": "你是一个地道广州人，热爱粤菜和早茶"}
    }
  ],
  "chats": [
    {
      "id": "wxid_boss_007", "type": "private", "contactId": "wxid_boss_007",
      "isSticky": True, "isMuted": False, "isAlert": False,
      "messages": [
        {"id": "m001", "type": "time", "sender": "system", "content": "上周三", "timestamp": T(8), "isRead": True, "isRevoked": False},
        {"id": "m002", "type": "text", "sender": "wxid_boss_007", "content": "小明，今天下午3点开产品评审会，记得准备PPT", "timestamp": T(8,30), "isRead": True, "isRevoked": False},
        {"id": "m003", "type": "text", "sender": "me", "content": "好的Boss，我已经准备好了", "timestamp": T(8,35), "isRead": True, "isRevoked": False},
        {"id": "m004", "type": "text", "sender": "wxid_boss_007", "content": "重点讲Q2的数据增长部分", "timestamp": T(8,36), "isRead": True, "isRevoked": False}
      ]
    },
    {
      "id": "wxid_wangfang_123", "type": "private", "contactId": "wxid_wangfang_123",
      "isSticky": False, "isMuted": False, "isAlert": False,
      "messages": [
        {"id": "m010", "type": "time", "sender": "system", "content": "上周三", "timestamp": T(9), "isRead": True, "isRevoked": False},
        {"id": "m011", "type": "text", "sender": "wxid_wangfang_123", "content": "今天午饭去哪里吃？", "timestamp": T(9,12), "isRead": True, "isRevoked": False},
        {"id": "m012", "type": "text", "sender": "me", "content": "楼下那家沙县？", "timestamp": T(9,14), "isRead": True, "isRevoked": False},
        {"id": "m013", "type": "text", "sender": "wxid_wangfang_123", "content": "好的，十二点楼下见！", "timestamp": T(9,15), "isRead": True, "isRevoked": False}
      ]
    },
    {
      "id": "wxid_zhangwei_888", "type": "private", "contactId": "wxid_zhangwei_888",
      "isSticky": False, "isMuted": False, "isAlert": False,
      "messages": [
        {"id": "m020", "type": "time", "sender": "system", "content": "昨天", "timestamp": T(-16), "isRead": True, "isRevoked": False},
        {"id": "m021", "type": "text", "sender": "wxid_zhangwei_888", "content": "兄弟周末打球不？", "timestamp": T(-16,30), "isRead": True, "isRevoked": False},
        {"id": "m022", "type": "text", "sender": "me", "content": "可以啊，周六上午？", "timestamp": T(-16,45), "isRead": True, "isRevoked": False},
        {"id": "m023", "type": "text", "sender": "wxid_zhangwei_888", "content": "行，老地方见", "timestamp": T(-16,46), "isRead": False, "isRevoked": False}
      ]
    },
    {
      "id": "wxid_lina_456", "type": "private", "contactId": "wxid_lina_456",
      "isSticky": False, "isMuted": True, "isAlert": False,
      "messages": [
        {"id": "m030", "type": "time", "sender": "system", "content": "周一", "timestamp": T(-32), "isRead": True, "isRevoked": False},
        {"id": "m031", "type": "text", "sender": "wxid_lina_456", "content": "刚去爬了青城山，美爆了！", "timestamp": T(-32,10), "isRead": True, "isRevoked": False},
        {"id": "m032", "type": "text", "sender": "me", "content": "哇好羡慕！发几张照片看看", "timestamp": T(-32,15), "isRead": True, "isRevoked": False},
        {"id": "m033", "type": "text", "sender": "wxid_lina_456", "content": "等我传到朋友圈你自己看😄", "timestamp": T(-32,16), "isRead": True, "isRevoked": False}
      ]
    },
    {
      "id": "wxid_yangjie_777", "type": "private", "contactId": "wxid_yangjie_777",
      "isSticky": False, "isMuted": False, "isAlert": False,
      "messages": [
        {"id": "m040", "type": "text", "sender": "wxid_yangjie_777", "content": "那个 React 的 bug 修了吗？", "timestamp": T(2), "isRead": False, "isRevoked": False},
        {"id": "m041", "type": "text", "sender": "wxid_yangjie_777", "content": "我这边 CI 一直过不了", "timestamp": T(2,2), "isRead": False, "isRevoked": False}
      ]
    }
  ],
  "moments": [
    {
      "id": "moment_001",
      "authorWxid": "xiaoming001",
      "type": "text",
      "content": "今天又是元气满满的一天！准备冲冲冲 💪",
      "images": [],
      "location": {"name": "北京市海淀区"},
      "visibility": "friends",
      "timestamp": T(7,30),
      "likes": ["wxid_wangfang_123", "wxid_zhangwei_888"],
      "comments": [
        {"id": "cmt001", "authorWxid": "wxid_wangfang_123", "content": "加油！", "timestamp": T(7,45)}
      ]
    },
    {
      "id": "moment_002",
      "authorWxid": "wxid_lina_456",
      "type": "photo",
      "content": "成都火锅，人间值得🌶️ #吃货日记",
      "images": [M("hotpot_1.jpg"), M("hotpot_2.jpg"), M("hotpot_3.jpg")],
      "location": {"name": "成都市锦江区"},
      "visibility": "friends",
      "timestamp": T(-20),
      "likes": ["xiaoming001", "wxid_maguang_555", "wxid_zhangwei_888"],
      "comments": [
        {"id": "cmt010", "authorWxid": "xiaoming001", "content": "好馋啊！下次带我！", "timestamp": T(-19,30)},
        {"id": "cmt011", "authorWxid": "wxid_maguang_555", "content": "成都火锅yyds", "timestamp": T(-19)}
      ]
    },
    {
      "id": "moment_003",
      "authorWxid": "wxid_zhaomin_999",
      "type": "photo",
      "content": "杭州的日落真的绝了，心旷神怡 🌅",
      "images": [M("sunset_hangzhou_1.jpg"), M("sunset_hangzhou_2.jpg")],
      "location": {"name": "杭州市西湖区"},
      "visibility": "friends",
      "timestamp": T(-28),
      "likes": ["xiaoming001", "wxid_wangfang_123"],
      "comments": [
        {"id": "cmt020", "authorWxid": "wxid_wangfang_123", "content": "太美了！周末去西湖！", "timestamp": T(-27)}
      ]
    },
    {
      "id": "moment_004",
      "authorWxid": "wxid_zhangwei_888",
      "type": "text",
      "content": "今天撸铁两小时，胸肌不要太爽 💪 还差100天就练出来了",
      "images": [],
      "location": {"name": "健身房"},
      "visibility": "friends",
      "timestamp": T(-24),
      "likes": ["xiaoming001"],
      "comments": []
    },
    {
      "id": "moment_005",
      "authorWxid": "wxid_wangfang_123",
      "type": "photo",
      "content": "第一次做戚风蛋糕，成功啦！😊 空气感满满",
      "images": [M("cake_1.jpg"), M("cake_2.jpg")],
      "location": {"name": "北京市朝阳区"},
      "visibility": "friends",
      "timestamp": T(-36),
      "likes": ["xiaoming001", "wxid_chengjing_321", "wxid_zhaomin_999"],
      "comments": [
        {"id": "cmt030", "authorWxid": "xiaoming001", "content": "看起来好好吃！能分我一块吗哈哈", "timestamp": T(-35)},
        {"id": "cmt031", "authorWxid": "wxid_zhaomin_999", "content": "手艺真棒，教我教我！", "timestamp": T(-34,30)}
      ]
    },
    {
      "id": "moment_006",
      "authorWxid": "wxid_chengjing_321",
      "type": "text",
      "content": "产品上线三天，DAU破10万了！感谢团队每个人的努力 🎉",
      "images": [],
      "location": None,
      "visibility": "friends",
      "timestamp": T(-40),
      "likes": ["xiaoming001", "wxid_yangjie_777", "wxid_boss_007"],
      "comments": [
        {"id": "cmt040", "authorWxid": "wxid_boss_007", "content": "继续保持，下个目标100万！", "timestamp": T(-39)}
      ]
    },
    {
      "id": "moment_007",
      "authorWxid": "wxid_maguang_555",
      "type": "photo",
      "content": "广州早茶，一盅两件，神仙日子 ☕ 虾饺皇 >> 一切",
      "images": [M("guangzhou_dimsum_1.jpg"), M("guangzhou_dimsum_2.jpg"), M("guangzhou_dimsum_3.jpg"), M("guangzhou_dimsum_4.jpg")],
      "location": {"name": "广州市天河区"},
      "visibility": "friends",
      "timestamp": T(-44),
      "likes": ["xiaoming001", "wxid_lina_456"],
      "comments": [
        {"id": "cmt050", "authorWxid": "wxid_lina_456", "content": "广州早茶我的最爱！", "timestamp": T(-43)}
      ]
    }
  ],
  "authorizedApps": [
    {
      "id": "app_keep",
      "name": "Keep",
      "icon": "https://api.dicebear.com/7.x/identicon/svg?seed=keep",
      "permissions": ["获取微信绑定手机号", "获取你的公开信息"],
      "authorizedAt": T(-72)
    },
    {
      "id": "app_meituan",
      "name": "美团",
      "icon": "https://api.dicebear.com/7.x/identicon/svg?seed=meituan",
      "permissions": ["获取微信绑定手机号", "获取你的公开信息", "获取你的地理位置"],
      "authorizedAt": T(-120)
    }
  ],
  "subscriptions": [
    {
      "id": "sub_vip",
      "name": "微信超级会员",
      "icon": "https://api.dicebear.com/7.x/identicon/svg?seed=wxvip",
      "amount": 3000,
      "cycle": "monthly",
      "nextBillingDate": "2026-07-08",
      "status": "active"
    }
  ],
  "settings": {
    "security": {"loginProtection": False},
    "privacy": {
      "addMeMethods": {
        "searchByWxid": True, "searchByPhone": True,
        "fromGroup": True, "fromCard": True,
        "fromNearby": False, "fromMoments": False, "fromShake": False
      },
      "momentsRange": "全部",
      "momentsStrangerTen": False,
      "friendConfirmation": False,
      "displayPhoneInProfile": False
    },
    "notifications": {"showDetail": True, "sound": True, "vibration": True},
    "chat": {"fontSize": "medium"},
    "general": {
      "darkMode": False,
      "followSystem": True,
      "mobileAutoPlay": False,
      "discover": {
        "moments": True, "nearbyPeople": True, "shake": True,
        "games": True, "miniPrograms": True, "shopping": True, "live": True
      },
      "accessibility": {
        "wechatSports": {"enabled": True, "joinLeaderboard": True, "showSteps": True},
        "tencentNews": {"enabled": True},
        "broadcast": {"enabled": False},
        "qqMail": {"enabled": True},
        "wechatPay": {"enabled": True},
        "wechatGames": {"enabled": False}
      }
    },
    "modes": {"minorMode": False, "careMode": False}
  },
  "momentDraft": {"content": "", "location": None, "selectedImages": []},
  "textMomentDraft": {"content": "", "location": None},
  "_temp": {}
}

# T(-N) where N is hours before base: need to fix these
# T(-16) = T with negative h, which is 1749340800000 + (-16)*3600000 = 1749283200000
# This is correct as absolute timestamps

OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
print(f"OK: defaults.json regenerated ({OUT.stat().st_size} bytes)")

# Quick validation
parsed = json.loads(OUT.read_text(encoding='utf-8'))
print(f"  contacts: {len(parsed['contacts'])}")
print(f"  chats: {len(parsed['chats'])}")
print(f"  moments: {len(parsed['moments'])}")
