import type { Result } from "./cin";

export const DETAILS = ["entity", "listing", "state", "year", "company type"];

/** Plain-language meaning of one result, in the order of DETAILS. */
export function details(r: Result): string[] {
  if (!r.valid) return ["", "", "", "", ""];
  if (!r.decoded) return ["LLP", ...Array(4).fill("Not in LLPIN")];
  const d = r.decoded;
  return ["Company", d.listing.meaning, d.state.meaning ?? `Unknown (${d.state.raw})`,
    d.year.raw, d.companyType.meaning ?? `Unknown (${d.companyType.raw})`];
}

export const status = (r: Result) => (r.valid ? "Valid" : "Invalid");

export const reason = (r: Result) =>
  [...r.errors.map(e => e.message), ...r.warnings.map(w => `Warning: ${w.message}`)].join("; ");

/** Quotes a cell, and stops spreadsheets from running it as a formula. */
export function cell(value: string) {
  const safe = /^\s*[=+\-@]|^[\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export const toCsv = (results: Result[]) =>
  [["input", "status", "reason"], ...results.map(r => [r.input, status(r), reason(r)])]
    .map(row => row.map(cell).join(","))
    .join("\r\n");

/** The uploaded file's own columns, followed by status, reason and (if it has "expected") match. */
export function report(header: string[], rows: string[][], results: Result[]): string[][] {
  const exp = header.findIndex(h => h.trim().toLowerCase() === "expected");
  return [
    [...header, "status", ...DETAILS, "reason", ...(exp < 0 ? [] : ["match"])],
    ...results.map((r, i) => {
      const want = (rows[i][exp] ?? "").trim().toLowerCase();
      const match = !want ? "" : want === status(r).toLowerCase() ? "Yes" : "No";
      return [...header.map((_, c) => rows[i][c] ?? ""), status(r), ...details(r), reason(r), ...(exp < 0 ? [] : [match])];
    }),
  ];
}

export const rowsToCsv = (rows: string[][]) => rows.map(row => row.map(cell).join(",")).join("\r\n");
