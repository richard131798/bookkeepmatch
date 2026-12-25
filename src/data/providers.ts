export type EntityType = 'smllc' | 'scorp' | 'multi';
export type ExpenseTier = 'under20k' | '20k_75k' | '75k_200k';
export type TaxNeed = 'books_only' | 'books_tax';
export type PayrollNeed = 'none' | 'w2_1_10';

export interface ProviderSpec {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  affiliateSlug: string | null;
  ctaLabel: string;
  monthlyBase: Record<ExpenseTier, number>;
  taxAddonAnnual: Record<EntityType, number>;
  payrollAddonAnnual: number;
  softwareNote: string;
  accountingBasis: string;
  softwareLockIn: 'None' | 'Moderate' | 'High';
  softwareLockInDetail: string;
  taxPrepIncludedInBase: boolean;
  taxPrepNote: string;
  catchUpRate: string;
  catchUpWarning: string;
  bestFor: string;
  soloSCorpOnly?: boolean;
  minTurnaround: string;
  directSupport: string;
  editorialSummary: string;
  pricingBreakdownNotes: string[];
  whoShouldBuy: string[];
  whoShouldSkip: string[];
  migrationChecklist: string[];
  faqs: { q: string; a: string }[];
}

export const ENTITY_LABELS: Record<EntityType, string> = {
  smllc: 'Single-Member LLC',
  scorp: 'S-Corp (1120-S)',
  multi: 'Multi-Member / C-Corp',
};

export const EXPENSE_LABELS: Record<ExpenseTier, string> = {
  under20k: '<$20K/mo',
  '20k_75k': '$20K–$75K/mo',
  '75k_200k': '$75K–$200K/mo',
};

export const TAX_LABELS: Record<TaxNeed, string> = {
  books_only: 'Bookkeeping Only',
  books_tax: 'Bookkeeping + Tax Return',
};

export const PAYROLL_LABELS: Record<PayrollNeed, string> = {
  none: 'No Payroll',
  w2_1_10: '1–10 W-2 Employees',
};

