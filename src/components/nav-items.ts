import { BarChart3, BookOpen, CalendarDays, Dumbbell, FileCheck2, StickyNote } from 'lucide-react';
import type { AppTab } from '../types/navigation';

export interface NavItemDef {
  readonly id: AppTab;
  readonly label: string;
  readonly shortLabel: string;
  readonly group: 'learn' | 'track';
  readonly icon: typeof CalendarDays;
}

export const NAV_ITEMS: readonly NavItemDef[] = [
  { id: 'today', label: 'Hôm nay', shortLabel: 'Hôm nay', group: 'learn', icon: CalendarDays },
  { id: 'roadmap', label: 'Lộ trình', shortLabel: 'Lộ trình', group: 'learn', icon: BookOpen },
  { id: 'practice', label: 'Luyện tập', shortLabel: 'Luyện tập', group: 'learn', icon: Dumbbell },
  { id: 'exams', label: 'Ôn thi N5', shortLabel: 'Ôn thi', group: 'learn', icon: FileCheck2 },
  { id: 'notes', label: 'Ghi chép', shortLabel: 'Ghi chép', group: 'track', icon: StickyNote },
  { id: 'insights', label: 'Tiến độ', shortLabel: 'Tiến độ', group: 'track', icon: BarChart3 }
];

export const MOBILE_NAV_ITEMS: readonly NavItemDef[] = NAV_ITEMS.filter((i) => i.id !== 'notes');
