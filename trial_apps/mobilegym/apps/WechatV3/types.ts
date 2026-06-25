export interface SentMessage {
  id: string;
  chatId: string;
  content: string;
  createdAt: number;
}

export interface WechatV3State {
  sentMessages: SentMessage[];
  likedMomentIds: string[];
  draftText: string;
  publishedMoments: Array<{ id: string; content: string; createdAt: number }>;
  lastOpenedSnapshot: string;
}

export interface WechatV3Actions {
  sendMessage: (chatId: string, content: string) => void;
  toggleMomentLike: (momentId: string) => void;
  saveDraft: (content: string) => void;
  publishMoment: (content: string) => void;
  markSnapshot: (snapshot: string) => void;
}
