// Values that start with these characters can run as formulas in Excel or Google Sheets.
const cell = (value) => {
  let s = value == null ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export const toCsv = (headings, rows) => `\uFEFF${[headings, ...rows].map((r) => `${r.map(cell).join(',')}\r\n`).join('')}`;
