# 微信 Browser-Host 复刻 — 状态模型 (State Schema)

> **版本**：v0.1 | **日期**：2026-06-08  
> **原则**：状态是一切的真相源。每个用户可完成的目标，必须对应一个状态变更。

---

## 设计原则（承自 MobileGym）

### 两类数据的区分

```
World Data（世界数据）
  - 静态种子内容：大量初始消息、文章、商品等
  - 目的：让 App 看起来"活"、有内容
  - 特点：不进 snapshot，不参与判题
  - 存储：data/world.json（只读）

Runtime Overlay（运行时覆盖层）
  - 用户操作产生的所有变更
  - 目的：判题、diff、注入、重置
  - 特点：进 snapshot，是 benchmark 核心
  - 存储：Zustand store + localStorage 持久化
```

**黄金规则**：如果某个字段需要被验证器检查，它必须在 overlay 里。

---

## TypeScript 类型定义

```typescript
// ============================================================
// 根状态
// ============================================================

export interface WechatState {
  // 当前用户
  user: CurrentUser;
  
  // 认证状态
  auth: AuthState;
  
  // 联系人列表（overlay：星标/黑名单/权限设置）
  contacts: Contact[];
  
  // 聊天会话列表（overlay：消息/置顶/免打扰）
  chats: ChatSession[];
  
  // 朋友圈（overlay：用户发布的动态）
  moments: Moment[];
  
  // 已授权第三方应用
  authorizedApps: AuthorizedApp[];
  
  // 设置（所有设置项都是 overlay）
  settings: UserSettings;
  
  // 朋友圈草稿
  momentDraft: MomentDraft;
  textMomentDraft: TextMomentDraft;
  
  // 附近的人（world data，可以是静态的）
  nearbyPeople: NearbyPerson[];
  
  // 临时状态（不持久化）
  _temp: TempState;
}

// ============================================================
// 当前用户
// ============================================================

export interface CurrentUser {
  wxid: string;           // 微信号，如 "xiaoming001"
  name: string;           // 显示名称
  phone: string;          // 手机号（脱敏显示）
  avatar: string;         // 头像路径
  gender: 'male' | 'female' | 'unknown';
  region: string;         // 如 "中国大陆 北京"
  signature: string;      // 个性签名
  pat: string;            // 拍一拍昵称
  steps: number;          // 今日步数
  // 扩展字段
  wxidChangedCount: number;  // 微信号修改次数（最多2次）
  addresses: Address[];
  invoices: Invoice[];
  beans: number;           // 微信豆
}

// ============================================================
// 认证
// ============================================================

export interface AuthState {
  session: {
    loggedIn: boolean;
    userId: string | null;
  };
  registeredPhone: string | null;
  pendingVerification: {
    phone: string;
    code: string;   // 本地生成，用于校验
    expiresAt: number;
  } | null;
  trustedDevices: TrustedDevice[];
}

// ============================================================
// 联系人
// ============================================================

export type PermissionMode = 
  | 'default'      // 默认权限
  | 'chat_only'    // 仅聊天
  | 'restricted';  // 受限（不看朋友圈/不看直播等）

export interface Contact {
  wxid: string;
  name: string;
  nickname?: string;    // 备注名
  avatar: string;
  phone?: string;
  gender?: 'male' | 'female';
  region?: string;
  signature?: string;
  category: string;     // 字母索引分类，如 "Z"
  
  // Overlay 字段（可被任务验证）
  isStarred: boolean;         // 星标好友
  isBlacklisted: boolean;     // 黑名单
  momentsMuted: boolean;      // 不看他的朋友圈
  shieldedFromMyMoments: boolean;  // 不让他看我的朋友圈
  permissionMode: PermissionMode;
  isMuted: boolean;           // 在聊天中免打扰（复制一份，chats 里也有）
  
  // 微信运动
  steps: number;
  
  // AI 配置（非 benchmark 目标，控制 AI 回复行为）
  aiConfig: {
    enabled: boolean;
    persona?: string;  // 人格 prompt
    model?: string;
  };
  
  // 关系状态
  friendStatus: 'friend' | 'pending_sent' | 'pending_received' | 'stranger';
  tags: string[];
}

// ============================================================
// 聊天会话
// ============================================================

export type MessageType = 
  | 'text' | 'image' | 'file' | 'voice' | 'video'
  | 'time' | 'system'    // 系统消息
  | 'red_packet'
  | 'pat'
  | 'transfer'           // 转账
  | 'location';

export interface Message {
  id: string;
  type: MessageType;
  
  // 发送方：'me' 或联系人的 wxid
  sender: string;
  
  // 内容（根据 type 选填）
  content?: string;      // text 类型
  imagePath?: string;    // image 类型
  filePath?: string;     // file 类型
  fileName?: string;
  fileSize?: number;
  voiceDuration?: number; // 秒数
  
  // 红包
  redPacket?: {
    amount: number;       // 分
    message: string;
    status: 'unopened' | 'opened' | 'expired';
  };
  
  // 拍一拍
  patTarget?: string;   // 被拍的 wxid
  
  // 位置
  location?: {
    name: string;
    lat: number;
    lng: number;
  };
  
  timestamp: number;    // Unix ms
  isRead: boolean;
  isRevoked: boolean;   // 已撤回
  
  // AI 生成标记（不参与判题）
  _aiGenerated?: boolean;
}

export type ChatType = 'private' | 'group';

export interface ChatSession {
  id: string;          // 对于单聊 = 联系人 wxid，群聊 = group id
  type: ChatType;
  
  // 对于单聊
  contactId?: string;
  
  // 对于群聊
  groupName?: string;
  groupAvatar?: string;
  memberIds?: string[];
  adminId?: string;
  
  messages: Message[];
  
  // Overlay 字段
  isSticky: boolean;    // 置顶
  isMuted: boolean;     // 免打扰
  isAlert: boolean;     // 消息通知提醒（特别关注）
  
  // 缓存字段（派生自 messages，不进 snapshot）
  unreadCount?: number;
}

// ============================================================
// 朋友圈
// ============================================================

export type MomentType = 'photo' | 'text' | 'video';
export type MomentVisibility = 'public' | 'friends' | 'private' | 'recent_3days' | 'recent_month';

export interface MomentComment {
  id: string;
  authorWxid: string;
  content: string;
  timestamp: number;
  replyTo?: string;    // 回复的评论 id
}

export interface Moment {
  id: string;
  authorWxid: string;
  type: MomentType;
  
  content?: string;    // 文字内容
  images?: string[];   // 最多 9 张
  videoPath?: string;
  
  location?: {
    name: string;
    lat?: number;
    lng?: number;
  };
  
  visibility: MomentVisibility;
  timestamp: number;
  
  // Overlay 字段
  likes: string[];        // 点赞的 wxid 列表
  comments: MomentComment[];
}

export interface MomentDraft {
  content: string;
  location: { name: string } | null;
  selectedImages: string[];
}

export interface TextMomentDraft {
  content: string;
  location: { name: string } | null;
}

// ============================================================
// 设置
// ============================================================

export interface UserSettings {
  // 账号与安全
  security: {
    loginProtection: boolean;
    voicePrint: boolean;
    facePrint: boolean;
  };
  
  // 隐私
  privacy: {
    // 加我的方式
    addMeMethods: {
      searchByWxid: boolean;
      searchByPhone: boolean;
      fromGroup: boolean;
      fromCard: boolean;
      fromNearby: boolean;
      fromMoments: boolean;
      fromShake: boolean;
    };
    // 朋友圈
    momentsRange: '三天' | '一个月' | '半年' | '全部';
    momentsStrangerTen: boolean;  // 陌生人看十条
    // 好友权限
    friendConfirmation: boolean;   // 加我需要验证
    // 授权管理在 authorizedApps 字段
    
    // 个人信息
    displayPhoneInProfile: boolean;
  };
  
  // 通知
  notifications: {
    showDetail: boolean;    // 消息通知详情
    sound: boolean;
    vibration: boolean;
  };
  
  // 聊天
  chat: {
    backgroundImage?: string;
    fontSize: 'small' | 'medium' | 'large' | 'xl';
  };
  
  // 通用
  general: {
    darkMode: boolean;
    followSystem: boolean;      // 跟随系统深色模式
    language: 'zh' | 'en';
    mobileAutoPlay: boolean;    // 移动网络自动播放视频
    
    // 发现页开关
    discover: {
      moments: boolean;
      nearbyPeople: boolean;
      shake: boolean;
      games: boolean;
      miniPrograms: boolean;
      shopping: boolean;
      live: boolean;
    };
    
    // 辅助功能
    accessibility: {
      wechatSports: {
        enabled: boolean;
        joinLeaderboard: boolean;
        showSteps: boolean;
      };
      tencentNews: { enabled: boolean };
      broadcast: { enabled: boolean };
      qqMail: { enabled: boolean };
      wechatPay: { enabled: boolean };
      wechatGames: { enabled: boolean };
    };
  };
  
  // 青少年/关怀模式
  modes: {
    minorMode: boolean;
    careMode: boolean;
  };
}

// ============================================================
// 第三方授权应用
// ============================================================

export interface AuthorizedApp {
  id: string;
  name: string;
  icon: string;
  permissions: string[];
  authorizedAt: number;
}

// ============================================================
// 微信支付相关
// ============================================================

export interface WechatSubscription {
  id: string;
  name: string;
  icon: string;
  amount: number;       // 分
  cycle: 'monthly' | 'yearly';
  nextBillingDate: string;
  status: 'active' | 'cancelled';
}

// ============================================================
// 临时状态（不持久化，不进 snapshot）
// ============================================================

export interface TempState {
  rightAction?: {
    label: string;
    action: () => void;
  };
  searchQuery?: string;
  pendingPatTarget?: string;
}
```

