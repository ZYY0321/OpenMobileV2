export const DATA_VERSION = 1;

export const WECHAT_V3_SNAPSHOT_IDS = [
  'img8566',
  'img8567',
  'img8568',
  'img8569',
  'img8570',
  'img8571',
  'img8572',
  'img8573',
  'img8574',
  'img8575',
  'img8576',
  'img8577',
  'img8578',
  'img8579',
  'img8580',
  'img8581',
  'img8582',
  'img8583',
  'img8584',
  'img8585',
  'img8586',
  'img8587',
  'img8588',
  'img8589',
  'img8590',
  'img8591',
  'img8592',
  'img8593',
  'img8594',
  'img8595',
  'img8596',
  'img8597',
  'img8598',
  'img8599',
  'img8600',
  'img8601',
  'img8602',
] as const;

export type WechatV3SnapshotId = typeof WECHAT_V3_SNAPSHOT_IDS[number];

export type WechatV3ReplicaKind =
  | 'chatList'
  | 'chatListMenu'
  | 'searchList'
  | 'addFriendQr'
  | 'payCode'
  | 'darkOverlay'
  | 'chatDetail'
  | 'chatMore'
  | 'chatEmoji'
  | 'chatKeyboard'
  | 'profileMedia'
  | 'settingsSwitch'
  | 'newFriendsEntry'
  | 'newFriendsList'
  | 'chatListAlt'
  | 'groupList'
  | 'officialAccounts'
  | 'discover'
  | 'momentsFeed'
  | 'momentsFeedAlt'
  | 'momentsOverlay'
  | 'imageViewer'
  | 'composeMoment'
  | 'newFriendDetail'
  | 'remindList'
  | 'actionSheet'
  | 'dialog'
  | 'dialogAlt'
  | 'momentsPhoto'
  | 'coverSettings'
  | 'services'
  | 'imageActionSheet'
  | 'profile'
  | 'favorites'
  | 'album'
  | 'momentDetail'
  | 'keyboard';

export const WECHAT_V3_SNAPSHOT_META: Record<
  WechatV3SnapshotId,
  { title: string; kind: WechatV3ReplicaKind }
> = {
  img8566: { title: '会话列表', kind: 'chatList' },
  img8567: { title: '会话列表加号菜单', kind: 'chatListMenu' },
  img8568: { title: '搜索列表', kind: 'searchList' },
  img8569: { title: '添加朋友', kind: 'addFriendQr' },
  img8570: { title: '收付款码', kind: 'payCode' },
  img8571: { title: '操作浮层', kind: 'darkOverlay' },
  img8572: { title: '群聊详情', kind: 'chatDetail' },
  img8573: { title: '聊天更多面板', kind: 'chatMore' },
  img8574: { title: '聊天表情面板', kind: 'chatEmoji' },
  img8575: { title: '聊天输入变体', kind: 'chatKeyboard' },
  img8576: { title: '资料媒体', kind: 'profileMedia' },
  img8577: { title: '设置开关列表', kind: 'settingsSwitch' },
  img8578: { title: '新的朋友入口', kind: 'newFriendsEntry' },
  img8579: { title: '新的朋友列表', kind: 'newFriendsList' },
  img8580: { title: '会话列表变体', kind: 'chatListAlt' },
  img8581: { title: '群聊列表', kind: 'groupList' },
  img8582: { title: '公众号通讯录', kind: 'officialAccounts' },
  img8583: { title: '发现', kind: 'discover' },
  img8584: { title: '朋友圈', kind: 'momentsFeed' },
  img8585: { title: '朋友圈变体', kind: 'momentsFeedAlt' },
  img8586: { title: '朋友圈浮层', kind: 'momentsOverlay' },
  img8587: { title: '图片浏览', kind: 'imageViewer' },
  img8588: { title: '发表朋友圈', kind: 'composeMoment' },
  img8589: { title: '新的朋友详情', kind: 'newFriendDetail' },
  img8590: { title: '提醒谁看', kind: 'remindList' },
  img8591: { title: '底部操作菜单', kind: 'actionSheet' },
  img8592: { title: '确认弹窗', kind: 'dialog' },
  img8593: { title: '确认弹窗变体', kind: 'dialogAlt' },
  img8594: { title: '朋友圈照片页', kind: 'momentsPhoto' },
  img8595: { title: '更换相册封面', kind: 'coverSettings' },
  img8596: { title: '服务', kind: 'services' },
  img8597: { title: '图片操作浮层', kind: 'imageActionSheet' },
  img8598: { title: '个人资料', kind: 'profile' },
  img8599: { title: '收藏', kind: 'favorites' },
  img8600: { title: '朋友圈相册', kind: 'album' },
  img8601: { title: '朋友圈详情', kind: 'momentDetail' },
  img8602: { title: '键盘输入', kind: 'keyboard' },
};

export function getWechatV3SnapshotMeta(id: string) {
  return WECHAT_V3_SNAPSHOT_META[id as WechatV3SnapshotId] ?? WECHAT_V3_SNAPSHOT_META.img8566;
}

export function getWechatV3AdjacentSnapshot(id: string, offset: -1 | 1) {
  const index = WECHAT_V3_SNAPSHOT_IDS.indexOf(id as WechatV3SnapshotId);
  const normalizedIndex = index >= 0 ? index : 0;
  const nextIndex = (normalizedIndex + offset + WECHAT_V3_SNAPSHOT_IDS.length) % WECHAT_V3_SNAPSHOT_IDS.length;
  return WECHAT_V3_SNAPSHOT_IDS[nextIndex];
}
