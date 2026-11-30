"use client";

import { useMemo, useState } from "react";
import { calcNew, calcOld, type AgeGroup, type Breakdown, type TaxInputs } from "@/lib/tax-calc";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

type NumKey = Exclude<keyof TaxInputs, "age">;

const groups: { title: string; fields: { key: NumKey; label: string; hint?: string }[] }[] = [
  {
    title: "Income (for the year)",
    fields: [
      { key: "salary", label: "Gross salary", hint: "Before any exemptions, as per your salary slip / Form 16." },
      { key: "otherIncome", label: "Interest & other income", hint: "Bank / FD interest, dividends, etc." },
      { key: "rent", label: "Rent received", hint: "Annual rent from a let-out property, if any." },
    ],
  },
  {
    title: "Exemptions & home loan",
    fields: [
      { key: "hraExempt", label: "HRA and other exempt allowances", hint: "Old regime only. Enter the exempt amount (HRA, LTA…)." },
      { key: "letOutInterest", label: "Home-loan interest — let-out property" },
      { key: "selfOccInterest", label: "Home-loan interest — self-occupied", hint: "Old regime only; up to ₹2 lakh." },
    ],
  },
  {
    title: "Deductions (old regime only)",
    fields: [
      { key: "d80c", label: "80C", hint: "PPF, ELSS, EPF, life insurance, etc. Capped at ₹1.5 lakh." },
      { key: "d80ccd1b", label: "80CCD(1B) — NPS", hint: "Capped at ₹50,000." },
      { key: "d80d", label: "80D — health insurance" },
      { key: "d80e", label: "80E — education-loan interest" },
      { key: "d80g", label: "80G — donations (eligible amount)" },
      { key: "d80tta", label: "80TTA / 80TTB — savings-account interest", hint: "Up to ₹10,000 (₹50,000 for 60+)." },
    ],
  },
];

const empty: Record<NumKey, string> = {
  salary: "", otherIncome: "", rent: "", hraExempt: "", letOutInterest: "", selfOccInterest: "",
  d80c: "", d80ccd1b: "", d80d: "", d80e: "", d80g: "", d80tta: "",
};

