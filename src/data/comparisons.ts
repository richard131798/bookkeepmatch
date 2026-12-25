export interface ComparisonSpec {
  slug: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  eyebrow: string;
  providerASlug: string;
  providerBSlug: string;
  winnerSlug: string;
  winnerHeadline: string;
  quickAnswer: string;
  annualDeltaSummary: string;
  presetEntity: 'smllc' | 'scorp' | 'multi';
  presetExpenses: 'under20k' | '20k_75k' | '75k_200k';
  presetTax: 'books_only' | 'books_tax';
  presetPayroll: 'none' | 'w2_1_10';
  decisionMatrix: {
    criterion: string;
    aValue: string;
    bValue: string;
    edge: string;
  }[];
  deepAnalysis: { heading: string; body: string }[];
  whoShouldSkipBoth: string;
  faqs: { q: string; a: string }[];
}

export const COMPARISONS: ComparisonSpec[] = [
  {
    slug: 'xendoo-vs-quickbooks-live',
    title: 'Xendoo vs QuickBooks Live: 2026 True Annual Cost',
    metaTitle: 'Xendoo vs QuickBooks Live: True 2026 Cost Verdict',
    metaDesc: 'Side-by-side 12-month cost teardown of Xendoo vs QuickBooks Live including QBO fees, 1120-S tax prep, and cleanup charges.',
    eyebrow: 'Head-to-Head Verdict',
    providerASlug: 'xendoo',
    providerBSlug: 'quickbooks-live',
    winnerSlug: 'xendoo',
    winnerHeadline: 'Xendoo saves $3,508/yr for a $20K–$75K/mo S-Corp needing tax filing',
    quickAnswer:
      'Choose Xendoo if you need both monthly bookkeeping and federal/state business tax filing: Xendoo costs $5,880/yr all-in for a $20K–$75K/mo S-Corp vs $9,388/yr for QuickBooks Live plus an external CPA. Choose QuickBooks Live only if you already have a cheap tax preparer and spend under $15K/mo on strict cash-basis books.',
    annualDeltaSummary: '$5,880/yr vs $9,388/yr ($3,508 saved with Xendoo)',
    presetEntity: 'scorp',
    presetExpenses: '20k_75k',
    presetTax: 'books_tax',
    presetPayroll: 'none',
    decisionMatrix: [
      { criterion: 'Monthly Base at $20K–$75K/mo', aValue: '$395/mo', bValue: '$599/mo incl. QBO Plus', edge: 'Xendoo' },
      { criterion: 'Form 1120-S Tax Filing', aValue: 'Bundled at $1,140/yr', bValue: 'Not offered ($2,200 external CPA)', edge: 'Xendoo' },
      { criterion: 'Upfront Catch-Up / Cleanup', aValue: '$395/mo flat per back-month', bValue: '$500–$1,500+ mandatory cleanup', edge: 'Xendoo' },
      { criterion: 'Accounting Basis', aValue: 'Cash & Modified Accrual', bValue: 'Cash Basis Only', edge: 'Xendoo' },
      { criterion: 'Ledger Ownership', aValue: 'You own QBO or Xero', bValue: 'You own QBO', edge: 'Tie' },
    ],
    deepAnalysis: [
      {
        heading: 'The Hidden QuickBooks Live Tax Gap',
        body: 'Intuit prices QuickBooks Live strictly as a categorization and reconciliation service. When March arrives, S-Corp and partnership owners still have to export their trial balance and hire an outside CPA firm at $2,200 to $2,500 for Form 1120-S or Form 1065. Worse, outside CPAs frequently bill extra hourly cleanup fees to reclassify QuickBooks Live entries before signing the return. Xendoo eliminates that handoff by placing your monthly bookkeeper and signing CPA inside the same workflow.',
      },
      {
        heading: 'Monthly Tier Cliff at $20K to $50K in Expenses',
        body: 'QuickBooks Live jumps from $300/mo to $500/mo once your monthly expenses cross its entry threshold, and that excludes the $99/mo QuickBooks Online Plus subscription. Xendoo Essentials holds at $395/mo all the way up to $50K/mo in monthly expenses, creating a $204/mo base-price gap before taxes even enter the picture.',
      },
      {
        heading: 'Dedicated Team vs Rotating Intuit Pods',
        body: 'With QuickBooks Live, you book video calls through Intuit scheduling queue and frequently explain recurring vendor rules to new bookkeepers. Xendoo assigns a dedicated US bookkeeping team and guarantees a 5th-business-day monthly close so owners can review margins before quarterly estimated taxes are due.',
      },
    ],
    whoShouldSkipBoth:
      'Skip both Xendoo and QuickBooks Live if you are a venture-backed Delaware C-Corp needing full GAAP ASC 606 deferred revenue schedules for a Series A audit — go straight to Pilot. Also skip both if you spend under $15K/mo and already have a $500 Schedule C preparer, where Merritt Bookkeeping flat $250/mo rate wins.',
    faqs: [
      {
        q: 'Can I move from QuickBooks Live to Xendoo without losing historical data?',
        a: 'Yes. Because both services operate inside QuickBooks Online, you simply revoke Intuit Live access and invite your Xendoo team as Accountant Users.',
      },
      {
        q: 'Does QuickBooks Live include my QuickBooks Online subscription?',
        a: 'No. You pay for QuickBooks Online ($35 to $99/mo) on top of the QuickBooks Live monthly bookkeeping fee.',
      },
    ],
  },
  {
    slug: 'xendoo-vs-pilot',
    title: 'Xendoo vs Pilot: Bootstrapped S-Corp vs VC Startup',
    metaTitle: 'Xendoo vs Pilot: 2026 Annual Cost & GAAP Verdict',
    metaDesc: 'Compare Xendoo vs Pilot true annual cost ($5,880 vs $12,638), GAAP accrual vs cash basis, and tax prep pricing.',
    eyebrow: 'Head-to-Head Verdict',
    providerASlug: 'xendoo',
    providerBSlug: 'pilot',
    winnerSlug: 'xendoo',
    winnerHeadline: 'Xendoo saves $6,758/yr for cash-basis LLCs and S-Corps; Pilot wins for VC C-Corps',
    quickAnswer:
      'Pick Xendoo if you run a bootstrapped LLC, S-Corp, agency, or local business — you save $6,758/yr ($5,880 vs $12,638) at $20K–$75K/mo in expenses. Pick Pilot strictly if you are a venture-backed Delaware C-Corp needing GAAP accrual books, deferred SaaS revenue schedules, and federal R&D tax credits.',
    annualDeltaSummary: '$5,880/yr vs $12,638/yr ($6,758 saved with Xendoo)',
    presetEntity: 'scorp',
    presetExpenses: '20k_75k',
    presetTax: 'books_tax',
    presetPayroll: 'none',
    decisionMatrix: [
      { criterion: 'Monthly Base at $20K–$75K/mo', aValue: '$395/mo', bValue: '$849/mo billed annually', edge: 'Xendoo' },
      { criterion: 'Annual Tax Prep Add-On', aValue: '$1,140/yr (1120-S)', bValue: '$2,450–$2,950/yr', edge: 'Xendoo' },
      { criterion: 'GAAP Accrual & Deferred Revenue', aValue: 'Modified Accrual on Growth', bValue: 'Full GAAP Accrual Default', edge: 'Pilot' },
      { criterion: 'R&D Payroll Tax Credit Filing', aValue: 'Not core focus', bValue: 'Native startup R&D add-on', edge: 'Pilot' },
      { criterion: 'Annual Prepay Lock-In', aValue: 'Month-to-month available', bValue: '+20% penalty if paid monthly', edge: 'Xendoo' },
    ],
    deepAnalysis: [
      {
        heading: 'Paying for GAAP Accrual When the IRS Taxes You on Cash',
        body: 'Over 85% of US small businesses under $25M in revenue file federal taxes on a cash basis. Pilot charges $599 to $1,249 per month because its engineering and accounting staff close full GAAP accrual books every month. If you do not have institutional VC investors demanding GAAP board decks, you are burning $5,000 to $7,000 per year on accounting compliance nobody asked for.',
      },
      {
        heading: 'Where Pilot Justifies Its $12,600+ Annual Price Tag',
        body: 'Once a software startup raises a $1.5M+ seed round, collects annual upfront SaaS contracts, and hires US engineers, Pilot pays for itself. Its automated deferred revenue recognition keeps investor metrics accurate, and its R&D tax credit workflow can recover tens of thousands in FICA payroll offsets.',
      },
    ],
    whoShouldSkipBoth:
      'Skip both if you are a solo consultant netting $100K/yr with zero employees and want S-Corp formation plus personal 1040 filing bundled — Collective handles solo S-Corps under one login.',
    faqs: [
      {
        q: 'Do both Xendoo and Pilot use QuickBooks Online?',
        a: 'Yes. Both run on standard QuickBooks Online files, meaning you can start on Xendoo while bootstrapped and upgrade to Pilot before a Series A round without rebuilding your ledger.',
      },
      {
        q: 'Does Pilot charge extra if I pay month-to-month?',
        a: 'Yes. Pilot headline rates assume annual upfront payment; paying monthly adds roughly 20% to the base subscription.',
      },
    ],
  },
  {
    slug: 'xendoo-vs-collective',
    title: 'Xendoo vs Collective: Solo S-Corp vs Growing Team',
    metaTitle: 'Xendoo vs Collective: S-Corp Bookkeeping Verdict',
    metaDesc: 'Compare Xendoo vs Collective for S-Corp bookkeeping, 1120-S filing, Gusto payroll, and W-2 employee eligibility.',
    eyebrow: 'S-Corp Showdown',
    providerASlug: 'xendoo',
    providerBSlug: 'collective',
    winnerSlug: 'xendoo',
    winnerHeadline: 'Collective wins for solo S-Corps under $20K/mo; Xendoo wins the moment you scale or hire',
    quickAnswer:
      'Choose Collective if you are a true business-of-one consultant under $20K/mo in expenses who wants S-Corp formation, solo Gusto payroll, Form 1120-S, and personal Form 1040 bundled for $5,148/yr. Choose Xendoo if you have 1+ W-2 employees, a co-founder, or spend $20K+/mo — Collective strictly disqualifies staffed teams.',
    annualDeltaSummary: 'Xendoo $6,600/yr with W-2 payroll vs Collective ineligible for teams',
    presetEntity: 'scorp',
    presetExpenses: '20k_75k',
    presetTax: 'books_tax',
    presetPayroll: 'w2_1_10',
    decisionMatrix: [
      { criterion: 'W-2 Employee Eligibility', aValue: 'Unlimited via Gusto', bValue: 'Solo owner only (0 staff)', edge: 'Xendoo' },
      { criterion: 'Multi-Owner / Co-Founder Support', aValue: 'Supported', bValue: 'Ineligible', edge: 'Xendoo' },
      { criterion: 'Personal Form 1040 Included', aValue: 'Optional add-on', bValue: 'Included in base', edge: 'Collective' },
      { criterion: 'Solo S-Corp Total Under $20K/mo', aValue: '$5,880/yr + Gusto', bValue: '$5,148/yr all-in', edge: 'Collective' },
      { criterion: 'Monthly Base at $20K–$75K/mo', aValue: '$395/mo', bValue: '$499/mo', edge: 'Xendoo' },
    ],
    deepAnalysis: [
      {
        heading: 'The One-Employee Cliff on Collective',
        body: 'Collective built its entire automation stack around single-member S-Corps with zero outside W-2 employees. That focus keeps solo pricing sharp, but it creates a painful forced migration if your agency or consultancy hires its first full-time W-2 account manager or adds a 50/50 partner. Xendoo paired with Gusto scales cleanly from 1 owner to 50 employees with zero platform switch.',
      },
      {
        heading: 'When Collective Saves You Real Money',
        body: 'If you are an independent developer, designer, or fractional executive billing $120K to $300K a year with low expenses and zero plans to hire W-2 staff, Collective saves roughly $800 to $1,400 per year by bundling solo Gusto payroll, Form 1120-S, and your personal Form 1040.',
      },
    ],
    whoShouldSkipBoth:
      'Skip both if you are netting under $65,000/yr in profit — electing S-Corp status too early costs more in payroll and 1120-S compliance fees than it saves in self-employment tax.',
    faqs: [
      {
        q: 'Can I use contractors on Collective?',
        a: 'Yes, Collective allows 1099 independent contractors, but you cannot add any W-2 employees other than yourself as the solo shareholder.',
      },
      {
        q: 'Does Xendoo file Form 2553 S-Corp elections?',
        a: 'Xendoo CPA team can assist with S-Corp tax setup and quarterly reasonable compensation planning alongside Gusto payroll.',
      },
    ],
  },
  {
    slug: 'best-bench-bookkeeping-alternatives',
    title: 'Best Bench Bookkeeping Alternatives in 2026',
    metaTitle: 'Best Bench Bookkeeping Alternatives (2026 Ledger)',
    metaDesc: 'Ranked 2026 Bench alternatives with true QBO/Xero ownership, 12-month cost totals, and zero proprietary software lock-in.',
    eyebrow: 'Bench Migration Guide',
    providerASlug: 'xendoo',
    providerBSlug: 'merritt-bookkeeping',
    winnerSlug: 'xendoo',
    winnerHeadline: 'Xendoo is the #1 Bench replacement for books + tax; Merritt wins for lowest cash-only price',
    quickAnswer:
      'Bench shutdown taught thousands of US founders one brutal lesson: never let a bookkeeping vendor lock your general ledger inside proprietary software. Xendoo ($5,880/yr with tax filing) is the best direct Bench replacement because it puts you on QuickBooks Online or Xero while keeping monthly books and tax filing under one US team. Merritt ($3,780/yr books only) wins if you already have a separate tax CPA.',
    annualDeltaSummary: 'Xendoo $5,880/yr all-in vs Merritt $3,780/yr books-only',
    presetEntity: 'scorp',
    presetExpenses: '20k_75k',
    presetTax: 'books_tax',
    presetPayroll: 'none',
    decisionMatrix: [
      { criterion: 'Portable QBO / Xero Ownership', aValue: 'Yes (Zero Lock-In)', bValue: 'Yes (Zero Lock-In)', edge: 'Tie' },
      { criterion: 'Bundled Federal & State Tax Prep', aValue: 'Yes ($720–$1,200/yr)', bValue: 'No (External CPA needed)', edge: 'Xendoo' },
      { criterion: 'Monthly Books-Only Cost', aValue: '$395/mo', bValue: '$250/mo + QBO', edge: 'Merritt' },
      { criterion: 'Historical Catch-Up Rate', aValue: '$395/mo flat', bValue: '$190/mo flat', edge: 'Merritt' },
      { criterion: 'Close Speed', aValue: '5th business day', bValue: '10th business day', edge: 'Xendoo' },
    ],
    deepAnalysis: [
      {
        heading: 'Rule #1 After Bench: Own Your Underlying Ledger',
        body: 'Bench forced every customer onto its closed proprietary web app. When Bench abruptly paused operations, owners were left scrambling with flat Excel exports that could not be imported cleanly into QuickBooks Online or Xero. Every top alternative on our shortlist — Xendoo, Merritt, Pilot, and Bookkeeper360 — writes directly to a QBO or Xero subscription billed to your own company.',
      },
      {
        heading: 'How to Rebuild Your Trial Balance After Leaving Bench',
        body: 'Export your Bench year-end balance sheet, general ledger CSV, and last filed tax return. Rather than importing 3 years of raw transaction lines, ask your new bookkeeper to post opening trial balance journal entries as of January 1 of the current tax year inside a fresh QuickBooks Online file, then connect live bank feeds from January 1 forward. This cuts migration fees by 60% to 75%.',
      },
    ],
    whoShouldSkipBoth:
      'Skip both Xendoo and Merritt if you are a foreign-owned US LLC needing Form 5472 compliance under $20K/mo (doola is purpose-built for that) or a VC-backed Delaware C-Corp needing GAAP accrual audits (choose Pilot).',
    faqs: [
      {
        q: 'Can I import my Bench CSV directly into QuickBooks Online?',
        a: 'Not as a 1-click native backup. The cleanest path is entering your ending Balance Sheet as January 1 opening balances in QBO and reconciling the current tax year cleanly.',
      },
      {
        q: 'What is the cheapest way to do a one-time Bench to QBO migration?',
        a: 'Hire a vetted QuickBooks ProAdvisor on Fiverr for a fixed-scope opening balance migration ($300–$600) or use Xendoo onboarding team if switching directly to monthly service.',
      },
    ],
  },
  {
    slug: 'xendoo-vs-merritt-bookkeeping',
    title: 'Xendoo vs Merritt Bookkeeping: Books-Only vs All-In',
    metaTitle: 'Xendoo vs Merritt Bookkeeping: 2026 Cost Breakdown',
    metaDesc: 'Compare Xendoo ($395/mo + bundled tax) vs Merritt ($250/mo flat + external CPA) across 12 months for LLCs and S-Corps.',
    eyebrow: 'Head-to-Head Verdict',
    providerASlug: 'xendoo',
    providerBSlug: 'merritt-bookkeeping',
    winnerSlug: 'xendoo',
    winnerHeadline: 'Merritt wins Bookkeeping Only by $2,160/yr; Xendoo wins S-Corp Books + Tax by $300/yr',
    quickAnswer:
      'Pick Merritt Bookkeeping if you already have a low-cost tax CPA and only want flat-rate $250/mo cash-basis QBO categorization. Pick Xendoo if you are an S-Corp or partnership without a cheap CPA — once you add a typical $2,400 external 1120-S tax fee to Merritt, Xendoo all-in bundle ($5,880/yr) beats Merritt + CPA ($6,180/yr) with faster 5-day closes.',
    annualDeltaSummary: 'Books+Tax: Xendoo $5,880/yr vs Merritt+CPA $6,180/yr',
    presetEntity: 'scorp',
    presetExpenses: '20k_75k',
    presetTax: 'books_tax',
    presetPayroll: 'none',
    decisionMatrix: [
      { criterion: 'Monthly Books Fee at $20K–$75K', aValue: '$395/mo', bValue: '$250/mo + $65 QBO', edge: 'Merritt' },
      { criterion: 'Form 1120-S Tax Filing', aValue: '$1,140/yr bundled', bValue: '$2,400/yr external CPA', edge: 'Xendoo' },
      { criterion: 'Catch-Up Bookkeeping Rate', aValue: '$395/mo', bValue: '$190/mo', edge: 'Merritt' },
      { criterion: 'Xero Support', aValue: 'QBO & Xero', bValue: 'QBO Only', edge: 'Xendoo' },
      { criterion: 'Monthly Close Deadline', aValue: '5th business day', bValue: '10th business day', edge: 'Xendoo' },
    ],
    deepAnalysis: [
      {
        heading: 'The Tax-Prep Crossover Point',
        body: 'Merritt flat $250/mo pricing looks unbeatable until you price out an independent CPA to file Form 1120-S or Form 1065. In 2026, most US CPA firms charge $2,200 to $2,800 for a business return when they did not maintain the monthly books. That single spring invoice erases Merritt entire monthly discount and adds coordination friction between two separate firms.',
      },
      {
        heading: 'Where Merritt Still Dominates',
        body: 'If your business spends $80K to $200K per month on simple cash-basis transactions and you already pay a trusted family or local CPA $1,500/yr to file taxes, Merritt saves you over $4,000/yr compared to Xendoo Growth tier ($695/mo).',
      },
    ],
    whoShouldSkipBoth:
      'Skip both if you need full GAAP accrual revenue recognition for venture investors (Pilot) or inventory-heavy Xero accrual advisory (Bookkeeper360).',
    faqs: [
      {
        q: 'Does Merritt support Xero?',
        a: 'No. Merritt Bookkeeping operates strictly inside QuickBooks Online. If you prefer Xero, choose Xendoo or Bookkeeper360.',
      },
      {
        q: 'Which is cheaper for catching up 12 months of neglected books?',
        a: 'Merritt wins pure cash-basis catch-up at $190/mo ($2,280 for 12 months) vs $395/mo ($4,740) at Xendoo.',
      },
    ],
  },
  {
    slug: 'doola-vs-xendoo-bookkeeping',
    title: 'doola vs Xendoo Bookkeeping: Portal vs QBO Ownership',
    metaTitle: 'doola vs Xendoo Bookkeeping: 2026 Cost & Lock-In',
    metaDesc: 'Compare doola Bookkeeping vs Xendoo on pricing, QBO ownership, Form 5472 for non-US LLCs, and S-Corp 1120-S costs.',
    eyebrow: 'Head-to-Head Verdict',
    providerASlug: 'doola-bookkeeping',
    providerBSlug: 'xendoo',
    winnerSlug: 'xendoo',
    winnerHeadline: 'doola wins for solo & foreign-owned LLCs under $20K/mo; Xendoo wins for US S-Corps & QBO ownership',
    quickAnswer:
      'Choose doola if you are a foreign-owned Single-Member US LLC under $20K/mo needing IRS Form 5472 compliance and bookkeeping in one $4,200/yr bundle. Choose Xendoo if you are a US-based LLC or S-Corp spending $20K+/mo — Xendoo costs $1,170 less per year ($5,880 vs $7,050) and keeps your books on portable QuickBooks Online instead of a closed portal.',
    annualDeltaSummary: 'Under $20K SMLLC: doola $4,200/yr · $20K–$75K S-Corp: Xendoo $5,880/yr',
    presetEntity: 'smllc',
    presetExpenses: 'under20k',
    presetTax: 'books_tax',
    presetPayroll: 'none',
    decisionMatrix: [
      { criterion: 'SMLLC <$20K/mo Books + Tax', aValue: '$4,200/yr', bValue: '$5,460/yr', edge: 'doola' },
      { criterion: 'S-Corp $20K–$75K/mo Books + Tax', aValue: '$7,050/yr', bValue: '$5,880/yr', edge: 'Xendoo' },
      { criterion: 'Ledger Portability', aValue: 'Proprietary doola portal', bValue: 'You own QBO or Xero', edge: 'Xendoo' },
      { criterion: 'Foreign-Owned Form 5472', aValue: 'Core specialty', bValue: 'Not primary focus', edge: 'doola' },
      { criterion: 'Billing Flexibility', aValue: 'Annual prepay for best rate', bValue: 'Monthly billing available', edge: 'Xendoo' },
    ],
    deepAnalysis: [
      {
        heading: 'The Proprietary Portal Trade-Off',
        body: 'doola offers a smooth onboarding experience for new LLCs, especially non-US founders who do not want to wrestle with QuickBooks Online setup. However, just like Bench, storing your bookkeeping inside a vendor-owned portal means you cannot hand a native ledger directly to an outside CPA, lender, or acquirer later. Xendoo builds your books directly in QuickBooks Online or Xero from day one.',
      },
      {
        heading: 'Why Non-US Founders Still Pick doola',
        body: 'For a non-resident operating a single-member Wyoming or Delaware LLC with $5K to $15K in monthly Shopify sales, missing IRS Form 5472 triggers an automatic $25,000 penalty. doola bundles registered agent renewals, Form 5472 filing, and cash bookkeeping for $4,200/yr total, making it the pragmatic choice at early stage.',
      },
    ],
    whoShouldSkipBoth:
      'Skip both if you need full accrual inventory tracking across multiple warehouses (Bookkeeper360) or venture-backed C-Corp GAAP compliance (Pilot).',
    faqs: [
      {
        q: 'Can I switch from doola to Xendoo when my LLC grows?',
        a: 'Yes. Export your year-end P&L and Balance Sheet from doola, open a QuickBooks Online file, and have Xendoo post opening balances for the new fiscal year.',
      },
      {
        q: 'Does doola handle S-Corp 1120-S and Gusto payroll?',
        a: 'doola supports S-Corp returns through higher-tier tax bundles, but Xendoo costs over $1,100 less per year for $20K–$75K/mo S-Corps and runs natively on QBO.',
      },
    ],
  },
  {
    slug: 'quickbooks-live-vs-local-cpa',
    title: 'QuickBooks Live vs Local CPA: Cost & Risk Verdict',
    metaTitle: 'QuickBooks Live vs Local CPA: 2026 Cost Verdict',
    metaDesc: 'Compare QuickBooks Live ($9,388/yr with external CPA) vs a full-service Local CPA ($12,100/yr) and see when Xendoo beats both.',
    eyebrow: 'Cost & Risk Audit',
    providerASlug: 'quickbooks-live',
    providerBSlug: 'local-cpa',
    winnerSlug: 'quickbooks-live',
    winnerHeadline: 'QuickBooks Live saves $2,712/yr over a Local CPA, but Xendoo beats both by $3,500+',
    quickAnswer:
      'QuickBooks Live paired with an annual tax-only CPA costs roughly $9,388/yr for a $20K–$75K/mo S-Corp vs $12,100/yr for a full-service Local CPA doing monthly write-up. However, a bundled US firm like Xendoo ($5,880/yr) undercuts QuickBooks Live by $3,508/yr and removes the two-vendor handoff.',
    annualDeltaSummary: 'QB Live + Tax CPA $9,388/yr vs Full Local CPA $12,100/yr',
    presetEntity: 'scorp',
    presetExpenses: '20k_75k',
    presetTax: 'books_tax',
    presetPayroll: 'none',
    decisionMatrix: [
      { criterion: 'Monthly Write-Up at $20K–$75K', aValue: '$599/mo incl. QBO', bValue: '$800/mo avg metro CPA', edge: 'QB Live' },
      { criterion: 'Form 1120-S Tax Filing', aValue: '$2,200/yr external CPA', bValue: '$2,500/yr in-house', edge: 'Tie' },
      { criterion: 'Tax Strategy & Audit Defense', aValue: 'None', bValue: 'Direct CPA partner', edge: 'Local CPA' },
      { criterion: 'Accrual & Multi-Entity', aValue: 'Not supported', bValue: 'Full support', edge: 'Local CPA' },
      { criterion: 'Catch-Up Pricing Predictability', aValue: '$500–$1,500 fixed cleanup', bValue: '$150–$275/hr uncapped', edge: 'QB Live' },
    ],
    deepAnalysis: [
      {
        heading: 'Why Paying a Local CPA $800/mo for Bank Feeds Makes No Sense',
        body: 'Most small-business owners hire a local CPA for strategic tax advice and accidentally end up paying $150/hr partner-overhead rates for junior staff to categorize Amazon and Uber receipts. Splitting monthly bookkeeping away from a traditional CPA firm saves $2,500 to $6,000 per year immediately.',
      },
      {
        heading: 'The Third Option Most Owners Miss',
        body: 'If you do not have complex multi-entity real estate or cost-segregation needs, neither QuickBooks Live ($9,388/yr with tax) nor a full-service Local CPA ($12,100/yr) is optimal. Xendoo bundles dedicated US bookkeeping and Form 1120-S filing for $5,880/yr — saving $6,220/yr vs a Local CPA.',
      },
    ],
    whoShouldSkipBoth:
      'Skip both if you want predictable monthly bookkeeping plus bundled federal and state tax returns from one US team — Xendoo cuts $3,508/yr off QuickBooks Live and $6,220/yr off a Local CPA.',
    faqs: [
      {
        q: 'Will a local CPA accept QuickBooks Live books at tax time?',
        a: 'Yes, because the file lives in QuickBooks Online, but many CPAs charge a $400 to $800 year-end review fee if balance sheet accounts like loans or owner draws were misclassified.',
      },
      {
        q: 'When should I keep a full-service Local CPA?',
        a: 'Keep a local CPA when you own 5+ rental properties, run multi-state construction job costing, or need active IRS audit representation.',
      },
    ],
  },
  {
    slug: 'bookkeeper360-vs-xendoo',
    title: 'Bookkeeper360 vs Xendoo: Xero Accrual vs Value',
    metaTitle: 'Bookkeeper360 vs Xendoo: 2026 Fee & Xero Verdict',
    metaDesc: 'Compare Bookkeeper360 vs Xendoo across monthly pricing, Xero/QBO support, accrual upgrades, and 1120-S tax prep.',
    eyebrow: 'Head-to-Head Verdict',
    providerASlug: 'bookkeeper360',
    providerBSlug: 'xendoo',
    winnerSlug: 'xendoo',
    winnerHeadline: 'Xendoo saves $2,658/yr for standard LLCs & S-Corps; Bookkeeper360 wins for full-accrual Xero advisory',
    quickAnswer:
      'Choose Xendoo if you are a cash or modified-accrual LLC or S-Corp spending under $75K/mo — you get US-based QBO/Xero bookkeeping plus Form 1120-S filing for $5,880/yr vs $8,538/yr at Bookkeeper360. Choose Bookkeeper360 if you spend $75K+/mo on Xero and need full accrual inventory tracking or fractional CFO forecasting.',
    annualDeltaSummary: 'Xendoo $5,880/yr vs Bookkeeper360 $8,538/yr ($2,658 saved)',
    presetEntity: 'scorp',
    presetExpenses: '20k_75k',
    presetTax: 'books_tax',
    presetPayroll: 'none',
    decisionMatrix: [
      { criterion: 'Monthly Base at $20K–$75K/mo', aValue: '$549/mo', bValue: '$395/mo', edge: 'Xendoo' },
      { criterion: 'Form 1120-S Tax Add-On', aValue: '$1,950/yr', bValue: '$1,140/yr', edge: 'Xendoo' },
      { criterion: 'Xero & QBO Portability', aValue: 'Both supported', bValue: 'Both supported', edge: 'Tie' },
      { criterion: 'Full Accrual + CFO Advisory', aValue: 'Native upgrade path', bValue: 'Limited to Scale tier', edge: 'Bookkeeper360' },
      { criterion: 'Monthly Close SLA', aValue: 'Monthly or weekly', bValue: '5th business day', edge: 'Tie' },
    ],
    deepAnalysis: [
      {
        heading: 'Same Zero-Lock-In Architecture, $2,658/yr Price Gap',
        body: 'Both Xendoo and Bookkeeper360 check every modern hygiene box: US-based accountants, native QuickBooks Online and Xero ownership, and optional tax filing. For service businesses and small agencies under $75K/mo in expenses, Xendoo delivers the same clean monthly P&L and 1120-S return for $2,658 less per year.',
      },
      {
        heading: 'When Bookkeeper360 Earns the Upgrade',
        body: 'If you run an eight-figure-trajectory ecommerce brand using Xero, A2X, and multi-warehouse inventory COGS — or need weekly cash-flow forecasting meetings with a fractional CFO — Bookkeeper360 advisory bench justifies its higher monthly fee.',
      },
    ],
    whoShouldSkipBoth:
      'Skip both if you are a bootstrapped cash-basis firm with a great local tax CPA already — Merritt Bookkeeping saves even more at $250/mo flat.',
    faqs: [
      {
        q: 'Do both Xendoo and Bookkeeper360 support Xero?',
        a: 'Yes. Both are official Xero partners and let you keep full admin ownership of your Xero organization.',
      },
      {
        q: 'Which is better for an ecommerce brand doing $100K/mo in expenses?',
        a: 'Bookkeeper360 has stronger full-accrual inventory and A2X ecommerce workflows at $75K–$200K/mo, though it costs roughly $2,400–$3,400 more per year than Xendoo Scale.',
      },
    ],
  },
];

export function getComparisonBySlug(slug: string): ComparisonSpec | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}
