/**
 * WechatV2 — OS 约束常量
 *
 * 所有 App 开发第一件事：在这里声明 OS 宿主约束，
 * 所有页面从这里取值，不要在 JSX 里散落硬编码数字。
 *
 * 来源：os/data/simulatorConfig.ts → SIMULATOR_CONFIG.framework
 */
export const OS = {
  STATUS_BAR_H:  40,   // 顶部状态栏浮层高度，App 内容必须从 y=40 开始
  GESTURE_BAR_H: 16,   // 底部手势条浮层高度，底部内容需预留此高度
  VIEWPORT_W:    360,  // 视口宽度（px）
  VIEWPORT_H:    800,  // 视口高度（px）
  TOP_BAR_H:     44,   // App 自身顶栏高度（非 OS 层）
  TAB_BAR_H:     56,   // App 自身底栏高度（非 OS 层）
} as const;

/** 主内容区可用高度（有 TopBar + TabBar 时）*/
export const CONTENT_H =
  OS.VIEWPORT_H - OS.STATUS_BAR_H - OS.TOP_BAR_H - OS.TAB_BAR_H - OS.GESTURE_BAR_H;

/**
 * DATA_VERSION — 每次修改 defaults.json 需要更新此版本，
 * Zustand persist key = `wechat2_v${DATA_VERSION}`，
 * 版本变化会清空 localStorage，强制从 defaults.json 重新初始化。
 */
export const DATA_VERSION = 3;
