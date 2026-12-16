export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Resources", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export const stats = [
  { value: "8", suffix: "+", label: "Years of Trust" },
  { value: "504", suffix: "+", label: "Clients Served" },
  { value: "98.85", suffix: "%", label: "Client Retention" },
];

export const clientele = ["Startups", "MSMEs", "Corporates", "Professionals", "NRIs", "Builder"];

export const values = [
  { n: "01", title: "Integrity first", text: "Independent, ethical advice, always within ICAI standards." },
  { n: "02", title: "Partner attention", text: "Senior involvement on every file, not just the first meeting." },
  { n: "03", title: "Clarity, not jargon", text: "Plain-language reporting you can act on." },
];

export type IconName = "audit" | "tax" | "finance" | "gst" | "law" | "cfo" | "global";

export const services: { slug: string; icon: IconName; title: string; text: string; points: string[]; comingSoon?: boolean }[] = [
  {
    icon: "audit",
    slug: "audit-assurance",
    title: "Audit & Assurance",
    text: "Independent audits that give lenders, investors and regulators confidence in your numbers.",
    points: ["Statutory & internal audit", "Tax audit (Sec. 44AB)", "Stock audit"],
  },
  {
    icon: "tax",
    slug: "tax-advisory",
    title: "Tax Advisory",
    text: "Proactive income-tax planning, filings and representation for businesses and individuals.",
    points: ["ITR filing & tax planning", "Assessments & notices", "NRI & international tax"],
  },
  {
    icon: "finance",
    slug: "corporate-finance",
    title: "Corporate Finance",
    text: "Clear-eyed support for funding, valuations and transactions as your company scales.",
    points: ["Business valuations", "Due diligence", "Project & loan reports"],
  },
  {
    icon: "gst",
    slug: "gst-indirect-tax",
    title: "GST & Indirect Tax",
    text: "Registration, returns and reconciliations handled on time, every cycle.",
    points: ["GST registration & returns", "ITC reconciliation", "Audits, refunds & notices"],
  },
  {
    icon: "law",
    slug: "company-law-compliance",
    title: "Company Law & Compliance",
    text: "Incorporation to annual filings — your secretarial calendar, managed.",
    points: ["Company & LLP incorporation", "ROC annual filings", "FEMA & RBI compliance"],
  },
  {
    icon: "cfo",
    slug: "virtual-cfo-advisory",
    title: "Virtual CFO & Advisory",
    text: "Senior finance leadership on demand, without a full-time hire.",
    points: ["Bookkeeping & MIS reports", "Budgeting & cash-flow", "Board & investor reporting"],
  },
  {
    icon: "global",
    slug: "outsourcing-uk-accounting-tax",
    comingSoon: true,
    title: "Outsourcing UK Accounting & Tax Services",
    text: "A dedicated offshore team for UK practices and businesses — bookkeeping to year-end, delivered accurately and on time.",
    points: ["Bookkeeping, VAT & payroll", "Management & year-end accounts", "Self-assessment tax returns"],
  },
];

export const whyUs = [
  { title: "Qualified CAs on every file", text: "Returns and audits are signed off by ICAI-qualified Chartered Accountants." },
  { title: "Deadline-proof compliance", text: "A shared calendar tracks GST, TDS and ROC due dates, with reminders before penalty windows." },
  { title: "Transparent fixed fees", text: "Clear scope and fixed-fee proposals, so there are no surprises at year end." },
  { title: "One point of contact", text: "A single relationship owner, backed by tax, audit and corporate-law specialists." },
  { title: "Tax saved, legitimately", text: "Proactive planning within the Income Tax Act and Companies Act." },
  { title: "Confidential by design", text: "Secure document handling and strict access controls, per the ICAI Code of Ethics." },
];

export const process = [
  { n: "01", title: "Discovery call", text: "We understand your business, goals and current obligations." },
  { n: "02", title: "Assessment", text: "A review of records and risks, with a fixed-scope proposal." },
  { n: "03", title: "Execution", text: "Filings, audits and reports delivered against an agreed calendar." },
  { n: "04", title: "Ongoing review", text: "Regular check-ins so you stay ahead of every deadline." },
];

export const resources = [
  { href: "/resources/compliance-calendar", tag: "CAL", kind: "COMPLIANCE · CALENDAR", title: "Your compliance calendar, month by month", text: "GST, TDS, income tax, PF, ESIC, ROC and professional tax due dates — filter by category and month, add to your calendar.", cta: "Open calendar", tone: "navy" },
  { href: "/resources/tax-calculator", tag: "ITR", kind: "INCOME TAX · CALCULATOR", title: "Income tax calculator: old vs new regime", text: "Enter your income and deductions to see tax under both regimes and which one saves you more.", cta: "Open calculator", tone: "sand" },
  { href: "/resources/roc-checklist", tag: "ROC", kind: "COMPANY LAW · CHECKLIST", title: "ROC annual compliance checklist & calendar — Private Limited Company", text: "Every annual MCA filing with due dates worked out from your AGM date, plus late-fee exposure.", cta: "Open checklist", tone: "gold" },
] as const;

