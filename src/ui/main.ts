import "./style.css";
import data from "../data/cin-reference-data.json";
import { validateCin, validateBulk, type Result, type Issue } from "../core/cin";
import { status, reason, details, DETAILS, report, rowsToCsv } from "../core/csv";
import { parseCsv, findCinColumn } from "../core/parseCsv";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const input = $<HTMLInputElement>("cin");
const out = $("result");

// textContent only, so pasted input is never treated as HTML
function el(tag: string, text = "", cls = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = cls;
  return node;
}

// The CIN split into its six parts; a wrong length is shown as one block
function highlighted(r: Result) {
  const sizes = r.normalized.length === 21 ? [1, 5, 2, 4, 3, 6] : [Math.min(r.normalized.length, 60)];
  const line = el("p", "", "strip");
  let i = 0;
  sizes.forEach((size, part) => {
    const group = el("span", "", sizes.length === 6 ? `s${part}` : "");
    for (const end = i + size; i < end; i++) {
      const hit = (list: Issue[]) => list.some(x => i >= x.start && i < x.end);
      const bad = hit(r.errors.filter(e => !e.message.startsWith("Expected")));
      group.append(el("span", r.normalized[i], bad ? "bad" : hit(r.warnings) ? "warn" : ""));
    }
    line.append(group);
  });
  if (r.normalized.length > 60) line.append(el("span", "…"));
  return line;
}

function render(r: Result) {
  const card = el("div", "", `card ${r.valid ? "ok" : "no"}`);
  card.append(el("h2", r.valid ? "✓ Format is valid" : "✗ Format is invalid"), highlighted(r));

  const list = (issues: Issue[], cls: string, prefix: string) => {
    if (!issues.length) return;
    const ul = el("ul", "", cls);
    issues.forEach(i => ul.append(el("li", prefix + i.message)));
    card.append(ul);
  };
  list(r.errors, "errors", "Error: ");
  list(r.warnings, "warnings", "Warning: ");

  if (r.warnings.some(w => w.segment === "state")) {
    const details = el("details");
    details.append(el("summary", "Known state / RoC codes"), el("p", Object.keys(data.stateCodes).sort().join(", ")));
    card.append(details);
  }

  if (r.kind === "LLP") card.append(el("p", "This is a Limited Liability Partnership (LLP) number. An LLPIN does not record listing status, state, year or company type."));

  if (r.decoded) {
    const d = r.decoded;
    const table = document.createElement("table");
    ([
      ["Listing status", d.listing], ["Industry code", d.industry], ["State / RoC", d.state],
      ["Year", d.year], ["Company type", d.companyType], ["Registration no.", d.registration],
    ] as const).forEach(([label, seg]) => {
      const tr = document.createElement("tr");
      const th = el("th", label);
      th.setAttribute("scope", "row");
      tr.append(th, el("td", seg.raw, "raw"), el("td", seg.meaning ?? "Unknown code"));
      table.append(tr);
    });
    const copy = el("button", "Copy CIN", "plain") as HTMLButtonElement;
    copy.type = "button";
    copy.onclick = async () => {
      try { await navigator.clipboard.writeText(r.normalized); copy.textContent = "Copied"; }
      catch { copy.textContent = "Copy failed"; }
    };
    card.append(table, copy);
  }
  out.replaceChildren(card);
}

$("form").addEventListener("submit", e => { e.preventDefault(); render(validateCin(input.value)); });
document.querySelectorAll<HTMLButtonElement>("#samples [data-cin]").forEach(b => {
  b.onclick = () => { input.value = b.dataset.cin!; render(validateCin(input.value)); };
});
$("clear").onclick = () => { input.value = ""; out.replaceChildren(); input.focus(); };
input.oninput = () => out.replaceChildren();

function header(labels: string[]) {
  const tr = document.createElement("tr");
  tr.append(...labels.map(h => {
    const th = el("th", h);
    th.setAttribute("scope", "col");
    return th;
  }));
  return tr;
}

