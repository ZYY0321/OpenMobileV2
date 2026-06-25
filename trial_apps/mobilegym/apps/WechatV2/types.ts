// ============================================================
// 微信 V2 — 类型定义
// 对应需求文档：docs/wechat-replication/04-state-schema.md
// ============================================================

// ─── 枚举 ────────────────────────────────────────────────────

export type Gender = 'male' | 'female' | 'unknown';

export type PermissionMode =
  | 'default'     // 默认：全部功能
  | 'chat_only'   // 仅聊天
  | 'restricted'; // 受限模式

export type FriendStatus =
  | 'friend'
  | 'pending_sent'
  | 'pending_received'
  | 'stranger';

export type MessageType =
  | 'text'
  | 'image'
  | 'file'
  | 'voice'
  | 'video'
  | 'time'        // 时间分隔线（系统消息）
  | 'system'      // 系统提示（如"已成为好友"）
  | 'red_packet'
  | 'pat'         // 拍一拍
  | 'transfer'
  | 'location';

export type ChatType = 'private' | 'group';

export type MomentType = 'photo' | 'text' | 'video';

export type MomentVisibility =
  | 'public'
  | 'friends'
  | 'private'
  | 'recent_3days'
  | 'recent_month';

// ─── 用户 ────────────────────────────────────────────────────

export interface CurrentUser {
  wxid: string;
  name: string;
  phone: string;           // 脱敏显示，如 "173****6695"
  avatar: string;
  gender: Gender;
  region: string;          // 如 "中国大陆 北京"
  signature: string;
  pat: string;             // 拍一拍昵称，空字符串表示未设置
  steps: number;           // 今日步数
  wxidChangedCount: number; // 已修改微信号次数（最多 2 次）
  beans: number;           // 微信豆数量
  addresses: Address[];
  invoices: Invoice[];
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  detail: string;
  isDefault: boolean;
}

export interface Invoice {
  id: string;
  title: string;
  type: 'personal' | 'company';
  taxId?: string;
}

// ─── 认证 ────────────────────────────────────────────────────

export interface AuthSession {
  loggedIn: boolean;
  userId: string | null;
}

export interface PendingVerification {
  phone: string;
  code: string;        // 本地生成的验证码（用于校验）
  expiresAt: number;   // Unix ms
}

export interface TrustedDevice {
  id: string;
  name: string;
  lastLogin: number;
}

export interface AuthState {
  session: AuthSession;
  registeredPhone: string | null;
  pendingVerification: PendingVerification | null;
  trustedDevices: TrustedDevice[];
}

// ─── 联系人 ──────────────────────────────────────────────────

export interface Contact {
  wxid: string;
  name: string;
  nickname?: string;       // 备注名（如设置）
  avatar: string;
  phone?: string;
  gender?: Gender;
  region?: string;
  signature?: string;
  category: string;        // 字母索引，如 "Z"
  steps: number;

  // — overlay 字段：所有会被任务验证的属性 —
  isStarred: boolean;
  isBlacklisted: boolean;
  momentsMuted: boolean;           // 不看他/她的朋友圈
  shieldedFromMyMoments: boolean;  // 不让他/她看我的朋友圈
  permissionMode: PermissionMode;

  friendStatus: FriendStatus;
  tags: string[];

  // AI 模拟回复配置（不参与 benchmark 判题）
  aiConfig: {
    enabled: boolean;
    persona?: string;
  };
}

// ─── 消息 & 聊天 ─────────────────────────────────────────────

export interface RedPacket {
  amount: number;      // 分
  message: string;
  status: 'unopened' | 'opened' | 'expired';
  senderId: string;
}

export interface MessageLocation {
  name: string;
  lat: number;
  lng: number;
}

export interface Message {
  id: string;
  type: MessageType;
  sender: string;          // 'me' 或联系人 wxid

  // 各类型内容字段（按需填充）
  content?: string;        // text / system / time
  imagePath?: string;      // image
  filePath?: string;       // file
  fileName?: string;
  fileSize?: number;       // 字节
  voiceDuration?: number;  // 秒
  redPacket?: RedPacket;
  patTarget?: string;      // pat 被拍者 wxid
  location?: MessageLocation;

  timestamp: number;       // Unix ms
  isRead: boolean;
  isRevoked: boolean;
}

export interface ChatSession {
  id: string;
  type: ChatType;

  // 单聊
  contactId?: string;

  // 群聊
  groupName?: string;
  groupAvatar?: string;
  memberIds?: string[];
  ownerId?: string;

  messages: Message[];

  // — overlay 字段 —
  isSticky: boolean;
  isMuted: boolean;
  isAlert: boolean;       // 特别关注
}

// ─── 朋友圈 ──────────────────────────────────────────────────

export interface MomentComment {
  id: string;
  authorWxid: string;
  content: string;
  timestamp: number;
  replyToId?: string;
}

export interface MomentLocation {
  name: string;
  lat?: number;
  lng?: number;
}

export interface Moment {
  id: string;
  authorWxid: string;
  type: MomentType;

  content?: string;
  images?: string[];      // 图片路径列表，最多 9 张
  videoPath?: string;

  location?: MomentLocation;
  visibility: MomentVisibility;
  timestamp: number;