export const PROVIDERS: ProviderSpec[] = [
  {
    slug: 'xendoo',
    name: 'Xendoo',
    shortName: 'Xendoo',
    tagline: 'Dedicated US bookkeeping and CPA tax filing built on QuickBooks Online or Xero',
    affiliateSlug: 'xendoo',
    ctaLabel: 'Check Xendoo Monthly Plans →',
    monthlyBase: { under20k: 395, '20k_75k': 395, '75k_200k': 695 },
    taxAddonAnnual: { smllc: 720, scorp: 1140, multi: 1200 },
    payrollAddonAnnual: 720,
    softwareNote: 'Runs on your own QuickBooks Online or Xero ledger',
    accountingBasis: 'Cash & Modified Accrual',
    softwareLockIn: 'None',
    softwareLockInDetail: 'You keep full admin ownership of your QuickBooks Online or Xero subscription if you ever cancel.',
    taxPrepIncludedInBase: false,
    taxPrepNote: 'Optional bundled federal and state return prepared by Xendoo US CPAs; 1120-S and 1065 filings stay under one roof.',
    catchUpRate: '$395/mo per back-month',
    catchUpWarning: 'Billed at standard monthly tier rate per historical month with zero surprise 2x rush penalty.',
    bestFor: 'US LLCs and S-Corps wanting monthly books plus bundled 1120-S or 1065 tax filing without CPA handoff friction',
    minTurnaround: '5th business day monthly close',
    directSupport: 'Dedicated US team via portal, phone, and Slack-style messaging',
    editorialSummary:
      'Xendoo wins the true annual cost ledger for US S-Corps and multi-member LLCs between $20K and $75K in monthly expenses because its $395/mo Essentials tier covers up to $50K in monthly expenses and pairs directly with a bundled US CPA tax return. Unlike QuickBooks Live or Merritt, you do not have to pay a second outside CPA firm $2,200 to $2,500 every March to clean up your books before filing Form 1120-S.',
    pricingBreakdownNotes: [
      'Essentials tier starts at $395/mo for businesses under $50K in monthly expenses, making it unusually competitive in the $20K–$50K mid-band where competitors jump to $500–$849/mo.',
      'Growth tier moves to $695/mo for $50K–$125K/mo expenses and adds deeper accrual adjustments and higher transaction volume.',
      'Bundled federal and state business tax filing adds roughly $720/yr for Schedule C or $1,140–$1,200/yr for Form 1120-S and Form 1065, cutting $1,000+ off standalone CPA tax prep quotes.',
      'Payroll integrates cleanly with Gusto at $40/mo base plus $6/person, modeled at $720/yr for a typical 1–10 W-2 small team.',
    ],
    whoShouldBuy: [
      'Former Bench clients who want immediate migration onto a QuickBooks Online or Xero file they legally own.',
      'S-Corp owners who need monthly P&L visibility, quarterly estimated tax reminders, and Form 1120-S filed by the same team closing the books.',
      'Service agencies, contractors, and franchises spending $15K to $125K per month who want a guaranteed 5th-business-day close.',
    ],
    whoShouldSkip: [
      'Venture-backed SaaS startups needing full GAAP ASC 606 deferred revenue schedules and board-ready audit packets — choose Pilot instead.',
      'Solo freelancers under $5K/mo in expenses who already have a cheap local tax preparer — Merritt Bookkeeping saves $1,300/yr on cash-only books.',
      'High-SKU manufacturing firms requiring warehouse-level perpetual inventory accounting inside NetSuite or Fishbowl.',
    ],
    migrationChecklist: [
      'Export your full general ledger, trial balance, and prior-year Form 1120-S or Schedule C before onboarding.',
      'Verify that your QBO or Xero billing stays under your company credit card so you retain Primary Admin status.',
      'Connect read-only bank feeds and Gusto payroll journals during week one so historical balances reconcile cleanly.',
    ],
    faqs: [
      {
        q: 'Does Xendoo require proprietary bookkeeping software like Bench did?',
        a: 'No. Xendoo works directly inside QuickBooks Online or Xero. If you leave Xendoo later, your complete chart of accounts, reconciliations, and audit trail remain intact.',
      },
      {
        q: 'How much does Xendoo charge for S-Corp 1120-S tax filing?',
        a: 'When bundled with monthly bookkeeping, Xendoo business tax prep adds roughly $1,140 per year for Form 1120-S and one state return, compared to $2,200 to $2,800 from an external local CPA.',
      },
      {
        q: 'Can Xendoo handle catch-up bookkeeping for prior tax years?',
        a: 'Yes. Xendoo quotes historical catch-up months at the same flat monthly rate as your ongoing tier rather than charging unpredictable hourly CPA rates.',
      },
    ],
  },
  {
    slug: 'quickbooks-live',
    name: 'QuickBooks Live',
    shortName: 'QB Live',
    tagline: 'Intuit cash-basis bookkeeping inside QuickBooks Online without business tax filing',
    affiliateSlug: null,
    ctaLabel: 'Compare vs Xendoo All-In →',
    monthlyBase: { under20k: 399, '20k_75k': 599, '75k_200k': 799 },
    taxAddonAnnual: { smllc: 1200, scorp: 2200, multi: 2500 },
    payrollAddonAnnual: 960,
    softwareNote: 'Requires paid QBO subscription ($35–$99/mo included in model)',
    accountingBasis: 'Cash Basis Only',
    softwareLockIn: 'Moderate',
    softwareLockInDetail: 'You own the QBO file, but Intuit bundles payroll, payments, and add-on subscriptions that raise switching friction.',
    taxPrepIncludedInBase: false,
    taxPrepNote: 'Zero business tax return filing included. S-Corp and partnership owners must hire an outside CPA for 1120-S or 1065.',
    catchUpRate: '$500–$1,500+ mandatory cleanup',
    catchUpWarning: 'Intuit requires a paid upfront QuickBooks Live Cleanup before recurring monthly bookkeeping begins.',
    bestFor: 'Existing QuickBooks Online users who already have a trusted local CPA for tax filing and want cash-basis categorization only',
    minTurnaround: 'Monthly reconciliation within 10–15 days',
    directSupport: 'Scheduled video appointments with rotating Intuit-certified bookkeepers',
    editorialSummary:
      'QuickBooks Live looks affordable on the landing page at $300/mo, but two hidden line items inflate its real annual cost: your separate QuickBooks Online subscription ($99/mo on Plus) and the complete absence of business tax preparation. Once you add $2,200/yr for an external CPA to file Form 1120-S, a $20K–$75K/mo S-Corp pays $9,388/yr — over $3,500 more than Xendoo.',
    pricingBreakdownNotes: [
      'Monthly bookkeeping fees scale sharply by expense volume: $300/mo under $10K–$20K, $500/mo up to $50K–$75K, and $700/mo above $75K.',
      'You must still pay for QuickBooks Online itself, adding $35 to $99 per month depending on whether you need multi-user access or class tracking.',
      'Mandatory upfront Cleanup fees typically start at $500 and climb past $1,500 if bank feeds have uncategorized transfers from prior quarters.',
      'QuickBooks Payroll Core or Premium adds roughly $80/mo ($960/yr) for a 1–10 employee team, costing $240/yr more than Gusto Simple.',
    ],
    whoShouldBuy: [
      'Cash-basis local service firms already locked into QuickBooks Online and QuickBooks Payroll with an existing tax CPA.',
      'Owners who strictly want bank feed categorization and monthly reconciliation without switching platforms.',
    ],
    whoShouldSkip: [
      'S-Corp and partnership owners looking for one-stop bookkeeping plus Form 1120-S or 1065 tax filing.',
      'Ecommerce sellers or agencies needing accrual accounting, COGS inventory tracking, or accounts payable management.',
      'Founders who dislike rotating support pods and want a single named account lead who knows their chart of accounts.',
    ],
    migrationChecklist: [
      'Confirm whether your current QuickBooks Online tier is Essentials or Plus before signing up for Live.',
      'Ask your outside tax CPA whether they will accept QuickBooks Live trial balances without charging an extra year-end review fee.',
      'Audit undeposited funds and PayPal/Stripe clearing accounts before paying for Intuit Cleanup.',
    ],
    faqs: [
      {
        q: 'Does QuickBooks Live file my S-Corp 1120-S or LLC tax return?',
        a: 'No. QuickBooks Live covers monthly cash-basis bookkeeping and reconciliation only. You must pay separately for an external CPA or TurboTax Live Business.',
      },
      {
        q: 'Why is the modeled monthly base higher than Intuit advertised starting price?',
        a: 'Intuit advertises the bookkeeping service fee separately from the required QuickBooks Online software subscription. Our ledger includes both so you see the true out-of-pocket cost.',
      },
      {
        q: 'Does QuickBooks Live support accrual accounting?',
        a: 'No. QuickBooks Live operates strictly on cash basis and excludes accounts receivable aging, inventory COGS adjustments, and deferred revenue schedules.',
      },
    ],
  },
  {
    slug: 'pilot',
    name: 'Pilot',
    shortName: 'Pilot',
    tagline: 'Full GAAP accrual bookkeeping and startup tax prep for venture-backed companies',
    affiliateSlug: null,
    ctaLabel: 'Compare Pilot vs Xendoo →',
    monthlyBase: { under20k: 599, '20k_75k': 849, '75k_200k': 1249 },
    taxAddonAnnual: { smllc: 1950, scorp: 2450, multi: 2950 },
    payrollAddonAnnual: 720,
    softwareNote: 'Runs on standard QuickBooks Online with Pilot accrual engine',
    accountingBasis: 'Full Accrual GAAP',
    softwareLockIn: 'None',
    softwareLockInDetail: 'Pilot posts monthly accrual journals directly into QuickBooks Online so you retain full portable ownership.',
    taxPrepIncludedInBase: false,
    taxPrepNote: 'Pilot Tax is a separate annual engagement starting at $1,950–$2,950/yr, specializing in Delaware C-Corps and R&D tax credits.',
    catchUpRate: '$599–$1,249/mo per back-month',
    catchUpWarning: 'Monthly billing adds a 20% surcharge over annual prepay; historical accrual cleanup is priced at full tier rate.',
    bestFor: 'VC-backed Delaware C-Corps raising institutional rounds that require GAAP accrual books and R&D tax credit filings',
    minTurnaround: '15th of the following month',
    directSupport: 'Dedicated US finance expert + Slack/email workflow',
    editorialSummary:
      'Pilot is the gold standard for seed and Series A Delaware C-Corps that need GAAP-compliant accrual accounting, deferred revenue schedules, and R&D payroll tax credits. For a bootstrapped LLC or S-Corp under $75K/mo in expenses, however, Pilot is massive overkill: its $849/mo base plus $2,450/yr tax fee totals $12,638/yr — more than double Xendoo.',
    pricingBreakdownNotes: [
      'Core tier starts at $599/mo billed annually for startups under $30K/mo in monthly expenses; paying month-to-month adds a 20% markup.',
      'At $20K–$75K/mo in expenses, Pilot steps up to $849/mo ($10,188/yr) before tax preparation or CFO advisory add-ons.',
      'Pilot Tax costs $1,950 to $2,950+ per year for federal and state returns, with Delaware Franchise Tax and R&D credit studies priced as add-ons.',
      'Inventory tracking, multi-entity consolidation, and custom departmental P&L reporting add $150–$400/mo each.',
    ],
    whoShouldBuy: [
      'Venture-backed SaaS and AI startups preparing for institutional due diligence or a Series A financial audit.',
      'Companies claiming federal R&D payroll tax credits that offset up to $500,000 in FICA payroll liability.',
      'High-growth businesses with $100K+ monthly burn that need clean accrual revenue recognition.',
    ],
    whoShouldSkip: [
      'Bootstrapped S-Corps, solo consultants, and local LLCs filing cash-basis taxes — you will overpay by $5,000 to $7,000 per year.',
      'Small businesses that refuse annual upfront prepay commitments to avoid a 20% monthly billing penalty.',
      'Ecommerce stores under $50K/mo in expenses looking for budget-friendly monthly reconciliation.',
    ],
    migrationChecklist: [
      'Confirm whether your investors actually require GAAP accrual books right now or if cash-basis books suffice until Series A.',
      'Budget for the annual upfront payment discount if you choose Pilot; avoid the 20% month-to-month surcharge.',
      'Prepare cap table records and prior Form 1120 returns if using Pilot Tax for a Delaware C-Corp.',
    ],
    faqs: [
      {
        q: 'Why is Pilot twice as expensive as Xendoo or Merritt?',
        a: 'Pilot delivers full GAAP accrual accounting by default, including prepaid expense amortization and deferred SaaS revenue schedules built for venture investors.',
      },
      {
        q: 'Does Pilot lock you into proprietary accounting software?',
        a: 'No. Pilot runs on top of QuickBooks Online, so your underlying ledger remains portable if you move in-house later.',
      },
      {
        q: 'Is Pilot worth it for a single-member LLC or S-Corp?',
        a: 'Rarely. Unless you have complex accrual contracts or institutional investors, a cash-basis LLC or S-Corp pays $5,000+ extra per year for GAAP work it does not need.',
      },
    ],
  },
  {
    slug: 'merritt-bookkeeping',
    name: 'Merritt Bookkeeping',
    shortName: 'Merritt',
    tagline: 'Flat-rate $250/mo cash-basis QuickBooks Online bookkeeping with zero tax prep',
    affiliateSlug: null,
    ctaLabel: 'Compare Merritt vs Xendoo →',
    monthlyBase: { under20k: 285, '20k_75k': 315, '75k_200k': 349 },
    taxAddonAnnual: { smllc: 1100, scorp: 2400, multi: 2800 },
    payrollAddonAnnual: 720,
    softwareNote: '$250/mo flat fee + your own QBO plan ($35–$99/mo included in model)',
    accountingBasis: 'Cash Basis Only',
    softwareLockIn: 'None',
    softwareLockInDetail: 'Merritt works directly in your QuickBooks Online account with zero long-term contracts and full data ownership.',
    taxPrepIncludedInBase: false,
    taxPrepNote: 'Merritt does zero tax filing or tax strategy. You must hire and pay an external CPA every spring.',
    catchUpRate: '$190/mo per historical month',
    catchUpWarning: 'Lowest flat catch-up rate in the market at $190/mo, strictly limited to cash-basis bank feed cleanup.',
    bestFor: 'Cost-conscious businesses that already have a reliable tax CPA and only want clean monthly cash-basis QBO books',
    minTurnaround: 'Monthly reports by the 10th business day',
    directSupport: 'Email and phone support with US bookkeeping team',
    editorialSummary:
      'Merritt Bookkeeping is the undisputed price leader for Bookkeeping Only: $250/mo flat regardless of whether you spend $10K or $150K per month, plus your own QuickBooks Online license. The catch appears at tax time — Merritt files zero tax returns. Once an S-Corp pays an outside CPA $2,400/yr to review the books and file Form 1120-S, Merritt total cost reaches $6,180/yr, slightly higher than Xendoo all-in.',
    pricingBreakdownNotes: [
      'Base bookkeeping fee stays flat at $250/mo across all three expense bands, avoiding the revenue-tier hikes charged by Pilot and QuickBooks Live.',
      'Our ledger adds $35/mo to $99/mo for your required QuickBooks Online subscription so comparisons stay apples-to-apples.',
      'Historical catch-up bookkeeping is priced at a flat $190 per back-month, making Merritt a standout for cleaning up 12 months of neglected bank feeds.',
      'Zero tax filing, zero quarterly tax projections, and zero payroll management — budget $1,100 to $2,800/yr for an outside tax CPA.',
    ],
    whoShouldBuy: [
      'High-expense, low-complexity service businesses spending $75K–$200K/mo that already have a great local tax CPA.',
      'Founders who need 12 to 24 months of cash-basis catch-up done affordably at $190/mo per back-month.',
      'Owners who want zero software lock-in and month-to-month cancellation without annual prepay.',
    ],
    whoShouldSkip: [
      'S-Corp or LLC owners who want one vendor to handle monthly books, tax strategy, and Form 1120-S filing together.',
      'Ecommerce brands with multi-channel inventory, Amazon FBA settlement splits, or accrual COGS requirements.',
      'Companies needing accounts receivable invoicing, bill pay workflows, or CFO advisory calls.',
    ],
    migrationChecklist: [
      'Verify your outside CPA accepts Merritt standard QBO chart of accounts before onboarding.',
      'Budget separately for Gusto payroll and quarterly S-Corp estimated tax vouchers.',
      'Use Merritt $190/mo catch-up rate if you have 6+ months of uncategorized bank transactions.',
    ],
    faqs: [
      {
        q: 'Is Merritt Bookkeeping really $250 per month with no revenue tiers?',
        a: 'Yes. Merritt charges a flat $250/mo for standard cash-basis bookkeeping. You only pay extra for your own QuickBooks Online subscription and any historical catch-up months.',
      },
      {
        q: 'Does Merritt Bookkeeping file federal or state business taxes?',
        a: 'No. Merritt prepares year-end financial statements inside QuickBooks Online, which you hand off to an independent CPA or tax preparer.',
      },
      {
        q: 'How does Merritt compare to Xendoo for an S-Corp?',
        a: 'Merritt is cheaper if you only need bookkeeping and already have a low-cost tax preparer. Once you add a $2,400 external CPA 1120-S fee, Xendoo bundled books-plus-tax costs less overall.',
      },
    ],
  },
  {
    slug: 'doola-bookkeeping',
    name: 'doola Bookkeeping',
    shortName: 'doola',
    tagline: 'Flat-fee LLC bookkeeping and US federal tax compliance for solo and global founders',
    affiliateSlug: 'doola',
    ctaLabel: 'Explore doola Bookkeeping →',
    monthlyBase: { under20k: 300, '20k_75k': 450, '75k_200k': 650 },
    taxAddonAnnual: { smllc: 600, scorp: 1650, multi: 1500 },
    payrollAddonAnnual: 720,
    softwareNote: 'Uses doola bookkeeping portal with automated bank & Stripe/Shopify feeds',
    accountingBasis: 'Cash Basis',
    softwareLockIn: 'High',
    softwareLockInDetail: 'doola runs inside its own proprietary bookkeeping dashboard; leaving requires exporting CSVs and rebuilding inside QBO or Xero.',
    taxPrepIncludedInBase: false,
    taxPrepNote: 'Bundled Total Compliance plans cover IRS Form 5472, 1120 pro-forma, and Schedule C at lower cost than standalone CPAs.',
    catchUpRate: '$250–$350/mo per prior month',
    catchUpWarning: 'Lowest advertised monthly pricing requires annual upfront billing; S-Corp 1120-S filings sit on higher partner tiers.',
    bestFor: 'Single-member US LLCs under $20K/mo in expenses, Shopify sellers, and non-US founders needing Form 5472 compliance',
    minTurnaround: 'Monthly categorization in doola dashboard',
    directSupport: 'Dedicated bookkeeper + email/portal support',
    editorialSummary:
      'doola Bookkeeping wins the lowest all-in cost for Single-Member LLCs under $20K/mo in expenses that need both bookkeeping and federal tax filing, totaling $4,200/yr. It is especially strong for international founders operating a US LLC who must file IRS Form 5472 to avoid $25,000 penalties. Its main trade-off is software lock-in: unlike Xendoo, doola uses a proprietary dashboard rather than QuickBooks Online.',
    pricingBreakdownNotes: [
      'Dedicated Bookkeeping starts around $300/mo billed annually for lower-volume single-member LLCs, rising to $450–$650/mo as transaction volume grows.',
      'Annual federal tax filing add-on averages $600/yr for straightforward Single-Member LLCs and Form 5472 filings, climbing to $1,500–$1,650/yr for S-Corps and partnerships.',
      'Pairs directly with US LLC formation, registered agent renewals, and EIN setup under one vendor.',
      'Requires annual upfront payment to unlock the headline monthly rate; month-to-month flexibility is limited.',
    ],
    whoShouldBuy: [
      'Non-US founders running a Wyoming or Delaware LLC who need Form 5472, 1120 pro-forma, and bookkeeping handled together.',
      'Solo Shopify, Amazon, or digital-product LLCs under $20K/mo in expenses looking for a single bundled compliance bill.',
      'First-time founders who want formation, registered agent, bookkeeping, and federal tax filing in one portal.',
    ],
    whoShouldSkip: [
      'Established US S-Corps spending $20K+/mo that want portable QuickBooks Online or Xero ownership — Xendoo is cheaper and avoids portal lock-in.',
      'Companies that need accrual accounting, job costing, or multi-state W-2 payroll advisory.',
      'Founders who plan to hire an in-house controller within 12 months and need a clean QBO/Xero audit trail.',
    ],
    migrationChecklist: [
      'Download quarterly CSV general ledgers and P&L PDFs as local backups since doola uses a proprietary portal.',
      'Confirm whether your state requires separate annual franchise tax or sales tax filings outside the base bundle.',
      'Verify Form 5472 filing deadlines by April 15 if you are a foreign-owned Single-Member US LLC.',
    ],
    faqs: [
      {
        q: 'Does doola Bookkeeping use QuickBooks Online or its own platform?',
        a: 'doola uses its own proprietary bookkeeping dashboard rather than QuickBooks Online or Xero. You can export financial statements and transaction CSVs, but you cannot transfer a native QBO file.',
      },
      {
        q: 'Why is doola popular with international US LLC owners?',
        a: 'Foreign-owned Single-Member US LLCs face a $25,000 IRS penalty for missing Form 5472. doola bundles Form 5472 compliance and bookkeeping into one flat annual package.',
      },
      {
        q: 'When should I choose Xendoo over doola?',
        a: 'Choose Xendoo once you elect S-Corp status, cross $20K/mo in expenses, or want permanent ownership of a standard QuickBooks Online or Xero ledger.',
      },
    ],
  },
  {
    slug: 'collective',
    name: 'Collective (S-Corp)',
    shortName: 'Collective',
    tagline: 'All-in-one S-Corp formation, bookkeeping, Gusto payroll, and 1120-S filing for solo owners',
    affiliateSlug: null,
    ctaLabel: 'Compare Collective vs Xendoo →',
    monthlyBase: { under20k: 429, '20k_75k': 499, '75k_200k': 649 },
    taxAddonAnnual: { smllc: 0, scorp: 0, multi: 2800 },
    payrollAddonAnnual: 0,
    softwareNote: 'Includes QuickBooks Online + Gusto payroll for 1 solo owner',
    accountingBasis: 'Cash Basis',
    softwareLockIn: 'Moderate',
    softwareLockInDetail: 'QBO is managed under Collective umbrella; you can export or assume billing if you leave, but onboarding is S-Corp specific.',
    taxPrepIncludedInBase: true,
    taxPrepNote: 'Includes Form 1120-S business return and solo owner personal Form 1040 in the base S-Corp membership.',
    catchUpRate: '$299–$399/mo per prior month',
    catchUpWarning: 'Strictly limited to solo businesses-of-one. Hiring a single W-2 employee or adding a co-founder disqualifies your account.',
    bestFor: 'Solo US consultants, freelancers, and creators netting $80K–$250K who want turnkey S-Corp formation, payroll, books, and 1120-S',
    soloSCorpOnly: true,
    minTurnaround: 'Monthly books closed in QBO',
    directSupport: 'Member portal + S-Corp onboarding specialists',
    editorialSummary:
      'Collective bundles S-Corp formation, QuickBooks Online, solo Gusto payroll, monthly bookkeeping, and both Form 1120-S and personal Form 1040 into one subscription ($5,148 to $5,988/yr). For a true business-of-one consultant, it is hard to beat. The hard ceiling is structural: the moment you hire even one W-2 employee or bring on a business partner, Collective cannot support your entity.',
    pricingBreakdownNotes: [
      'Monthly membership runs $429/mo monthly (or ~$349/mo billed annually) for solo S-Corps under $20K/mo in expenses, scaling to $499–$649/mo at higher volumes.',
      'Unlike every other provider on this ledger, solo Gusto payroll and Form 1120-S tax preparation are included at $0 extra add-on.',
      'Multi-member LLCs, C-Corps, and any company with W-2 employees beyond the solo owner are ineligible and must migrate to Xendoo or Bookkeeper360.',
      'Onboarding includes S-Corp Form 2553 election and reasonable salary benchmarking.',
    ],
    whoShouldBuy: [
      'Solo consultants, developers, designers, and coaches netting over $80K/yr who have zero plans to hire W-2 staff.',
      'Single-member LLC owners ready to elect S-Corp status and wanting formation, payroll, and taxes under one login.',
    ],
    whoShouldSkip: [
      'Any business with 1 or more W-2 employees or a co-founder — Collective strictly serves solo S-Corps.',
      'High-volume ecommerce or real estate LLCs holding inventory or depreciable properties.',
      'Founders who already have an established S-Corp and Gusto account and want lower ongoing monthly fees.',
    ],
    migrationChecklist: [
      'Verify you meet the solo-owner eligibility rule before paying the onboarding fee.',
      'Confirm whether your state has an S-Corp franchise tax minimum like California $800 before filing Form 2553.',
      'If you plan to hire W-2 staff within 12 months, start directly with Xendoo + Gusto to avoid migrating twice.',
    ],
    faqs: [
      {
        q: 'Can I use Collective if I have 2 W-2 employees or a business partner?',
        a: 'No. Collective is strictly built for single-owner S-Corps with zero additional W-2 employees. Multi-owner or staffed teams should use Xendoo or Bookkeeper360 with Gusto.',
      },
      {
        q: 'Does Collective include Form 1120-S and personal tax filing?',
        a: 'Yes. Collective includes Form 1120-S business filing and the solo owner personal Form 1040 inside its membership fee, along with solo Gusto payroll.',
      },
      {
        q: 'Is Collective cheaper than Xendoo for a solo S-Corp?',
        a: 'For a solo S-Corp under $20K/mo that also needs Gusto payroll and personal 1040 prep, Collective is roughly $500–$800 cheaper per year. Once you pass $20K/mo or add any team member, Xendoo wins.',
      },
    ],
  },
  {
    slug: 'bookkeeper360',
    name: 'Bookkeeper360',
    shortName: 'Bookkeeper360',
    tagline: 'US-based Xero and QuickBooks Online bookkeeping with accrual and CFO advisory tiers',
    affiliateSlug: null,
    ctaLabel: 'Compare Bookkeeper360 vs Xendoo →',
    monthlyBase: { under20k: 399, '20k_75k': 549, '75k_200k': 899 },
    taxAddonAnnual: { smllc: 1200, scorp: 1950, multi: 2250 },
    payrollAddonAnnual: 900,
    softwareNote: 'Runs on your own Xero or QuickBooks Online file',
    accountingBasis: 'Cash or Full Accrual',
    softwareLockIn: 'None',
    softwareLockInDetail: 'Full portability on Xero or QuickBooks Online; Bookkeeper360 also includes a clean KPI dashboard synced to your ledger.',
    taxPrepIncludedInBase: false,
    taxPrepNote: 'Bookkeeper360 Tax is quoted separately starting at $1,200 for Schedule C and $1,950–$2,250+ for 1120-S and 1065 returns.',
    catchUpRate: '$399+/mo per historical month',
    catchUpWarning: 'Accrual tier and weekly bookkeeping upgrades push monthly costs to $899–$1,200+ quickly.',
    bestFor: 'Xero-native ecommerce and agency businesses spending $50K–$200K/mo that want accrual books and optional fractional CFO support',
    minTurnaround: 'Monthly or weekly close options',
    directSupport: 'Dedicated US accountant + video review calls',
    editorialSummary:
      'Bookkeeper360 is a strong US-based Xero and QuickBooks Online partner with genuine accrual capabilities and fractional CFO add-ons. Where it loses the annual ledger against Xendoo is total price: at $20K–$75K/mo in expenses, Bookkeeper360 monthly base ($549/mo) plus 1120-S tax prep ($1,950/yr) totals $8,538/yr — $2,658 more per year than Xendoo for comparable cash or modified accrual books.',
    pricingBreakdownNotes: [
      'Monthly cash-basis plans start at $399/mo under $20K/mo in expenses, stepping to $549/mo in the $20K–$75K band and $899/mo at $75K–$200K.',
      'Full accrual accounting and weekly reconciliation frequency carry significant monthly surcharges over the base cash tier.',
      'Tax filing is billed separately at $1,200 to $2,250+ per entity return, plus state filings.',
      'Managed payroll administration through Gusto or ADP adds roughly $75/mo ($900/yr) including software fees.',
    ],
    whoShouldBuy: [
      'Xero-first agencies and ecommerce brands with $75K+/mo in expenses that need full accrual inventory and A2X clearing.',
      'Growing teams that want a path to fractional CFO forecasting without switching accounting firms later.',
    ],
    whoShouldSkip: [
      'Cash-basis LLCs and S-Corps under $75K/mo — Xendoo delivers dedicated US bookkeeping plus 1120-S filing for $2,600+ less per year.',
      'Budget-focused solo operators who just need clean QBO reconciliation.',
    ],
    migrationChecklist: [
      'Decide up front whether you truly need accrual or if cash-basis books meet your lender and tax requirements.',
      'Ask for a written annual quote covering both monthly books and Form 1120-S or 1065 before signing.',
      'Keep your Xero or QBO subscription under your own company billing profile.',
    ],
    faqs: [
      {
        q: 'Is Bookkeeper360 better for Xero or QuickBooks Online?',
        a: 'Bookkeeper360 is historically a Xero Platinum Partner and excels with Xero + A2X ecommerce stacks, though it supports QuickBooks Online as well.',
      },
      {
        q: 'Does Bookkeeper360 include business tax filing in its monthly fee?',
        a: 'No. Business tax preparation is a separate annual add-on typically ranging from $1,200 for Schedule C to $1,950+ for Form 1120-S.',
      },
      {
        q: 'How does Bookkeeper360 compare to Xendoo?',
        a: 'Both offer US teams and zero software lock-in on Xero or QBO. Xendoo costs $2,000 to $2,700 less per year for standard LLC and S-Corp books plus tax filing, while Bookkeeper360 offers deeper full-accrual and CFO tiers.',
      },
    ],
  },
  {
    slug: 'local-cpa',
    name: 'Local Independent CPA',
    shortName: 'Local CPA',
    tagline: 'Traditional metro CPA firm monthly write-up, advisory, and year-end tax filing',
    affiliateSlug: null,
    ctaLabel: 'Compare Local CPA vs Xendoo →',
    monthlyBase: { under20k: 550, '20k_75k': 800, '75k_200k': 1250 },
    taxAddonAnnual: { smllc: 1200, scorp: 2500, multi: 3200 },
    payrollAddonAnnual: 960,
    softwareNote: 'Typically runs on client-owned QBO or desktop QuickBooks',
    accountingBasis: 'Cash or Full Accrual GAAP',
    softwareLockIn: 'None',
    softwareLockInDetail: 'You own your QuickBooks file, though some legacy firms still keep files on local firm servers.',
    taxPrepIncludedInBase: false,
    taxPrepNote: 'Billed separately every spring; metro CPA firms average $2,500 for Form 1120-S and $3,200+ for multi-member Form 1065.',
    catchUpRate: '$150–$275/hr uncapped',
    catchUpWarning: 'Hourly catch-up billing during Q1 tax season routinely crosses $3,500–$6,000 with no fixed cap.',
    bestFor: 'Complex multi-entity real estate portfolios, multi-state nexus audits, and businesses requiring in-person estate or M&A tax planning',
    minTurnaround: 'Quarterly or 20–30 day monthly lag',
    directSupport: 'Direct partner email/phone (slow response Feb–Apr)',
    editorialSummary:
      'A local independent CPA firm is our baseline benchmark on BookkeepMatch. At $800/mo for monthly write-up plus $2,500 for Form 1120-S, a typical $20K–$75K/mo S-Corp pays $12,100/yr — more than double Xendoo ($5,880/yr). Local CPAs earn their premium only when you have complex multi-entity real estate depreciation, cost segregation studies, or state sales tax audits.',
    pricingBreakdownNotes: [
      'Metro US CPA firms typically charge $550 to $1,250/mo for monthly bookkeeping write-up because staff accountants bill at $125–$175/hr.',
      'Standalone Form 1120-S preparation averages $2,500/yr in 2026, while multi-member Form 1065 partnership returns average $3,200/yr.',
      'Historical catch-up work is rarely fixed-fee; hourly billing at $150–$275/hr creates wide cost overruns when receipts are messy.',
      'Many small businesses save $4,000+ per year by using Merritt or Xendoo for monthly books and retaining a local CPA strictly for complex tax strategy.',
    ],
    whoShouldBuy: [
      'Real estate investors with 5+ rental LLCs, 1031 exchanges, and cost segregation schedules.',
      'Multi-state construction or medical practices facing specialized state licensing or audit rules.',
      'Founders actively planning a business sale, partner buyout, or estate restructuring.',
    ],
    whoShouldSkip: [
      'Standard service LLCs, S-Corps, and agencies with clean bank feeds — you are paying CPA partner overhead for routine monthly categorization.',
      'Founders who need 5th-business-day monthly P&L closes rather than quarterly catch-up summaries.',
      'Owners needing fixed-price historical cleanup without open-ended hourly invoices.',
    ],
    migrationChecklist: [
      'Request an electronic copy of your QBO/Xero admin access and last two filed business tax returns.',
      'Confirm whether your local CPA prefers to keep tax-only advisory while you move monthly bookkeeping to a flat-fee provider.',
      'Avoid switching between February 15 and April 15 when local firms are at peak filing capacity.',
    ],
    faqs: [
      {
        q: 'Why do local CPA firms charge so much for monthly bookkeeping?',
        a: 'Traditional CPA firms staff monthly write-up with degreed accountants billing $125 to $250 per hour instead of using standardized cloud reconciliation workflows.',
      },
      {
        q: 'Can I keep my local CPA for taxes and use an online bookkeeper for monthly books?',
        a: 'Yes. Pairing a flat-rate QBO bookkeeper like Merritt ($3,780/yr) with a local CPA for annual tax filing ($2,400/yr) cuts typical CPA write-up costs in half.',
      },
      {
        q: 'When is a local CPA actually worth $12,000+ per year?',
        a: 'When you manage multi-entity real estate holdings, complex partnership K-1 waterfall allocations, or active IRS/state audit representation.',
      },
    ],
  },
];

