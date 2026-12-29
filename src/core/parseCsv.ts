/** Small CSV reader: handles quoted cells, doubled quotes, and comma, semicolon or tab delimiters. */
export function parseCsv(text: string): string[][] {
  const src = text.replace(/^\uFEFF/, "");
  const header = src.split(/\r?\n/, 1)[0].replace(/"[^"]*"/g, "");
  const delimiter = [",", ";", "\t"].sort((a, b) => header.split(b).length - header.split(a).length)[0];
  const rows: string[][] = [];
  let row: string[] = [], value = "", quoted = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c !== '"') value += c;
      else if (src[i + 1] === '"') { value += '"'; i++; }
      else quoted = false;
    } else if (c === '"' && value === "") quoted = true;
    else if (c === delimiter) { row.push(value); value = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      rows.push([...row, value]); row = []; value = "";
    } else value += c;
  }
  if (value !== "" || row.length) rows.push([...row, value]);
  return rows;
}

/** Picks the column headed like "CIN"; returns -1 if there is none. */
export const findCinColumn = (header: string[]) =>
  header.findIndex(h => /\bcin\b|corporate ident/i.test(h.replace(/_/g, " ")));