  // — overlay 字段 —
  likes: string[];         // 点赞者 wxid 列表
  comments: MomentComment[];
}

export interface MomentDraft {
  content: string;
  location: MomentLocation | null;
  selectedImages: string[];
}

export interface TextMomentDraft {
  content: string;
  location: MomentLocation | null;
}

// ─── 设置 ────────────────────────────────────────────────────

export interface AddMeMethods {
  searchByWxid: boolean;
  searchByPhone: boolean;
  fromGroup: boolean;
  fromCard: boolean;
  fromNearby: boolean;
  fromMoments: boolean;
  fromShake: boolean;
}

export interface DiscoverSettings {
  moments: boolean;
  nearbyPeople: boolean;
  shake: boolean;
  games: boolean;
  miniPrograms: boolean;
  shopping: boolean;
  live: boolean;
}

export interface WechatSportsSettings {
  enabled: boolean;
  joinLeaderboard: boolean;
  showSteps: boolean;
}

export interface AccessibilitySettings {
  wechatSports: WechatSportsSettings;
  tencentNews: { enabled: boolean };
  broadcast: { enabled: boolean };
  qqMail: { enabled: boolean };
  wechatPay: { enabled: boolean };
  wechatGames: { enabled: boolean };
}

export interface UserSettings {
  security: {
    loginProtection: boolean;
  };
  privacy: {
    addMeMethods: AddMeMethods;
    momentsRange: '三天' | '一个月' | '半年' | '全部';
    momentsStrangerTen: boolean;
    friendConfirmation: boolean;
    displayPhoneInProfile: boolean;
  };
  notifications: {
    showDetail: boolean;
    sound: boolean;
    vibration: boolean;
  };
  chat: {
    fontSize: 'small' | 'medium' | 'large' | 'xl';
  };
  general: {
    darkMode: boolean;
    followSystem: boolean;
    mobileAutoPlay: boolean;
    discover: DiscoverSettings;
    accessibility: AccessibilitySettings;
  };
  modes: {
    minorMode: boolean;
    careMode: boolean;
  };
}

// ─── 第三方授权 ───────────────────────────────────────────────

export interface AuthorizedApp {
  id: string;
  name: string;
  icon: string;
  permissions: string[];
  authorizedAt: number;
}

// ─── 自动续费订阅 ─────────────────────────────────────────────

export interface WechatSubscription {
  id: string;
  name: string;
  icon: string;
  amount: number;    // 分
  cycle: 'monthly' | 'yearly';
  nextBillingDate: string;
  status: 'active' | 'cancelled';
}

// ─── 临时状态（不持久化）─────────────────────────────────────

export interface RightAction {
  label: string;
  onPress: () => void;
}

export interface TempState {
  rightAction?: RightAction;
  searchQuery?: string;
}

// ─── App 根状态 ───────────────────────────────────────────────

export interface WechatState {
  // — 数据层 —
  user: CurrentUser;
  auth: AuthState;
  contacts: Contact[];
  chats: ChatSession[];
  moments: Moment[];
  authorizedApps: AuthorizedApp[];
  subscriptions: WechatSubscription[];
  settings: UserSettings;

  // — 草稿 —
  momentDraft: MomentDraft;
  textMomentDraft: TextMomentDraft;

  // — 临时（不进 snapshot）—
  _temp: TempState;
}

// ─── Actions 接口 ─────────────────────────────────────────────

export interface WechatActions {
  // 用户信息
  updateUser: (patch: Partial<CurrentUser>) => void;

  // 认证
  login: (userId: string) => void;
  logout: () => void;
  setVerificationCode: (phone: string, code: string) => void;
  clearVerification: () => void;
  trustDevice: (device: TrustedDevice) => void;

  // 聊天
  sendMessage: (chatId: string, msg: Omit<Message, 'id' | 'timestamp' | 'isRead' | 'isRevoked'>) => void;
  revokeMessage: (chatId: string, msgId: string) => void;
  markChatRead: (chatId: string) => void;
  updateChatSettings: (chatId: string, patch: Partial<Pick<ChatSession, 'isSticky' | 'isMuted' | 'isAlert'>>) => void;

  // 联系人
  updateContact: (wxid: string, patch: Partial<Contact>) => void;
  addFriendRequest: (wxid: string) => void;

  // 朋友圈
  postMoment: (moment: Omit<Moment, 'id' | 'timestamp' | 'likes' | 'comments'>) => void;
  likeMoment: (momentId: string, wxid: string) => void;
  commentMoment: (momentId: string, comment: Omit<MomentComment, 'id' | 'timestamp'>) => void;
  updateMomentDraft: (patch: Partial<MomentDraft>) => void;
  clearMomentDraft: () => void;
  updateTextMomentDraft: (patch: Partial<TextMomentDraft>) => void;
  clearTextMomentDraft: () => void;

  // 设置
  updateSettings: (patch: DeepPartial<UserSettings>) => void;

  // 第三方授权
  deauthorizeApp: (appId: string) => void;

  // 订阅
  cancelSubscription: (subId: string) => void;

  // 临时状态
  setRightAction: (action: RightAction | undefined) => void;
}

// 工具类型
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};
