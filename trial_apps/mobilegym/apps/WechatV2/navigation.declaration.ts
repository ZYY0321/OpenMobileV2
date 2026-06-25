// ============================================================
// 微信 V2 — 导航声明 (Navigation Declaration)
// 这是 App 的路由 FSM：所有路由、所有跳转都在这里显式声明。
// 没有在这里声明的跳转 = 不存在的跳转。
//
// 对应需求文档：docs/wechat-replication/03-information-architecture
// ============================================================

export type TransitionMode = 'push' | 'replace' | 'modal';

export interface RouteParam {
  name: string;
  type: 'string' | 'number' | 'boolean';
  description?: string;
}

export interface RouteNode {
  path: string;
  name: string;            // 中文名，用于 benchmark 日志
  params?: RouteParam[];   // path params（如 :id）
  isTab?: boolean;         // 是否是底部 Tab
}

export interface TransitionNode {
  id: string;              // 唯一 ID，用于 data-trigger 打标
  from: string | string[]; // 来源路由（支持通配符）
  to: string;              // 目标路由
  mode?: TransitionMode;   // 默认 push
  params?: string[];       // 需要传递的参数名
  queryParams?: string[];  // URL search 参数名
  description?: string;    // 人类可读描述
}

// ─── 所有路由 ─────────────────────────────────────────────────