---

## World Data Schema（不进 snapshot 的大量内容）

```typescript
// data/world.json 的结构
export interface WechatWorldData {
  // 大量种子联系人（发现页"可能认识的人"、搜索结果等）
  suggestedContacts: SuggestedContact[];
  
  // 附近的人假数据
  nearbyPeople: NearbyPerson[];
  
  // 扫码识别结果假数据
  scanResults: ScanResult[];
  
  // 位置选择假数据
  locations: Location[];
  
  // 小程序历史列表（假数据）
  miniProgramHistory: MiniProgram[];
  
  // 公众号文章（假数据，用于搜索结果）
  officialAccounts: OfficialAccount[];
}
```

---

## 状态初始化（defaults.json）

```json
{
  "user": {
    "wxid": "xiaoming001",
    "name": "小明",
    "phone": "173****6695",
    "gender": "male",
    "region": "中国大陆 北京",
    "signature": "这是我的个性签名",
    "pat": "",
    "steps": 3842,
    "wxidChangedCount": 0,
    "beans": 0,
    "addresses": [],
    "invoices": []
  },
  "auth": {
    "session": { "loggedIn": true, "userId": "xiaoming001" },
    "trustedDevices": []
  },
  "contacts": [
    // 20 个精心设计的联系人，覆盖不同场景
    // 包括：boss/同事/朋友/家人/不常联系的
  ],
  "chats": [
    // 10 个会话，有历史消息，覆盖各种消息类型
  ],
  "moments": [
    // 20 条朋友圈，图文混合，来自不同联系人
  ],
  "settings": {
    // 所有设置项的合理默认值
  }
}
```

