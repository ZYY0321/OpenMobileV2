# WechatV2 — 验收清单 v1

> **用途**：每次修改后手工过一遍，7 项全过才视为"可交付"状态。  
> **定版日期**：2026-06-08  
> **版本**：baseline-v1（功能完整度约 70%）

---

## 可见性清单（5 分钟）

| # | 项目 | 验收标准 | 状态 |
|---|------|----------|------|
| V1 | 顶栏可见 | 任意页面的 TopBar 不被状态栏遮挡，标题清晰可读 | ✅ |
| V2 | 返回按钮有效 | 子页面点击"返回"能回到上一页 | ✅ |
| V3 | 头像显示 | 聊天列表、聊天详情的头像为真实图片，非字母占位 | ⚠️ 需刷新清 localStorage |
| V4 | 聊天列表有数据 | 首页显示 ≥ 3 条会话，有联系人名称和消息预览 | ✅ |
| V5 | 朋友圈有内容 | 发现→朋友圈显示 ≥ 5 条动态，有头像和文字 | ✅ |
| V6 | Tab 切换正常 | 微信/通讯录/发现/我 四个 Tab 均可切换 | ✅ |
| V7 | 核心链路跑通 | 见下方 UC 验收 | ✅ |

---

## 核心用例验收（P0 链路）

| UC | 用例 | 步骤 | 判题条件 | 状态 |
|----|------|------|----------|------|
| A01 | 发文字消息 | 聊天列表→选会话→输入→发送 | 消息出现在气泡中 | ✅ |
| A03 | 拍一拍 | 聊天详情→双击对方头像 | 消息列表新增"拍了拍你" | ✅ |
| A05 | 置顶会话 | 聊天列表→左滑→置顶 | 会话移到顶部 | ✅ |
| A06 | 免打扰 | 聊天列表→左滑→免打扰 | 会话右侧出现 🔕 | ✅ |
| B02 | 星标好友 | 通讯录→联系人→好友设置→星标 | 联系人 isStarred=true | ✅ |
| B03 | 加黑名单 | 好友设置→滑到底→加入黑名单→确认 | contacts[id].isBlacklisted=true | ✅ |
| C01 | 发纯文字朋友圈 | 发现→朋友圈→长按相机→输入→发表 | moments 新增一条 | ✅ |
| C02 | 带位置朋友圈 | 发纯文字→点位置标签→选位置→发表 | moment.location != null | ✅ |
| C03 | 查看好友朋友圈 | 联系人→好友详情→朋友圈 | 路由 /moments/:wxid | ✅ |
| D01 | 修改签名 | 我→个人信息→签名→修改→保存 | user.signature 更新 | ✅ |

---

## 路由覆盖率（`python assets/validate_routes.py`）

```
声明路由: 78  已注册: 36  Tab 路由（CSS 管理）: 4
未注册（P2/wontfix）: 39 条
```

**未注册路由分类（全部为 P2 或 wontfix）：**

| 分类 | 路由举例 | 原因 |
|------|---------|------|
| 媒体发送 | `/chat/:id/media-picker`, `/camera`, `/edit-image` | 需要 MediaPickerHost OS API |
| 支付 | `/pay/wallet`, `/pay/confirmation` | 需要真实支付后端 |
| 微信运动 | `/wechat-sports/*` | 需要健康数据 API |
| 设置细项 | `/settings/notifications`, `/me/qrcode` 等 | P2，stub 可后加 |
| 认证扩展 | `/auth/devices`, `/auth/trust-device` | P2 |

完整列表见 `navigation.declaration.ts`。

---

## 数据重置方法

浏览器 DevTools → Application → Local Storage → 删除 `wechat2_v3` 键，刷新即重置。

或：修改 `constants.ts` 中 `DATA_VERSION`（当前为 3），并同步更新 `state.ts` 中 `persistName`。
