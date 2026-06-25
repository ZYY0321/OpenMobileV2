import { createAppStoreWithActions } from '@/os/createAppStore';
import type {
  WechatState, WechatActions, Contact, Message, ChatSession,
  Moment, MomentComment, MomentDraft, TextMomentDraft,
  UserSettings, TrustedDevice, DeepPartial, RightAction,
} from './types';
import defaultsJson from './data/defaults.json';

// ─── 初始状态（从 defaults.json 加载）────────────────────────

const initialState: WechatState = defaultsJson as unknown as WechatState;

// ─── 工具函数 ─────────────────────────────────────────────────

function generateId(): string {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function deepMerge<T extends object>(target: T, source: DeepPartial<T>): T {
  const result = { ...target };
  for (const key in source) {
    const val = source[key as keyof typeof source];
    if (val !== undefined && val !== null && typeof val === 'object' && !Array.isArray(val)) {
      result[key as keyof T] = deepMerge(
        target[key as keyof T] as any,
        val as any,
      ) as any;
    } else if (val !== undefined) {
      result[key as keyof T] = val as any;
    }
  }
  return result;
}

// ─── Store ────────────────────────────────────────────────────

export const useWechatStore = createAppStoreWithActions<WechatState, WechatActions>(
  'wechat2',
  initialState,
  (set, get) => ({

    // ── 用户信息 ──────────────────────────────────────────────

    updateUser: (patch) => {
      set((s) => ({ user: { ...s.user, ...patch } }));
    },

    // ── 认证 ──────────────────────────────────────────────────

    login: (userId) => {
      set((s) => ({
        auth: { ...s.auth, session: { loggedIn: true, userId } },
      }));
    },

    logout: () => {
      set((s) => ({
        auth: { ...s.auth, session: { loggedIn: false, userId: null } },
      }));
    },

    setVerificationCode: (phone, code) => {
      set((s) => ({
        auth: {
          ...s.auth,
          pendingVerification: { phone, code, expiresAt: Date.now() + 60_000 },
        },
      }));
    },

    clearVerification: () => {
      set((s) => ({
        auth: { ...s.auth, pendingVerification: null },
      }));
    },

    trustDevice: (device: TrustedDevice) => {
      set((s) => ({
        auth: {
          ...s.auth,
          trustedDevices: [...s.auth.trustedDevices, device],
        },
      }));
    },

    // ── 聊天 ──────────────────────────────────────────────────

    sendMessage: (chatId, msgPartial) => {
      const newMsg: Message = {
        ...msgPartial,
        id: generateId(),
        timestamp: Date.now(),
        isRead: false,
        isRevoked: false,
      };
      set((s) => ({
        chats: s.chats.map((chat) =>
          chat.id === chatId
            ? { ...chat, messages: [...chat.messages, newMsg] }
            : chat,
        ),
      }));
    },

    revokeMessage: (chatId, msgId) => {
      set((s) => ({
        chats: s.chats.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: chat.messages.map((m) =>
                  m.id === msgId ? { ...m, isRevoked: true, content: '[消息已撤回]' } : m,
                ),
              }
            : chat,
        ),
      }));
    },

    markChatRead: (chatId) => {
      set((s) => ({
        chats: s.chats.map((chat) =>
          chat.id === chatId
            ? { ...chat, messages: chat.messages.map((m) => ({ ...m, isRead: true })) }
            : chat,
        ),
      }));
    },

    updateChatSettings: (chatId, patch) => {
      set((s) => ({
        chats: s.chats.map((chat) =>
          chat.id === chatId ? { ...chat, ...patch } : chat,
        ),
      }));
    },

    // ── 联系人 ────────────────────────────────────────────────

    updateContact: (wxid, patch) => {
      set((s) => ({
        contacts: s.contacts.map((c) =>
          c.wxid === wxid ? { ...c, ...patch } : c,
        ),
      }));
    },

    addFriendRequest: (wxid) => {
      set((s) => ({
        contacts: s.contacts.map((c) =>
          c.wxid === wxid ? { ...c, friendStatus: 'pending_sent' as const } : c,
        ),
      }));
    },

    // ── 朋友圈 ────────────────────────────────────────────────

    postMoment: (momentPartial) => {
      const newMoment: Moment = {
        ...momentPartial,
        id: generateId(),
        timestamp: Date.now(),
        likes: [],
        comments: [],
      };
      set((s) => ({ moments: [newMoment, ...s.moments] }));
    },

    likeMoment: (momentId, wxid) => {
      set((s) => ({
        moments: s.moments.map((m) => {
          if (m.id !== momentId) return m;
          const alreadyLiked = m.likes.includes(wxid);
          return {
            ...m,
            likes: alreadyLiked
              ? m.likes.filter((w) => w !== wxid)
              : [...m.likes, wxid],
          };
        }),
      }));
    },

    commentMoment: (momentId, commentPartial) => {
      const newComment: MomentComment = {
        ...commentPartial,
        id: generateId(),
        timestamp: Date.now(),
      };
      set((s) => ({
        moments: s.moments.map((m) =>
          m.id === momentId
            ? { ...m, comments: [...m.comments, newComment] }
            : m,
        ),
      }));
    },

    updateMomentDraft: (patch: Partial<MomentDraft>) => {
      set((s) => ({ momentDraft: { ...s.momentDraft, ...patch } }));
    },

    clearMomentDraft: () => {
      set({ momentDraft: { content: '', location: null, selectedImages: [] } });
    },

    updateTextMomentDraft: (patch: Partial<TextMomentDraft>) => {
      set((s) => ({ textMomentDraft: { ...s.textMomentDraft, ...patch } }));
    },

    clearTextMomentDraft: () => {
      set({ textMomentDraft: { content: '', location: null } });
    },

    // ── 设置 ──────────────────────────────────────────────────

    updateSettings: (patch: DeepPartial<UserSettings>) => {
      set((s) => ({ settings: deepMerge(s.settings, patch) }));
    },

    // ── 第三方授权 ────────────────────────────────────────────

    deauthorizeApp: (appId) => {
      set((s) => ({
        authorizedApps: s.authorizedApps.filter((a) => a.id !== appId),
      }));
    },

    // ── 订阅 ──────────────────────────────────────────────────

    cancelSubscription: (subId) => {
      set((s) => ({
        subscriptions: s.subscriptions.map((sub) =>
          sub.id === subId ? { ...sub, status: 'cancelled' as const } : sub,
        ),
      }));
    },

    // ── 临时状态 ──────────────────────────────────────────────

    setRightAction: (action: RightAction | undefined) => {
      set((s) => ({ _temp: { ...s._temp, rightAction: action } }));
    },

  }),
  {
    persistName: 'wechat2_v3',  // 递增此版本号 = 强制清空 localStorage，重读 defaults.json
    // _temp 不持久化
    partialize: (state) => {
      const { _temp, ...rest } = state as WechatState & WechatActions;
      const result: Record<string, any> = {};
      for (const [k, v] of Object.entries(rest)) {
        if (typeof v !== 'function') result[k] = v;
      }
      return result as Partial<WechatState>;
    },
  },
);

// ─── 便捷 Selector ────────────────────────────────────────────

export const selectUser = (s: WechatState & WechatActions) => s.user;
export const selectAuth = (s: WechatState & WechatActions) => s.auth;
export const selectContacts = (s: WechatState & WechatActions) => s.contacts;
export const selectChats = (s: WechatState & WechatActions) => s.chats;
export const selectMoments = (s: WechatState & WechatActions) => s.moments;
export const selectSettings = (s: WechatState & WechatActions) => s.settings;

export const selectChat = (chatId: string) => (s: WechatState & WechatActions) =>
  s.chats.find((c) => c.id === chatId);

export const selectContact = (wxid: string) => (s: WechatState & WechatActions) =>
  s.contacts.find((c) => c.wxid === wxid);

// 未读消息总数（跳过免打扰的会话）
export const selectUnreadCount = (s: WechatState & WechatActions) =>
  s.chats
    .filter((c) => !c.isMuted)
    .reduce(
      (acc, chat) => acc + chat.messages.filter((m) => !m.isRead && m.sender !== 'me').length,
      0,
    );