export const ROUTES: RouteNode[] = [
  // ── 认证 ──
  { path: '/auth/login',          name: '登录页' },
  { path: '/auth/register',       name: '注册页' },
  { path: '/auth/forgot-password', name: '忘记密码' },
  { path: '/auth/trust-device',   name: '设备信任' },
  { path: '/auth/devices',        name: '设备管理' },

  // ── 主 Tab ──
  { path: '/',           name: '聊天列表', isTab: true },
  { path: '/contacts',   name: '通讯录',   isTab: true },
  { path: '/discover',   name: '发现页',   isTab: true },
  { path: '/me',         name: '个人中心', isTab: true },

  // ── 聊天 ──
  { path: '/chat/:id',              name: '聊天详情', params: [{ name: 'id', type: 'string', description: '聊天 ID（contactId 或 groupId）' }] },
  { path: '/chat/:id/info',         name: '聊天信息' },
  { path: '/chat/:id/chat-search',  name: '聊天内搜索' },
  { path: '/chat/:id/search',       name: '聊天记录搜索（已实现）' },
  { path: '/chat/:id/media-picker', name: '图片选择器（聊天）' },
  { path: '/chat/:id/select-file',  name: '文件选择' },

  // ── 通讯录 / 联系人 ──
  { path: '/new-friends',                    name: '新的朋友' },
  { path: '/add-friend',                     name: '添加好友' },
  { path: '/radar',                          name: '雷达加好友' },
  { path: '/start-group',                    name: '发起群聊' },
  { path: '/face-to-face-group',             name: '面对面建群' },
  { path: '/face-to-face-group/join',        name: '加入面对面群' },
  { path: '/groups',                         name: '群聊列表' },
  { path: '/tags',                           name: '标签管理' },
  { path: '/user-profile/:id',               name: '联系人详情', params: [{ name: 'id', type: 'string', description: '联系人 wxid' }] },
  { path: '/friend-info/:id',                name: '好友信息' },
  { path: '/friend-settings/:id',            name: '好友设置' },
  { path: '/friend-permissions-detail/:id',  name: '好友权限详情' },

  // ── 发现 ──
  { path: '/search',         name: '全局搜索' },
  { path: '/scan',           name: '扫一扫' },
  { path: '/discover/nearby', name: '附近的人' },

  // ── 朋友圈 ──
  { path: '/moments',                name: '朋友圈 Feed' },
  { path: '/moments/:wxid',          name: '个人朋友圈', params: [{ name: 'wxid', type: 'string' }] },
  { path: '/post-moment',            name: '发图文朋友圈' },
  { path: '/post-text-moment',       name: '发纯文字朋友圈' },
  { path: '/moments/media-picker',   name: '图片选择器（朋友圈）' },
  { path: '/select-location',        name: '选择位置' },
  { path: '/camera',                 name: '拍照' },
  { path: '/edit-image',             name: '编辑图片' },

  // ── 个人中心 ──
  { path: '/my-profile-detail',    name: '个人资料' },
  { path: '/me/moments-album',     name: '朋友圈相册' },
  { path: '/me/name',              name: '编辑名字' },
  { path: '/me/gender',            name: '编辑性别' },
  { path: '/me/region',            name: '编辑地区' },
  { path: '/me/phone',             name: '手机号' },
  { path: '/me/wxid',              name: '我的微信号' },
  { path: '/me/qrcode',            name: '我的二维码' },
  { path: '/me/pat',               name: '拍一拍昵称' },
  { path: '/me/signature',         name: '个性签名' },
  { path: '/me/address',           name: '我的地址' },
  { path: '/me/invoice',           name: '我的发票' },
  { path: '/me/beans',             name: '微信豆' },
  { path: '/services',             name: '服务页' },

  // ── 设置 ──
  { path: '/settings',                                    name: '设置主页' },
  { path: '/settings/security',                           name: '账号与安全' },
  { path: '/settings/security-center',                    name: '安全中心' },
  { path: '/settings/security-center/delete-account',     name: '注销账号确认' },
  { path: '/settings/privacy/friends',                    name: '隐私 - 好友权限' },
  { path: '/settings/privacy/add-me',                     name: '加我的方式' },
  { path: '/settings/privacy/blacklist',                   name: '黑名单' },
  { path: '/settings/privacy/moments',                    name: '朋友圈权限' },
  { path: '/settings/privacy/authorization',               name: '第三方授权管理' },
  { path: '/settings/privacy/authorization/:id',           name: '授权详情', params: [{ name: 'id', type: 'string' }] },
  { path: '/settings/notifications',                       name: '通知设置' },
  { path: '/settings/chat',                               name: '聊天设置' },
  { path: '/settings/general',                            name: '通用设置' },
  { path: '/settings/general/dark-mode',                  name: '深色模式' },
  { path: '/settings/general/discover',                   name: '发现页管理' },
  { path: '/settings/general/accessibility',               name: '辅助功能' },
  { path: '/settings/minor-mode',                         name: '青少年/关怀模式' },
  { path: '/settings/subscriptions',                      name: '自动续费管理' },
  { path: '/settings/subscriptions/:id',                  name: '续费详情', params: [{ name: 'id', type: 'string' }] },

  // ── 支付 ──
  { path: '/pay/wallet',       name: '钱包主页' },
  { path: '/pay/settings',     name: '支付设置' },
  { path: '/pay/confirmation', name: '支付确认页' },

  // ── 微信运动 ──
  { path: '/wechat-sports',              name: '微信运动主页' },
  { path: '/wechat-sports/leaderboard',  name: '步数排行榜' },
  { path: '/wechat-sports/profile/:id',  name: '好友步数详情', params: [{ name: 'id', type: 'string' }] },
  { path: '/wechat-sports/privacy',      name: '运动隐私设置' },
];

// ─── 所有跳转（Transitions）─────────────────────────────────

