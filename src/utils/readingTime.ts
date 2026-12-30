export interface ReadingStats {
  minutes: number;
  words: number;
  label: string;
}

/**
 * 估算中英文混排 Markdown 的阅读时间（中文 ~300 字/分钟，英文 ~200 词/分钟）。
 */
export function getReadingStats(rawMarkdown: string = ''): ReadingStats {
  const cleaned = rawMarkdown
    .replace(/^---[\s\S]*?---/, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_~\-|]/g, ' ');

  const cjkChars = (cleaned.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
  const latinWords = (
    cleaned
      .replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ')
      .match(/[A-Za-z0-9_]+/g) || []
  ).length;

  const totalUnits = cjkChars + latinWords;
  const minutes = Math.max(1, Math.ceil(cjkChars / 300 + latinWords / 200));

  return {
    minutes,
    words: totalUnits,
    label: `约 ${minutes} 分钟阅读`,
  };
}
