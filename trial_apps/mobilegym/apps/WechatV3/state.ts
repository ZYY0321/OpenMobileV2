import { createAppStoreWithActions } from '@/os/createAppStore';
import * as TimeService from '@/os/TimeService';
import { DATA_VERSION } from './constants';
import { WECHAT_V3_CONFIG } from './data';
import { manifest } from './manifest';
import type { SentMessage, WechatV3Actions, WechatV3State } from './types';

function makeId(prefix: string) {
  return `${prefix}_${TimeService.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

export const useWechatV3Store = createAppStoreWithActions<WechatV3State, WechatV3Actions>(
  manifest.id,
  WECHAT_V3_CONFIG,
  (set) => ({
    sendMessage: (chatId, content) => {
      const text = content.trim();
      if (!text) return;
      const message: SentMessage = {
        id: makeId('msg'),
        chatId,
        content: text,
        createdAt: TimeService.now(),
      };
      set((s) => ({
        sentMessages: [...s.sentMessages, message],
        draftText: '',
      }));
    },
    toggleMomentLike: (momentId) => {
      set((s) => ({
        likedMomentIds: s.likedMomentIds.includes(momentId)
          ? s.likedMomentIds.filter(id => id !== momentId)
          : [...s.likedMomentIds, momentId],
      }));
    },
    saveDraft: (content) => {
      set(() => ({ draftText: content }));
    },
    publishMoment: (content) => {
      const text = content.trim();
      if (!text) return;
      set((s) => ({
        publishedMoments: [
          { id: makeId('moment'), content: text, createdAt: TimeService.now() },
          ...s.publishedMoments,
        ],
        draftText: '',
      }));
    },
    markSnapshot: (snapshot) => {
      set(() => ({ lastOpenedSnapshot: snapshot }));
    },
  }),
  {
    persistName: `${manifest.id}_v${DATA_VERSION}`,
    partialize: (state) => {
      const result: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(state)) {
        if (typeof value !== 'function') result[key] = value;
      }
      return result as Partial<WechatV3State>;
    },
  },
);
