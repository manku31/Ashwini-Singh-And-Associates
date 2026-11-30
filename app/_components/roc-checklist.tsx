"use client";

import { useEffect, useMemo, useState } from "react";

type Row = {
  id: string;
  form: string;
  what: string;
  due: string; // ISO date, or "" for event-based
  dueText: string; // how the date is derived
  note?: string;
};

const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (isoDate: string, n: number) => {
  const d = new Date(isoDate + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return iso(d);
};
const show = (isoDate: string) =>
  new Date(isoDate + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

const FYS = ["2026-27", "2025-26", "2024-25"];

function buildRows(fy: string, agm: string): Row[] {
  const start = Number(fy.slice(0, 4));
  const end = start + 1;
  return [
    { id: "inc20a", form: "INC-20A", what: "Declaration of commencement of business (one-time, new companies)", due: "", dueText: "Within 180 days of incorporation", note: "Missing it attracts a ₹50,000 penalty on the company and may lead to strike-off." },
    { id: "msme-h1", form: "MSME-1 (Apr–Sep)", what: "Half-yearly return of dues to MSME suppliers outstanding over 45 days", due: `${start}-10-31`, dueText: `31 Oct ${start}` },
    { id: "msme-h2", form: "MSME-1 (Oct–Mar)", what: "Half-yearly return of dues to MSME suppliers outstanding over 45 days", due: `${end}-04-30`, dueText: `30 Apr ${end}` },
    { id: "dpt3", form: "DPT-3", what: "Return of deposits / outstanding loans not treated as deposits", due: `${end}-06-30`, dueText: `30 Jun ${end}`, note: "Filed even if the company has no deposits, where outstanding receipts such as director loans exist." },
    { id: "dir3", form: "DIR-3 KYC", what: "KYC of every director holding a DIN", due: `${end}-06-30`, dueText: "Once every 3 financial years, by 30 June", note: "Also within 30 days of a change in contact details. A missed filing deactivates the DIN; reactivation fee ₹5,000." },
    { id: "meetings", form: "Board meetings", what: "At least 4 board meetings a year, no more than 120 days apart (2 for a small company or OPC)", due: "", dueText: "Through the year", note: "File MBP-1 and DIR-8 at the first board meeting of the financial year." },
    { id: "agm", form: "AGM", what: "Annual General Meeting to adopt the accounts", due: `${end}-09-30`, dueText: `Within 6 months of year-end (30 Sep ${end})`, note: "Not held: up to ₹1,00,000 plus ₹5,000 per day of default." },
    { id: "adt1", form: "ADT-1", what: "Intimation of auditor appointment", due: addDays(agm, 15), dueText: "15 days from the AGM" },
    { id: "aoc4", form: "AOC-4", what: "Filing of financial statements", due: addDays(agm, 30), dueText: "30 days from the AGM", note: "₹100 per day additional fee for delay, with no upper cap." },
    { id: "mgt7", form: "MGT-7 / MGT-7A", what: "Annual return (MGT-7A for small companies and OPCs)", due: addDays(agm, 60), dueText: "60 days from the AGM", note: "₹100 per day additional fee for delay, with no upper cap." },
    { id: "registers", form: "Registers & records", what: "Director’s report, statutory registers, minutes books kept at the registered office", due: "", dueText: "Ongoing" },
  ];
}

const penalties = [
  ["AOC-4", "s.137(3)", "Company ₹10,000 + ₹100/day up to ₹2,00,000; officer up to ₹50,000"],
  ["MGT-7 / 7A", "s.92(5)", "Company and officer ₹10,000 + ₹100/day, up to ₹2,00,000 / ₹50,000"],
  ["AGM not held", "s.99", "Up to ₹1,00,000 + ₹5,000/day"],
  ["DIR-12 (director changes)", "s.172", "₹50,000 + ₹500/day (up to ₹3,00,000 / ₹1,00,000)"],
  ["INC-20A", "s.10A", "Company ₹50,000; officer ₹1,000/day up to ₹1,00,000; possible strike-off"],
  ["DPT-3", "Rule 21", "Up to ₹5,000 + ₹500/day"],
  ["DIR-3 KYC", "—", "DIN deactivated; reactivation late fee ₹5,000"],
];

const KEY = "roc-checklist-v1";

export function RocChecklist() {
  const [fy, setFy] = useState(FYS[0]);
  const [agm, setAgm] = useState(`${Number(FYS[0].slice(0, 4)) + 1}-09-30`);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only values; reading them during render would break hydration
    setToday(iso(new Date()));
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
      if (saved.fy && FYS.includes(saved.fy)) setFy(saved.fy);
      if (saved.agm) setAgm(saved.agm);
      if (saved.done) setDone(saved.done);
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ fy, agm, done }));
    } catch {
      /* storage unavailable */
    }
  }, [fy, agm, done]);

  const rows = useMemo(() => buildRows(fy, /^\d{4}-\d{2}-\d{2}$/.test(agm) ? agm : `${Number(fy.slice(0, 4)) + 1}-09-30`), [fy, agm]);
  const key = (r: Row) => `${fy}:${r.id}`;
  const completed = rows.filter((r) => done[key(r)]).length;

  function changeFy(next: string) {
    setFy(next);
    setAgm(`${Number(next.slice(0, 4)) + 1}-09-30`);
  }

  return (
    <section className="wrap py-12 sm:py-16 lg:py-20">
      <div className="no-print mb-8 grid gap-5 rounded-xl border border-navy/10 bg-white p-5 sm:grid-cols-3 sm:p-7">
        <div>
          <label htmlFor="roc-fy" className="mb-2 block text-sm font-semibold">Financial year</label>
          <select id="roc-fy" className="field" value={fy} onChange={(e) => changeFy(e.target.value)}>
            {FYS.map((f) => <option key={f} value={f}>FY {f} (year-end 31 Mar {Number(f.slice(0, 4)) + 1})</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="roc-agm" className="mb-2 block text-sm font-semibold">AGM date</label>
          <input id="roc-agm" className="field" type="date" value={agm} onChange={(e) => setAgm(e.target.value)} />
          <p className="mt-1.5 text-xs text-slate-body">Latest allowed: 30 September. ADT-1, AOC-4 and MGT-7 dates follow from this.</p>
        </div>
        <div className="flex flex-col justify-end gap-3">
          <button type="button" onClick={() => window.print()} className="btn btn-dark">Print / Save PDF</button>
          <button type="button" onClick={() => setDone({})} className="btn btn-outline">Clear ticks</button>
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between text-sm text-slate-body">
        <span>{completed} of {rows.length} items done</span>
        <span className="h-2 w-40 overflow-hidden rounded-full bg-navy/10" aria-hidden="true">
          <span className="block h-full bg-gold" style={{ width: `${(completed / rows.length) * 100}%` }} />
        </span>
      </div>

      <ul className="flex flex-col gap-3">
        {rows.map((r) => {
          const overdue = today && r.due && r.due < today && !done[key(r)];
          return (
            <li key={r.id} className={`rounded-xl border bg-white p-5 ${overdue ? "border-red-300" : "border-navy/10"}`}>
              <label className="flex cursor-pointer items-start gap-4">
                <input
                  type="checkbox"
                  className="mt-1 h-5 w-5 shrink-0 accent-[#8c7240]"
                  checked={!!done[key(r)]}
                  onChange={(e) => setDone((d) => ({ ...d, [key(r)]: e.target.checked }))}
                />
                <span className="flex flex-1 flex-col gap-1.5">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className={`text-[17px] font-bold ${done[key(r)] ? "line-through opacity-50" : ""}`}>{r.form}</span>
                    {overdue && <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-800">Past due</span>}
                  </span>
                  <span className="text-[15px] text-slate-body">{r.what}</span>
                  <span className="text-[14px]">
                    <strong className="text-gold-ink">{r.due ? show(r.due) : "—"}</strong>
                    <span className="text-slate-body"> · {r.dueText}</span>
                  </span>
                  {r.note && <span className="text-[13px] leading-relaxed text-slate-body">{r.note}</span>}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <h2 className="mb-5 mt-16 font-serif text-3xl font-bold">Late-filing exposure</h2>
      <div className="overflow-x-auto rounded-xl border border-navy/10 bg-white">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-sand text-xs uppercase tracking-wider text-gold-ink">
            <tr><th className="p-4">Filing</th><th className="p-4">Provision</th><th className="p-4">Penalty / additional fee</th></tr>
          </thead>
          <tbody className="divide-y divide-navy/10">
            {penalties.map(([f, p, t]) => (
              <tr key={f}><td className="p-4 font-semibold">{f}</td><td className="p-4 text-slate-body">{p}</td><td className="p-4 text-slate-body">{t}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[14px] leading-relaxed text-slate-body">
        For other forms (ADT-1, DIR-12, DPT-3 and similar) the additional fee is a multiple of the normal filing fee: 1× up to 15 days late, 2× up to 30 days, 4× up to 60 days, 6× up to 90 days, 10× up to 180 days and 12× beyond that.
        Separately, under section 164(2) a company that has not filed financial statements or annual returns for three continuous years disqualifies its directors for five years.
      </p>

      <aside className="mt-12 rounded-xl border border-gold/40 bg-sand p-6 text-[14px] leading-relaxed text-slate-body">
        <p className="mb-2 font-bold text-navy">Please note</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>This checklist is for a private limited company with a 31 March year-end. Companies with other structures (OPC, listed, Section 8) have additional or different requirements.</li>
          <li>MCA General Circular 05/2026 allows FY 2025-26 AOC-4 up to 31 Dec 2026 and MGT-7/7A up to 31 Jan 2027 without additional fee. It does not extend the AGM or ADT-1 dates. The dates above do not include such relaxations.</li>
          <li>Small-company limits were raised from 1 Dec 2025 (paid-up capital up to ₹10 crore, turnover up to ₹100 crore), so more companies now file MGT-7A.</li>
          <li>Event-based filings — director changes (DIR-12), share allotments, charges, special resolutions (MGT-14) — are due within 30 days of the event and are not listed above. Confirm all dates and fees on the MCA portal.</li>
          <li>Your ticks and dates are saved only in this browser.</li>
        </ul>
      </aside>
    </section>
  );
}