export function TaxCalculator() {
  const [age, setAge] = useState<AgeGroup>("below60");
  const [vals, setVals] = useState(empty);

  const inputs: TaxInputs = useMemo(() => {
    const n = (k: NumKey) => Math.max(0, Number(vals[k].replace(/,/g, "")) || 0);
    return {
      age,
      salary: n("salary"), otherIncome: n("otherIncome"), rent: n("rent"), hraExempt: n("hraExempt"),
      letOutInterest: n("letOutInterest"), selfOccInterest: n("selfOccInterest"),
      d80c: n("d80c"), d80ccd1b: n("d80ccd1b"), d80d: n("d80d"), d80e: n("d80e"), d80g: n("d80g"), d80tta: n("d80tta"),
    };
  }, [age, vals]);

  const hasIncome = inputs.salary + inputs.otherIncome + inputs.rent > 0;
  const nw = useMemo(() => calcNew(inputs), [inputs]);
  const old = useMemo(() => calcOld(inputs), [inputs]);
  const better = nw.total <= old.total ? "new" : "old";
  const saving = Math.abs(nw.total - old.total);

  return (
    <section className="wrap grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
      <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-8 lg:col-span-7">
        <fieldset className="rounded-xl border border-navy/10 bg-white p-5 sm:p-7">
          <legend className="px-2 font-serif text-xl font-bold">Basic details</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="tc-fy" className="mb-2 block text-sm font-semibold">Financial year</label>
              <select id="tc-fy" className="field" defaultValue="2026-27">
                <option value="2026-27">FY 2026-27</option>
                <option value="2025-26">FY 2025-26</option>
              </select>
              <p className="mt-1.5 text-xs text-slate-body">Slabs and rebates are the same for both years.</p>
            </div>
            <div>
              <label htmlFor="tc-age" className="mb-2 block text-sm font-semibold">Age group</label>
              <select id="tc-age" className="field" value={age} onChange={(e) => setAge(e.target.value as AgeGroup)}>
                <option value="below60">Below 60</option>
                <option value="60to80">60 to 80 (senior citizen)</option>
                <option value="above80">Above 80 (super senior)</option>
              </select>
              <p className="mt-1.5 text-xs text-slate-body">Affects old-regime slabs only.</p>
            </div>
          </div>
        </fieldset>

        {groups.map((g) => (
          <fieldset key={g.title} className="rounded-xl border border-navy/10 bg-white p-5 sm:p-7">
            <legend className="px-2 font-serif text-xl font-bold">{g.title}</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              {g.fields.map((f) => (
                <div key={f.key}>
                  <label htmlFor={`tc-${f.key}`} className="mb-2 block text-sm font-semibold">{f.label}</label>
                  <input
                    id={`tc-${f.key}`}
                    className="field"
                    type="text"
                    inputMode="numeric"
                    placeholder="₹ 0"
                    value={vals[f.key]}
                    onChange={(e) => setVals((v) => ({ ...v, [f.key]: e.target.value.replace(/[^\d,]/g, "") }))}
                  />
                  {f.hint && <p className="mt-1.5 text-xs text-slate-body">{f.hint}</p>}
                </div>
              ))}
            </div>
          </fieldset>
        ))}
        <button type="button" onClick={() => setVals(empty)} className="btn btn-outline self-start">Reset</button>
      </form>

      <div className="lg:col-span-5">
        <div className="flex flex-col gap-6 lg:sticky lg:top-24" aria-live="polite">
          {!hasIncome ? (
            <div className="rounded-xl border border-navy/10 bg-white p-8 text-center text-slate-body">
              Enter your income to compare the old and new tax regimes.
            </div>
          ) : (
            <>
              <div className="rounded-xl bg-navy p-7 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">Recommended</p>
                <p className="mt-2 font-serif text-3xl font-bold">{better === "new" ? "New regime" : "Old regime"}</p>
                <p className="mt-2 text-[15px] text-white/80">
                  {saving === 0 ? "Both regimes give the same tax." : <>You save <strong className="text-gold-light">{inr(saving)}</strong> compared with the {better === "new" ? "old" : "new"} regime.</>}
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <Result title="New regime" b={nw} best={better === "new"} />
                <Result title="Old regime" b={old} best={better === "old"} />
              </div>
            </>
          )}
        </div>
      </div>

      <aside className="rounded-xl border border-gold/40 bg-sand p-6 text-[14px] leading-relaxed text-slate-body lg:col-span-12">
        <p className="mb-2 font-bold text-navy">Assumptions</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>New regime: slabs ₹0–4L nil, 4–8L 5%, 8–12L 10%, 12–16L 15%, 16–20L 20%, 20–24L 25%, above ₹24L 30%; standard deduction ₹75,000; rebate makes income up to ₹12 lakh tax-free (with marginal relief just above it).</li>
          <li>Old regime: age-based slabs; standard deduction ₹50,000; rebate up to ₹12,500 for income up to ₹5 lakh; 80C, NPS, 80D, 80E, 80G, 80TTA/TTB and home-loan interest allowed.</li>
          <li>Surcharge (with marginal relief) and 4% health &amp; education cess are included. Capital gains, business income, special-rate income and employer NPS are not covered.</li>
          <li>This is an estimate for general guidance, not tax advice. Speak to us before choosing a regime or filing.</li>
        </ul>
      </aside>
    </section>
  );
}

function Result({ title, b, best }: { title: string; b: Breakdown; best: boolean }) {
  const rows: [string, string][] = [
    ["Gross income", inr(b.grossIncome)],
    ["Deductions", "− " + inr(b.deductions)],
    ["Taxable income", inr(b.taxable)],
    ["Tax on slabs", inr(b.slabTax)],
    ...(b.rebate > 0 ? ([["Rebate / relief", "− " + inr(b.rebate)]] as [string, string][]) : []),
    ...(b.surcharge > 0 ? ([["Surcharge", inr(b.surcharge)]] as [string, string][]) : []),
    ["Cess (4%)", inr(b.cess)],
  ];
  return (
    <div className={`rounded-xl border bg-white p-6 ${best ? "border-gold ring-2 ring-gold/40" : "border-navy/10"}`}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-serif text-lg font-bold">{title}</h3>
        {best && <span className="rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy">Better</span>}
      </div>
      <dl className="flex flex-col gap-2 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3">
            <dt className="text-slate-body">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex justify-between border-t border-navy/10 pt-4">
        <span className="font-bold">Total tax</span>
        <span className="font-serif text-2xl font-bold">{inr(b.total)}</span>
      </div>
    </div>
  );
}
