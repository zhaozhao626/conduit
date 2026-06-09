import { describe, test, expect } from 'vitest';
import { relativeTime } from './relativeTime';

describe('relativeTime', () => {
  const base = new Date('2026-06-09T12:00:00Z');

  test('returns null for null/undefined/empty input', () => {
    expect(relativeTime(null, base)).toBeNull();
    expect(relativeTime(undefined, base)).toBeNull();
    expect(relativeTime('', base)).toBeNull();
  });

  test('returns null for invalid date string', () => {
    expect(relativeTime('not-a-date', base)).toBeNull();
  });

  test('returns null when diff < 60 seconds', () => {
    expect(relativeTime('2026-06-09T11:59:30Z', base)).toBeNull();
  });

  test('returns minutes ago', () => {
    expect(relativeTime('2026-06-09T11:55:00Z', base)).toBe('5 分钟前');
  });

  test('returns hours ago', () => {
    expect(relativeTime('2026-06-09T09:00:00Z', base)).toBe('3 小时前');
  });

  test('returns days ago', () => {
    expect(relativeTime('2026-06-07T12:00:00Z', base)).toBe('2 天前');
  });

  test('returns null when date is in the future', () => {
    expect(relativeTime('2026-06-10T12:00:00Z', base)).toBeNull();
  });

  test('returns non-null when date differs from base by > 60s (AC-2: component must compare updatedAt vs createdAt)', () => {
    // This verifies that relativeTime alone does NOT hide based on two dates being close.
    // ArticleMeta adds the updatedAt vs createdAt > 60s check via editedAfterCreation.
    // When updatedAt and createdAt differ by < 60s, the component hides the "最后编辑于" line.
    const created = '2026-06-04T12:00:00Z';
    const updated = '2026-06-04T12:00:01Z'; // 1 second after creation
    // relativeTime(updated, now) returns "4 天前" — NOT null
    // The null check for AC-2 must happen in the component
    expect(relativeTime(updated, new Date('2026-06-09T12:00:00Z'))).not.toBeNull();
  });
});
