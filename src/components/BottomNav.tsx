import type { AppTab } from '../types/navigation';
import { NAV_ITEMS } from './nav-items';

interface BottomNavProps {
  readonly activeTab: AppTab;
  readonly onChange: (tab: AppTab) => void;
  readonly dueCount: number;
  readonly mistakeCount: number;
}

export function BottomNav({ activeTab, onChange, dueCount, mistakeCount }: BottomNavProps) {
  return (
    <nav
      aria-label="Điều hướng chính"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--ux-line)] bg-[var(--ux-surface)]/95 backdrop-blur-md pb-safe md:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-6 px-1 py-1.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          const badge = item.id === 'practice' ? dueCount : item.id === 'notes' ? mistakeCount : 0;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition-colors ${
                active
                  ? 'bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'
                  : 'text-[var(--ux-ink-2)] hover:text-[var(--ux-ink)]'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
              {badge > 0 && (
                <span className="absolute right-2 top-1 rounded-full bg-[var(--ux-danger)] px-1 text-[9px] font-bold leading-tight text-white">
                  {badge > 99 ? '99+' : badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
