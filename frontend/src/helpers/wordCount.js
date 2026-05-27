/**
 * 统计文本字数和估算阅读时间
 * @param {string} text - 原始 Markdown 文本
 * @returns {{ characters: number, words: number, readingTime: number }}
 */
export default function wordCount(text) {
  if (!text || typeof text !== 'string') {
    return { characters: 0, words: 0, readingTime: 0 };
  }

  // 剥离 Markdown 语法标记
  const cleanText = text
    .replace(/#{1,6}\s/g, '')      // 标题
    .replace(/\*\*|__/g, '')        // 粗体
    .replace(/\*|_/g, '')           // 斜体
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')  // 链接，保留文字
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '')    // 图片
    .replace(/`{1,3}[^`]*`{1,3}/g, '')         // 代码
    .replace(/~~([^~]+)~~/g, '$1')             // 删除线
    .replace(/[-*+]\s/g, '')                   // 列表标记
    .replace(/\d+\.\s/g, '')                   // 有序列表
    .replace(/>\s/g, '')                       // 引用
    .replace(/---|\*\*\*/g, '')                // 分隔线

  // 统计中文字符
  const chineseChars = cleanText.match(/[\u4e00-\u9fff]/g) || []
  const chineseCount = chineseChars.length

  // 统计英文单词（去除中文后的非空白序列）
  const englishText = cleanText.replace(/[\u4e00-\u9fff]/g, '')
  const englishWords = englishText.split(/\s+/).filter(w => w.length > 0)
  const englishCount = englishWords.length

  // 总字数：中文字符数 + 英文单词数
  const totalWords = chineseCount + englishCount

  // 阅读时间：中文400字/分钟，英文200词/分钟
  const chineseReadingTime = chineseCount / 400
  const englishReadingTime = englishCount / 200
  const readingTime = Math.ceil(chineseReadingTime + englishReadingTime)

  return {
    characters: cleanText.length,
    words: totalWords,
    readingTime: readingTime || 1  // 至少1分钟
  }
}
