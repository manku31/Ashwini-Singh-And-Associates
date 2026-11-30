export type AgeGroup = "below60" | "60to80" | "above80";

export type TaxInputs = {
  age: AgeGroup;
  salary: number; // gross salary before exemptions
  hraExempt: number; // HRA + other exempt allowances (old regime only)
  otherIncome: number; // interest, dividends, etc.
  rent: number; // annual rent received from a let-out property
  letOutInterest: number; // home-loan interest on the let-out property
  selfOccInterest: number; // home-loan interest on a self-occupied property
  d80c: number;
  d80ccd1b: number; // NPS (own contribution)
  d80d: number;
  d80e: number;
  d80g: number;
  d80tta: number; // savings interest eligible for 80TTA/TTB (actual)
};

export type Breakdown = {
  grossIncome: number;
  deductions: number;
  taxable: number;
  slabTax: number;
  rebate: number;
  surcharge: number;
  cess: number;
  total: number;
};

type Slab = { upto: number; rate: number };

const NEW_SLABS: Slab[] = [
  { upto: 400000, rate: 0 },
  { upto: 800000, rate: 0.05 },
  { upto: 1200000, rate: 0.1 },
  { upto: 1600000, rate: 0.15 },
  { upto: 2000000, rate: 0.2 },
  { upto: 2400000, rate: 0.25 },
  { upto: Infinity, rate: 0.3 },
];

const OLD_SLABS: Record<AgeGroup, Slab[]> = {
  below60: [{ upto: 250000, rate: 0 }, { upto: 500000, rate: 0.05 }, { upto: 1000000, rate: 0.2 }, { upto: Infinity, rate: 0.3 }],
  "60to80": [{ upto: 300000, rate: 0 }, { upto: 500000, rate: 0.05 }, { upto: 1000000, rate: 0.2 }, { upto: Infinity, rate: 0.3 }],
  above80: [{ upto: 500000, rate: 0 }, { upto: 1000000, rate: 0.2 }, { upto: Infinity, rate: 0.3 }],
};

function slabTax(income: number, slabs: Slab[]) {
  let tax = 0;
  let lower = 0;
  for (const s of slabs) {
    if (income > lower) tax += (Math.min(income, s.upto) - lower) * s.rate;
    lower = s.upto;
  }
  return tax;
}

const SURCHARGE_STEPS = (regime: "old" | "new") => [
  { above: 5000000, rate: 0.1 },
  { above: 10000000, rate: 0.15 },
  { above: 20000000, rate: 0.25 },
  ...(regime === "old" ? [{ above: 50000000, rate: 0.37 }] : []),
];

function surchargeRate(income: number, regime: "old" | "new") {
  let r = 0;
  for (const s of SURCHARGE_STEPS(regime)) if (income > s.above) r = s.rate;
  return r;
}

/** Tax after rebate, before surcharge and cess. */
function baseTax(taxable: number, regime: "old" | "new", age: AgeGroup) {
  const tax = slabTax(taxable, regime === "new" ? NEW_SLABS : OLD_SLABS[age]);
  if (regime === "new") {
    if (taxable <= 1200000) return { tax: 0, rebate: tax };
    // Marginal relief: tax cannot exceed income above ₹12 lakh.
    const capped = Math.min(tax, taxable - 1200000);
    return { tax: capped, rebate: tax - capped };
  }
  if (taxable <= 500000) {
    const rebate = Math.min(tax, 12500);
    return { tax: tax - rebate, rebate };
  }
  return { tax, rebate: 0 };
}

function withSurcharge(taxable: number, regime: "old" | "new", age: AgeGroup) {
  const total = (x: number) => baseTax(x, regime, age).tax * (1 + surchargeRate(x, regime));
  let t = total(taxable);
  for (const s of SURCHARGE_STEPS(regime)) {
    if (taxable > s.above) t = Math.min(t, total(s.above) + (taxable - s.above)); // marginal relief
  }
  const base = baseTax(taxable, regime, age);
  return { base, surcharge: Math.max(0, t - base.tax) };
}

function finish(grossIncome: number, deductions: number, taxable: number, regime: "old" | "new", age: AgeGroup): Breakdown {
  const rounded = Math.floor(taxable / 10) * 10; // taxable income is rounded down to ₹10
  const { base, surcharge } = withSurcharge(rounded, regime, age);
  const cess = (base.tax + surcharge) * 0.04;
  return {
    grossIncome,
    deductions,
    taxable: rounded,
    slabTax: base.tax + base.rebate,
    rebate: base.rebate,
    surcharge,
    cess,
    total: Math.round(base.tax + surcharge + cess),
  };
}

export function calcNew(i: TaxInputs): Breakdown {
  const std = Math.min(75000, i.salary);
  const houseProp = Math.max(0, i.rent * 0.7 - i.letOutInterest); // no loss set-off in the new regime
  const gross = i.salary + houseProp + i.otherIncome;
  const taxable = Math.max(0, gross - std);
  return finish(gross, std, taxable, "new", i.age);
}

export function calcOld(i: TaxInputs): Breakdown {
  const std = Math.min(50000, i.salary);
  const salaryIncome = Math.max(0, i.salary - std - i.hraExempt);
  // House property: loss from self-occupied + let-out interest, set off up to ₹2 lakh.
  const hp = i.rent * 0.7 - i.letOutInterest - Math.min(i.selfOccInterest, 200000);
  const houseProp = Math.max(hp, -200000);
  const gross = salaryIncome + houseProp + i.otherIncome;

  const senior = i.age !== "below60";
  const d80ttaCap = senior ? 50000 : 10000;
  const chapter =
    Math.min(i.d80c, 150000) +
    Math.min(i.d80ccd1b, 50000) +
    Math.min(i.d80d, 100000) +
    i.d80e +
    i.d80g +
    Math.min(i.d80tta, d80ttaCap);

  const taxable = Math.max(0, gross - chapter);
  return finish(gross, std + i.hraExempt + chapter, taxable, "old", i.age);
}