export const TRANSITIONS: TransitionNode[] = [
  // ── Tab 切换 ──
  { id: 'tab.chat',     from: ['/', '/contacts', '/discover', '/me'], to: '/',         mode: 'replace', description: '切换到聊天 Tab' },
  { id: 'tab.contacts', from: ['/', '/contacts', '/discover', '/me'], to: '/contacts', mode: 'replace', description: '切换到通讯录 Tab' },
  { id: 'tab.discover', from: ['/', '/contacts', '/discover', '/me'], to: '/discover', mode: 'replace', description: '切换到发现 Tab' },
  { id: 'tab.me',       from: ['/', '/contacts', '/discover', '/me'], to: '/me',       mode: 'replace', description: '切换到个人中心 Tab' },

  // ── 顶部操作 ──
  { id: 'home.search.open',       from: '/',         to: '/search',   description: '打开全局搜索' },
  { id: 'home.menu.plus.open',    from: '/',         to: '/',         queryParams: ['menu=plus'], description: '打开 + 号菜单' },
  { id: 'contacts.menu.plus.open', from: '/contacts', to: '/contacts', queryParams: ['menu=plus'], description: '通讯录 + 号菜单' },
  { id: 'discover.search.open',   from: '/discover', to: '/search',   description: '发现页搜索' },

  // ── + 号菜单子项 ──
  { id: 'plusMenu.startGroup.open',  from: '/', to: '/start-group',      params: [],    description: '发起群聊' },
  { id: 'plusMenu.addFriend.open',   from: '/', to: '/add-friend',       params: [],    description: '添加朋友' },
  { id: 'plusMenu.scan.open',        from: '/', to: '/scan',             params: [],    description: '扫一扫' },

  // ── 聊天列表 → 聊天详情 ──
  { id: 'chat.open', from: '/', to: '/chat/:id', params: ['chatId'], description: '打开某个会话' },

  // ── 聊天详情操作 ──
  { id: 'chatInfo.open',         from: '/chat/:id', to: '/chat/:id/info',         description: '打开聊天信息' },
  { id: 'chatInfo.chatSearch.open', from: '/chat/:id', to: '/chat/:id/chat-search', description: '聊天内搜索' },
  { id: 'chat.mediaPicker.open', from: '/chat/:id', to: '/chat/:id/media-picker', description: '打开图片选择器' },
  { id: 'chat.selectFile.open',  from: '/chat/:id', to: '/chat/:id/select-file',  description: '打开文件选择' },

  // ── 联系人 ──
  { id: 'contacts.newFriends.open', from: '/contacts', to: '/new-friends',  description: '新的朋友' },
  { id: 'contacts.groups.open',     from: '/contacts', to: '/groups',        description: '群聊列表' },
  { id: 'contacts.tags.open',       from: '/contacts', to: '/tags',          description: '标签管理' },
  { id: 'userProfile.open',         from: '/contacts', to: '/user-profile/:id', params: ['wxid'], description: '打开联系人详情' },
  { id: 'friendSettings.open',      from: '/user-profile/:id', to: '/friend-settings/:id', description: '打开好友设置' },
  { id: 'friendInfo.open',          from: '/user-profile/:id', to: '/friend-info/:id',     description: '打开好友信息' },
  { id: 'friendPermissionsDetail.open', from: '/friend-settings/:id', to: '/friend-permissions-detail/:id', description: '好友权限详情' },

  // ── 添加好友 ──
  { id: 'addFriend.radar.open',      from: '/add-friend', to: '/radar',             description: '雷达加好友' },
  { id: 'addFriend.faceToFace.open', from: '/add-friend', to: '/face-to-face-group', description: '面对面建群' },
  { id: 'faceToFace.join.open',      from: '/face-to-face-group', to: '/face-to-face-group/join', description: '加入面对面群' },

  // ── 发现页 ──
  { id: 'discover.moments.open',  from: '/discover', to: '/moments',         description: '进入朋友圈' },
  { id: 'discover.nearby.open',   from: '/discover', to: '/discover/nearby', description: '附近的人' },
  { id: 'discover.scan.open',     from: '/discover', to: '/scan',            description: '扫一扫' },
  { id: 'discover.sports.open',   from: '/discover', to: '/wechat-sports',   description: '微信运动入口' },

  // ── 朋友圈 ──
  { id: 'moments.user.open',              from: '/moments', to: '/moments/:wxid', params: ['wxid'], description: '查看某人朋友圈' },
  { id: 'moments.post.open.click',        from: '/moments', to: '/post-moment',       description: '点击相机发图文朋友圈' },
  { id: 'moments.post.open.longPress',    from: '/moments', to: '/post-text-moment',  description: '长按相机发纯文字朋友圈' },
  { id: 'moments.mediaPicker.open',       from: '/post-moment',      to: '/moments/media-picker', description: '选择图片' },
  { id: 'moments.camera.open',            from: '/post-moment',      to: '/camera',               description: '打开相机' },
  { id: 'selectLocation.open',            from: ['/post-moment', '/post-text-moment'], to: '/select-location', description: '选择位置' },
  { id: 'camera.editImage.open',          from: '/camera',       to: '/edit-image',   description: '拍照后编辑' },
  { id: 'editImage.postMoment.back',      from: '/edit-image',   to: '/post-moment',  description: '编辑完成返回发布页' },

  // ── 个人中心 ──
  { id: 'me.profile.open',   from: '/me', to: '/my-profile-detail', description: '进入个人资料' },
  { id: 'me.moments.open',   from: '/me', to: '/me/moments-album',  description: '我的朋友圈相册' },
  { id: 'me.services.open',  from: '/me', to: '/services',          description: '服务页（钱包等）' },
  { id: 'me.settings.open',  from: '/me', to: '/settings',          description: '进入设置' },

  // 个人资料编辑
  { id: 'profile.name.open',      from: '/my-profile-detail', to: '/me/name',      description: '编辑名字' },
  { id: 'profile.gender.open',    from: '/my-profile-detail', to: '/me/gender',    description: '编辑性别' },
  { id: 'profile.region.open',    from: '/my-profile-detail', to: '/me/region',    description: '编辑地区' },
  { id: 'profile.phone.open',     from: '/my-profile-detail', to: '/me/phone',     description: '手机号' },
  { id: 'profile.wxid.open',      from: '/my-profile-detail', to: '/me/wxid',      description: '我的微信号' },
  { id: 'me.wxid.open',           from: '/my-profile-detail', to: '/me/wxid',      description: '查看微信号（矩阵别名）' },
  { id: 'profile.qrcode.open',    from: '/my-profile-detail', to: '/me/qrcode',    description: '我的二维码' },
  { id: 'profile.pat.open',       from: '/my-profile-detail', to: '/me/pat',       description: '拍一拍昵称' },
  { id: 'profile.signature.open', from: '/my-profile-detail', to: '/me/signature', description: '个性签名' },

  // ── 设置 ──
  { id: 'settings.security.open',       from: '/settings', to: '/settings/security',                description: '账号与安全' },
  { id: 'settings.privacy.friends.open', from: '/settings', to: '/settings/privacy/friends',        description: '隐私 - 好友权限' },
  { id: 'settings.notifications.open',  from: '/settings', to: '/settings/notifications',           description: '通知设置' },
  { id: 'settings.chat.open',           from: '/settings', to: '/settings/chat',                    description: '聊天设置' },
  { id: 'settings.general.open',        from: '/settings', to: '/settings/general',                 description: '通用设置' },
  { id: 'settings.minorMode.open',      from: '/settings', to: '/settings/minor-mode',              description: '青少年/关怀模式' },
  { id: 'settings.subscriptions.open',  from: '/settings', to: '/settings/subscriptions',           description: '自动续费管理' },

  // 隐私子页
  { id: 'settings.privacy.addMe.open',        from: '/settings/privacy/friends', to: '/settings/privacy/add-me',         description: '加我的方式' },
  { id: 'settings.privacy.blacklist.open',     from: '/settings/privacy/friends', to: '/settings/privacy/blacklist',      description: '黑名单' },
  { id: 'settings.privacy.moments.open',       from: '/settings/privacy/friends', to: '/settings/privacy/moments',        description: '朋友圈权限' },
  { id: 'settings.privacy.authorization.open', from: '/settings/privacy/friends', to: '/settings/privacy/authorization',  description: '第三方授权管理' },
  { id: 'settings.privacy.authDetail.open',    from: '/settings/privacy/authorization', to: '/settings/privacy/authorization/:id', params: ['appId'], description: '授权详情' },

  // 安全中心
  { id: 'settings.securityCenter.open',        from: '/settings/security', to: '/settings/security-center',              description: '安全中心' },
  { id: 'settings.deleteAccount.open',         from: '/settings/security-center', to: '/settings/security-center/delete-account', description: '注销账号' },

  // 通用设置子页
  { id: 'settings.general.darkMode.open',      from: '/settings/general', to: '/settings/general/dark-mode',     description: '深色模式' },
  { id: 'settings.general.discover.open',      from: '/settings/general', to: '/settings/general/discover',      description: '发现页管理' },
  { id: 'settings.general.accessibility.open', from: '/settings/general', to: '/settings/general/accessibility', description: '辅助功能' },

  // 订阅详情
  { id: 'settings.subscription.detail.open', from: '/settings/subscriptions', to: '/settings/subscriptions/:id', params: ['subId'], description: '续费详情' },

  // ── 支付 ──
  { id: 'wallet.open',          from: '/services',      to: '/pay/wallet',   description: '钱包主页' },
  { id: 'paySettings.open',     from: '/pay/wallet',    to: '/pay/settings', description: '支付设置' },

  // ── 微信运动 ──
  { id: 'wechatSports.leaderboard.open', from: '/wechat-sports', to: '/wechat-sports/leaderboard',     description: '步数排行榜' },
  { id: 'wechatSports.privacy.open',     from: '/wechat-sports', to: '/wechat-sports/privacy',         description: '运动隐私设置' },
  { id: 'wechatSports.profile.me.open',  from: '/wechat-sports', to: '/wechat-sports/profile/:id',    params: ['wxid'], description: '我的运动详情' },
  { id: 'wechatSports.profile.friend.open', from: '/wechat-sports/leaderboard', to: '/wechat-sports/profile/:id', params: ['wxid'], description: '好友步数详情' },
];

