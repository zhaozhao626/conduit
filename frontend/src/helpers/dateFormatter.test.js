import { it, expect, describe } from 'vitest'
import dateFormatter, { isEdited } from "./dateFormatter";

it("should format an ISO string", () => {
  const ISOString = "2020-01-01T12:11:08.212Z";

  expect(dateFormatter(ISOString)).toBe("January 1, 2020");
});

describe('isEdited', () => {
  it('should return false for same timestamps', () => {
    const time = '2024-01-01T12:00:00.000Z'
    expect(isEdited(time, time)).toBe(false)
  })

  it('should return true when difference > 3 seconds', () => {
    const created = '2024-01-01T12:00:00.000Z'
    const updated = '2024-01-01T12:00:04.000Z'
    expect(isEdited(created, updated)).toBe(true)
  })

  it('should return false when difference <= 3 seconds', () => {
    const created = '2024-01-01T12:00:00.000Z'
    const updated = '2024-01-01T12:00:02.000Z'
    expect(isEdited(created, updated)).toBe(false)
  })

  it('should return false for null/undefined', () => {
    expect(isEdited(null, '2024-01-01T12:00:00.000Z')).toBe(false)
    expect(isEdited('2024-01-01T12:00:00.000Z', undefined)).toBe(false)
  })
})
