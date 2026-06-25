# WechatV2 交互可达性矩阵

> **用途**：追踪每条用例的实现状态，防止交互路径漏做。  
> **规则**：P0 行不允许有 ⬜；P1 行在 v1 基线发布前全部 ✅ 或 ❌。  
> **状态**：⬜未实现 / 🔶部分实现 / ✅已实现 / ❌wontfix（有原因）
>
> **如何使用**：  
> 编码时逐行执行，实现一条改一条。  
> Step 8 验收时，P0 全 ✅ 才算通过。

---

## 模块 A：聊天与通讯

| UC | 用例 | 入口路由 | 触发方式 | Transition ID | 目标路由 | P 级 | 状态 |
|----|------|---------|---------|---------------|---------|------|------|
| A01 | 发送文字消息 | `/chat/:id` | 点击"发送"按钮 | `chat.message.send` | `/chat/:id`（原地） | P0 | ✅ |
| A02 | 发图片消息 | `/chat/:id` | 点 ➕ → 相册选图 | `chat.mediaPicker.open` | `/chat/:id/media-picker` | P1 | ❌ 需 MediaPickerHost OS API |
| A03 | 拍一拍好友 | `/chat/:id` | **双击**对方头像 | `chat.pat.send` | `/chat/:id`（原地） | P1 | ✅ |
| A04 | 聊天内搜索 | `/chat/:id` | 点 ••• → 查找记录 | `chatInfo.search.open` | `/chat/:id/search` | P1 | ✅ |
| A05 | 置顶会话 | `/` | 左滑会话行 → 置顶 | `chatList.item.sticky.toggle` | `/`（原地） | P0 | ✅ |
| A06 | 聊天免打扰 | `/` | 左滑会话行 → 免打扰 | `chatList.item.muted.toggle` | `/`（原地） | P0 | ✅ |
| A07 | 撤回消息 | `/chat/:id` | 右键/长按消息 → 撤回 | `chat.message.revoke` | `/chat/:id`（原地） | P1 | ✅ |

---

## 模块 B：联系人管理

| UC | 用例 | 入口路由 | 触发方式 | Transition ID | 目标路由 | P 级 | 状态 |
|----|------|---------|---------|---------------|---------|------|------|
| B01 | 雷达加好友 | `/add-friend` | 点击"雷达加好友" | `addFriend.radar.open` | `/radar` | P2 | 🔶 stub 页面 |
| B02 | 星标好友 | `/friend-settings/:id` | 点击星标开关 | `friendSettings.starred.toggle` | `/friend-settings/:id`（原地） | P0 | ✅ |
| B03 | 加入黑名单 | `/friend-settings/:id` | 点"加入黑名单" → 确认弹窗 | `friendSettings.blacklist.confirm` | `/friend-settings/:id`（原地） | P0 | ✅ |
| B04 | 设置仅聊天权限 | `/friend-permissions-detail/:id` | 点击"仅聊天"选项 | `friendPermissions.mode.set` | `/friend-permissions-detail/:id`（原地） | P1 | ✅ |
| B05 | 屏蔽好友朋友圈 | `/friend-settings/:id` | 点击"不看他的朋友圈"开关 | `friendSettings.momentsMuted.toggle` | `/friend-settings/:id`（原地） | P1 | ✅ |

---

## 模块 C：朋友圈

| UC | 用例 | 入口路由 | 触发方式 | Transition ID | 目标路由 | P 级 | 状态 |
|----|------|---------|---------|---------------|---------|------|------|
| C01 | 发纯文字朋友圈 | `/moments` | **长按**相机图标 | `moments.postText.open` | `/post-text-moment` | P0 | ✅ |
| C02 | 发带位置朋友圈 | `/post-text-moment` | 点"位置" → 选位置 → 发表 | `postMoment.location.select` | `/select-location` | P1 | ✅ |
| C03 | 查看好友朋友圈 | `/user-profile/:id` | 点击"朋友圈"区域 | `userProfile.moments.open` | `/moments/:wxid` | P1 | ✅ |
| C04 | 点赞朋友圈 | `/moments` | 点击 ❤️ | `moment.like` | `/moments`（原地） | P0 | ✅ |
| C05 | 评论朋友圈 | `/moments` | 点击 💬 → 输入 → 发送 | `moment.comment.submit` | `/moments`（原地） | P0 | ✅ |

---

## 模块 D：个人资料与设置

| UC | 用例 | 入口路由 | 触发方式 | Transition ID | 目标路由 | P 级 | 状态 |
|----|------|---------|---------|---------------|---------|------|------|
| D01 | 修改个性签名 | `/me/signature` | 修改输入框内容 → 保存 | `editSignature.save` | `/my-profile-detail` | P0 | ✅ |
| D02 | 查看自己微信号 | `/me/wxid` | 进入页面即可查看 | `me.wxid.open` | `/me/wxid` | P1 | ✅ |
| D03 | 开启深色模式 | `/settings/general/dark-mode` | 点击选项 | `darkMode.set` | `/settings/general/dark-mode`（原地） | P1 | ✅ |
| D04 | 修改朋友圈可见范围 | `/settings/privacy/friends` | 点击"允许朋友查看"选项 | `privacy.momentsDays.set` | `/settings/privacy/friends`（原地） | P1 | ✅ |

---

## 矩阵统计

| 优先级 | 总计 | ✅ 已实现 | 🔶 部分 | ❌ wontfix | ⬜ 未实现 |
|--------|------|----------|--------|-----------|---------|
| P0 | 8 | 8 | 0 | 0 | 0 |
| P1 | 9 | 8 | 1 | 1 | 0 |
| P2 | 1 | 0 | 1 | 0 | 0 |

**P0 验收：✅ 全部通过（baseline-v1）**
