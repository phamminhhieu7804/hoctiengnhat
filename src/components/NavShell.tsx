import type { ReactNode } from 'react';
import { Flame, PenSquare } from 'lucide-react';
import type { AppTab } from '../types/navigation';
import { BottomNav } from './BottomNav';
import { NAV_ITEMS, type NavItemDef } from './nav-items';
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
  readonly focusMode?: boolean;
  readonly onOpenQuickNote: () => void;
  readonly children: ReactNode;
}

function SidebarItem({
  item,
  active,
  badge,
  onSelect
}: {
  item: NavItemDef;
  active: boolean;
  badge: number;
  onSelect: () => void;
}) {
  const Icon = item.icon;
  const cls = active
    ? 'bg-[var(--ux-accent-soft)] text-[var(--ux-accent)] font-bold'
    : 'text-[var(--ux-ink-2)] hover:bg-[var(--ux-surface-2)] font-semibold';
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex min-h-10 w-full items-center justify-between rounded-xl px-3 py-2 text-[13px] transition-colors ${cls}`}
    >
      <span className="flex items-center gap-2.5">
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
        {item.label}
      </span>
      {badge > 0 && (
        <span className="tabular-nums rounded-full bg-[var(--ux-accent)] px-2 py-0.5 text-[10px] font-bold text-[var(--ux-accent-ink)]">
          {badge}
        </span>
      )}
    </button>
  );
}

function SidebarNavList({
  activeTab,
  dueCount,
  mistakeCount,
  onChangeTab
}: Pick<NavShellProps, 'activeTab' | 'dueCount' | 'mistakeCount' | 'onChangeTab'>) {
  const groups: ReadonlyArray<{ id: 'learn' | 'track'; label: string }> = [
    { id: 'learn', label: 'Học tập' },
    { id: 'track', label: 'Theo dõi' }
  ];
  return (
    <nav className="space-y-4" aria-label="Menu Desktop">
      {groups.map((g) => (
        <div key={g.id} className="space-y-1">
          <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-[var(--ux-ink-3)]">
            {g.label}
          </p>
          {NAV_ITEMS.filter((i) => i.group === g.id).map((item) => (
            <SidebarItem
              key={item.id}
              item={item}
              active={activeTab === item.id}
              badge={item.id === 'practice' ? dueCount : item.id === 'notes' ? mistakeCount : 0}
              onSelect={() => onChangeTab(item.id)}
            />
          ))}
        </div>
      ))}
    </nav>
  );
}

function DesktopSidebar(props: Omit<NavShellProps, 'children' | 'currentStreak' | 'focusMode'>) {
  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col justify-between border-r border-[var(--ux-line)] bg-[var(--ux-surface)]/90 p-4 backdrop-blur-xl md:flex">
      <div className="space-y-5">
        <div className="px-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--ux-accent)]">
            Minna no Nihongo N5
          </p>
          <h1 className="mt-0.5 text-lg font-extrabold tracking-tight">Minna N5 Studio</h1>
          <p className="tabular-nums mt-0.5 text-xs text-[var(--ux-ink-2)]">
            {props.completedLessonsCount}/25 bài hoàn thành
          </p>
        </div>
        <SidebarNavList
          activeTab={props.activeTab}
          dueCount={props.dueCount}
          mistakeCount={props.mistakeCount}
          onChangeTab={props.onChangeTab}
        />
      </div>
      <div className="space-y-2.5 rounded-2xl bg-[var(--ux-surface-2)] p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[var(--ux-ink-2)]">Sáng / tối</span>
          <SkyThemeToggle isDark={props.isDark} onToggle={props.onToggleTheme} size="sm" />
        </div>
        <button
          type="button"
          onClick={props.onOpenQuickNote}
          className="flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full bg-[var(--ux-accent)] px-3 text-xs font-bold text-[var(--ux-accent-ink)]"
        >
          <PenSquare className="h-3.5 w-3.5" aria-hidden="true" /> Ghi chú nhanh
        </button>
      </div>
    </aside>
  );
}

function TopBar({
  currentStreak,
  isDark,
  onToggleTheme,
  onOpenQuickNote,
  focusMode
}: Pick<
  NavShellProps,
  'currentStreak' | 'isDark' | 'onToggleTheme' | 'onOpenQuickNote' | 'focusMode'
>) {
  return (
    <header
      className={`sticky top-0 z-20 items-center justify-between border-b border-[var(--ux-line)] bg-[var(--ux-page)]/88 px-3.5 py-2.5 backdrop-blur-xl md:px-7 ${
        focusMode ? 'hidden md:flex' : 'flex'
      }`}
    >
      <div className="flex min-w-0 items-center gap-2 md:hidden">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--ux-accent-soft)] text-[11px] font-extrabold text-[var(--ux-accent)]">
          N5
        </span>
        <span className="truncate whitespace-nowrap text-sm font-extrabold">Minna N5</span>
      </div>
      <div className="hidden text-xs font-semibold text-[var(--ux-ink-2)] md:block">
        Minna no Nihongo N5 · 25 bài · Học offline PWA
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <div className="flex items-center gap-1 rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2.5 py-1 text-xs font-bold whitespace-nowrap">
          <Flame className="h-3.5 w-3.5 shrink-0 text-[var(--ux-warn)]" aria-hidden="true" />
          <span className="font-mono-num">{currentStreak} ngày</span>
        </div>
        <button
          type="button"
          onClick={onOpenQuickNote}
          aria-label="Mở ghi chú nhanh"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface)] md:hidden"
        >
          <PenSquare className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <div className="md:hidden">
          <SkyThemeToggle isDark={isDark} onToggle={onToggleTheme} size="xs" />
        </div>
      </div>
    </header>
  );
}

/**
 * Responsive application shell with macOS Sequoia sidebar on desktop and floating Liquid Glass bottom nav on mobile.
 */
export function NavShell(props: NavShellProps) {
  const mainPad = props.focusMode
    ? 'px-3.5 pb-6 pt-3.5 md:px-8 md:pb-10 md:pt-5'
    : 'px-3.5 pb-28 pt-4 md:px-8 md:pb-10 md:pt-5';
  return (
    <div className="min-h-[100dvh] bg-[var(--ux-page)] text-[var(--ux-ink)]">
      <div className="mx-auto flex max-w-6xl">
        <DesktopSidebar {...props} />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar {...props} />
          <main className={`flex-1 ${mainPad}`}>{props.children}</main>
        </div>
      </div>
      {!props.focusMode && (
        <BottomNav
          activeTab={props.activeTab}
          onChange={props.onChangeTab}
          dueCount={props.dueCount}
        />
      )}
    </div>
  );
}
