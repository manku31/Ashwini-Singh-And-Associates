export type Category = "GST" | "TDS/TCS" | "Income Tax" | "PF" | "ESIC" | "ROC" | "Prof. Tax";

export const categories: Category[] = ["GST", "TDS/TCS", "Income Tax", "PF", "ESIC", "ROC", "Prof. Tax"];

export type DueItem = {
  /** ISO date, YYYY-MM-DD */
  date: string;
  category: Category;
  title: string;
  note?: string;
};

export const CALENDAR_FY = "2026-27";

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;
const lastDay = (y: number, m: number) => new Date(y, m, 0).getDate();

/** Months of FY 2026-27: Apr 2026 … Mar 2027. */
const months: { y: number; m: number }[] = Array.from({ length: 12 }, (_, i) => {
  const m = ((i + 3) % 12) + 1;
  return { y: m >= 4 ? 2026 : 2027, m };
});

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const monthName = (m: number) => MONTH_NAMES[m - 1];

function prev(y: number, m: number) {
  return m === 1 ? { y: y - 1, m: 12 } : { y, m: m - 1 };
}

function build(): DueItem[] {
  const items: DueItem[] = [];
  const add = (date: string, category: Category, title: string, note?: string) => items.push({ date, category, title, note });

  for (const { y, m } of months) {
    const p = prev(y, m);
    const pm = monthName(p.m);

    // ── Monthly ──
    add(iso(y, m, 7), "TDS/TCS", `TDS / TCS deposit for ${pm}`, m === 4 ? "March deposit for non-government deductors is due 30 April." : undefined);
    add(iso(y, m, 10), "GST", `GSTR-7 (TDS under GST) and GSTR-8 (e-commerce TCS) for ${pm}`);
    add(iso(y, m, 11), "GST", `GSTR-1 for ${pm}`, "Monthly filers. Quarterly (QRMP) filers file GSTR-1 for the quarter on the 13th after quarter end.");
    add(iso(y, m, 13), "GST", `GSTR-6 (Input Service Distributor) for ${pm}`);
    add(iso(y, m, 15), "PF", `PF contribution and ECR for ${pm}`);
    add(iso(y, m, 15), "ESIC", `ESIC contribution for ${pm}`);
    add(iso(y, m, 20), "GST", `GSTR-3B for ${pm}`, "Monthly filers with turnover above ₹5 crore, or those who opted out of QRMP.");
    add(iso(y, m, Math.min(30, lastDay(y, m))), "TDS/TCS", `Challan-cum-statement for TDS on property purchase / rent paid in ${pm}`, "Due 30 days from the end of the month in which tax was deducted.");
    add(iso(y, m, lastDay(y, m)), "Prof. Tax", "Maharashtra Professional Tax payment", "Monthly payers. Confirm your payment frequency on your PTRC enrolment.");
  }

  // ── GST (periodic) ──
  for (const [y, m, q] of [[2026, 7, "Q1 (Apr–Jun)"], [2026, 10, "Q2 (Jul–Sep)"], [2027, 1, "Q3 (Oct–Dec)"], [2027, 4, "Q4 (Jan–Mar)"]] as const) {
    add(iso(y, m, 13), "GST", `GSTR-1 / IFF for ${q}`, "QRMP quarterly filers.");
    add(iso(y, m, 18), "GST", `CMP-08 for ${q}`, "Composition taxpayers.");
    add(iso(y, m, 24), "GST", `GSTR-3B for ${q}`, "QRMP quarterly filers — 24th applies to Maharashtra.");
  }
  add("2026-04-30", "GST", "GSTR-4 annual return for FY 2025-26", "Composition taxpayers.");
  add("2026-12-31", "GST", "GSTR-9 / GSTR-9C annual return for FY 2025-26", "Subject to any extension notified by the CBIC.");

  // ── TDS / TCS returns & certificates ──
  add("2026-05-31", "TDS/TCS", "TDS / TCS return for Q4 FY 2025-26");
  add("2026-06-15", "TDS/TCS", "TDS certificate (Form 16) for FY 2025-26 to employees");
  add("2026-07-31", "TDS/TCS", "TDS / TCS return for Q1 FY 2026-27");
  add("2026-08-15", "TDS/TCS", "TDS certificates for Q1 FY 2026-27 (non-salary)");
  add("2026-10-31", "TDS/TCS", "TDS / TCS return for Q2 FY 2026-27");
  add("2026-11-15", "TDS/TCS", "TDS certificates for Q2 FY 2026-27 (non-salary)");
  add("2027-01-31", "TDS/TCS", "TDS / TCS return for Q3 FY 2026-27");
  add("2027-02-15", "TDS/TCS", "TDS certificates for Q3 FY 2026-27 (non-salary)");
  add("2026-04-30", "TDS/TCS", "TDS / TCS deposit for March 2026", "Non-government deductors.");

  // ── Income tax ──
  add("2026-06-15", "Income Tax", "Advance tax — 1st instalment (15%)");
  add("2026-09-15", "Income Tax", "Advance tax — 2nd instalment (45% cumulative)");
  add("2026-12-15", "Income Tax", "Advance tax — 3rd instalment (75% cumulative)");
  add("2027-03-15", "Income Tax", "Advance tax — final instalment (100%)", "Presumptive-scheme taxpayers pay the full amount by this date.");
  add("2026-07-31", "Income Tax", "Income tax return (non-audit cases) for AY 2026-27", "Individuals, HUFs and others not requiring audit.");
  add("2026-10-21", "Income Tax", "Tax audit report for FY 2025-26", "As extended by CBDT; originally 30 September.");
  add("2026-11-21", "Income Tax", "Income tax return (audit cases) for AY 2026-27", "As extended by CBDT.");
  add("2026-11-30", "Income Tax", "Transfer-pricing report and return (international / specified domestic transactions)");
  add("2026-12-31", "Income Tax", "Belated / revised return for AY 2026-27", "Last date for a belated or revised return.");

  // ── ROC (private limited company, 31 March year-end) ──
  add("2026-04-30", "ROC", "MSME Form-1 (Oct–Mar half-year)", "Outstanding payments to MSME suppliers over 45 days.");
  add("2026-06-30", "ROC", "Form DPT-3 — return of deposits / outstanding loans");
  add("2026-09-30", "ROC", "Annual General Meeting (AGM) for FY 2025-26", "Six months from the end of the financial year.");
  add("2026-10-15", "ROC", "Form ADT-1 — auditor appointment", "Within 15 days of the AGM (assuming AGM on 30 Sept).");
  add("2026-10-30", "ROC", "Form AOC-4 — financial statements", "Within 30 days of the AGM. MCA Circular 05/2026 allows filing up to 31 Dec 2026 without additional fee.");
  add("2026-10-31", "ROC", "MSME Form-1 (Apr–Sep half-year)");
  add("2026-11-29", "ROC", "Form MGT-7 / MGT-7A — annual return", "Within 60 days of the AGM. MCA Circular 05/2026 allows filing up to 31 Jan 2027 without additional fee.");
  add("2026-12-31", "ROC", "Extended last date — Form AOC-4 for FY 2025-26 (no additional fee)");
  add("2027-01-31", "ROC", "Extended last date — Form MGT-7 / 7A for FY 2025-26 (no additional fee)");

  // ── PF / ESIC / PT (periodic) ──
  add("2026-06-30", "Prof. Tax", "Maharashtra Professional Tax — enrolment (PTEC) annual payment", "Employers / professionals paying annually.");
  add("2026-06-30", "Prof. Tax", "Maharashtra Labour Welfare Fund — half-year (Jan–Jun)");
  add("2026-12-31", "Prof. Tax", "Maharashtra Labour Welfare Fund — half-year (Jul–Dec)");
  add("2027-03-31", "Prof. Tax", "Maharashtra Professional Tax — annual return (PTRC)", "Where applicable.");

  return items.sort((a, b) => a.date.localeCompare(b.date) || a.category.localeCompare(b.category));
}

export const dueItems: DueItem[] = build();

/** Month keys "YYYY-MM" present in the calendar, in order. */
export const calendarMonths = months.map(({ y, m }) => ({ key: `${y}-${pad(m)}`, y, m, label: `${monthName(m)} ${y}` }));
