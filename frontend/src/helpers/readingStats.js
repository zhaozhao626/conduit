export default function calculateReadingStats(markdownText) {
  if (!markdownText) {
    return { wordCount: 0, readingTime: 0 };
  }

  let text = markdownText;

  // Strip fenced code blocks
  text = text.replace(/```[\s\S]*?```/g, "");
  // Strip inline code
  text = text.replace(/`[^`]*`/g, "");
  // Strip images ![alt](url)
  text = text.replace(/!\[[^\]]*\]\([^)]*\)/g, "");
  // Strip link URLs [text](url) → keep text only
  text = text.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  // Strip headings #
  text = text.replace(/^#{1,6}\s+/gm, "");
  // Strip bold/italic * and _
  text = text.replace(/\*{1,3}([^*]+)\*{1,3}/g, "$1");
  text = text.replace(/_{1,3}([^_]+)_{1,3}/g, "$1");
  // Strip strikethrough ~~
  text = text.replace(/~~([^~]+)~~/g, "$1");
  // Strip blockquotes >
  text = text.replace(/^>\s*/gm, "");
  // Strip horizontal rules ---/***
  text = text.replace(/^[-*_]{3,}\s*$/gm, "");
  // Strip list markers
  text = text.replace(/^[\s]*[-*+]\s+/gm, "");
  text = text.replace(/^[\s]*\d+\.\s+/gm, "");
  // Strip HTML tags
  text = text.replace(/<[^>]*>/g, "");

  // Count Chinese characters
  const chineseMatches = text.match(/[\u4e00-\u9fff]/g);
  const chineseCount = chineseMatches ? chineseMatches.length : 0;

  // Remove Chinese chars, count English words
  const withoutChinese = text.replace(/[\u4e00-\u9fff]/g, "");
  const englishWords = withoutChinese.split(/\s+/).filter(Boolean);
  const englishCount = englishWords.length;

  const wordCount = chineseCount + englishCount;
  const readingTime = Math.max(1, Math.ceil(wordCount / 400));

  return { wordCount, readingTime };
}
