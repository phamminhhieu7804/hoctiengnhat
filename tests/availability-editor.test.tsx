import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AvailabilityEditor } from '../src/features/planner/AvailabilityEditor';
import { createInitialDatabaseState } from '../src/storage/defaults';
import { withWeeklyRule } from '../src/storage/workspace-updaters';

describe('AvailabilityEditor Hour/Minute Unit & Zero-Lock Fix', () => {
  it('keeps weekday checked when targetMinutes reaches 0, disabling only on checkbox uncheck', () => {
    const db = createInitialDatabaseState();
    const zeroed = withWeeklyRule(db, 1, true, 0, '20:00');
    expect(zeroed.scheduleConfig.weeklyRules[1].enabled).toBe(true);
    expect(zeroed.scheduleConfig.weeklyRules[1].targetMinutes).toBe(0);

    const unchecked = withWeeklyRule(zeroed, 1, false, 0, '20:00');
    expect(unchecked.scheduleConfig.weeklyRules[1].enabled).toBe(false);
  });

  it('switches between minutes and hours and converts input to minutes cleanly', () => {
    const db = createInitialDatabaseState();
    const onUpdateWeeklyRule = vi.fn();
    render(
      <AvailabilityEditor
        config={db.scheduleConfig}
        selectedDateKey="2026-12-07"
        onUpdateWeeklyRule={onUpdateWeeklyRule}
        onSetDateOverride={vi.fn()}
        onToggleIntroLesson={vi.fn()}
      />
    );

    const inputMon = screen.getByLabelText('Thời lượng học Thứ 2');
    fireEvent.change(inputMon, { target: { value: '0' } });
    expect(onUpdateWeeklyRule).toHaveBeenCalledWith(1, true, 0, '20:00');

    const unitSelect = screen.getByLabelText('Đơn vị thời gian Thứ 2');
    fireEvent.change(unitSelect, { target: { value: 'hours' } });
    fireEvent.change(inputMon, { target: { value: '1.5' } });
    expect(onUpdateWeeklyRule).toHaveBeenLastCalledWith(1, true, 90, '20:00');
  });
});