export interface LedgerRow {
  provider: ProviderSpec;
  monthlyBase: number;
  annualBase: number;
  taxAnnual: number;
  payrollAnnual: number;
  annualTotal: number;
  ineligibleReason: string | null;
  savingsVsCpa: number;
}

export function calculateLedger(
  entity: EntityType,
  expenses: ExpenseTier,
  taxNeed: TaxNeed,
  payrollNeed: PayrollNeed
): LedgerRow[] {
  const rows: LedgerRow[] = PROVIDERS.map((p) => {
    const monthlyBase = p.monthlyBase[expenses];
    const annualBase = monthlyBase * 12;
    const taxAnnual = taxNeed === 'books_tax' ? p.taxAddonAnnual[entity] : 0;
    const payrollAnnual = payrollNeed === 'w2_1_10' ? p.payrollAddonAnnual : 0;

    let ineligibleReason: string | null = null;
    if (p.soloSCorpOnly) {
      if (entity === 'multi') {
        ineligibleReason = 'Solo S-Corp only — ineligible for multi-member or C-Corp';
      } else if (payrollNeed === 'w2_1_10') {
        ineligibleReason = 'Solo S-Corp only — ineligible for W-2 employee teams';
      }
    }

    const annualTotal = annualBase + taxAnnual + payrollAnnual;
    return {
      provider: p,
      monthlyBase,
      annualBase,
      taxAnnual,
      payrollAnnual,
      annualTotal,
      ineligibleReason,
      savingsVsCpa: 0,
    };
  });

  const cpaRow = rows.find((r) => r.provider.slug === 'local-cpa');
  const cpaTotal = cpaRow ? cpaRow.annualTotal : 12100;

  for (const r of rows) {
    r.savingsVsCpa = cpaTotal - r.annualTotal;
  }

  // Sort eligible providers first by lowest true annual all-in cost, ineligible at bottom
  rows.sort((a, b) => {
    if (a.ineligibleReason && !b.ineligibleReason) return 1;
    if (!a.ineligibleReason && b.ineligibleReason) return -1;
    return a.annualTotal - b.annualTotal;
  });

  return rows;
}

export function getProviderBySlug(slug: string): ProviderSpec | undefined {
  return PROVIDERS.find((p) => p.slug === slug);
}
