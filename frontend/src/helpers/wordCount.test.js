import { describe, it, expect } from 'vitest'
import wordCount from './wordCount'

describe('wordCount', () => {
  it('should return 0 for empty string', () => {
    const result = wordCount('')
    expect(result.words).toBe(0)
    expect(result.readingTime).toBe(0)
  })

  it('should return 0 for null/undefined', () => {
    expect(wordCount(null).words).toBe(0)
    expect(wordCount(undefined).words).toBe(0)
  })

  it('should count English words correctly', () => {
    const text = 'Hello world this is a test'
    const result = wordCount(text)
    expect(result.words).toBe(6)
  })

  it('should count Chinese characters correctly', () => {
    const text = '这是一个测试文章'
    const result = wordCount(text)
    expect(result.words).toBe(8)
  })

  it('should count mixed Chinese and English correctly', () => {
    const text = 'Hello 世界 world 测试'
    const result = wordCount(text)
    expect(result.words).toBe(6)  // 2 English + 4 Chinese
  })

  it('should strip Markdown syntax', () => {
    const text = '# Title\n\n**Bold** text with [link](http://example.com)\n\n- List item'
    const result = wordCount(text)
    expect(result.words).toBe(7)  // Title, Bold, text, with, link, List, item
  })

  it('should calculate reading time correctly', () => {
    // 200 English words = 1 minute
    const englishText = 'word '.repeat(200)
    expect(wordCount(englishText).readingTime).toBe(1)

    // 400 Chinese chars = 1 minute
    const chineseText = '字'.repeat(400)
    expect(wordCount(chineseText).readingTime).toBe(1)
  })

  it('should return at least 1 minute reading time for non-empty text', () => {
    const result = wordCount('Short')
    expect(result.readingTime).toBe(1)
  })
})
