export function splitStepLabel(raw: string): {
  code: string | null;
  title: string;
} {
  const match = raw.match(/^(\d{2})\s*[·•\-–—]\s*(.+)$/);
  if (!match) return { code: null, title: raw };
  return { code: match[1], title: match[2].trim() };
}
