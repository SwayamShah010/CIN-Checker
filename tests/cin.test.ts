import { describe, it, expect } from "vitest";
import { validateCin, validateBulk, normalize } from "../src/core/cin";

const OK = "U74999MH2019PTC123456";
const run = (s: string) => validateCin(s, 2026);

describe("valid input", () => {
  it("decodes all six segments", () => {
    const r = run(OK);
    expect(r.valid).toBe(true);
    expect(r.warnings).toEqual([]);
    expect(Object.values(r.decoded!).map(s => s.raw)).toEqual(["U", "74999", "MH", "2019", "PTC", "123456"]);
  });
  it("normalizes case, spaces and hyphens", () => {
    expect(normalize(" u74999-mh 2019 ptc 123456 ")).toBe(OK);
  });
});

describe("errors", () => {
  it.each([["", "Enter"], [OK.slice(0, 19), "got 19"], [OK + "7", "got 22"]])("length: %s", (s, text) => {
    expect(run(s).errors[0].message).toContain(text);
  });
  it.each([
    ["X74999MH2019PTC123456", "listing"],
    ["U7499AMH2019PTC123456", "industry"],
    ["U749991H2019PTC123456", "state"],
    ["U74999MH20I9PTC123456", "year"],
    ["U74999MH2019PT1123456", "companyType"],
    ["U74999MH2019PTC12345O", "registration"],
    ["U74999MH2027PTC123456", "year"],
  ])("%s fails on %s", (s, segment) => {
    const r = run(s);
    expect(r.valid).toBe(false);
    expect(r.errors.map(e => e.segment)).toEqual([segment]);
  });
  it("points at a disallowed character", () => {
    expect(run("U74999MH2019PTC12345!").errors[0]).toMatchObject({ start: 20, end: 21 });
  });
});

describe("warnings", () => {
  it.each(["ZZ", "DC"])("state %s warns but passes", code => {
    const r = run(OK.replace("MH", code));
    expect(r.valid).toBe(true);
    expect(r.warnings[0].segment).toBe("state");
  });
  it("unknown company type warns", () => {
    expect(run(OK.replace("PTC", "ABC")).warnings[0].segment).toBe("companyType");
  });
});

describe("bulk", () => {
  it("skips blank lines", () => {
    expect(validateBulk(`${OK}\n\nbad\r\n`, 2026).map(r => r.valid)).toEqual([true, false]);
  });
  it("handles 1,000 rows in under 1 second", () => {
    const t = performance.now();
    validateBulk(Array(1000).fill(OK).join("\n"), 2026);
    expect(performance.now() - t).toBeLessThan(1000);
  });
});

describe("task examples", () => {
  it("decodes the example CIN", () => {
    const d = run("L17110MH1973PLC019786").decoded!;
    expect([d.listing.meaning, d.state.meaning, d.year.raw, d.companyType.meaning])
      .toEqual(["Listed", "Maharashtra", "1973", "Public limited company"]);
  });
  it.each(["AAA-1234", "aab 1234"])("accepts LLPIN %s", s => {
    expect(run(s)).toMatchObject({ valid: true, kind: "LLP" });
  });
  it("explains a bad LLPIN", () => {
    expect(run("AA11234").errors[0].message).toContain("3 letters then 4 digits");
  });
});
