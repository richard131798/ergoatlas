import { createMfWorker } from '@mf/core/worker';
import { SITE } from './config/site';
import { SITE_MCP_QUERIES, SITE_MCP_TOOLS } from './lib/mcp-tools';
import { ERGO_ITEMS } from './data/ergoData';

const baseWorker = createMfWorker({
  site: SITE,
  mcpTools: SITE_MCP_TOOLS,
  mcpQueries: SITE_MCP_QUERIES,
});

/**
 * Strip redundant generic category words that degrade manufacturer/dealer search results
 * across US, DE, FR, and JP storefronts.
 */
function sanitizeDealerQuery(raw: string): string {
  return raw
    .replace(
      /\b(?:ergonomic\s+office\s+chair|office\s+chair|standing\s+desk|sit[- ]stand\s+desk|height[- ]adjustable\s+desk|gaming\s+chair)\b/gi,
      ''
    )
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Verified per-dealer search URL templates used ONLY when ?q=<model-slug> is passed
 * AND the active D1 affiliate row still points to the bare default fallback URL (or contains {q}).
 * Custom tracking/affiliate URLs saved in D1 are preserved untouched.
 * Note: Stores whose search endpoints return 404 or rely on geo-routing (`steelcase`, `okamura-jp`,
 * `okamura-global`, `secretlab-jp`, `vitra`, `humanscale`, `ikea`, `autonomous`, `ergotron`)
 * intentionally omit search templates so `/api/go` lands directly on their verified canonical URLs.
 */
const DEALER_SEARCH_TEMPLATES: Record<string, string> = {
  secretlab: 'https://secretlab.co/search?q={q}',
  'herman-miller': 'https://store.hermanmiller.com/search?q={q}',
  'herman-miller-de': 'https://destore.hermanmiller.com/search?q={q}',
  'herman-miller-fr': 'https://frstore.hermanmiller.com/search?q={q}',
  'steelcase-de': 'https://de.steelcase.com/search?q={q}',
  'steelcase-fr': 'https://fr.steelcase.com/search?q={q}',
  flexispot: 'https://www.flexispot.com/catalogsearch/result/?q={q}',
  uplift: 'https://www.upliftdesk.com/search/?q={q}',
  haworth: 'https://store.haworth.com/search?q={q}',
  'haworth-eu': 'https://shopping.haworth.com/search?q={q}',
  branch: 'https://www.branchfurniture.com/search?q={q}',
  desky: 'https://desky.com/search?q={q}',
  'flexispot-de': 'https://www.flexispot.de/catalogsearch/result/?q={q}',
  'secretlab-eu': 'https://secretlab.eu/search?q={q}',
  'interstuhl-de': 'https://www.interstuhl.com/de-de/suche?q={q}',
  'interstuhl-fr': 'https://www.interstuhl.com/fr-fr/recherche?q={q}',
  'flexispot-fr': 'https://www.flexispot.fr/catalogsearch/result/?q={q}',
  'flexispot-jp': 'https://www.flexispot.jp/catalogsearch/result/?q={q}',
  'kagg-jp': 'https://www.kagg.jp/search/?q={q}',
};

/**
 * Per-dealer brand stock guard:
 * - Every retailer (including multi-brand `kagg-jp`) strictly validates that the requested
 *   model/brand is genuinely stocked by that store before rewriting `?q=...`.
 * - Unstocked brand queries fall back cleanly to the dealer's bare catalog URL.
 */
const DEALER_BRAND_MATCHERS: Record<string, RegExp> = {
  'kagg-jp':
    /\b(?:herman|aeron|embody|mirra|sayl|jarvis|steelcase|leap|gesture|karman|amia|solo|haworth|fern|zody|okamura|contessa|sylphy|vitra|interstuhl|humanscale|freedom)\b/i,
  'herman-miller': /\b(?:aeron|embody|mirra|sayl|jarvis|herman)\b/i,
  'herman-miller-de': /\b(?:aeron|embody|mirra|sayl|jarvis|herman)\b/i,
  'herman-miller-fr': /\b(?:aeron|embody|mirra|sayl|jarvis|herman)\b/i,
  steelcase: /\b(?:steelcase|leap|gesture|karman|amia|solo)\b/i,
  'steelcase-de': /\b(?:steelcase|leap|gesture|karman|amia|solo)\b/i,
  'steelcase-fr': /\b(?:steelcase|leap|gesture|karman|amia|solo)\b/i,
  haworth: /\b(?:fern|zody|haworth)\b/i,
  'haworth-eu': /\b(?:fern|zody|haworth)\b/i,
  secretlab: /\b(?:secretlab|titan|magnus)\b/i,
  'secretlab-eu': /\b(?:secretlab|titan|magnus)\b/i,
  'secretlab-jp': /\b(?:secretlab|titan|magnus)\b/i,
  uplift: /\buplift\b/i,
  flexispot: /\b(?:flexispot|e7q?|e5)\b/i,
  'flexispot-de': /\b(?:flexispot|e7q?|e5)\b/i,
  'flexispot-fr': /\b(?:flexispot|e7q?|e5)\b/i,
  'flexispot-jp': /\b(?:flexispot|e7q?|e5)\b/i,
  branch: /\b(?:branch|verve)\b/i,
  desky: /\bdesky\b/i,
  'interstuhl-de': /\b(?:interstuhl|every|everyis1)\b/i,
  'interstuhl-fr': /\b(?:interstuhl|every|everyis1)\b/i,
  'okamura-jp': /\b(?:okamura|contessa|sylphy)\b/i,
  'okamura-global': /\b(?:okamura|contessa|sylphy)\b/i,
  vitra: /\b(?:vitra|id\s*trim)\b/i,
  humanscale: /\b(?:humanscale|freedom)\b/i,
  ikea: /\b(?:ikea|mittzon)\b/i,
  autonomous: /\b(?:autonomous|smartdesk)\b/i,
  ergotron: /\b(?:ergotron|lx|hx|monitor)\b/i,
};

function dealerStocksQuery(pSlug: string, matchText: string): boolean {
  if (!(pSlug in DEALER_BRAND_MATCHERS)) return false;
  return DEALER_BRAND_MATCHERS[pSlug].test(matchText);
}

export default {
  async fetch(request: Request, env: any, ctx: any): Promise<Response> {
    const url = new URL(request.url);
    // Delegate directly to @mf/core worker first (preserves Worker 404-Only Alias Law)
    const res = await baseWorker.fetch(request, env, ctx);

    // Upgrade /api/go?p=<dealer>&q=<model-slug> from bare fallback URL to clean model-specific search URL
    if (url.pathname === '/api/go' && res.status === 302) {
      const pSlug = (url.searchParams.get('p') || '').trim().toLowerCase();
      const qParam = (url.searchParams.get('q') || '').trim().toLowerCase();
      let loc = res.headers.get('Location') || '';
      let rewritten = false;

      if (qParam && loc) {
        const defAff = (SITE.defaultAffiliates as readonly any[]).find((a) => a.slug === pSlug);
        const tpl = DEALER_SEARCH_TEMPLATES[pSlug];
        const matchedItem = ERGO_ITEMS.find((item) => item.slug === qParam);
        const rawQuery = matchedItem
          ? matchedItem.dealerQuery
          : qParam.replace(/[^a-z0-9 +-]/gi, ' ').trim();
        const queryStr = sanitizeDealerQuery(rawQuery) || rawQuery;
        const matchText = matchedItem
          ? `${matchedItem.brand} ${matchedItem.name} ${matchedItem.slug} ${queryStr}`
          : `${qParam} ${queryStr}`;

        if (queryStr && dealerStocksQuery(pSlug, matchText)) {
          if (loc.includes('{q}')) {
            loc = loc.replace(/\{q\}/g, encodeURIComponent(queryStr));
            rewritten = true;
          } else if (tpl && tpl.includes('{q}') && defAff && loc === defAff.url) {
            loc = tpl.replace(/\{q\}/g, encodeURIComponent(queryStr));
            rewritten = true;
          }
        } else if (loc.includes('{q}') && defAff) {
          loc = defAff.url;
          rewritten = true;
        }
      }

      if (rewritten) {
        const headers = new Headers(res.headers);
        headers.set('Location', loc);
        return new Response(res.body, { status: 302, headers });
      }
    }

    return res;
  },
};
