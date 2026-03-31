/**
 * Parses SRT content into a structured array of message objects.
 * @param {string} content 
 * @returns {Array} List of { id, start, end, text, senderId }
 */
export const parseSRT = (content) => {
  const lines = content.trim().split(/\r?\n\r?\n/);
  return lines.map((block) => {
    const parts = block.split(/\r?\n/);
    if (parts.length < 3) return null;

    const [index, timeRange, ...textLines] = parts;
    const [startStr, endStr] = timeRange.split(' --> ');
    
    return {
      id: index.trim(),
      startTime: parseTime(startStr),
      endTime: parseTime(endStr),
      text: textLines.join('\n').trim(),
      senderId: null // To be assigned later
    };
  }).filter(Boolean);
};

const parseTime = (timeStr) => {
  const [hms, ms] = timeStr.trim().split(',');
  const [h, m, s] = hms.split(':').map(Number);
  return (h * 3600 + m * 60 + s) * 1000 + Number(ms);
};
