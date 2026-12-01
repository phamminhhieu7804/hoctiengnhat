import { BookOpen, Languages, PenTool, Settings } from 'lucide-react';

export type MainTab = 'learn' | 'kanji' | 'translate' | 'stats';

interface BottomNavProps {
  readonly activeTab: MainTab;
  readonly dueCount: number;
  readonly onSelect: (tab: MainTab) => void;
}

const TABS: readonly { id: MainTab; label: string; Icon: typeof BookOpen }[] = [
  { id: 'learn', label: 'Học bài', Icon: BookOpen },
  { id: 'kanji', label: 'Chữ Hán', Icon: PenTool },
  { id: 'translate', label: 'Luyện dịch', Icon: Languages },
  { id: 'stats', label: 'Tiến độ', Icon: Settings }
];

/**
 * Mobile bottom navigation bar with 44px+ accessible touch targets.
 */
export function BottomNav({ activeTab, dueCount, onSelect }: BottomNavProps) {
  return (
    <nav
      aria-label="Điều hướng chính"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--color-border-default)] bg-[var(--color-bg-surface)]/95 backdrop-blur pb-safe"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 px-2 pt-1.5">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[11px] font-semibold transition-colors ${
                isActive
                  ? 'text-[var(--color-brand-primary)]'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 1.9} />
              <span>{label}</span>
              {id === 'learn' && dueCount > 0 && (
                <span className="font-mono-num absolute right-3 top-1 rounded-full bg-[var(--color-danger)] px-1.5 py-0.5 text-[10px] leading-none text-[var(--color-text-on-primary)]">
                  {dueCount > 99 ? '99+' : dueCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
