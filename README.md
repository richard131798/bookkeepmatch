# BookkeepMatch

Compare true annual all-in bookkeeping, 1120-S/1065 tax prep, payroll, and catch-up fees across 8 US bookkeeping services and Bench alternatives.

**Live Web App:** [https://bookkeepmatch.com/](https://bookkeepmatch.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://bookkeepmatch.com/mcp` (server card: `https://bookkeepmatch.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://bookkeepmatch.com/
