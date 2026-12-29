import data from "../data/cin-reference-data.json";

export type Segment = "listing" | "industry" | "state" | "year" | "companyType" | "registration";

/** start/end are positions in the normalized input (end exclusive), for highlighting. */
export interface Issue { segment: Segment | "input"; message: string; start: number; end: number; }

export interface Decoded {
  listing: { raw: string; meaning: string };
  industry: { raw: string; meaning: string };
  state: { raw: string; meaning: string | null };
  year: { raw: string; meaning: string };
  companyType: { raw: string; meaning: string | null };
  registration: { raw: string; meaning: string };
}

export interface Result {
  input: string;
  normalized: string;
  valid: boolean;
  errors: Issue[];
  warnings: Issue[];
  decoded: Decoded | null;
  kind: "Company" | "LLP" | null;
}

type Codes = Record<string, { name: string; status: string; note?: string }>;
const states: Codes = data.stateCodes;
const types: Codes = data.companyTypes;
const lookup = (codes: Codes, key: string) => Object.hasOwn(codes, key) ? codes[key] : undefined;

export const normalize = (input: string) =>
  input.replace(/[\s\u200B\-\u2010-\u2015]/g, "").toUpperCase();

const SEGMENTS: [Segment, number, number, RegExp, string][] = [
  ["listing", 0, 1, /^[LU]$/, "Listing status (character 1) must be L or U"],
  ["industry", 1, 6, /^\d{5}$/, "Industry code (characters 2-6) must be 5 digits"],
  ["state", 6, 8, /^[A-Z]{2}$/, "State / RoC code (characters 7-8) must be 2 letters"],
  ["year", 8, 12, /^\d{4}$/, "Year (characters 9-12) must be 4 digits"],
  ["companyType", 12, 15, /^[A-Z]{3}$/, "Company type (characters 13-15) must be 3 letters"],
  ["registration", 15, 21, /^\d{6}$/, "Registration number (characters 16-21) must be 6 digits"],
];

export function validateCin(input: string, currentYear = new Date().getFullYear()): Result {
  const n = normalize(input);
  const errors: Issue[] = [];
  const warnings: Issue[] = [];
  const done = (decoded: Decoded | null, kind: Result["kind"] = decoded ? "Company" : null): Result =>
    ({ input, normalized: n, valid: errors.length === 0, errors, warnings, decoded, kind });
  const fail = (segment: Issue["segment"], message: string, start: number, end: number) =>
    errors.push({ segment, message, start, end });

  if (!n) { fail("input", "Enter a CIN or LLPIN", 0, 0); return done(null); }
  for (const m of n.matchAll(/[^A-Z0-9]/g))
    fail("input", `"${m[0]}" is not allowed; use only letters and digits`, m.index, m.index + 1);
  if (n.length === 7 && !errors.length) {
    if (/^[A-Z]{3}\d{4}$/.test(n)) return done(null, "LLP");
    fail("input", `An LLPIN is 3 letters then 4 digits (AAA-1234); got "${n}"`, 0, 7);
    return done(null);
  }
  if (n.length !== 21) {
    fail("input", `Expected 21 characters (CIN) or 7 (LLPIN), got ${n.length}`, 0, n.length);
    return done(null);
  }
  if (errors.length) return done(null);

  for (const [segment, start, end, pattern, message] of SEGMENTS) {
    const raw = n.slice(start, end);
    if (!pattern.test(raw)) fail(segment, `${message}; got "${raw}"`, start, end);
  }
  if (errors.length) return done(null);

  const [listing, industry, state, year, companyType, registration] =
    SEGMENTS.map(([, start, end]) => n.slice(start, end));

  if (Number(year) > currentYear) fail("year", `Year ${year} is in the future`, 8, 12);
  else if (Number(year) < 1850) warnings.push({ segment: "year", message: `Year ${year} is unusually early`, start: 8, end: 12 });

  const check = (codes: Codes, code: string, segment: Segment, label: string, start: number, end: number) => {
    const entry = lookup(codes, code);
    const warn = (message: string) => warnings.push({ segment, message, start, end });
    if (!entry) warn(`${label} "${code}" is not in our reference list`);
    else if (entry.status === "unverified") warn(`Meaning of ${label.toLowerCase()} "${code}" is unverified`);
    return entry?.name ?? null;
  };
  const stateName = check(states, state, "state", "State / RoC code", 6, 8);
  const typeName = check(types, companyType, "companyType", "Company type", 12, 15);

  if (errors.length) return done(null);
  return done({
    listing: { raw: listing, meaning: listing === "L" ? "Listed" : "Unlisted" },
    industry: { raw: industry, meaning: "NIC industry code" },
    state: { raw: state, meaning: stateName },
    year: { raw: year, meaning: `Incorporated in ${year}` },
    companyType: { raw: companyType, meaning: typeName },
    registration: { raw: registration, meaning: "RoC registration number" },
  });
}

export const validateBulk = (text: string, currentYear?: number) =>
  text.split(/\r?\n/).filter(l => l.trim()).map(l => validateCin(l, currentYear));
