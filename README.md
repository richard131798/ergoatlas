# ErgoAtlas

1:1 BIFMA G1-2013 & ISO 9241-5 ergonomic desk and chair height calculator cross-checked against 22 flagship chairs and 14 standing desks.

**Live Web App:** [https://ergoatlas.com/](https://ergoatlas.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://ergoatlas.com/mcp` (server card: `https://ergoatlas.com/mcp/server-card`).
- **Multilingual Coverage**: Includes localized routes (`/ja/`, `/de/`, `/fr/`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://ergoatlas.com/
