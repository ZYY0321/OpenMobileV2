import type { AppManifest } from '@/os/types/manifest';
import { PERMISSIONS } from '@/os/permissions';
import { IcLauncher } from './res/icons';

export const manifest: AppManifest = {
  id: 'wechat3',
  packageName: 'com.tencent.mm.v3.prototype',
  displayName: '微信 V3',
  displayNameEn: 'WeChat V3',
  aliases: ['微信', 'WeChat', 'wechat screenshot prototype'],
  version: '8.0.65',
  versionCode: 3,
  type: 'plugin',
  icon: IcLauncher,
  iconBackground: '#07c160',
  iconForeground: '#ffffff',
  designViewportWidth: 390,
  theme: {
    colors: {
      primary: '#07c160',
      primaryDark: '#06a152',
      onPrimary: '#ffffff',
      background: '#ededed',
      surface: '#ffffff',
      textPrimary: '#111111',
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
  ],
};