---

## 状态注入接口（供 Benchmark 使用）

```typescript
// 这些是 __SIM__.setState() 支持的 patch 路径
const INJECTABLE_PATHS = [
  // 联系人字段
  'apps.wechat.contacts[wxid=xxx].isStarred',
  'apps.wechat.contacts[wxid=xxx].isBlacklisted',
  'apps.wechat.contacts[wxid=xxx].permissionMode',
  
  // 聊天消息
  'apps.wechat.chats[id=xxx].messages[]',  // 追加消息
  'apps.wechat.chats[id=xxx].isSticky',
  
  // 朋友圈
  'apps.wechat.moments[]',  // 追加动态
  
  // 设置
  'apps.wechat.settings.general.darkMode',
  'apps.wechat.settings.privacy.addMeMethods.searchByPhone',
  // ...
];
```

---

## 重要设计决策记录

| 决策 | 选择 | 理由 |
|------|------|------|
| contacts vs chats 的 isMuted 冗余 | chats 上保留，contacts 上也保留 | 联系人层面的设置 vs 会话层面的设置语义不同 |
| moments 放 overlay 还是 world | overlay | 发朋友圈是核心用户行为，必须可被验证 |
| message.id 格式 | uuid 或 `{timestamp}_{sender}` | 保证唯一，且调试可读 |
| chat.id = contactId（单聊）| 是 | 简化查找，避免额外 mapping |
| 步数排行榜数据源 | contacts[].steps | 统一在联系人表，避免数据分散 |