export const faqs = [
  { q: "How do I start working with the firm?", a: "Book a consultation using the form below or call us. We'll schedule a short discovery call to understand your needs and share a fixed-scope proposal." },
  { q: "Can you take over compliance that is already behind?", a: "Yes. We review past filings, reconcile records and bring GST, TDS, ROC and income-tax compliance up to date before moving to a regular calendar." },
  { q: "Are your fees fixed or hourly?", a: "Recurring compliance is quoted as a fixed fee. Advisory and project work is scoped and quoted up front." },
  { q: "Do you work with clients outside our city?", a: "Yes. Most filings and advisory are handled online, with secure document sharing and video calls." },
  { q: "Do fees include government charges and challans?", a: "Professional fees and statutory fees are listed separately in every proposal so you always know what you are paying for." },
];

export const testimonials = [
  {
    quote: "[Client testimonial — add a real quote, shared with the client's permission, about the clarity and care of working with the firm.]",
    name: "[Client name]",
    role: "[Role, Company]",
  },
];

/* Virtual CFO service pillars — categories common to the profession, written in our own words. */
export const pillars = [
  { title: "Financial Strategy & Planning", text: "Forward-looking plans built on your numbers, so decisions rest on data rather than instinct.", points: ["Financial modelling & projections", "Budgets & annual operating plans", "Cash-flow forecasting"] },
  { title: "MIS & Management Reporting", text: "Clear monthly reports that turn raw books into decisions you can act on.", points: ["Monthly MIS packs", "Unit economics & variance analysis", "Board & investor reporting"] },
  { title: "Cash Flow & Working Capital", text: "Keep enough liquidity to run the business and fund its growth.", points: ["Receivables & payables control", "Working-capital optimisation", "Cash-burn tracking"] },
  { title: "Fundraising & Investor Support", text: "Get ready to raise capital and manage investors with confidence.", points: ["Investor-ready projections", "Pitch-deck financials", "Valuation & due-diligence support"] },
  { title: "Compliance & Governance", text: "Strong controls and clean compliance, so audits hold no surprises.", points: ["Accounting review & audit readiness", "Internal-controls design", "GST, income-tax & ROC oversight"] },
  { title: "Systems & Process Automation", text: "Finance systems that scale without adding headcount.", points: ["Accounting-software selection", "ERP advisory & roll-out", "Workflow automation"] },
  { title: "Founder Advisory & CFO Support", text: "A finance partner on call for the decisions that shape the business.", points: ["Decision support", "Expansion feasibility studies", "Periodic financial reviews"] },
  { title: "M&A Advisory", text: "Financial guidance through acquisitions, mergers and exits.", points: ["Target screening & deal strategy", "Financial due diligence", "Business valuation"] },
  { title: "Cost Control & Profitability", text: "Find the margin you are leaving on the table.", points: ["Cost-structure analysis", "Expense optimisation", "Pricing-strategy advice"] },
];

/**
 * SAMPLE reviews — fictional names and original text, here only to fill the layout.
 * Replace with real, permission-cleared client reviews before launch, then set SHOW_SAMPLE_LABEL to false.
 */
export const SHOW_SAMPLE_LABEL = true;

export const reviews = [
  { name: "Rahul Verma", meta: "Founder, D2C brand · Pune", tone: "navy", quote: "Our GST filings were months behind. They cleaned up the backlog, reconciled everything and put a calendar in place. We haven't missed a due date since." },
  { name: "Meera Kulkarni", meta: "Consultant · Navi Mumbai", tone: "gold", quote: "I used to dread tax season. The team explained my options in plain language, picked the right regime for me and filed well before the deadline." },
  { name: "Imran Sheikh", meta: "Director, trading firm · Thane", tone: "sand", quote: "Responsive, patient and thorough. Every query got a clear answer, and our TDS returns are now filed on time, every quarter." },
  { name: "Priya Nair", meta: "Co-founder, SaaS startup · Bengaluru", tone: "navy", quote: "The monthly MIS gave us numbers we could actually use. It made our investor conversations far easier and our planning much sharper." },
  { name: "Arjun Mehta", meta: "NRI client · Dubai", tone: "gold", quote: "Handling Indian tax from abroad felt daunting. They managed the paperwork end to end and kept me informed at every step." },
] as const;

/** Longer copy for each /services/[slug] page. Written for this site — review before publishing. */
export const serviceDetails: Record<
  string,
  {
    intro: string;
    includes: string[];
    whoFor: string[];
    /** Country for the Service schema; defaults to India. */
    areaServed?: string;
    /** Optional bordered chip boxes shown under "What is included". */
    highlights?: { title: string; text: string; items: string[] }[];
  }