// One results area: summary, table and export button. "rows" includes the heading row.
function resultsPanel(id: "bulk" | "csv", firstRow: number) {
  const table = $<HTMLTableElement>(`${id}-rows`);
  const exportButton = $<HTMLButtonElement>(`${id}-export`);
  const summary = $(`${id}-summary`);
  let current: string[][] = [];

  function show(results: Result[], rows: string[][], message = "") {
    current = results.length ? rows : [];
    const [head = [], ...body] = current;
    table.tHead!.replaceChildren(header(["#", ...head]));
    table.tBodies[0].replaceChildren(...body.slice(0, 500).map((row, i) => {
      const tr = document.createElement("tr");
      tr.append(el("td", String(i + firstRow)), ...row.map(v =>
        el("td", v.length > 120 ? `${v.slice(0, 120)}…` : v, v === "Valid" ? "valid" : v === "Invalid" ? "errors" : "")));
      return tr;
    }));
    const valid = results.filter(r => r.valid).length;
    summary.textContent = results.length
      ? `${results.length} checked: ${valid} valid, ${results.length - valid} invalid${results.length > 500 ? ". Showing the first 500; the download has all." : ""}` : message;
    table.hidden = exportButton.disabled = !results.length;
  }

  exportButton.onclick = () => {
    // the BOM makes Excel read the file as UTF-8
    const url = URL.createObjectURL(new Blob(["\uFEFF" + rowsToCsv(current)], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `cin-${id}-results.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return { show, clear: (message = "") => show([], [], message) };
}

// Bulk text
const bulk = $<HTMLTextAreaElement>("bulk");
const textPanel = resultsPanel("bulk", 1);
$("bulk-run").onclick = () => {
  const results = validateBulk(bulk.value);
  textPanel.show(results,
    [["input", "status", ...DETAILS, "reason"], ...results.map(r => [r.input, status(r), ...details(r), reason(r)])],
    "Paste at least one CIN or LLPIN");
};
bulk.oninput = () => textPanel.clear();

// CSV file: read in the browser and never sent anywhere
const file = $<HTMLInputElement>("file");
const column = $<HTMLSelectElement>("column");
const filePanel = resultsPanel("csv", 2); // row 1 of the spreadsheet is the headings
let sheet: string[][] = [];
let loads = 0; // ignores a slow read if another file was chosen meanwhile

file.onchange = async () => {
  const load = ++loads;
  sheet = [];
  $("column-wrap").hidden = true;
  filePanel.clear();
  const chosen = file.files?.[0];
  if (!chosen) return;
  let rows: string[][];
  try { rows = parseCsv(await chosen.text()); }
  catch { filePanel.clear("Could not read that file"); return; }
  if (load !== loads) return;
  if (rows.length < 2) { filePanel.clear("The file needs a heading row and at least one data row"); return; }
  sheet = rows;
  column.replaceChildren(new Option("Select…"), ...sheet[0].map((h, i) => new Option(h || `Column ${i + 1}`)));
  column.selectedIndex = findCinColumn(sheet[0]) + 1;
  $("column-wrap").hidden = false;
  ready();
};

function ready() {
  filePanel.clear(column.selectedIndex > 0
    ? `${sheet.length - 1} rows loaded. Click Check all.` : "Choose the column that holds the CINs, then click Check all.");
}
column.onchange = ready;

$("csv-run").onclick = () => {
  if (!sheet.length) return filePanel.clear("Upload a CSV file first");
  const i = column.selectedIndex - 1; // option 0 is the prompt
  if (i < 0) return filePanel.clear("Choose the column that holds the CINs");
  const results = sheet.slice(1).map(row => validateCin(row[i] ?? ""));
  filePanel.show(results, report(sheet[0], sheet.slice(1), results));
};

// Reference drawer
$("updated").textContent = `Last updated ${data.lastUpdated}. Not verified against an official MCA list.`;
for (const [title, codes] of [["State / RoC codes", data.stateCodes], ["Company types", data.companyTypes]] as const) {
  const table = document.createElement("table");
  table.createCaption().textContent = title;
  table.createTHead().append(header(["Code", "Meaning", "Confidence"]));
  table.createTBody().append(...Object.entries(codes).sort(([a], [b]) => a.localeCompare(b)).map(([code, entry]) => {
    const tr = document.createElement("tr");
    tr.append(el("td", code, "raw"), el("td", entry.name), el("td", entry.status === "unverified" ? "Unverified" : "Secondary source"));
    return tr;
  }));
  $("codes").append(table);
}

// Tabs
const tabs = [...document.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
function select(tab: HTMLButtonElement) {
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    $(t.getAttribute("aria-controls")!).hidden = !on;
  });
}
tabs.forEach((t, i) => {
  t.onclick = () => select(t);
  t.onkeydown = e => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    select(next);
    next.focus();
  };
});
select(tabs[0]); // the pasted list is the main task, so it opens first
