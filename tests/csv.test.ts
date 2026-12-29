import { describe, it, expect } from "vitest";
import { validateBulk, validateCin } from "../src/core/cin";
import { cell, toCsv, report, DETAILS } from "../src/core/csv";

describe("csv export", () => {
  it.each(["=1+1", "+1", "-1", "@SUM(A1)", "  =1"])("neutralizes %s", v => {
    expect(cell(v)).toBe(`"'${v}"`);
  });
  it("escapes quotes and keeps commas in one cell", () => {
    expect(cell('a,"b"')).toBe('"a,""b"""');
  });
  it("writes a header and one row per input", () => {
    const lines = toCsv(validateBulk("U74999MH2019PTC123456\nbad", 2026)).split("\r\n");
    expect(lines).toHaveLength(3);
    expect(lines[0]).toBe('"input","status","reason"');
    expect(lines[1]).toBe('"U74999MH2019PTC123456","Valid",""');
    expect(lines[2]).toContain('"Invalid","Expected 21 characters (CIN) or 7 (LLPIN), got 3"');
  });
});

describe("file report", () => {
  it("keeps file columns and compares with expected", () => {
    const rows = [["U74999MH2019PTC123456", "Valid", "Normal"], ["bad", "Valid", "Short"]];
    const out = report(["input", "expected", "what it tests"], rows, rows.map(r => validateCin(r[0], 2026)));
    expect(out[0]).toEqual(["input", "expected", "what it tests", "status", ...DETAILS, "reason", "match"]);
    expect(out[1]).toEqual([...rows[0], "Valid", "Company", "Unlisted", "Maharashtra", "2019", "Private limited company", "", "Yes"]);
    expect(out[2].at(-1)).toBe("No");
  });
});