> = {
  "audit-assurance": {
    intro: "An independent audit gives lenders, investors and regulators confidence in your financial statements — and gives you a clear view of where your controls are strong and where they are not.",
    includes: ["Statutory audit of companies and LLPs", "Tax audit under Section 44AB", "Internal audit and process reviews", "Stock audits", "Transfer pricing audit report under Section 92E", "Management letters with practical recommendations"],
    whoFor: ["Companies & LLPs", "Businesses above audit thresholds", "Borrowers needing bank audits", "Companies with international transactions"],
  },
  "tax-advisory": {
    intro: "Good tax planning is done before the year ends, not after. We help individuals and businesses file accurately, choose the right structure and respond calmly when a notice arrives.",
    includes: ["Income-tax return filing for individuals, firms and companies", "Old vs new regime comparison", "Advance-tax planning and computation", "Replies to notices and assessment representation", "NRI taxation, DTAA and repatriation advice", "Capital-gains planning"],
    whoFor: ["Salaried professionals", "Business owners", "Freelancers & consultants", "NRIs"],
  },
  "corporate-finance": {
    intro: "Raising money, valuing a business or negotiating a deal all depend on numbers that stand up to scrutiny. We prepare them and stand behind them.",
    includes: ["Business valuations", "Financial due diligence", "Project reports and loan proposals", "Financial modelling and projections", "Fundraising documentation support", "Restructuring and exit planning"],
    whoFor: ["Growing companies", "Startups raising capital", "Promoters planning exits", "Businesses seeking bank credit"],
  },
  "gst-indirect-tax": {
    intro: "GST rewards precision and punishes delay. We keep registration, returns and credit reconciliation on schedule so that you never lose input credit to a mismatch.",
    includes: ["GST registration and amendments", "Monthly and quarterly return filing", "Input-tax-credit reconciliation (GSTR-2B)", "GST audits and annual returns", "Refund claims", "Notices, assessments and appeals"],
    whoFor: ["Traders & manufacturers", "E-commerce sellers", "Service providers", "Exporters"],
  },
  "company-law-compliance": {
    intro: "Incorporation is only the first filing. We set up your entity correctly and then keep its statutory calendar clean year after year.",
    includes: ["Company, LLP and OPC incorporation", "Annual ROC filings (AOC-4, MGT-7)", "Director KYC and appointments", "FEMA and RBI filings for foreign investment", "Share allotments and secretarial records", "Closure, strike-off and conversions"],
    whoFor: ["New founders", "Foreign-funded companies", "Family businesses", "Startups"],
  },
  "virtual-cfo-advisory": {
    intro: "Senior finance leadership without a full-time hire. We act as your outsourced finance team — planning, reporting and advising on the decisions that shape the business.",
    includes: ["Monthly MIS and management reporting", "Budgeting and cash-flow forecasting", "Board and investor reporting", "Working-capital and cost control", "Accounting-system and process setup", "Regular strategy and review calls"],
    whoFor: ["Founders & SMEs", "Scaling startups", "Owner-managed businesses", "Companies preparing to raise funds"],
  },
  "outsourcing-uk-accounting-tax": {
    intro: "We work as an extension of your UK practice or finance team. Our accountants handle day-to-day accounting and tax work with accuracy and care, so you gain capacity without adding headcount and can stay focused on your clients and core operations.",
    includes: ["Dedicated outsourced accountants for UK practices", "Bookkeeping and bank reconciliations", "VAT returns under Making Tax Digital", "Payroll processing", "Management and year-end accounts", "Self-assessment and corporation-tax computations"],
    whoFor: ["UK accountancy practices", "Sole traders", "Partnerships", "Limited companies"],
    areaServed: "United Kingdom",
    highlights: [
      {
        title: "Core accountancy services",
        text: "For sole traders, partnerships and limited companies, our core work covers:",
        items: ["Bookkeeping", "VAT", "Management Accounts", "Payroll", "Year-End Finalisations", "Self-Assessment Taxation"],
      },
    ],
  },
};

/* `photo` is optional — members without one show their initials. Roles marked as placeholders are still to be confirmed. */
export const team: { name: string; role: string; photo?: string }[] = [
  { name: "Ashwini Santosh Singh", role: "Founder-Proprietor", photo: "/images/founder-portrait.jpg" },
  { name: "Santosh Singh", role: "Senior Manager", photo: "/images/team-santosh-singh.jpg" },
  { name: "Lallan Singh", role: "Senior Manager", photo: "/images/team-lallan-singh.jpg" },
  { name: "Vandana Singh", role: "Manager", photo: "/images/team-vandana-singh.jpg" },
  { name: "Prashant Singh", role: "Marketing Head", photo: "/images/team-prashant-singh.jpg" },
  { name: "Vibha Singh", role: "HR Head" },
  { name: "Avinash Singh", role: "Business Development Manager", photo: "/images/team-avinash-singh.jpg" },
  { name: "Veer Bhanushali", role: "Admin & Operations Head", photo: "/images/team-veer-bhanushali.jpg" },
];
