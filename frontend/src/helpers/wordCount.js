/**
 * 计算文本字数，剥离markdown语法后计算
 * @param {string} text - 文本内容
 * @returns {number} 字数
 */
export default function wordCount(text) {
  if (!text) return 0;
  
  // 剥离markdown语法
  let cleanText = text
    // 移除标题标记
    .replace(/#{1,6}\s+/g, '')
    // 移除粗体和斜体标记
    .replace(/(\*{1,3}|_{1,3})(.*?)\1/g, '$2')
    // 移除链接，保留链接文本
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    // 移除图片，保留替代文本
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    // 移除行内代码
    .replace(/`([^`]+)`/g, '$1')
    // 移除代码块
    .replace(/```[\s\S]*?```/g, '')
    // 移除引用标记
    .replace(/^\s*>\s+/gm, '')
    // 移除列表标记
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    // 移除水平线
    .replace(/^[-*_]{3,}\s*$/gm, '')
    // 移除HTML标签
    .replace(/<[^>]+>/g, '')
    // 移除多余空白
    .replace(/\s+/g, ' ')
    .trim();
  
  if (!cleanText) return 0;
  
  // 计算中文字数
  const chineseChars = (cleanText.match(/[\u4e00-\u9fff]/g) || []).length;
  
  // 移除中文字符后计算英文单词数
  const englishText = cleanText.replace(/[\u4e00-\u9fff]/g, ' ');
  const englishWords = englishText.split(/\s+/).filter(word => word.length > 0).length;
  
  return chineseChars + englishWords;
}