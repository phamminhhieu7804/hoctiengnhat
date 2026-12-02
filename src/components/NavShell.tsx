import type { ReactNode } from 'react';
import { Flame, PenSquare } from 'lucide-react';
import type { AppTab } from '../types/navigation';
import { BottomNav } from './BottomNav';
import { NAV_ITEMS } from './nav-items';
import { SkyThemeToggle } from './SkyThemeToggle';

interface NavShellProps {
  readonly activeTab: AppTab;
  readonly onChangeTab: (tab: AppTab) => void;
  readonly isDark: boolean;
  readonly onToggleTheme: () => void;
  readonly currentStreak: number;
  readonly completedLessonsCount: number;
  readonly dueCount: number;
  readonly mistakeCount: number;
  readonly onOpenQuickNote: () => void;
  readonly children: ReactNode;
}

function SidebarNavList({
  activeTab,
  dueCount,
  mistakeCount,
  onChangeTab
}: Pick<NavShellProps, 'activeTab' | 'dueCount' | 'mistakeCount' | 'onChangeTab'>) {
  return (
    <nav className="space-y-1.5" aria-label="Menu Desktop">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = activeTab === item.id;
        const badge = item.id === 'practice' ? dueCount : item.id === 'notes' ? mistakeCount : 0;
        const cls = active
          ? 'bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'
          : 'text-[var(--ux-ink-2)] hover:bg-[var(--ux-surface-2)]';
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChangeTab(item.id)}
            className={`flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-semibold ${cls}`}
          >
            <span className="flex items-center gap-3">
              <Icon className="h-4 w-4" />
              {item.label}
            </span>
            {badge > 0 && (
              <span className="rounded-full bg-[var(--ux-accent)] px-2 py-0.5 text-[11px] font-bold text-[var(--ux-accent-ink)]">
                {badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}

function DesktopSidebar(props: Omit<NavShellProps, 'children' | 'currentStreak'>) {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-[var(--ux-line)] bg-[var(--ux-surface)] p-5 md:flex">
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--ux-accent)]">
            Minna no Nihongo N5
          </p>
          <h1 className="mt-1 text-xl font-extrabold tracking-tight">N5 Studio • 25 Bài</h1>
          <p className="mt-0.5 text-xs text-[var(--ux-ink-2)]">
            Đã xong {props.completedLessonsCount}/25 bài
          </p>
        </div>
        <SidebarNavList
          activeTab={props.activeTab}
          dueCount={props.dueCount}
          mistakeCount={props.mistakeCount}
          onChangeTab={props.onChangeTab}
        />
      </div>
      <div className="space-y-3 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[var(--ux-ink-2)]">Sáng / tối</span>
          <SkyThemeToggle isDark={props.isDark} onToggle={props.onToggleTheme} size="sm" />
        </div>
        <button
          type="button"
          onClick={props.onOpenQuickNote}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--ux-accent)] px-3 py-2 text-xs font-bold text-[var(--ux-accent-ink)]"
        >
          <PenSquare className="h-3.5 w-3.5" /> Ghi chú nhanh
        </button>
      </div>
    </aside>
  );
}

function TopBar({
  currentStreak,
  isDark,
  onToggleTheme,
  onOpenQuickNote
}: Pick<NavShellProps, 'currentStreak' | 'isDark' | 'onToggleTheme' | 'onOpenQuickNote'>) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--ux-line)] bg-[var(--ux-page)]/90 px-4 py-3 backdrop-blur-md md:px-7">
      <div className="flex items-center gap-2.5 md:hidden">
        <span className="rounded-xl bg-[var(--ux-accent-soft)] px-2.5 py-1 text-xs font-extrabold text-[var(--ux-accent)]">
          N5
        </span>
        <span className="text-sm font-bold">Minna 25 Bài</span>
      </div>
      <div className="hidden text-sm font-semibold text-[var(--ux-ink-2)] md:block">
        Lộ trình JLPT N5 khoa học • Local-First Offline PWA
      </div>
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-1.5 rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 py-1 text-xs font-bold">
          <Flame className="h-3.5 w-3.5 text-[var(--ux-warn)]" />
          <span className="font-mono-num">{currentStreak} ngày</span>
        </div>
        <button
          type="button"
          onClick={onOpenQuickNote}
          aria-label="Mở ghi chú nhanh"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] md:hidden"
        >
          <PenSquare className="h-4 w-4" />
        </button>
        <div className="md:hidden">
          <SkyThemeToggle isDark={isDark} onToggle={onToggleTheme} size="sm" />
        </div>
      </div>
    </header>
  );
}

export function NavShell(props: NavShellProps) {
  return (
    <div className="min-h-screen bg-[var(--ux-page)] text-[var(--ux-ink)]">
      <div className="mx-auto flex max-w-6xl">
        <DesktopSidebar {...props} />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar {...props} />
          <main className="flex-1 px-4 pb-24 pt-5 md:px-8 md:pb-10">{props.children}</main>
        </div>
      </div>
      <BottomNav
        activeTab={props.activeTab}
        onChange={props.onChangeTab}
        dueCount={props.dueCount}
        mistakeCount={props.mistakeCount}
      />
    </div>
  );
}
