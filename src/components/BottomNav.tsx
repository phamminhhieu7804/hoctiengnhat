import type { AppTab } from '../types/navigation';
import { MOBILE_NAV_ITEMS } from './nav-items';

interface BottomNavProps {
  readonly activeTab: AppTab;
  readonly onChange: (tab: AppTab) => void;
  readonly dueCount: number;
}

/**
 * Floating iOS 26 Liquid Glass tab bar with 5 well-spaced primary destinations.
 */
export function BottomNav({ activeTab, onChange, dueCount }: BottomNavProps) {
  return (
    <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-40 px-3 pb-safe md:hidden">
      <nav
        aria-label="Điều hướng chính"
        className="apple-glass-bar pointer-events-auto mx-auto grid max-w-[440px] grid-cols-5 gap-1 rounded-full p-1.5"
      >
        {MOBILE_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id || (item.id === 'insights' && activeTab === 'notes');
          const badge = item.id === 'practice' ? dueCount : 0;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-full px-1 text-[10px] font-semibold transition-colors ${
                active
                  ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
                  : 'text-[var(--ux-ink-2)] hover:text-[var(--ux-ink)]'
              }`}
            >
              <Icon className="h-[17px] w-[17px]" aria-hidden="true" />
              <span className="whitespace-nowrap">{item.shortLabel}</span>
              {badge > 0 && (
                <span className="tabular-nums absolute right-1.5 top-0.5 rounded-full bg-[var(--ux-danger)] px-1 text-[9px] font-bold leading-tight text-white">
                  {badge > 99 ? '99+' : badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