// ─── 原地动作（Actions）─────────────────────────────────────
// 不改变路由，只改变状态。对应 data-action="xxx"。
// 每个 action 必须在此处声明，validate_matrix.py 会验证。

export interface ActionNode {
  id: string;
  route: string;         // 发生此动作的路由
  description: string;
}

export const ACTIONS: ActionNode[] = [
  // 聊天
  { id: 'chat.message.send',    route: '/chat/:id', description: '发送文字消息' },
  { id: 'chat.message.revoke',  route: '/chat/:id', description: '撤回消息' },
  { id: 'chat.message.copy',    route: '/chat/:id', description: '复制消息' },
  { id: 'chat.pat.send',        route: '/chat/:id', description: '拍一拍（双击头像）' },

  // 聊天列表
  { id: 'chatList.item.sticky.toggle', route: '/', description: '置顶/取消置顶' },
  { id: 'chatList.item.muted.toggle',  route: '/', description: '免打扰/取消' },

  // 好友设置
  { id: 'friendSettings.starred.toggle',      route: '/friend-settings/:id', description: '星标好友' },
  { id: 'friendSettings.blacklist.confirm',    route: '/friend-settings/:id', description: '确认加黑名单' },
  { id: 'friendSettings.momentsMuted.toggle',  route: '/friend-settings/:id', description: '屏蔽朋友圈' },
  { id: 'friendPermissions.mode.set',          route: '/friend-permissions-detail/:id', description: '设置权限模式' },

  // 朋友圈
  { id: 'moment.like',            route: '/moments', description: '点赞朋友圈' },
  { id: 'moment.comment.submit',  route: '/moments', description: '提交评论' },
  { id: 'moment.comment.open',    route: '/moments', description: '展开评论输入框' },

  // 发布朋友圈
  { id: 'postMoment.submit',     route: '/post-text-moment', description: '发表朋友圈' },
  { id: 'postMoment.location.select', route: '/select-location', description: '确认位置选择' },

  // 设置
  { id: 'darkMode.set',           route: '/settings/general/dark-mode', description: '设置深色模式' },
  { id: 'privacy.momentsDays.set', route: '/settings/privacy/friends',   description: '设置朋友圈可见天数' },
  { id: 'editSignature.save',     route: '/me/signature', description: '保存个性签名' },

  // 认证
  { id: 'auth.login.submit', route: '/auth/login', description: '提交登录表单' },

  // 聊天信息
  { id: 'chatInfo.item.muted.toggle',  route: '/chat/:id/info', description: '免打扰开关' },
  { id: 'chatInfo.item.sticky.toggle', route: '/chat/:id/info', description: '置顶开关' },
  { id: 'chatInfo.item.alert.toggle',  route: '/chat/:id/info', description: '强提醒开关' },

  // 聊天内搜索
  { id: 'chatSearch.query.input',  route: '/chat/:id/search', description: '输入搜索关键词' },
  { id: 'chatSearch.result.tap',   route: '/chat/:id/search', description: '点击搜索结果' },
];

// ─── 导航声明汇总（供 useNavigation 查询）────────────────────

export const NAVIGATION_DECLARATION = {
  routes: ROUTES,
  transitions: TRANSITIONS,
  actions: ACTIONS,
  capabilities: {
    historyBack: true,   // 所有页面支持系统返回键
  },
};
