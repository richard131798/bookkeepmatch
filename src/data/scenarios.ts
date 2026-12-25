export interface ScenarioSpec {
  slug: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  eyebrow: string;
  recommendedSlug: string;
  secondarySlug: string;
  affiliateStack: { slug: string; role: string; costNote: string }[];
  presetEntity: 'smllc' | 'scorp' | 'multi';
  presetExpenses: 'under20k' | '20k_75k' | '75k_200k';
  presetTax: 'books_only' | 'books_tax';
  presetPayroll: 'none' | 'w2_1_10';
  quickVerdict: string;
  annualBudgetTarget: string;
  pitfalls: string[];
  playbookSteps: { step: string; detail: string }[];
  whoShouldWalkAway: string;
  faqs: { q: string; a: string }[];
}

export const SCENARIOS: ScenarioSpec[] = [
  {
    slug: 'solo-scorp-bookkeeping-and-1120s',
    title: 'Solo S-Corp Bookkeeping, Gusto Payroll & Form 1120-S',
    metaTitle: 'Solo S-Corp Bookkeeping & 1120-S Stack (2026)',
    metaDesc: 'Exact 2026 annual cost stack for solo S-Corps: monthly QBO books, reasonable salary payroll, and Form 1120-S filing.',
    eyebrow: 'S-Corp Buyer Playbook',
    recommendedSlug: 'xendoo',
    secondarySlug: 'collective',
    affiliateStack: [
      { slug: 'xendoo', role: 'Monthly QBO/Xero Books + Form 1120-S', costNote: '$395/mo + $1,140/yr tax' },
      { slug: 'gusto', role: 'S-Corp Officer W-2 Reasonable Salary', costNote: '$46/mo for 1 officer' },
    ],
    presetEntity: 'scorp',
    presetExpenses: '20k_75k',
    presetTax: 'books_tax',
    presetPayroll: 'none',
    quickVerdict:
      'Do not pay a local CPA $12,100/yr to run a solo S-Corp. Pair Xendoo ($5,880/yr with Form 1120-S) with Gusto ($552/yr for 1 officer W-2) for a total stack of $6,432/yr — or use Collective ($5,148/yr) if you spend under $20K/mo and will never hire W-2 staff.',
    annualBudgetTarget: '$5,148 – $6,432 / year all-in',
    pitfalls: [
      'Running zero W-2 officer payroll triggers IRS reclassification of all S-Corp distributions plus back payroll penalties.',
      'Hiring QuickBooks Live ($599/mo) without realizing Form 1120-S adds another $2,200/yr from an outside CPA.',
      'Forgetting to report S-Corp owner health insurance premiums on Box 1 of Form W-2 before December 31.',
    ],
    playbookSteps: [
      { step: '1. Lock Reasonable Officer Salary in Gusto', detail: 'Set up monthly or biweekly W-2 officer payroll in Gusto so federal 941, FUTA, and state unemployment filings run automatically.' },
      { step: '2. Connect Gusto Directly to QBO or Xero', detail: 'Enable native journal mapping so gross wages, employer FICA, and officer health insurance land in the right S-Corp accounts every run.' },
      { step: '3. Close Monthly Books & Bundle Form 1120-S', detail: 'Use Xendoo to close your P&L by the 5th business day and file Form 1120-S plus K-1 by March 15 without paying an outside CPA cleanup fee.' },
    ],
    whoShouldWalkAway:
      'Walk away from S-Corp status entirely if your net business profit is under $65,000/yr — the $1,700+ in annual 1120-S and payroll compliance overhead outweighs the 15.3% self-employment tax savings.',
    faqs: [
      {
        q: 'When is Form 1120-S due for calendar-year S-Corps?',
        a: 'March 15 (or the next business day), one full month before personal Form 1040 returns are due on April 15.',
      },
      {
        q: 'Can I use Gusto with Xendoo?',
        a: 'Yes. Gusto syncs directly into QuickBooks Online and Xero, which Xendoo reconciles every month.',
      },
    ],
  },
  {
    slug: 'ecommerce-inventory-accrual-books',
    title: 'Ecommerce Inventory & Accrual Bookkeeping Stack',
    metaTitle: 'Ecommerce Inventory & Accrual Bookkeeping (2026)',
    metaDesc: 'How Shopify and Amazon FBA sellers avoid distorted cash-basis margins, COGS errors, and payout reconciliation traps.',
    eyebrow: 'Ecommerce Playbook',
    recommendedSlug: 'xendoo',
    secondarySlug: 'bookkeeper360',
    affiliateStack: [
      { slug: 'xendoo', role: 'QBO/Xero Ecommerce Books + Tax Filing', costNote: 'From $395/mo + bundled tax' },
      { slug: 'doola', role: 'Solo / Non-US Shopify LLC <$20K/mo', costNote: 'From $300/mo billed annually' },
    ],
    presetEntity: 'scorp',
    presetExpenses: '20k_75k',
    presetTax: 'books_tax',
    presetPayroll: 'none',
    quickVerdict:
      'Cash-only bookkeepers like QuickBooks Live and Merritt break on Shopify and Amazon FBA stores because net payouts hide merchant fees, refunds, sales tax collected, and inventory COGS. Use Xendoo Growth with A2X on QBO/Xero ($5,880–$9,480/yr) or Bookkeeper360 for multi-warehouse accrual.',
    annualBudgetTarget: '$5,880 – $10,800 / year all-in',
    pitfalls: [
      'Booking net Stripe or Amazon payouts as gross revenue understates sales by 15% to 35% and mismatches Form 1099-K.',
      'Expensing $40,000 of Q4 inventory purchases on cash basis creates fake Q4 losses and massive surprise Q1 taxable profit.',
      'Mixing collected state sales tax into top-line revenue inflates both gross margin and income tax liability.',
    ],
    playbookSteps: [
      { step: '1. Insert an Ecommerce Clearing Connector', detail: 'Connect A2X or Link My Books between Shopify/Amazon and QBO/Xero so every payout splits cleanly into gross sales, refunds, fees, and sales tax liability.' },
      { step: '2. Track Landed Inventory COGS Monthly', detail: 'Hold purchased inventory on the Balance Sheet as an asset and expense COGS only when units actually sell.' },
      { step: '3. Reconcile 1099-K Gross Totals Before Year-End', detail: 'Ensure your QBO gross sales match Shopify, Stripe, and Amazon 1099-K totals to avoid automated IRS underreporting notices.' },
    ],
    whoShouldWalkAway:
      'Walk away from full accrual inventory bookkeeping if you are a digital-product or dropshipping LLC under $15K/mo with zero stocked inventory — cash-basis doola or Xendoo Essentials saves $3,000+/yr.',
    faqs: [
      {
        q: 'Why does QuickBooks Live fail for Amazon FBA sellers?',
        a: 'QuickBooks Live operates strictly on cash basis and cannot split Amazon biweekly settlement statements into gross sales, FBA fees, storage fees, and inventory COGS.',
      },
      {
        q: 'When does an ecommerce brand need full accrual accounting?',
        a: 'Once you carry more than $25,000 in stocked inventory or seek inventory financing and SBA loans where lenders require accurate monthly gross margin.',
      },
    ],
  },
  {
    slug: 'bench-migration-qbo-switch',
    title: 'Bench Migration to QuickBooks Online Without Overpaying',
    metaTitle: 'Bench to QuickBooks Online Migration Guide (2026)',
    metaDesc: 'Step-by-step Bench exit checklist: export CSVs, post Jan 1 opening balances in QBO, and cut cleanup costs by 60%.',
    eyebrow: 'Migration Playbook',
    recommendedSlug: 'xendoo',
    secondarySlug: 'merritt-bookkeeping',
    affiliateStack: [
      { slug: 'xendoo', role: 'Full Ongoing QBO Books + Tax Replacement', costNote: '$395/mo + bundled tax' },
      { slug: 'fiverr-bookkeeper', role: 'Fixed-Fee One-Time QBO Opening Balance Setup', costNote: 'Fixed milestone cleanup' },
    ],
    presetEntity: 'scorp',
    presetExpenses: '20k_75k',
    presetTax: 'books_tax',
    presetPayroll: 'none',
    quickVerdict:
      'Do not pay $3,000+ to manually re-key three years of historical Bench transactions into QuickBooks Online. Archive your Bench PDFs and CSVs, post your prior year-end Balance Sheet as January 1 opening balances in a company-owned QBO file, and move ongoing monthly books + tax to Xendoo.',
    annualBudgetTarget: '$300–$600 one-time setup + $395/mo ongoing',
    pitfalls: [
      'Paying an hourly CPA $200/hr to re-import 2023 and 2024 line items that were already filed on closed tax returns.',
      'Letting a new bookkeeping agency hold the Primary Admin role on your QuickBooks Online billing account.',
      'Leaving PayPal, Stripe, or credit card transfer duplicates uncleaned during the first 60 days on QBO.',
    ],
    playbookSteps: [
      { step: '1. Archive All Bench Exports Locally', detail: 'Download your full general ledger CSV, Income Statement, Balance Sheet, and filed federal/state tax returns for the past 3 years.' },
      { step: '2. Open Your Own QBO or Xero Subscription', detail: 'Register QuickBooks Online under your own email and company card so you never face vendor ledger lock-in again.' },
      { step: '3. Post Jan 1 Trial Balance & Reconcile Current Year', detail: 'Have Xendoo or a fixed-price Fiverr QBO ProAdvisor post ending retained earnings and asset/liability balances as of Jan 1, then connect bank feeds.' },
    ],
    whoShouldWalkAway:
      'Walk away from the Jan 1 shortcut only if you have unfiled prior-year tax returns (2023 or 2024) — in that case you must reconstruct the unfiled years completely before filing.',
    faqs: [
      {
        q: 'Do I need to import 3 years of old transactions into QuickBooks Online?',
        a: 'No. If prior tax returns are already filed, keep the Bench CSVs in cold storage for IRS audit records and start QBO cleanly with January 1 opening balances.',
      },
      {
        q: 'How fast can Xendoo onboard a former Bench client?',
        a: 'Most clean QBO setups with current-year bank feeds connect inside 5 to 10 business days.',
      },
    ],
  },
  {
    slug: 'agency-5-to-15-employees',
    title: 'Agency Bookkeeping & W-2 Payroll Stack (5–15 Staff)',
    metaTitle: 'Agency Bookkeeping & Payroll Stack: 5–15 Staff',
    metaDesc: 'True annual cost for 5–15 employee agencies: QBO/Xero books, Gusto W-2 payroll, 1099 contractor W-9 automation, and 1120-S.',
    eyebrow: 'Agency Operations',
    recommendedSlug: 'xendoo',
    secondarySlug: 'bookkeeper360',
    affiliateStack: [
      { slug: 'xendoo', role: 'Dedicated Monthly Books + 1120-S/1065 Tax', costNote: '$395–$695/mo + tax' },
      { slug: 'gusto', role: 'W-2 Payroll, Benefits & State Filings', costNote: '$40/mo + $6/employee' },
      { slug: 'airslate', role: 'Automated W-9 & Contractor Onboarding', costNote: 'Eliminates Jan 1099 chase' },
    ],
    presetEntity: 'scorp',
    presetExpenses: '75k_200k',
    presetTax: 'books_tax',
    presetPayroll: 'w2_1_10',
    quickVerdict:
      'Agencies with 5 to 15 W-2 employees and freelance contractors outgrow Collective immediately and overpay at local CPAs ($18,460+/yr). Pairing Xendoo ($695/mo at $75K–$200K/mo + $1,140 tax) with Gusto payroll and airSlate W-9 automation keeps your full finance stack around $10,200/yr.',
    annualBudgetTarget: '$6,600 – $10,200 / year all-in',
    pitfalls: [
      'Paying contractors all year without collecting signed Form W-9 upfront, causing frantic January 31 Form 1099-NEC penalties.',
      'Lumping client ad-spend pass-throughs into agency revenue, which pushes you into higher bookkeeping expense tiers unnecessarily.',
      'Running payroll on a legacy bank service that does not map employer taxes and PTO accruals into QBO.',
    ],
    playbookSteps: [
      { step: '1. Automate W-9 Collection Before First Invoice', detail: 'Use airSlate document workflows so every new freelancer signs a W-9 and NDA automatically before accounts payable releases payment.' },
      { step: '2. Separate Pass-Through Client Media Spend', detail: 'Track reimbursable client ad spend on a dedicated clearing account so your true agency gross margin stays accurate.' },
      { step: '3. Sync Gusto & Close by the 5th Business Day', detail: 'Review labor-to-revenue ratio monthly on Xendoo 5-day P&L close so you spot utilization dips before cash tightens.' },
    ],
    whoShouldWalkAway:
      'Walk away from cash-basis monthly bookkeeping once your agency signs multi-quarter retainer contracts over $500K/yr and needs WIP accrual revenue recognition — upgrade to Bookkeeper360 or Pilot.',
    faqs: [
      {
        q: 'Why can agencies not use Collective?',
        a: 'Collective strictly limits membership to solo S-Corp owners with zero W-2 employees.',
      },
      {
        q: 'How much does Gusto cost for a 10-person agency?',
        a: 'Gusto Simple starts at $40/mo base plus $6/person ($100/mo or $1,200/yr for 10 W-2 employees), including automated federal and state payroll filings.',
      },
    ],
  },
  {
    slug: 'catch-up-bookkeeping-back-taxes',
    title: 'Catch-Up Bookkeeping & Unfiled Back Taxes Playbook',
    metaTitle: 'Catch-Up Bookkeeping Cost & Back Taxes Guide',
    metaDesc: 'Compare flat-rate catch-up bookkeeping ($190–$395/mo) vs hourly CPA cleanup ($150–$275/hr) when you are 1–3 years behind.',
    eyebrow: 'Cleanup & Catch-Up',
    recommendedSlug: 'merritt-bookkeeping',
    secondarySlug: 'xendoo',
    affiliateStack: [
      { slug: 'fiverr-bookkeeper', role: 'Fixed-Price Historical QBO Cleanup', costNote: 'Milestone-based fixed quote' },
      { slug: 'xendoo', role: 'Catch-Up Books + Delinquent Tax Return Filing', costNote: '$395/mo per back-month' },
    ],
    presetEntity: 'smllc',
    presetExpenses: 'under20k',
    presetTax: 'books_tax',
    presetPayroll: 'none',
    quickVerdict:
      'Never hand 18 months of uncategorized bank statements to a local CPA billing $200/hr — that invoice routinely hits $5,000+ before a single tax return is drafted. Use a fixed-scope Fiverr QBO ProAdvisor or Merritt ($190/mo per back-month) for cash-basis cleanup, or Xendoo ($395/mo flat) if you need delinquent 1120-S/Schedule C returns filed together.',
    annualBudgetTarget: '$190 – $395 per back-month (fixed)',
    pitfalls: [
      'Signing an open-ended hourly CPA engagement letter during February–April tax crunch.',
      'Commingling personal groceries and rent in the business checking account without tagging owner draws clearly.',
      'Ignoring IRS failure-to-file penalties on Form 1120-S ($245 per shareholder per month late).',
    ],
    playbookSteps: [
      { step: '1. Pull Every Monthly Bank & Credit Card PDF', detail: 'Gather 12 consecutive monthly PDF statements for every business checking, savings, Stripe, PayPal, and credit card account.' },
      { step: '2. Lock a Fixed-Price Per-Month Cleanup Quote', detail: 'Choose Merritt ($190/mo), Xendoo ($395/mo), or a vetted fixed-milestone QBO ProAdvisor on Fiverr before sharing access.' },
      { step: '3. File Delinquent Returns & Request First-Time Abatement', detail: 'Once reconciled P&L and Balance Sheet are complete, file back returns immediately and ask your CPA to request IRS First-Time Penalty Abatement if eligible.' },
    ],
    whoShouldWalkAway:
      'Walk away from DIY or budget cleanup if you have received an active IRS Letter 2205 audit notice or state sales tax subpoena — hire a licensed CPA or Enrolled Agent immediately.',
    faqs: [
      {
        q: 'How much does 12 months of catch-up bookkeeping cost in 2026?',
        a: 'Flat-rate services charge $2,280 at Merritt ($190/mo) or $4,740 at Xendoo ($395/mo). Fixed-scope QBO ProAdvisors on Fiverr often complete clean single-bank-account years for $600 to $1,500.',
      },
      {
        q: 'What is the penalty for filing Form 1120-S late?',
        a: 'The IRS assesses roughly $245 per month per shareholder for late S-Corp returns, up to 12 months, even if the business owes $0 in entity-level tax.',
      },
    ],
  },
  {
    slug: 'real-estate-llc-property-books',
    title: 'Real Estate LLC & Multi-Property Bookkeeping',
    metaTitle: 'Real Estate LLC Bookkeeping & Tax Cost (2026)',
    metaDesc: 'Compare Xendoo, Local CPAs, and QBO Plus class tracking for rental LLCs, depreciation schedules, and Schedule E / Form 1065.',
    eyebrow: 'Real Estate Investors',
    recommendedSlug: 'xendoo',
    secondarySlug: 'local-cpa',
    affiliateStack: [
      { slug: 'xendoo', role: 'Monthly Property Books on QBO Plus Classes', costNote: '$395/mo + tax option' },
      { slug: 'airslate', role: 'Contractor W-9s & Lease/Vendor Docs', costNote: 'Automates 1099-NEC prep' },
    ],
    presetEntity: 'multi',
    presetExpenses: '20k_75k',
    presetTax: 'books_tax',
    presetPayroll: 'none',
    quickVerdict:
      'For 1 to 4 rental properties inside a clean LLC, Xendoo ($5,940/yr with Form 1065) on QuickBooks Online Plus class tracking beats a $12,800/yr local CPA by over $6,800/yr. Switch to a specialized real estate CPA once you cross 5+ doors, run 1031 exchanges, or commission cost segregation studies.',
    annualBudgetTarget: '$5,940/yr (1–4 doors) · $10K+ (5+ doors)',
    pitfalls: [
      'Expensing capital improvements like a $18,000 roof replacement as current-year repairs instead of depreciable 27.5-year assets.',
      'Recording full mortgage payments as interest expense instead of splitting principal paydown, escrow, and interest.',
      'Failing to separate security deposit liabilities from operating rental income.',
    ],
    playbookSteps: [
      { step: '1. Enable Class Tracking per Property Address', detail: 'Use QuickBooks Online Plus classes so every rent deposit, repair bill, and utility charge maps to an exact property P&L.' },
      { step: '2. Split Mortgage Principal, Interest & Escrow Monthly', detail: 'Match your monthly lender statement so principal reduction hits the Balance Sheet and only interest plus taxes/insurance hit expenses.' },
      { step: '3. Maintain a Clean CapEx & Depreciation Schedule', detail: 'Tag every improvement over the $2,500 de minimis safe harbor threshold so your CPA depreciation schedule stays audit-proof.' },
    ],
    whoShouldWalkAway:
      'Walk away from generalist online bookkeepers if you run a real estate syndication with LP/GP preferred return waterfalls, 1031 exchanges, or short-term rental loophole material participation audits — pay for a real estate specialist CPA.',
    faqs: [
      {
        q: 'Can QuickBooks Live track rental properties by address?',
        a: 'QuickBooks Live does not manage depreciation schedules, escrow splits, or multi-property class reporting reliably — use QBO Plus with Xendoo or a real estate bookkeeper.',
      },
      {
        q: 'Do I need a separate LLC bank account for each rental property?',
        a: 'Ideally yes, or at minimum one dedicated LLC checking account per legal entity with strict QBO class tagging per property address.',
      },
    ],
  },
];

export function getScenarioBySlug(slug: string): ScenarioSpec | undefined {
  return SCENARIOS.find((s) => s.slug === slug);
}
