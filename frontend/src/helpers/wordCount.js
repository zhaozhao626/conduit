/**
 * Strip Markdown syntax from text.
 */
function stripMarkdown(text) {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/#{1,6}\s*/g, " ")
    .replace(/[*_~]{1,3}(.+?)[*_~]{1,3}/g, "$1")
    .replace(/>\s*/g, " ")
    .replace(/[-*+]\s+/g, " ")
    .replace(/\d+\.\s+/g, " ")
    .replace(/---+/g, " ")
    .replace(/\n+/g, " ")
    .trim();
}

/**
 * Count words in plain text. Chinese characters count individually,
 * English words are split by whitespace.
 */
function countChars(text) {
  const chineseChars = text.match(/[\u4e00-\u9fff]/g);
  const chineseCount = chineseChars ? chineseChars.length : 0;

  const withoutChinese = text.replace(/[\u4e00-\u9fff]/g, " ");
  const englishWords = withoutChinese
    .split(/\s+/)
    .filter((w) => w.length > 0);
  const englishCount = englishWords.length;

  return { chineseCount, englishCount, total: chineseCount + englishCount };
}

export default function wordCount(body) {
  if (!body) return { charCount: 0, readMinutes: 0 };

  const plain = stripMarkdown(body);
  if (!plain) return { charCount: 0, readMinutes: 0 };

  const { chineseCount, englishCount, total } = countChars(plain);

  // Chinese: 300 chars/min, English: 200 words/min
  const minutes =
    chineseCount / 300 + englishCount / 200;
  const readMinutes = Math.max(1, Math.round(minutes));

  return { charCount: total, readMinutes };
}
