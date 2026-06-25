import React, { Suspense } from 'react';
import { MemoryRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useWechatStore } from './state';
import { TRANSITIONS } from './navigation.declaration';

// ── 懒加载页面组件 ────────────────────────────────────────────

// 认证
const Login    = React.lazy(() => import('./pages/auth/Login'));
const Register = React.lazy(() => import('./pages/auth/Register'));

// 主 Tab
const ChatList = React.lazy(() => import('./pages/ChatList'));
const Contacts = React.lazy(() => import('./pages/Contacts'));
const Discover = React.lazy(() => import('./pages/Discover'));
const Me       = React.lazy(() => import('./pages/Me'));

// 搜索
const SearchPage = React.lazy(() => import('./pages/SearchPage'));

// 聊天
const ChatDetail  = React.lazy(() => import('./pages/chat/ChatDetail'));
const ChatInfo    = React.lazy(() => import('./pages/chat/ChatInfo'));
const ChatSearch  = React.lazy(() => import('./pages/chat/ChatSearch'));

// 通讯录 / 联系人
const NewFriends              = React.lazy(() => import('./pages/contacts/NewFriends'));
const AddFriend               = React.lazy(() => import('./pages/contacts/AddFriend'));
const RadarPage               = React.lazy(() => import('./pages/contacts/RadarPage'));
const UserProfile             = React.lazy(() => import('./pages/contacts/UserProfile'));
const FriendSettings          = React.lazy(() => import('./pages/contacts/FriendSettings'));
const FriendPermissionsDetail = React.lazy(() => import('./pages/contacts/FriendPermissionsDetail'));

// 朋友圈
const MomentsFeed    = React.lazy(() => import('./pages/discover/MomentsFeed'));
const PersonalMoments = React.lazy(() => import('./pages/discover/PersonalMoments'));
const PostTextMoment = React.lazy(() => import('./pages/discover/PostTextMoment'));
const PostMoment     = React.lazy(() => import('./pages/discover/PostMoment'));
const SelectLocation = React.lazy(() => import('./pages/discover/SelectLocation'));

// 个人中心
const ProfileDetail = React.lazy(() => import('./pages/me/ProfileDetail'));
const EditName      = React.lazy(() => import('./pages/me/EditName'));
const EditSignature = React.lazy(() => import('./pages/me/EditSignature'));
const MyWxid        = React.lazy(() => import('./pages/me/MyWxid'));

// 设置
const Settings          = React.lazy(() => import('./pages/settings/Settings'));
const PrivacyFriends    = React.lazy(() => import('./pages/settings/PrivacyFriends'));
const Blacklist         = React.lazy(() => import('./pages/settings/Blacklist'));
const GeneralSettings   = React.lazy(() => import('./pages/settings/GeneralSettings'));
const DarkMode          = React.lazy(() => import('./pages/settings/DarkMode'));
const Accessibility     = React.lazy(() => import('./pages/settings/Accessibility'));
const AuthorizationMgmt = React.lazy(() => import('./pages/settings/AuthorizationMgmt'));
const Subscriptions     = React.lazy(() => import('./pages/settings/Subscriptions'));

// 占位页（已注册路由，待实现）
const ScanPage        = React.lazy(() => import('./pages/stubs').then(m => ({ default: m.ScanPage })));
const StartGroup      = React.lazy(() => import('./pages/stubs').then(m => ({ default: m.StartGroup })));
const GroupsList      = React.lazy(() => import('./pages/stubs').then(m => ({ default: m.GroupsList })));
const TagsList        = React.lazy(() => import('./pages/stubs').then(m => ({ default: m.TagsList })));
const NearbyPage      = React.lazy(() => import('./pages/stubs').then(m => ({ default: m.NearbyPage })));
const FaceToFaceGroup = React.lazy(() => import('./pages/stubs').then(m => ({ default: m.FaceToFaceGroup })));

// ── 认证守卫 ──────────────────────────────────────────────────

function AuthGuard({ children }: { children: React.ReactNode }) {
  const loggedIn = useWechatStore(s => s.auth.session.loggedIn);
  if (!loggedIn) return <Navigate to="/auth/login" replace />;
  return <>{children}</>;
}

