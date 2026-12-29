import { describe, it, expect } from "vitest";
import { parseCsv, findCinColumn } from "../src/core/parseCsv";

describe("parseCsv", () => {
  it("handles BOM, quotes, embedded commas and newlines", () => {
    expect(parseCsv('\uFEFFname,cin\r\n"A, ""B""\nLtd",X\r\n')).toEqual([["name", "cin"], ['A, "B"\nLtd', "X"]]);
  });
  it.each([";", "\t"])("detects delimiter %j", d => {
    expect(parseCsv(`a${d}b\n1${d}2`)).toEqual([["a", "b"], ["1", "2"]]);
  });
  it("keeps empty cells and blank rows", () => {
    expect(parseCsv("a,b\n\n1,")).toEqual([["a", "b"], [""], ["1", ""]]);
  });
  it("finds the CIN column", () => {
    expect(findCinColumn(["Vendor", "Company_CIN"])).toBe(1);
    expect(findCinColumn(["Cincinnati", "x"])).toBe(-1);
  });
});
