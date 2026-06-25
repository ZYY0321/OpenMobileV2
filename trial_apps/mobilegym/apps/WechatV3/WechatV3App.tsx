import type { ReactNode } from 'react';
import { MemoryRouter, Navigate, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom';
import {
  Aperture,
  Bell,
  Camera,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Compass,
  CreditCard,
  Ellipsis,
  Eye,
  Gift,
  Grid3X3,
  Image as ImageIcon,
  Keyboard,
  MessageCircle,
  MessageSquare,
  Mic,
  Music,
  Plus,
  QrCode,
  ScanLine,
  Search,
  Settings,
  Smile,
  Star,
  User,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react';
import { useAppNavigationHandler } from '@/os/hooks/useAppNavigationHandler';
import { manifest } from './manifest';
import { useAppNavigate } from './navigation';
import {
  getWechatV3AdjacentSnapshot,
  getWechatV3SnapshotMeta,
} from './constants';
import { useWechatV3Store } from './state';
import type { TransitionId } from './navigation.declaration';

type ButtonProps = {
  children: ReactNode;
  trigger?: TransitionId;
  action?: string;
  params?: Record<string, string | number | boolean>;
  className?: string;
  onPress?: () => void;
};

const chats = [
  ['腾讯新闻', '上海发布：最新提醒', '08:43', 1, '#4aa3ff'],
  ['一支部2025(74)', '王晨萱：我是群聊“画PPT充饥”的...', '08:31', 5, '#46c35f'],
  ['文件传输助手', '[文件] 汇报材料.docx', '昨天', 0, '#2f7df6'],
  ['南七【负责人】联系群', '收到，今天下午确认流程', '昨天', 12, '#ffb14a'],
  ['好好学习', '语音通话', '星期日', 0, '#9b7cf6'],
  ['社区活动群', '本周六活动地点更新', '星期六', 3, '#ff7070'],
  ['喜茶 长春栖乐荟店熟客群1', '小程序：新品券已发放', '星期五', 0, '#21bf73'],
];

const contacts = ['阿旭算法与机器学习', 'AirLinkup', '编程小师妹', '暴躁喵喵图', '百度技术培训中心', '不会编程的程序圆', 'cawaii 手工课', '长春本地宝', '春晚', '长白山'];
const friends = ['王晨萱', '陈昊东', '李润安', '陈驰水', '上海 CAIRAROOM', '禾顺长白山特产', '马征', '我指定顺 0-0', '庄俊波'];
const groups = ['有毒啊', '好好学习', 'Unity XR 学习交流群', '南七【负责人】联系群', '日新楼薇薇女装 2群', '社区活动群', '四班班代群', '我爱红包', '喜茶 长春栖乐荟店熟客群1'];
const remindNames = ['A胡胡', 'Aileen-xuejie', 'Alec1116', 'Allurelove-实习', 'A毛戈平珍珍', 'Aria_song', 'A泽 伟', '爸爸', '八未劫'];
const favorites = ['公众号文章：AI 产品原型复盘', '聊天记录：PPT 会议纪要', '链接：微信设计规范摘要', '图片：朋友圈封面参考', '文件：会前汇报提纲'];

function WxButton({ children, trigger, action, params, className = '', onPress }: ButtonProps) {
  return (
    <button
      type="button"
      data-trigger={trigger}
      data-action={action}
      data-trigger-params={params ? JSON.stringify(params) : undefined}
      data-action-params={params ? JSON.stringify(params) : undefined}
      onClick={onPress}
      className={className}
    >
      {children}
    </button>
  );
}

function Page({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <main
      data-status-bar-foreground="dark"
      data-navigation-bar-foreground="dark"
      className={`relative flex h-full w-full flex-col overflow-hidden bg-[#ededed] pt-10 text-[#111] ${className}`}
    >
      {children}
    </main>
  );
}

function Header({
  title,
  right,
  onBack,
  transparent = false,
}: {
  title: string;
  right?: ReactNode;
  onBack?: () => void;
  transparent?: boolean;
}) {
  const { back } = useAppNavigate();
  return (
    <div className={`shrink-0 ${transparent ? 'bg-transparent text-white' : 'bg-[#ededed]'}`}>
      <div className="flex h-[54px] items-center px-4">
        <button type="button" aria-label="返回" onClick={onBack ?? back} className="flex h-10 w-10 items-center justify-start">
          <ChevronLeft size={30} />
        </button>
        <div className="flex-1 text-center text-[18px] font-semibold">{title}</div>
        <div className="flex h-10 w-10 items-center justify-end">{right}</div>
      </div>
    </div>
  );
}

function SearchBar({ placeholder = '搜索' }: { placeholder?: string }) {
  return (
    <div className="mx-3 my-2 flex h-11 items-center justify-center rounded bg-white text-[#b8b8b8]">
      <Search size={20} className="mr-2" />
      <span className="text-[17px]">{placeholder}</span>
    </div>
  );
}

function Avatar({ label, color = '#07c160', size = 48 }: { label: string; color?: string; size?: number }) {
  return (
    <div
      className="grid shrink-0 place-items-center overflow-hidden rounded-[7px] text-white"
      style={{ width: size, height: size, background: color }}
    >
      <span className="text-[15px] font-semibold">{label.slice(0, 1)}</span>
    </div>
  );
}

function IconTile({ children, color = '#07c160' }: { children: ReactNode; color?: string }) {
  return (
    <div className="grid h-[34px] w-[34px] place-items-center rounded-[7px] text-white" style={{ background: color }}>
      {children}
    </div>
  );
}

function Row({
  icon,
  title,
  subtitle,
  right,
  onPress,
  trigger,
  params,
  action,
}: {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  right?: ReactNode;
  onPress?: () => void;
  trigger?: TransitionId;
  params?: Record<string, string | number | boolean>;
  action?: string;
}) {
  return (
    <WxButton
      trigger={trigger}
      action={action}
      params={params}
      onPress={onPress}
      className="flex min-h-[64px] w-full items-center bg-white px-4 text-left active:bg-black/5"
    >
      {icon && <div className="mr-3 shrink-0">{icon}</div>}
      <div className="min-w-0 flex-1 border-b border-[#eeeeee] py-3">
        <div className="truncate text-[18px]">{title}</div>
        {subtitle && <div className="mt-1 truncate text-[14px] text-[#8b8b8b]">{subtitle}</div>}
      </div>
      <div className="ml-3 flex items-center gap-2 text-[15px] text-[#8b8b8b]">
        {right}
        <ChevronRight size={22} className="text-[#b8b8b8]" />
      </div>
    </WxButton>
  );
}

function Section({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`my-2 overflow-hidden bg-white ${className}`}>{children}</div>;
}

function MainTabs() {
  const { go } = useAppNavigate();
  const { pathname } = useLocation();
  return (
    <div className="grid h-[72px] shrink-0 grid-cols-4 border-t border-[#d9d9d9] bg-[#f7f7f7]">
      <WxButton
        trigger="tab.chat"
        onPress={() => go('tab.chat')}
        className={`flex flex-col items-center justify-center gap-1 text-[12px] ${pathname === '/' ? 'text-[#07c160]' : 'text-[#222]'}`}
      >
        <MessageCircle size={26} strokeWidth={2} />
        <span>微信</span>
      </WxButton>
      <WxButton
        trigger="tab.contacts"
        onPress={() => go('tab.contacts')}
        className={`flex flex-col items-center justify-center gap-1 text-[12px] ${pathname === '/contacts' ? 'text-[#07c160]' : 'text-[#222]'}`}
      >
        <Users size={26} strokeWidth={2} />
        <span>通讯录</span>
      </WxButton>
      <WxButton
        trigger="tab.discover"
        onPress={() => go('tab.discover')}
        className={`flex flex-col items-center justify-center gap-1 text-[12px] ${pathname === '/discover' ? 'text-[#07c160]' : 'text-[#222]'}`}
      >
        <Compass size={26} strokeWidth={2} />
        <span>发现</span>
      </WxButton>
      <WxButton
        trigger="tab.me"
        onPress={() => go('tab.me')}
        className={`flex flex-col items-center justify-center gap-1 text-[12px] ${pathname === '/me' ? 'text-[#07c160]' : 'text-[#222]'}`}
      >
        <User size={26} strokeWidth={2} />
        <span>我</span>
      </WxButton>
    </div>
  );
}

function ChatRow({
  name,
  message,
  time,
  unread,
  color,
  onPress,
}: {
  name: string;
  message: string;
  time: string;
  unread: number;
  color: string;
  onPress?: () => void;
}) {
  return (
    <WxButton trigger="chat.open" params={{ chatId: 'branch2025' }} onPress={onPress} className="flex h-[76px] w-full items-center bg-white px-4 text-left active:bg-black/5">
      <Avatar label={name} color={color} size={52} />
      <div className="ml-3 min-w-0 flex-1 border-b border-[#ececec] py-3">
        <div className="flex items-center justify-between">
          <div className="truncate text-[17px]">{name}</div>
          <div className="ml-2 text-[12px] text-[#999]">{time}</div>
        </div>
        <div className="mt-2 truncate text-[14px] text-[#8a8a8a]">{message}</div>
      </div>
      {unread > 0 && <div className="ml-2 grid h-5 min-w-5 place-items-center rounded-full bg-[#fa5151] px-1 text-[11px] text-white">{unread}</div>}
    </WxButton>
  );
}

function PlusMenu() {
  const { go } = useAppNavigate();
  const items: Array<{ label: string; icon: typeof MessageSquare; shotId?: string; trigger: TransitionId }> = [
    { label: '发起群聊', icon: MessageSquare, shotId: 'img8581', trigger: 'snapshot.open' },
    { label: '添加朋友', icon: UserPlus, shotId: 'img8578', trigger: 'snapshot.open' },
    { label: '扫一扫', icon: ScanLine, shotId: 'img8569', trigger: 'snapshot.open' },
    { label: '收付款', icon: QrCode, trigger: 'pay.code.open' },
  ];

  return (
    <div className="absolute right-3 top-[98px] z-30 w-[168px] overflow-hidden rounded bg-[#4c4c4c] text-white shadow-xl">
      {items.map(({ label, icon: Icon, shotId, trigger }) => (
        <WxButton
          key={label}
          trigger={trigger}
          params={shotId ? { shotId } : undefined}
          onPress={() => shotId ? go('snapshot.open', { shotId }) : go('pay.code.open')}
          className="flex h-[46px] w-full items-center border-b border-white/10 px-4 text-left text-[16px] active:bg-white/10"
        >
          <Icon size={20} className="mr-3" />
          <span>{label}</span>
        </WxButton>
      ))}
    </div>
  );
}

function ChatListPage({ alt = false, forceMenu = false }: { alt?: boolean; forceMenu?: boolean }) {
  const { go } = useAppNavigate();
  const [searchParams] = useSearchParams();
  const isMenu = forceMenu || searchParams.get('menu') === 'plus';
  const items = alt ? chats.slice(2).concat(chats.slice(0, 2)) : chats;
  return (
    <Page>
      <div className="flex h-[56px] shrink-0 items-center bg-[#ededed] px-4">
        <div className="flex-1 text-[22px] font-semibold">微信(121)</div>
        <WxButton trigger="snapshot.open" params={{ shotId: 'img8568' }} onPress={() => go('snapshot.open', { shotId: 'img8568' })} className="mr-4 grid h-9 w-9 place-items-center">
          <Search size={25} />
        </WxButton>
        <WxButton trigger="chatList.menu.open" onPress={() => go('chatList.menu.open')} className="grid h-9 w-9 place-items-center">
          <Plus size={28} />
        </WxButton>
      </div>
      <SearchBar />
      <div className="flex h-11 shrink-0 items-center bg-white px-4 text-[15px] text-[#666]">
        <IconTile color="#46a2ff"><MessageCircle size={20} /></IconTile>
        <span className="ml-3">已登录2台其他设备</span>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto bg-white">
        {items.map(([name, message, time, unread, color]) => (
          <ChatRow
            key={name}
            name={String(name)}
            message={String(message)}
            time={String(time)}
            unread={Number(unread)}
            color={String(color)}
            onPress={() => go('chat.open', { chatId: 'branch2025' })}
          />
        ))}
      </div>
      {isMenu && <PlusMenu />}
      <MainTabs />
    </Page>
  );
}

function ContactsPage({ official = true }: { official?: boolean }) {
  const { go } = useAppNavigate();
  const list = official ? contacts : ['新的朋友', '群聊', '标签', '公众号', '企业微信联系人'].concat(friends);
  return (
    <Page>
      <Header
        title={official ? '公众号' : '通讯录'}
        right={<WxButton trigger="snapshot.open" params={{ shotId: 'img8569' }} onPress={() => go('snapshot.open', { shotId: 'img8569' })} className="grid h-10 w-10 place-items-center"><Plus size={28} /></WxButton>}
        onBack={official ? undefined : () => go('tab.chat')}
      />
      <SearchBar />
      <div className="min-h-0 flex-1 overflow-y-auto bg-white">
        <div className="bg-[#f7f7f7] px-4 py-2 text-[16px] text-[#888]">A</div>
        {list.map((name, index) => (
          <Row
            key={name}
            title={name}
            icon={<Avatar label={name} color={['#111', '#f4c443', '#9d6ef3', '#58b368'][index % 4]} />}
            trigger={index === 0 ? 'me.profile.open' : undefined}
            onPress={index === 0 ? () => go('me.profile.open') : undefined}
          />
        ))}
      </div>
      <div className="absolute right-2 top-[180px] flex flex-col items-center text-[12px] font-semibold text-[#666]">
        {'ABCDEFGHIJKLMNOPQRSTUVWXYZ#'.split('').map(letter => <span key={letter}>{letter}</span>)}
      </div>
      <MainTabs />
    </Page>
  );
}

function DiscoverPage() {
  const { go } = useAppNavigate();
  return (
    <Page>
      <Header title="发现" onBack={() => go('tab.chat')} />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <Section>
          <Row trigger="discover.moments.open" onPress={() => go('discover.moments.open')} title="朋友圈" icon={<Aperture className="text-[#f5b33f]" size={31} />} />
        </Section>
        <Section>
          <Row title="视频号" subtitle="李锋 今天♡" icon={<IconTile color="#f0a147"><Aperture size={21} /></IconTile>} right={<Avatar label="李" color="#52627b" size={42} />} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8585' })} />
          <Row title="直播" subtitle="美签 上海排队现场" icon={<IconTile color="#ff6b5c"><CircleDollarSign size={21} /></IconTile>} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8596' })} />
        </Section>
        <Section>
          <Row title="扫一扫" icon={<IconTile color="#4a90e2"><ScanLine size={21} /></IconTile>} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8569' })} />
          <Row title="听一听" icon={<Music className="text-[#f05d62]" size={30} />} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8586' })} />
        </Section>
        <Section>
          <Row title="看一看" icon={<Star className="text-[#e7bb36]" size={30} />} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8601' })} />
          <Row title="搜一搜" icon={<Search className="text-[#eb5757]" size={30} />} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8568' })} />
        </Section>
        <Section>
          <Row title="附近的人" icon={<User className="text-[#4a90e2]" size={30} />} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8592' })} />
          <Row title="游戏" icon={<Grid3X3 className="text-[#6c63ff]" size={30} />} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8593' })} />
          <Row title="小程序" icon={<Aperture className="text-[#776bff]" size={30} />} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8580' })} />
        </Section>
      </div>
      <MainTabs />
    </Page>
  );
}

function MePage() {
  const { go } = useAppNavigate();
  const markSnapshot = useWechatV3Store(s => s.markSnapshot);
  return (
    <Page>
      <WxButton trigger="snapshot.open" params={{ shotId: 'img8598' }} onPress={() => go('snapshot.open', { shotId: 'img8598' })} className="flex h-[132px] w-full shrink-0 items-center bg-white px-5 pt-4 text-left active:bg-black/5">
        <Avatar label="如" color="#b97a6a" size={70} />
        <div className="ml-4 min-w-0 flex-1">
          <div className="text-[22px] font-semibold">如瑜似瑾</div>
          <div className="mt-2 text-[14px] text-[#777]">微信号：zyy18061909152</div>
        </div>
        <QrCode size={22} className="text-[#777]" />
        <ChevronRight size={22} className="ml-2 text-[#aaa]" />
      </WxButton>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <Section><Row title="服务" icon={<Wallet className="text-[#2f80ed]" size={30} />} trigger="services.open" onPress={() => go('services.open')} /></Section>
        <Section>
          <Row title="收藏" icon={<Star className="text-[#f2c94c]" size={30} />} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8599' })} />
          <Row title="朋友圈" icon={<ImageIcon className="text-[#2f80ed]" size={30} />} trigger="moments.album.open" onPress={() => go('moments.album.open')} />
          <Row title="卡包" icon={<CreditCard className="text-[#27ae60]" size={30} />} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8591' })} />
          <Row title="表情" icon={<Smile className="text-[#f2994a]" size={30} />} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8593' })} />
        </Section>
        <Section>
          <Row title="设置" icon={<Settings className="text-[#2f80ed]" size={30} />} trigger="settings.open" onPress={() => go('settings.open')} />
          <WxButton
            action="profile.snapshot.mark"
            params={{ snapshot: 'profile' }}
            onPress={() => markSnapshot('profile')}
            className="hidden"
          >
            记录资料
          </WxButton>
        </Section>
      </div>
      <MainTabs />
    </Page>
  );
}

function Bubble({ side, children }: { side: 'left' | 'right'; children: ReactNode }) {
  return (
    <div className={`flex ${side === 'right' ? 'justify-end' : 'justify-start'} px-4 py-2`}>
      {side === 'left' && <Avatar label="王" color="#598adf" size={38} />}
      <div className={`mx-2 max-w-[68%] rounded-[6px] px-3 py-2 text-[16px] ${side === 'right' ? 'bg-[#95ec69]' : 'bg-white'}`}>{children}</div>
      {side === 'right' && <Avatar label="我" color="#46c35f" size={38} />}
    </div>
  );
}

function ChatInput({ panel }: { panel?: string | null }) {
  const { go } = useAppNavigate();
  const { chatId = 'branch2025' } = useParams();
  const sendMessage = useWechatV3Store(s => s.sendMessage);
  return (
    <div className="shrink-0 border-t border-[#d8d8d8] bg-[#f7f7f7]">
      <div className="flex h-[54px] items-center gap-2 px-2">
        <Mic size={27} />
        <WxButton trigger="chat.input.focus" onPress={() => go('chat.input.focus', { chatId })} className="h-9 flex-1 rounded bg-white px-3 text-left text-[16px] text-[#777]">
          输入消息
        </WxButton>
        <WxButton trigger="chat.panel.emoji" onPress={() => go('chat.panel.emoji', { chatId })} className="grid h-9 w-9 place-items-center"><Smile size={27} /></WxButton>
        <WxButton trigger="chat.panel.more" onPress={() => go('chat.panel.more', { chatId })} className="grid h-9 w-9 place-items-center"><Plus size={28} /></WxButton>
      </div>
      {panel === 'more' && <MorePanel />}
      {panel === 'emoji' && <EmojiPanel />}
      {panel === 'keyboard' && (
        <div className="grid grid-cols-10 gap-1 bg-[#d5d8df] p-2 pb-4">
          {'QWERTYUIOPASDFGHJKLZXCVBNM'.split('').map(k => <button key={k} type="button" className="h-10 rounded bg-white text-[16px] shadow">{k}</button>)}
          <WxButton
            action="chat.message.submit"
            params={{ chatId, content: '收到，稍后看。' }}
            onPress={() => sendMessage(chatId, '收到，稍后看。')}
            className="col-span-3 h-10 rounded bg-[#07c160] text-white"
          >
            发送
          </WxButton>
        </div>
      )}
    </div>
  );
}

function MorePanel() {
  const { go } = useAppNavigate();
  const tools: Array<{ label: string; icon: typeof ImageIcon; shotId?: string; trigger: TransitionId }> = [
    { label: '相册', icon: ImageIcon, shotId: 'img8600', trigger: 'snapshot.open' },
    { label: '拍摄', icon: Camera, trigger: 'moments.compose.open' },
    { label: '视频通话', icon: MessageCircle, shotId: 'img8592', trigger: 'snapshot.open' },
    { label: '位置', icon: Compass, shotId: 'img8591', trigger: 'snapshot.open' },
    { label: '红包', icon: Gift, shotId: 'img8593', trigger: 'snapshot.open' },
    { label: '转账', icon: Wallet, trigger: 'pay.code.open' },
    { label: '语音输入', icon: Mic, shotId: 'img8602', trigger: 'snapshot.open' },
    { label: '收藏', icon: Star, shotId: 'img8599', trigger: 'snapshot.open' },
  ];
  return (
    <div className="grid grid-cols-4 gap-y-5 bg-[#f7f7f7] px-7 py-5">
      {tools.map(({ label, icon: Icon, shotId, trigger }) => (
        <WxButton
          key={label}
          trigger={trigger}
          params={shotId ? { shotId } : undefined}
          onPress={() => {
            if (trigger === 'moments.compose.open') go('moments.compose.open');
            else if (trigger === 'pay.code.open') go('pay.code.open');
            else if (shotId) go('snapshot.open', { shotId });
          }}
          className="flex flex-col items-center gap-2 text-[13px] text-[#555] active:opacity-70"
        >
          <div className="grid h-[58px] w-[58px] place-items-center rounded-[10px] bg-white">
            <Icon size={27} className="text-[#555]" />
          </div>
          <span>{label}</span>
        </WxButton>
      ))}
    </div>
  );
}

function EmojiPanel() {
  const emojis = ['😀', '😂', '😍', '😭', '😅', '👍', '🙏', '🎉', '❤️', '😴', '🤔', '😎', '🔥', '🌹', '☕', '🍉', '🐱', '💡', '📌', '✅'];
  return (
    <div className="grid grid-cols-7 gap-3 bg-[#f7f7f7] px-6 py-5 text-center text-[27px]">
      {emojis.map(item => <button key={item} type="button" className="h-9">{item}</button>)}
    </div>
  );
}

function ChatDetailPage() {
  const { go } = useAppNavigate();
  const [searchParams] = useSearchParams();
  const panel = searchParams.get('panel');
  return (
    <Page>
      <Header title="一支部2025(74)" right={<WxButton trigger="snapshot.open" params={{ shotId: 'img8576' }} onPress={() => go('snapshot.open', { shotId: 'img8576' })} className="grid h-10 w-10 place-items-center"><Ellipsis size={26} /></WxButton>} />
      <div className="min-h-0 flex-1 overflow-y-auto bg-[#ededed] py-3">
        <div className="text-center text-[12px] text-[#999]">昨天 21:48</div>
        <Bubble side="left">大家会前把复刻进度整理一下。</Bubble>
        <Bubble side="right">收到，我先把微信截图链路补完整。</Bubble>
        <Bubble side="left">这版重点看真实交互，不要只做静态图。</Bubble>
        <Bubble side="right">我按页面拆成会话、发现、朋友圈、服务和资料。</Bubble>
      </div>
      <ChatInput panel={panel} />
    </Page>
  );
}

function MomentsPage({ variant = false, overlay = false }: { variant?: boolean; overlay?: boolean }) {
  const { go } = useAppNavigate();
  const toggleMomentLike = useWechatV3Store(s => s.toggleMomentLike);
  return (
    <Page className="bg-white">
      <div className="relative h-[250px] shrink-0 overflow-hidden bg-gradient-to-b from-[#5384b3] via-[#3e6f9a] to-[#25384e] text-white">
        <Header title="" transparent right={<WxButton trigger="moments.compose.open" onPress={() => go('moments.compose.open')} className="grid h-10 w-10 place-items-center"><Camera size={25} /></WxButton>} />
        <div className="absolute bottom-7 right-4 text-right text-[20px] font-semibold">如瑜似瑾</div>
        <Avatar label="如" color="#b97a6a" size={58} />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto bg-white">
        <MomentCard variant={variant} onPhoto={() => go('moments.photo.open')} onLike={() => toggleMomentLike('bridge-hotpot')} />
        <MomentCard compact />
      </div>
      {overlay && <ActionBubble />}
    </Page>
  );
}

function MomentCard({ variant = false, compact = false, onPhoto, onLike }: { variant?: boolean; compact?: boolean; onPhoto?: () => void; onLike?: () => void }) {
  return (
    <div className="flex border-b border-[#eee] px-4 py-4">
      <Avatar label={compact ? '陈' : '南'} color={compact ? '#6b75d6' : '#ef8a87'} size={42} />
      <div className="ml-3 min-w-0 flex-1">
        <div className="font-semibold text-[#596b95]">{compact ? '陈昊东' : '南滨路桥头火锅旗舰店'}</div>
        <div className="mt-1 text-[15px] leading-6">{compact ? '会前把几个方案截图都放进来。' : variant ? '早安，今天适合整理 demo 和讲清楚方法。' : '早安 🌷☕'}</div>
        <button type="button" onClick={onPhoto} className="mt-2 grid grid-cols-3 gap-1">
          {Array.from({ length: compact ? 3 : 6 }).map((_, index) => (
            <div key={index} className="h-[78px] w-[78px] rounded-[2px] bg-gradient-to-br from-[#d8c1a5] via-[#7fa0b8] to-[#2c3e50]" />
          ))}
        </button>
        <div className="mt-2 flex items-center justify-between text-[13px] text-[#888]">
          <span>{compact ? '2小时前' : '今天 09:12'}</span>
          <WxButton action="moment.like.toggle" params={{ momentId: compact ? 'friend-demo' : 'bridge-hotpot' }} onPress={onLike} className="rounded bg-[#f3f3f3] px-3 py-1 text-[#596b95]">
            ···
          </WxButton>
        </div>
      </div>
    </div>
  );
}

function ActionBubble() {
  return (
    <div className="absolute right-12 top-[430px] flex h-9 overflow-hidden rounded bg-[#4b4b4b] text-white">
      <button type="button" className="px-4 text-[14px]">赞</button>
      <button type="button" className="border-l border-white/20 px-4 text-[14px]">评论</button>
    </div>
  );
}

function MomentPhotoPage() {
  return (
    <Page className="bg-black text-white">
      <div className="relative flex flex-1 items-center justify-center bg-gradient-to-b from-[#3378b5] to-[#111]">
        <button type="button" className="absolute left-4 top-4"><ChevronLeft size={30} /></button>
        <div className="h-[64%] w-full bg-gradient-to-br from-[#e9f1f4] via-[#6aa0cc] to-[#1c436b]" />
        <div className="absolute bottom-8 right-6 flex flex-col items-center gap-2 text-[13px]">
          <ImageIcon size={34} />
          <span>换封面</span>
        </div>
      </div>
      <div className="h-[150px] bg-white px-6 py-5 text-[#111]">
        <div className="flex items-start">
          <Avatar label="桥" color="#ef8a87" />
          <div className="ml-3">
            <div className="font-semibold text-[#9aa7bf]">南滨路桥头火锅旗舰店 @ 锐迈商业</div>
            <div className="mt-1 text-[18px]">早安 🌷☕</div>
          </div>
        </div>
      </div>
    </Page>
  );
}

function ComposeMomentPage() {
  const { back, go } = useAppNavigate();
  const publishMoment = useWechatV3Store(s => s.publishMoment);
  return (
    <Page className="bg-white">
      <div className="flex h-[54px] shrink-0 items-center px-4">
        <button type="button" onClick={back} className="text-[17px]">取消</button>
        <div className="flex-1" />
        <WxButton
          action="moments.compose.submit"
          params={{ content: '这一刻的想法' }}
          onPress={() => publishMoment('这一刻的想法')}
          className="rounded bg-[#07c160] px-5 py-2 text-[16px] text-white"
        >
          发表
        </WxButton>
      </div>
      <textarea className="min-h-[180px] w-full resize-none px-5 py-4 text-[19px] outline-none" placeholder="这一刻的想法..." />
      <Section>
        <Row title="所在位置" icon={<Compass className="text-[#777]" />} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8591' })} />
        <Row title="提醒谁看" icon={<Bell className="text-[#777]" />} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8590' })} />
        <Row title="谁可以看" subtitle="公开" icon={<Eye className="text-[#777]" />} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8592' })} />
      </Section>
    </Page>
  );
}

function ServicesPage() {
  const { go } = useAppNavigate();
  const cells = ['手机充值', '生活缴费', '医疗健康', '火车票机票', '滴滴出行', '电影演出', '美团外卖', '京东购物', '游戏'];
  return (
    <Page>
      <Header title="服务" right={<WxButton trigger="snapshot.open" params={{ shotId: 'img8591' }} onPress={() => go('snapshot.open', { shotId: 'img8591' })} className="grid h-10 w-10 place-items-center"><Ellipsis size={26} /></WxButton>} />
      <div className="min-h-0 flex-1 overflow-y-auto px-3">
        <div className="mt-3 rounded-[8px] bg-[#19be6b] p-4 text-white">
          <div className="grid grid-cols-2">
            <WxButton trigger="pay.code.open" onPress={() => go('pay.code.open')} className="flex h-[86px] flex-col items-center justify-center gap-2 border-r border-white/20">
              <QrCode size={34} />
              <span className="text-[17px]">收付款</span>
            </WxButton>
            <div className="flex h-[86px] flex-col items-center justify-center gap-2">
              <Wallet size={34} />
              <span className="text-[17px]">钱包</span>
            </div>
          </div>
        </div>
        <div className="mt-3 rounded-[8px] bg-white p-3">
          <div className="mb-2 text-[17px] font-semibold">生活服务</div>
          <div className="grid grid-cols-3 gap-y-5 py-2">
            {cells.map((cell, index) => (
              <div key={cell} className="flex flex-col items-center gap-2 text-[13px] text-[#333]">
                <IconTile color={['#31a9ff', '#ff9f43', '#07c160', '#7b61ff'][index % 4]}><Wallet size={20} /></IconTile>
                {cell}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
}

function PayCodePage() {
  const { go } = useAppNavigate();
  return (
    <Page className="bg-[#18b466] text-white">
      <Header title="收付款" transparent right={<WxButton trigger="snapshot.open" params={{ shotId: 'img8591' }} onPress={() => go('snapshot.open', { shotId: 'img8591' })} className="grid h-10 w-10 place-items-center"><Ellipsis size={26} /></WxButton>} />
      <div className="flex flex-1 flex-col items-center px-8 pt-8">
        <div className="text-[18px]">向商家付款</div>
        <div className="mt-7 grid h-[238px] w-[238px] grid-cols-7 grid-rows-7 gap-1 rounded bg-white p-4">
          {Array.from({ length: 49 }).map((_, index) => (
            <div key={index} className={`${index % 3 === 0 || index % 7 === 2 ? 'bg-black' : 'bg-white'}`} />
          ))}
        </div>
        <div className="mt-5 rounded-full bg-white/15 px-5 py-2 text-[14px]">零钱优先支付</div>
      </div>
    </Page>
  );
}

function SettingsPage({ switches = false }: { switches?: boolean }) {
  return (
    <Page>
      <Header title={switches ? '朋友权限' : '更换相册封面'} />
      {switches ? (
        <Section>
          {['允许朋友查看朋友圈', '朋友圈更新提醒', '通过手机号找到我', '添加我时需要验证'].map((item, index) => (
            <div key={item} className="flex h-[60px] items-center justify-between border-b border-[#eee] bg-white px-4 text-[17px]">
              {item}
              <span className={`h-8 w-[52px] rounded-full p-1 ${index < 2 ? 'bg-[#07c160]' : 'bg-[#d9d9d9]'}`}>
                <span className={`block h-6 w-6 rounded-full bg-white ${index < 2 ? 'ml-6' : ''}`} />
              </span>
            </div>
          ))}
        </Section>
      ) : (
        <Section>
          <Row title="从手机相册选择" />
          <Row title="从视频号选择" />
          <Row title="拍一个" />
          <Row title="摄影师作品" subtitle="从 Kravanja 的作品中挑选图片" />
        </Section>
      )}
    </Page>
  );
}

function AlbumPage() {
  const { go } = useAppNavigate();
  return (
    <Page className="bg-white">
      <Header title="朋友圈相册" right={<span className="text-[#aaa]">状态</span>} />
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5">
        <div className="mb-5 flex justify-end text-[17px] text-[#596b95]">我的朋友圈 <ChevronRight /></div>
        <div className="grid grid-cols-[70px_1fr] gap-x-4">
          <div className="pt-3 text-[22px] font-semibold">本周</div>
          <button type="button" onClick={() => go('moments.photo.open')} className="grid grid-cols-3 gap-2">
            {Array.from({ length: 18 }).map((_, index) => (
              <div key={index} className="aspect-square rounded-[3px] bg-gradient-to-br from-[#e3d6c7] via-[#8aa3bd] to-[#2f4053]" />
            ))}
          </button>
          <div className="pt-6 text-[22px] font-semibold">本月</div>
          <div className="grid grid-cols-3 gap-2 pt-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="aspect-square rounded-[3px] bg-gradient-to-br from-[#d8edd8] via-[#c5a574] to-[#704044]" />
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
}

function ProfilePage({ media = false }: { media?: boolean }) {
  return (
    <Page>
      <Header title={media ? '个人相册' : '个人资料'} />
      {media ? (
        <div className="min-h-0 flex-1 overflow-y-auto bg-white p-4">
          <div className="mb-4 flex items-center">
            <Avatar label="如" color="#b97a6a" size={62} />
            <div className="ml-3 text-[19px] font-semibold">如瑜似瑾</div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 15 }).map((_, index) => <div key={index} className="aspect-square rounded bg-gradient-to-br from-[#f2d0d9] via-[#9fb8dd] to-[#345]" />)}
          </div>
        </div>
      ) : (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <Section>
            <Row title="头像" right={<Avatar label="如" color="#b97a6a" size={44} />} />
            <Row title="名字" right="如瑜似瑾" />
            <Row title="性别" right="女" />
            <Row title="地区" right="江苏 无锡" />
            <Row title="手机号" right="180******52" />
            <Row title="微信号" right="zyy18061909152" />
            <Row title="我的二维码" right={<QrCode size={22} />} />
            <Row title="拍一拍" />
            <Row title="签名" right="Too blind to see the Messiah." />
          </Section>
          <Section>
            <Row title="来电铃声" />
            <Row title="我的地址" />
            <Row title="我的发票抬头" />
            <Row title="微信豆" />
          </Section>
        </div>
      )}
    </Page>
  );
}

function NewFriendsList({ detail = false }: { detail?: boolean }) {
  const { go } = useAppNavigate();
  if (detail) {
    return (
      <Page>
        <Header title="新的朋友" right={<span className="text-[17px]">添加朋友</span>} />
        <SearchBar placeholder="账号/手机号" />
        <div className="flex h-[92px] flex-col items-center justify-center bg-white text-[#999]">
          <UserPlus className="mb-1 text-[#49a942]" />
          添加手机联系人
        </div>
        <div className="px-4 py-3 text-[16px] text-[#777]">近三天</div>
        {friends.map((name, index) => (
          <Row key={name} title={name} subtitle={index < 2 ? '我：我是群聊“画PPT充饥”的...' : `我是${name}`} icon={<Avatar label={name} color={['#b7a07a', '#7d4f41', '#7fa074'][index % 3]} />} right="已添加" />
        ))}
      </Page>
    );
  }
  return (
    <Page>
      <Header title="新的朋友" right={<span className="text-[17px]">添加朋友</span>} />
      <SearchBar placeholder="账号/手机号" />
      <Section>
        <Row title="新的朋友" icon={<IconTile color="#fa9f29"><UserPlus /></IconTile>} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8579' })} />
        <Row title="添加朋友" icon={<IconTile color="#07c160"><Plus /></IconTile>} trigger="snapshot.open" onPress={() => go('snapshot.open', { shotId: 'img8569' })} />
      </Section>
    </Page>
  );
}

function RemindListPage() {
  return (
    <Page>
      <Header title="提醒谁看" />
      <SearchBar />
      <div className="min-h-0 flex-1 overflow-y-auto bg-white">
        <div className="bg-[#f7f7f7] px-4 py-2 text-[#777]">A</div>
        {remindNames.map((name, index) => (
          <div key={name} className="flex h-[72px] items-center bg-white px-4">
            <span className="mr-4 h-7 w-7 rounded-full border-2 border-[#c7c7c7]" />
            <Avatar label={name} color={['#a6c8b0', '#e3c0d3', '#3e6c65'][index % 3]} />
            <span className="ml-3 text-[19px]">{name}</span>
          </div>
        ))}
      </div>
      <div className="flex h-[74px] justify-end bg-white px-5 py-3">
        <button type="button" className="h-11 rounded bg-[#07c160] px-7 text-[18px] text-white">完成</button>
      </div>
    </Page>
  );
}

function FavoritesPage() {
  return (
    <Page>
      <Header title="收藏" right={<Search size={24} />} />
      <div className="min-h-0 flex-1 overflow-y-auto bg-white">
        {favorites.map((item, index) => (
          <Row key={item} title={item} subtitle={index % 2 === 0 ? '今天 09:38' : '昨天'} icon={<IconTile color={['#f2994a', '#2f80ed', '#07c160'][index % 3]}><Star size={20} /></IconTile>} />
        ))}
      </div>
    </Page>
  );
}

function OverlayPage({ type }: { type: 'dark' | 'sheet' | 'dialog' | 'dialogAlt' | 'imageSheet' }) {
  const base =
    type === 'dark' ? <ChatListPage /> :
    type === 'imageSheet' ? <MomentPhotoPage /> :
    <MomentsPage />;
  return (
    <div className="relative h-full w-full">
      {base}
      <div className="absolute inset-0 z-40 bg-black/45" />
      {type === 'dialog' || type === 'dialogAlt' ? (
        <div className="absolute left-8 right-8 top-[38%] z-50 overflow-hidden rounded-[12px] bg-white text-center">
          <div className="px-6 py-6 text-[17px]">{type === 'dialog' ? '确定不让她看这条朋友圈？' : '是否删除这条内容？'}</div>
          <div className="grid grid-cols-2 border-t border-[#eee] text-[17px]">
            <button type="button" className="h-12 border-r border-[#eee]">取消</button>
            <button type="button" className="h-12 text-[#07c160]">确定</button>
          </div>
        </div>
      ) : (
        <div className="absolute bottom-0 left-0 right-0 z-50 rounded-t-[12px] bg-[#f5f5f5] pb-6">
          {['发送给朋友', '收藏', '保存图片', '投诉'].map(item => <button key={item} type="button" className="h-[56px] w-full border-b border-[#e5e5e5] bg-white text-[17px]">{item}</button>)}
          <button type="button" className="mt-2 h-[56px] w-full bg-white text-[17px]">取消</button>
        </div>
      )}
    </div>
  );
}

function SnapshotReplicaPage() {
  const { go } = useAppNavigate();
  const { shotId = 'img8566' } = useParams();
  const meta = getWechatV3SnapshotMeta(shotId);
  const previous = getWechatV3AdjacentSnapshot(shotId, -1);
  const next = getWechatV3AdjacentSnapshot(shotId, 1);

  return (
    <div className="relative h-full w-full">
      <Replica kind={meta.kind} />
      <div className="pointer-events-none absolute left-0 right-0 top-10 z-50 flex justify-between px-2 py-2">
        <WxButton trigger="snapshot.open" params={{ shotId: previous }} onPress={() => go('snapshot.open', { shotId: previous }, { mode: 'replace' })} className="pointer-events-auto h-9 w-9 rounded-full bg-black/10 text-transparent">
          上一张
        </WxButton>
        <WxButton trigger="snapshot.open" params={{ shotId: next }} onPress={() => go('snapshot.open', { shotId: next }, { mode: 'replace' })} className="pointer-events-auto h-9 w-9 rounded-full bg-black/10 text-transparent">
          下一张
        </WxButton>
      </div>
    </div>
  );
}

function Replica({ kind }: { kind: string }) {
  switch (kind) {
    case 'chatListMenu': return <ChatListPage forceMenu />;
    case 'searchList': return <ContactsPage official={false} />;
    case 'addFriendQr': return <NewFriendsList />;
    case 'payCode': return <PayCodePage />;
    case 'darkOverlay': return <OverlayPage type="dark" />;
    case 'chatDetail': return <ChatDetailPage />;
    case 'chatMore': return <ChatDetailWithPanel panel="more" />;
    case 'chatEmoji': return <ChatDetailWithPanel panel="emoji" />;
    case 'chatKeyboard': return <ChatDetailWithPanel panel="keyboard" />;
    case 'profileMedia': return <ProfilePage media />;
    case 'settingsSwitch': return <SettingsPage switches />;
    case 'newFriendsEntry': return <NewFriendsList />;
    case 'newFriendsList': return <NewFriendsList detail />;
    case 'chatListAlt': return <ChatListPage alt />;
    case 'groupList': return <GroupListPage />;
    case 'officialAccounts': return <ContactsPage />;
    case 'discover': return <DiscoverPage />;
    case 'momentsFeed': return <MomentsPage />;
    case 'momentsFeedAlt': return <MomentsPage variant />;
    case 'momentsOverlay': return <MomentsPage overlay />;
    case 'imageViewer': return <MomentPhotoPage />;
    case 'composeMoment': return <ComposeMomentPage />;
    case 'newFriendDetail': return <NewFriendsList detail />;
    case 'remindList': return <RemindListPage />;
    case 'actionSheet': return <OverlayPage type="sheet" />;
    case 'dialog': return <OverlayPage type="dialog" />;
    case 'dialogAlt': return <OverlayPage type="dialogAlt" />;
    case 'momentsPhoto': return <MomentPhotoPage />;
    case 'coverSettings': return <SettingsPage />;
    case 'services': return <ServicesPage />;
    case 'imageActionSheet': return <OverlayPage type="imageSheet" />;
    case 'profile': return <ProfilePage />;
    case 'favorites': return <FavoritesPage />;
    case 'album': return <AlbumPage />;
    case 'momentDetail': return <MomentDetailPage />;
    case 'keyboard': return <ChatDetailWithPanel panel="keyboard" />;
    default: return <ChatListPage />;
  }
}

function ChatDetailWithPanel({ panel }: { panel: string }) {
  const { go } = useAppNavigate();
  return (
    <Page>
      <Header title="一支部2025(74)" right={<WxButton trigger="snapshot.open" params={{ shotId: 'img8576' }} onPress={() => go('snapshot.open', { shotId: 'img8576' })} className="grid h-10 w-10 place-items-center"><Ellipsis size={26} /></WxButton>} />
      <div className="min-h-0 flex-1 overflow-y-auto bg-[#ededed] py-3">
        <Bubble side="left">这个状态要复刻底部面板。</Bubble>
        <Bubble side="right">我用 DOM 面板画出来，不用截图底图。</Bubble>
      </div>
      <ChatInput panel={panel} />
    </Page>
  );
}

function GroupListPage() {
  return (
    <Page>
      <Header title="群聊" />
      <SearchBar />
      <div className="min-h-0 flex-1 overflow-y-auto bg-white">
        {groups.map((name, index) => (
          <Row key={name} title={name} icon={<Avatar label={name} color={['#8db5d4', '#d48484', '#96c180'][index % 3]} />} />
        ))}
        <div className="py-4 text-center text-[18px] text-[#888]">9个群聊</div>
      </div>
    </Page>
  );
}

function MomentDetailPage() {
  return (
    <Page className="bg-white">
      <Header title="详情" />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <MomentCard />
        <div className="px-4 py-3 text-[16px] font-semibold">评论</div>
        {['很适合做会前 demo', '这个图可以放汇报里', '路径也要讲清楚'].map(item => (
          <div key={item} className="border-b border-[#eee] px-4 py-3 text-[15px]">
            <span className="font-semibold text-[#596b95]">朋友：</span>{item}
          </div>
        ))}
      </div>
    </Page>
  );
}

function WechatV3Inner() {
  const location = useLocation();
  const { back } = useAppNavigate();

  useAppNavigationHandler(manifest.id, {
    onBack: () => {
      if (location.pathname === '/' && !location.search) return false;
      back();
      return true;
    },
  });

  return (
    <Routes>
      <Route path="/" element={<ChatListPage />} />
      <Route path="/contacts" element={<ContactsPage />} />
      <Route path="/discover" element={<DiscoverPage />} />
      <Route path="/me" element={<MePage />} />
      <Route path="/chat/:chatId" element={<ChatDetailPage />} />
      <Route path="/moments" element={<MomentsPage />} />
      <Route path="/moments/photo" element={<MomentPhotoPage />} />
      <Route path="/moments/compose" element={<ComposeMomentPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/pay/code" element={<PayCodePage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/album" element={<AlbumPage />} />
      <Route path="/snapshot/:shotId" element={<SnapshotReplicaPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function WechatV3App() {
  return (
    <MemoryRouter>
      <WechatV3Inner />
    </MemoryRouter>
  );
}