// ── 加载占位 ──────────────────────────────────────────────────

function PageLoading() {
  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f7f7f7' }}>
      <div style={{ color: '#999', fontSize: 14 }}>加载中…</div>
    </div>
  );
}

// ── OS 系统安全区常量 ─────────────────────────────────────────
// 状态栏（top 40px）和底部手势条（bottom 16px）是 OS 浮层，
// App 内容必须避开它们，否则 TopBar 被遮挡、手势条截走点击。
const STATUS_BAR_H  = 40;
const GESTURE_BAR_H = 16;

// ── 主框架（TabBar 保活）────────────────────────────────────

const TAB_PATHS = ['/', '/contacts', '/discover', '/me'] as const;
type TabId = 'chat' | 'contacts' | 'discover' | 'me';

function getTabId(pathname: string): TabId | null {
  if (pathname === '/')          return 'chat';
  if (pathname === '/contacts')  return 'contacts';
  if (pathname === '/discover')  return 'discover';
  if (pathname === '/me')        return 'me';
  return null;
}

function AppShell() {
  const location = useLocation();
  const loggedIn = useWechatStore(s => s.auth.session.loggedIn);
  if (!loggedIn) return null;

  const currentTab = getTabId(location.pathname);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      {/* 状态栏安全区 —— OS 浮层高 40px，下方才是可交互区域 */}
      <div style={{ height: STATUS_BAR_H, flexShrink: 0, background: '#ededed' }} />
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        <Suspense fallback={<PageLoading />}>
          {/* ─ Tab 页（CSS display 保活，不卸载）─ */}
          {(['chat', 'contacts', 'discover', 'me'] as TabId[]).map(tabId => (
            <div
              key={tabId}
              style={{ display: currentTab === tabId ? 'flex' : 'none', flexDirection: 'column', height: '100%' }}
            >
              {tabId === 'chat'      && <ChatList />}
              {tabId === 'contacts'  && <Contacts />}
              {tabId === 'discover'  && <Discover />}
              {tabId === 'me'        && <Me />}
            </div>
          ))}

          {/* ─ 子页面（正常推入）─ */}
          {currentTab === null && (
            <Routes>
              {/* 搜索 */}
              <Route path="/search"                   element={<SearchPage />} />

              {/* 聊天 */}
              <Route path="/chat/:id"                 element={<ChatDetail />} />
              <Route path="/chat/:id/info"            element={<ChatInfo />} />
              <Route path="/chat/:id/search"          element={<ChatSearch />} />

              {/* 通讯录 */}
              <Route path="/new-friends"              element={<NewFriends />} />
              <Route path="/add-friend"               element={<AddFriend />} />
              <Route path="/radar"                    element={<RadarPage />} />
              <Route path="/start-group"              element={<StartGroup />} />
              <Route path="/face-to-face-group"       element={<FaceToFaceGroup />} />
              <Route path="/groups"                   element={<GroupsList />} />
              <Route path="/tags"                     element={<TagsList />} />
              <Route path="/user-profile/:id"         element={<UserProfile />} />
              <Route path="/friend-settings/:id"      element={<FriendSettings />} />
              <Route path="/friend-permissions-detail/:id" element={<FriendPermissionsDetail />} />
              <Route path="/scan"                     element={<ScanPage />} />

              {/* 朋友圈 */}
              <Route path="/moments"                  element={<MomentsFeed />} />
              <Route path="/moments/:wxid"            element={<PersonalMoments />} />
              <Route path="/post-moment"              element={<PostMoment />} />
              <Route path="/post-text-moment"         element={<PostTextMoment />} />
              <Route path="/select-location"          element={<SelectLocation />} />

              {/* 附近 */}
              <Route path="/discover/nearby"          element={<NearbyPage />} />

              {/* 个人中心 */}
              <Route path="/my-profile-detail"        element={<ProfileDetail />} />
              <Route path="/me/name"                  element={<EditName />} />
              <Route path="/me/signature"             element={<EditSignature />} />
              <Route path="/me/wxid"                  element={<MyWxid />} />

              {/* 设置 */}
              <Route path="/settings"                                 element={<Settings />} />
              <Route path="/settings/privacy/friends"                 element={<PrivacyFriends />} />
              <Route path="/settings/privacy/blacklist"               element={<Blacklist />} />
              <Route path="/settings/privacy/authorization"           element={<AuthorizationMgmt />} />
              <Route path="/settings/general"                         element={<GeneralSettings />} />
              <Route path="/settings/general/dark-mode"               element={<DarkMode />} />
              <Route path="/settings/general/accessibility"           element={<Accessibility />} />
              <Route path="/settings/subscriptions"                   element={<Subscriptions />} />

              {/* fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          )}
        </Suspense>
      </div>

      {currentTab !== null && <TabBar active={currentTab} />}
      {/* 底部手势条安全区 —— OS 浮层高 16px */}
      <div style={{ height: GESTURE_BAR_H, flexShrink: 0, background: currentTab !== null ? '#f7f7f7' : '#fff' }} />
    </div>
  );
}

// ── Tab Bar ───────────────────────────────────────────────────

const TAB_ITEMS = [
  { id: 'chat',     label: '微信',   path: '/',         icon: '💬' },
  { id: 'contacts', label: '通讯录', path: '/contacts', icon: '👥' },
  { id: 'discover', label: '发现',   path: '/discover', icon: '🔍' },
  { id: 'me',       label: '我',     path: '/me',       icon: '👤' },
] as const;

function TabBar({ active }: { active: string }) {
  const navigate = useNavigate();
  const unreadCount = useWechatStore(s =>
    s.chats
      .filter(c => !c.isMuted)
      .reduce((acc, chat) => acc + chat.messages.filter(m => !m.isRead && m.sender !== 'me').length, 0)
  );

  return (
    <div style={{ display: 'flex', borderTop: '1px solid #e5e5e5', background: '#f7f7f7', flexShrink: 0 }}>
      {TAB_ITEMS.map(tab => {
        const isActive = active === tab.id;
        const showBadge = tab.id === 'chat' && unreadCount > 0;
        return (
          <button
            key={tab.id}
            data-trigger={`tab.${tab.id}`}
            onClick={() => navigate(tab.path, { replace: true })}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              padding: '6px 0', border: 'none', background: 'transparent',
              cursor: 'pointer', position: 'relative',
            }}
          >
            <div style={{ position: 'relative' }}>
              <span style={{ fontSize: 22 }}>{tab.icon}</span>
              {showBadge && (
                <span style={{
                  position: 'absolute', top: -4, right: -6,
                  background: '#ff4d4f', color: '#fff',
                  fontSize: 10, fontWeight: 'bold',
                  borderRadius: 10, padding: '1px 4px',
                  minWidth: 16, textAlign: 'center',
                }}>
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </div>
            <span style={{ fontSize: 10, color: isActive ? '#07c160' : '#888', marginTop: 2 }}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ── 导航 Hook（供外部页面使用）─────────────────────────────────

export function useAppNavigate() {
  const navigate = useNavigate();
  return {
    navigate,
    go: (transitionId: string, params?: Record<string, string>) => {
      const t = TRANSITIONS.find(tr => tr.id === transitionId);
      if (!t) { console.warn(`[WechatV2] Unknown transition: ${transitionId}`); return; }
      let path = t.to;
      if (params) {
        for (const [k, v] of Object.entries(params)) {
          path = path.replace(`:${k}`, v);
        }
      }
      navigate(path, { replace: t.mode === 'replace' });
    },
    back: () => navigate(-1),
  };
}

// ── App 根组件 ────────────────────────────────────────────────

export default function WechatV2App() {
  return (
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/auth/login"    element={<Suspense fallback={<PageLoading />}><Login /></Suspense>} />
        <Route path="/auth/register" element={<Suspense fallback={<PageLoading />}><Register /></Suspense>} />
        <Route path="/*"             element={<AuthGuard><AppShell /></AuthGuard>} />
      </Routes>
    </MemoryRouter>
  );
}
