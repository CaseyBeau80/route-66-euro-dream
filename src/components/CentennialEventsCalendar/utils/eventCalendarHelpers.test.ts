import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { getCountdownText, getSmartCountdownText } from './eventCalendarHelpers';

describe('event countdown label', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 26, 14, 0, 0));
  });
  afterEach(() => vi.useRealTimers());

  it('treats an event as current through its end date, inclusive', () => {
    expect(getCountdownText('2026-12-20', '2026-12-30')).toBe('Happening now');
    expect(getCountdownText('2026-12-20', '2026-12-26')).toBe('Happening now');
  });

  it('says "Past event" only once the end date has passed', () => {
    expect(getCountdownText('2026-12-20', '2026-12-25')).toBe('Past event');
    expect(getCountdownText('2026-12-20')).toBe('Past event');
  });

  it('uses the end date on detail pages, where no status is supplied', () => {
    expect(
      getSmartCountdownText({ dateStart: '2026-12-20', dateEnd: '2026-12-31', dateDisplay: 'Dec 20-31, 2026' })
    ).toBe('Happening now');
  });
});
