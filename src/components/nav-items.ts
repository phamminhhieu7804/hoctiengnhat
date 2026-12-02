import { BarChart3, BookOpen, CalendarDays, Dumbbell, StickyNote } from 'lucide-react';
import type { AppTab } from '../types/navigation';

export const NAV_ITEMS: ReadonlyArray<{
  readonly id: AppTab;
  readonly label: string;
  readonly icon: typeof CalendarDays;
}> = [
  { id: 'today', label: 'Hôm nay', icon: CalendarDays },
  { id: 'roadmap', label: 'Lộ trình', icon: BookOpen },
  { id: 'practice', label: 'Luyện tập', icon: Dumbbell },
  { id: 'notes', label: 'Ghi chép', icon: StickyNote },
  { id: 'insights', label: 'Tiến độ', icon: BarChart3 }
];
