import type { AppManifest } from '@/os/types/manifest';
import { PERMISSIONS } from '@/os/permissions';

// 微信图标 SVG（内联，不依赖图片文件）
const IcLauncher = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="%2307c160"/><text y=".9em" font-size="80" x="10">💬</text></svg>`;

export const manifest: AppManifest = {
  id: 'wechat2',
  packageName: 'com.tencent.mm.v2',
  displayName: '微信',
  displayNameEn: 'WeChat',
  version: '8.0.65',
  versionCode: 2,
  type: 'plugin',
  icon: IcLauncher,
  iconBackground: '#07c160',
  iconForeground: '#ffffff',
  designViewportWidth: 390,
  theme: {
    colors: {
      primary: '#07c160',
      primaryDark: '#06a152',
      background: '#ededed',
      surface: '#ffffff',
      textPrimary: '#000000',
      textSecondary: '#888888',
      border: '#e5e5e5',
      statusBarForeground: 'dark',
      navigationBarForeground: 'dark',
    },
  },
  permissions: [
    PERMISSIONS.CAMERA,
    PERMISSIONS.RECORD_AUDIO,
    PERMISSIONS.ACCESS_FINE_LOCATION,
    PERMISSIONS.READ_CONTACTS,
    PERMISSIONS.READ_EXTERNAL_STORAGE,
    PERMISSIONS.WRITE_EXTERNAL_STORAGE,
  ],
  intentFilters: [
    {
      action: 'ACTION_SEND',
      type: 'text/plain',
      route: '/',
      description: '接收文本分享',
    },
    {
      action: 'ACTION_PAY',
      scheme: 'weixin',
      route: '/pay/confirmation',
      params: [
        { name: 'amount', type: 'number', description: '支付金额（元）' },
        { name: 'merchantName', type: 'string', description: '商户名称' },
        { name: 'subject', type: 'string', description: '服务描述' },
        { name: 'source', type: 'string', description: '调用方 appId' },
      ],
      description: '微信支付收银台',
    },
  ],
};
