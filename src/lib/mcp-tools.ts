import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import {
  PROVIDERS,
  calculateLedger,
  getProviderBySlug,
  type EntityType,
  type ExpenseTier,
  type TaxNeed,
  type PayrollNeed,
} from '../data/providers';
import { COMPARISONS } from '../data/comparisons';
import { SCENARIOS } from '../data/scenarios';

export const SITE_MCP_QUERIES: string[] = [
  'Calculate true annual US small-business bookkeeping and 1120-S tax cost across 8 providers',
  'Compare Xendoo vs QuickBooks Live, Pilot, Merritt, doola, Collective, and Local CPA',
  'Find the best Bench bookkeeping alternative with QuickBooks Online or Xero ownership',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calculate_annual_bookkeeping_cost',
    title: 'Calculate True Annual Bookkeeping Cost',
    description:
      'Model true 12-month all-in bookkeeping, year-end federal/state tax prep, and W-2 payroll costs across 8 US bookkeeping services.',
    inputSchema: {
      type: 'object',
      properties: {
        entityType: {
          type: 'string',
          enum: ['smllc', 'scorp', 'multi'],
          description: 'US business entity type: smllc, scorp, or multi.',
        },
        monthlyExpenses: {
          type: 'string',
          enum: ['under20k', '20k_75k', '75k_200k'],
          description: 'Monthly operating expense band.',
        },
        taxFiling: {
          type: 'string',
          enum: ['books_only', 'books_tax'],
          description: 'Whether annual business federal/state tax return filing is needed.',
        },
        payrollNeeded: {
          type: 'string',
          enum: ['none', 'w2_1_10'],
          description: 'Whether 1 to 10 W-2 employee payroll is needed.',
        },
      },
    },
    annotations: { readOnlyHint: true },
    handler: (args) => {
      const entity = (['smllc', 'scorp', 'multi'].includes(String(args.entityType))
        ? args.entityType
        : 'scorp') as EntityType;
      const expenses = (['under20k', '20k_75k', '75k_200k'].includes(String(args.monthlyExpenses))
        ? args.monthlyExpenses
        : '20k_75k') as ExpenseTier;
      const taxNeed = (['books_only', 'books_tax'].includes(String(args.taxFiling))
        ? args.taxFiling
        : 'books_tax') as TaxNeed;
      const payrollNeed = (['none', 'w2_1_10'].includes(String(args.payrollNeeded))
        ? args.payrollNeeded
        : 'none') as PayrollNeed;

      const rows = calculateLedger(entity, expenses, taxNeed, payrollNeed);
      const top = rows[0];
      return {
        inputs: { entity, expenses, taxNeed, payrollNeed },
        topMatch: {
          slug: top.provider.slug,
          name: top.provider.name,
          annualTotalUsd: top.annualTotal,
          savingsVsLocalCpaUsd: top.savingsVsCpa,
          url: `${SITE.url}/providers/${top.provider.slug}/`,
        },
        ledger: rows.map((r, idx) => ({
          rank: idx + 1,
          slug: r.provider.slug,
          name: r.provider.name,
          monthlyBaseUsd: r.monthlyBase,
          annualBooksUsd: r.annualBase,
          taxAddonUsd: r.taxAnnual,
          payrollAddonUsd: r.payrollAnnual,
          annualTotalUsd: r.annualTotal,
          savingsVsLocalCpaUsd: r.savingsVsCpa,
          accountingBasis: r.provider.accountingBasis,
          softwareLockIn: r.provider.softwareLockIn,
          catchUpRate: r.provider.catchUpRate,
          ineligibleReason: r.ineligibleReason,
          url: `${SITE.url}/providers/${r.provider.slug}/`,
        })),
      };
    },
  },
  {
    name: 'get_provider_pricing_teardown',
    title: 'Get Bookkeeping Provider Fee Teardown',
    description:
      'Retrieve full 2026 monthly tiers, tax prep add-ons, catch-up fees, QBO/Xero ownership, and Who Should Skip criteria for one provider.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: {
          type: 'string',
          enum: PROVIDERS.map((p) => p.slug),
          description: 'Provider slug such as xendoo, quickbooks-live, pilot, merritt-bookkeeping, doola-bookkeeping, collective, bookkeeper360, or local-cpa.',
        },
      },
      required: ['slug'],
    },
    annotations: { readOnlyHint: true },
    handler: (args) => {
      const p = getProviderBySlug(String(args.slug || ''));
      if (!p) {
        return { error: 'Provider not found', availableSlugs: PROVIDERS.map((x) => x.slug) };
      }
      return {
        slug: p.slug,
        name: p.name,
        tagline: p.tagline,
        monthlyBaseUsd: p.monthlyBase,
        taxAddonAnnualUsd: p.taxAddonAnnual,
        payrollAddonAnnualUsd: p.payrollAddonAnnual,
        accountingBasis: p.accountingBasis,
        softwareLockIn: p.softwareLockIn,
        softwareLockInDetail: p.softwareLockInDetail,
        catchUpRate: p.catchUpRate,
        catchUpWarning: p.catchUpWarning,
        whoShouldBuy: p.whoShouldBuy,
        whoShouldSkip: p.whoShouldSkip,
        url: `${SITE.url}/providers/${p.slug}/`,
      };
    },
  },
  {
    name: 'list_bookkeeping_comparisons',
    title: 'List Bookkeeping Comparisons & Buyer Scenarios',
    description:
      'List all 8 head-to-head bookkeeping comparison verdicts and 6 small-business buyer scenario playbooks on BookkeepMatch.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
    annotations: { readOnlyHint: true },
    handler: () => ({
      comparisons: COMPARISONS.map((c) => ({
        slug: c.slug,
        title: c.title,
        winnerSlug: c.winnerSlug,
        annualDeltaSummary: c.annualDeltaSummary,
        url: `${SITE.url}/compare/${c.slug}/`,
      })),
      scenarios: SCENARIOS.map((s) => ({
        slug: s.slug,
        title: s.title,
        recommendedSlug: s.recommendedSlug,
        annualBudgetTarget: s.annualBudgetTarget,
        url: `${SITE.url}/scenarios/${s.slug}/`,
      })),
    }),
  },
];
