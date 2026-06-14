import { describe, it, expect } from 'vitest';
import relativeTime from './relativeTime';

describe('relativeTime', () => {
  const base = '2026-06-09T12:00:00Z';

  it('returns null for null input', () => {
    expect(relativeTime(null, base)).toBeNull();
  });

  it('returns null for undefined input', () => {
    expect(relativeTime(undefined, base)).toBeNull();
  });

  it('returns null for empty string', () => {
    expect(relativeTime('', base)).toBeNull();
  });

  it('returns null when diff < 60 seconds', () => {
    expect(relativeTime('2026-06-09T11:59:30Z', base)).toBeNull();
  });

  it('returns minutes ago', () => {
    expect(relativeTime('2026-06-09T11:55:00Z', base)).toBe('5 分钟前');
  });

  it('returns hours ago', () => {
    expect(relativeTime('2026-06-09T09:00:00Z', base)).toBe('3 小时前');
  });

  it('returns days ago', () => {
    expect(relativeTime('2026-06-02T12:00:00Z', base)).toBe('7 天前');
  });

  it('returns months ago', () => {
    expect(relativeTime('2026-04-09T12:00:00Z', base)).toBe('2 个月前');
  });
});
