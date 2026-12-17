import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import {
  ERGO_ITEMS,
  CHAIRS,
  DESKS,
  COMPARISONS,
  WORKBENCH_BOUNDS,
  SPEC_VERIFIED_ISO,
  computeBiomechanics,
  scoreItemFit,
  rankItemsForBio,
  getEffectiveDeskRange,
  getItem,
  getComparison,
  cmToInches,
  normalizeDesktopThicknessCm,
  type ItemCategory,
  type ProportionType,
  type ShoeHeightCm,
  type MonitorInches,
  type DesktopThicknessCm,
} from '../data/ergoData';

/**
 * ErgoAtlas read-only MCP tools exposed via:
 *   - POST /mcp (Streamable HTTP JSON-RPC 2.0)
 *   - GET  /mcp/server-card (SEP-2127 Server Card)
 *   - GET  /.well-known/ai-catalog.json (ARD 1.0)
 *   - Browser WebMCP (document.modelContext / navigator.modelContext)
 */
export const SITE_MCP_QUERIES: string[] = [
  'Calculate exact BIFMA G1-2013 desk height, chair seat height, and Aeron/Secretlab size for a 160 cm (5\'3") user',
  'List all ANSI/BIFMA G1-compliant standing desks under $800 in ErgoAtlas',
  'Compare Herman Miller Aeron Size B vs Steelcase Leap V2 seat depth, height travel, and walk-away trade-offs',
];

function findItemByQuery(input: unknown) {
  const raw = String(input || '').trim().toLowerCase();
  if (!raw) return null;
  const exact = ERGO_ITEMS.find((i) => i.slug === raw || i.name.toLowerCase() === raw);
  if (exact) return exact;
  return (
    ERGO_ITEMS.find(
      (i) =>
        i.slug.includes(raw) ||
        i.name.toLowerCase().includes(raw) ||
        i.dealerQuery.toLowerCase() === raw ||
        raw.includes(i.slug)
    ) || null
  );
}

function parseShoeCm(val: unknown): ShoeHeightCm {
  const num = Number(val);
  if (num === 0) return 0;
  if (num === 3.5) return 3.5;
  return 2.5;
}

function parseProportion(val: unknown): ProportionType {
  const s = String(val || 'balanced').trim().toLowerCase();
  if (s === 'long-legs' || s === 'long-torso') return s;
  return 'balanced';
}

function parseMonitorInches(val: unknown): MonitorInches {
  const n = Number(val);
  if (n === 24 || n === 27 || n === 32 || n === 34 || n === 49) return n;
  return 27;
}

function parseDesktopThicknessCm(val: unknown): DesktopThicknessCm {
  const n = Number(val);
  return normalizeDesktopThicknessCm(Number.isFinite(n) ? n : 2.5);
}

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calculate_workstation_ergonomics',
    title: 'Calculate Workstation Biomechanics & Hardware Fit (BIFMA G1-2013 / ISO 9241-5)',
    description:
      'Compute exact seated desk height, standing desk height, seat pan height, seat pan depth, monitor top-bezel eye-line, fixed-desk shrug delta, footrest height, 2D Height × Weight Aeron/Secretlab sizing, and top 5 mechanically matched chairs & standing desks normalized for desktop thickness.',
    inputSchema: {
      type: 'object',
      properties: {
        height_cm: {
          type: 'number',
          description: `User standing barefoot height in centimeters (${WORKBENCH_BOUNDS.heightMinCm}–${WORKBENCH_BOUNDS.heightMaxCm} cm).`,
        },
        weight_kg: {
          type: 'number',
          description: `Optional user body weight in kilograms (${WORKBENCH_BOUNDS.weightMinKg}–${WORKBENCH_BOUNDS.weightMaxKg} kg, default ${WORKBENCH_BOUNDS.defaultWeightKg}) for 2D Aeron A/B/C, Secretlab S/R/XL sizing, and chair load-limit checks.`,
        },
        shoe_cm: {
          type: 'number',
          enum: [0, 2.5, 3.5],
          description: 'Footwear heel thickness in cm: 0 (barefoot/socks), 2.5 (sneakers/indoor, default), 3.5 (boots/dress shoes).',
        },
        proportion: {
          type: 'string',
          enum: ['balanced', 'long-legs', 'long-torso'],
          description: 'Leg-to-torso anthropometric proportion (default "balanced").',
        },
        monitor_inches: {
          type: 'number',
          enum: [24, 27, 32, 34, 49],
          description: 'Primary display diagonal in inches (default 27).',
        },
        fixed_desk_cm: {
          type: 'number',
          description: 'Optional current fixed desk height in cm (default 74 cm / 29.1").',
        },
        desktop_thickness_cm: {
          type: 'number',
          enum: [0, 1.9, 2.5, 3.8],
          description: 'Optional desktop slab thickness in cm for normalizing frame-only vs top-included standing desk specs: 0 (frame-only), 1.9 (3/4" bamboo), 2.5 (1" standard, default), 3.8 (1.5" butcher block).',
        },
      },
      required: ['height_cm'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const bio = computeBiomechanics({
        heightCm: Number(args.height_cm ?? WORKBENCH_BOUNDS.defaultHeightCm),
        weightKg:
          typeof args.weight_kg === 'number' && Number.isFinite(args.weight_kg)
            ? args.weight_kg
            : WORKBENCH_BOUNDS.defaultWeightKg,
        shoeCm: parseShoeCm(args.shoe_cm),
        proportion: parseProportion(args.proportion),
        monitorInches: parseMonitorInches(args.monitor_inches),
        fixedDeskCm:
          typeof args.fixed_desk_cm === 'number' && Number.isFinite(args.fixed_desk_cm)
            ? args.fixed_desk_cm
            : WORKBENCH_BOUNDS.defaultFixedDeskCm,
        desktopThicknessCm:
          args.desktop_thickness_cm !== undefined
            ? parseDesktopThicknessCm(args.desktop_thickness_cm)
            : WORKBENCH_BOUNDS.defaultDesktopThicknessCm,
      });

      const topChairs = rankItemsForBio('chair', bio, 5).map(({ item, fit }) => ({
        slug: item.slug,
        name: item.name,
        brand: item.brand,
        priceUsd: item.priceUsd,
        maxLoadKg: item.maxLoadKg,
        seatHeightCm: `${item.seatHeightMinCm}–${item.seatHeightMaxCm}`,
        seatDepthCm:
          item.seatDepthMinCm === item.seatDepthMaxCm
            ? `${item.seatDepthMinCm} fixed`
            : `${item.seatDepthMinCm}–${item.seatDepthMaxCm}`,
        fitStatus: fit.status,
        fitScore: fit.score,
        deltas: fit.deltas,
        specUrl: `${SITE.url}/gear/${item.slug}/`,
      }));

      const topDesks = rankItemsForBio('desk', bio, 5).map(({ item, fit }) => {
        const eff = getEffectiveDeskRange(item, bio.desktopThicknessCm);
        return {
          slug: item.slug,
          name: item.name,
          brand: item.brand,
          priceUsd: item.priceUsd,
          deskSpecBasis: item.deskSpecBasis ?? 'with-25mm-top',
          rawDeskHeightCm: `${item.deskHeightMinCm}–${item.deskHeightMaxCm}`,
          effectiveDeskHeightCm: `${eff.minCm}–${eff.maxCm}`,
          bifmaCompliant: Boolean(item.bifmaCompliant),
          fitStatus: fit.status,
          fitScore: fit.score,
          deltas: fit.deltas,
          specUrl: `${SITE.url}/gear/${item.slug}/`,
        };
      });

      const params = new URLSearchParams({
        h: String(bio.heightCm),
        w: String(bio.weightKg),
        shoe: String(bio.shoeCm),
        prop: bio.proportion,
        mon: String(bio.monitorInches),
        top: String(bio.desktopThicknessCm),
      });

      return {
        standards: ['ANSI/BIFMA G1-2013', 'ISO 9241-5:2024'],
        verifiedDate: SPEC_VERIFIED_ISO,
        input: {
          heightCm: bio.heightCm,
          weightKg: bio.weightKg,
          effectiveHeightCm: bio.effectiveHeightCm,
          shoeCm: bio.shoeCm,
          proportion: bio.proportion,
          monitorInches: bio.monitorInches,
          fixedDeskCm: bio.fixedDeskCm,
          desktopThicknessCm: bio.desktopThicknessCm,
        },
        geometry: {
          poplitealSeatHeightCm: bio.poplitealHeightCm,
          poplitealSeatHeightIn: cmToInches(bio.poplitealHeightCm),
          targetSeatDepthCm: bio.buttockPoplitealCm,
          targetSeatDepthIn: cmToInches(bio.buttockPoplitealCm),
          sittingElbowRestAboveSeatCm: bio.sittingElbowRestCm,
          sittingDeskHeightCm: bio.sittingElbowCm,
          sittingDeskHeightIn: cmToInches(bio.sittingElbowCm),
          standingDeskHeightCm: bio.standingElbowCm,
          standingDeskHeightIn: cmToInches(bio.standingElbowCm),
          sittingEyeCm: bio.sittingEyeCm,
          standingEyeCm: bio.standingEyeCm,
          monitorTopBezelSitCm: bio.monitorTopBezelSitCm,
          monitorTopBezelStandCm: bio.monitorTopBezelStandCm,
          viewingDistanceCm: `${bio.viewingDistanceMinCm}–${bio.viewingDistanceMaxCm}`,
          fixedDeskDeltaCm: bio.fixedDeskDeltaCm,
          footrestHeightCm: bio.footrestHeightCm,
          needsFootrest: bio.needsFootrest,
        },
        sizingRecommendations: {
          hermanMillerAeronSize: bio.recommendedAeronSize,
          secretlabTitanEvoSize: bio.recommendedSecretlabSize,
        },
        topMatchingChairs: topChairs,
        topMatchingDesks: topDesks,
        interactiveStudioUrl: `${SITE.url}/?${params.toString()}#studio`,
      };
    },
  },
  {
    name: 'list_ergonomic_gear',
    title: 'List & Filter 36 Calibrated Ergonomic Chairs and Standing Desks',
    description:
      'Filter ErgoAtlas\'s 36 verified ergonomic hardware models (22 chairs + 14 standing desks) by category, brand, maximum USD price, BIFMA G1 compliance, or exact 2D height × weight mechanical fit.',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          enum: ['chair', 'desk'],
          description: 'Filter by "chair" (22 models) or "desk" (14 models).',
        },
        brand: {
          type: 'string',
          description: 'Optional brand filter (e.g. "Herman Miller", "Steelcase", "FlexiSpot", "Uplift", "Secretlab", "Okamura", "Interstuhl").',
        },
        max_price_usd: {
          type: 'number',
          description: 'Optional maximum US retail price in USD.',
        },
        fit_height_cm: {
          type: 'number',
          description: `Optional user height in cm (${WORKBENCH_BOUNDS.heightMinCm}–${WORKBENCH_BOUNDS.heightMaxCm}) to compute and sort by live mechanical fit score.`,
        },
        fit_weight_kg: {
          type: 'number',
          description: `Optional user body weight in kilograms (${WORKBENCH_BOUNDS.weightMinKg}–${WORKBENCH_BOUNDS.weightMaxKg} kg, default ${WORKBENCH_BOUNDS.defaultWeightKg}) paired with fit_height_cm for 2D Aeron/Secretlab sizing and load-limit scoring.`,
        },
        bifma_only: {
          type: 'boolean',
          description: 'Optional. If true, return only ANSI/BIFMA G1-2013 compliant standing desks (min <= 58.5 cm, max >= 122 cm).',
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      let list = [...ERGO_ITEMS];

      if (args.category === 'chair' || args.category === 'desk') {
        const cat = args.category as ItemCategory;
        list = list.filter((i) => i.category === cat);
      }
      if (args.brand) {
        const q = String(args.brand).trim().toLowerCase();
        list = list.filter((i) => i.brand.toLowerCase().includes(q));
      }
      if (typeof args.max_price_usd === 'number' && Number.isFinite(args.max_price_usd)) {
        list = list.filter((i) => i.priceUsd <= args.max_price_usd!);
      }
      if (args.bifma_only === true) {
        list = list.filter((i) => i.category === 'desk' && i.bifmaCompliant === true);
      }

      const fitWeightKg =
        typeof args.fit_weight_kg === 'number' && Number.isFinite(args.fit_weight_kg)
          ? Math.max(WORKBENCH_BOUNDS.weightMinKg, Math.min(WORKBENCH_BOUNDS.weightMaxKg, args.fit_weight_kg))
          : WORKBENCH_BOUNDS.defaultWeightKg;

      const bio =
        typeof args.fit_height_cm === 'number' && Number.isFinite(args.fit_height_cm)
          ? computeBiomechanics({ heightCm: args.fit_height_cm, weightKg: fitWeightKg })
          : null;

      const mapped = list.map((item) => {
        const fit = bio ? scoreItemFit(item, bio) : null;
        return {
          slug: item.slug,
          name: item.name,
          brand: item.brand,
          category: item.category,
          sizeCode: item.sizeCode || 'Std',
          priceUsd: item.priceUsd,
          priceEur: item.priceEur,
          priceJpy: item.priceJpy,
          warrantyYears: item.warrantyYears,
          maxLoadKg: item.maxLoadKg,
          mechanicalBounds:
            item.category === 'chair'
              ? {
                  seatHeightCm: [item.seatHeightMinCm, item.seatHeightMaxCm],
                  seatDepthCm: [item.seatDepthMinCm, item.seatDepthMaxCm],
                  armrestCm: [item.armrestMinCm, item.armrestMaxCm],
                  fitHeightCm: [item.fitHeightMinCm, item.fitHeightMaxCm],
                }
              : {
                  deskHeightCm: [item.deskHeightMinCm, item.deskHeightMaxCm],
                  deskSpecBasis: item.deskSpecBasis ?? 'with-25mm-top',
                  effectiveDeskHeightWith25mmTopCm: [
                    getEffectiveDeskRange(item, 2.5).minCm,
                    getEffectiveDeskRange(item, 2.5).maxCm,
                  ],
                  stageCount: item.stageCount,
                  frameColumns: item.frameColumns,
                  desktopDepthCm: item.desktopDepthCm,
                  bifmaCompliant: item.bifmaCompliant,
                },
          fit: fit ? { status: fit.status, score: fit.score, headline: fit.headline } : undefined,
          walkAwayWhen: item.walkAwayWhen,
          specUrl: `${SITE.url}/gear/${item.slug}/`,
        };
      });

      if (bio) {
        mapped.sort((a, b) => (b.fit?.score ?? 0) - (a.fit?.score ?? 0) || a.priceUsd - b.priceUsd);
      }

      return {
        totalMatched: mapped.length,
        catalogCounts: { total: ERGO_ITEMS.length, chairs: CHAIRS.length, desks: DESKS.length },
        evaluatedAtHeightCm: bio ? bio.heightCm : null,
        evaluatedAtWeightKg: bio ? bio.weightKg : null,
        directoryUrl: `${SITE.url}/gear/`,
        items: mapped,
      };
    },
  },
  {
    name: 'compare_ergonomic_models',
    title: 'Compare Two Ergonomic Chairs or Standing Desks Head-to-Head',
    description:
      'Compare any two of the 36 ErgoAtlas models (or look up one of 18 curated comparisons) side-by-side on millimeter travel bounds, pricing across US/EU/JP, warranty, load capacity, editorial verdict, and walk-away cutoffs.',
    inputSchema: {
      type: 'object',
      properties: {
        comparison_slug: {
          type: 'string',
          description:
            'Optional curated comparison slug (e.g. "aeron-vs-embody", "leap-v2-vs-gesture", "flexispot-e7-vs-uplift-v2", "aeron-size-b-vs-size-c").',
        },
        left_model: {
          type: 'string',
          description: 'First chair or desk slug/name (e.g. "herman-miller-aeron-b", "flexispot-e7").',
        },
        right_model: {
          type: 'string',
          description: 'Second chair or desk slug/name (e.g. "steelcase-leap-v2", "uplift-v2").',
        },
        height_cm: {
          type: 'number',
          description: `Optional user height in cm (${WORKBENCH_BOUNDS.heightMinCm}–${WORKBENCH_BOUNDS.heightMaxCm}) to score both models for your exact body geometry.`,
        },
        weight_kg: {
          type: 'number',
          description: `Optional user body weight in kilograms (${WORKBENCH_BOUNDS.weightMinKg}–${WORKBENCH_BOUNDS.weightMaxKg} kg, default ${WORKBENCH_BOUNDS.defaultWeightKg}) for 2D Height × Weight Aeron/Secretlab sizing and load-limit scoring.`,
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const rawCompSlug =
        args.comparison_slug !== undefined && String(args.comparison_slug).trim() !== ''
          ? String(args.comparison_slug).trim().toLowerCase()
          : null;
      const rawLeft =
        args.left_model !== undefined && String(args.left_model).trim() !== ''
          ? String(args.left_model).trim()
          : null;
      const rawRight =
        args.right_model !== undefined && String(args.right_model).trim() !== ''
          ? String(args.right_model).trim()
          : null;

      const unknownSlugs: string[] = [];
      const curatedBySlug = rawCompSlug ? getComparison(rawCompSlug) : undefined;
      if (rawCompSlug && !curatedBySlug) {
        unknownSlugs.push(rawCompSlug);
      }

      const resolvedLeft = rawLeft ? findItemByQuery(rawLeft) : null;
      if (rawLeft && !resolvedLeft) {
        unknownSlugs.push(rawLeft);
      }

      const resolvedRight = rawRight ? findItemByQuery(rawRight) : null;
      if (rawRight && !resolvedRight) {
        unknownSlugs.push(rawRight);
      }

      if (unknownSlugs.length > 0) {
        return {
          error: 'Model or comparison slug not found',
          unknownSlugs,
          availableComparisonSlugs: COMPARISONS.map((c) => c.slug),
          sampleModelSlugs: ERGO_ITEMS.slice(0, 12).map((i) => i.slug),
          directoryUrl: `${SITE.url}/gear/`,
        };
      }

      const left =
        (curatedBySlug ? getItem(curatedBySlug.leftSlug) : null) ||
        resolvedLeft ||
        getItem('herman-miller-aeron-b')!;
      const right =
        (curatedBySlug ? getItem(curatedBySlug.rightSlug) : null) ||
        resolvedRight ||
        getItem('steelcase-leap-v2')!;

      const editorial =
        curatedBySlug ||
        COMPARISONS.find(
          (c) =>
            (c.leftSlug === left.slug && c.rightSlug === right.slug) ||
            (c.leftSlug === right.slug && c.rightSlug === left.slug)
        ) ||
        null;

      const testHeight =
        typeof args.height_cm === 'number' && Number.isFinite(args.height_cm)
          ? args.height_cm
          : editorial?.testHeightCm ?? WORKBENCH_BOUNDS.defaultHeightCm;

      const testWeight =
        typeof args.weight_kg === 'number' && Number.isFinite(args.weight_kg)
          ? Math.max(WORKBENCH_BOUNDS.weightMinKg, Math.min(WORKBENCH_BOUNDS.weightMaxKg, args.weight_kg))
          : WORKBENCH_BOUNDS.defaultWeightKg;

      const bio = computeBiomechanics({ heightCm: testHeight, weightKg: testWeight });
      const leftFit = scoreItemFit(left, bio);
      const rightFit = scoreItemFit(right, bio);

      return {
        pair: `${left.name} vs ${right.name}`,
        evaluatedAtHeightCm: bio.heightCm,
        evaluatedAtWeightKg: bio.weightKg,
        priceDeltaUsd: left.priceUsd - right.priceUsd,
        warrantyDeltaYears: left.warrantyYears - right.warrantyYears,
        maxLoadDeltaKg: left.maxLoadKg - right.maxLoadKg,
        editorialVerdict: editorial
          ? {
              slug: editorial.slug,
              winnerSlug: editorial.winnerSlug,
              verdictHeadline: editorial.verdictHeadline,
              whyLeftWins: editorial.whyLeftWins,
              whyRightWins: editorial.whyRightWins,
              walkAwayNote: editorial.walkAwayNote,
              comparisonUrl: `${SITE.url}/compare/${editorial.slug}/`,
            }
          : null,
        left: {
          slug: left.slug,
          name: left.name,
          category: left.category,
          priceUsd: left.priceUsd,
          priceEur: left.priceEur,
          priceJpy: left.priceJpy,
          warrantyYears: left.warrantyYears,
          maxLoadKg: left.maxLoadKg,
          fit: leftFit,
          idealFor: left.idealFor,
          walkAwayWhen: left.walkAwayWhen,
          specUrl: `${SITE.url}/gear/${left.slug}/`,
        },
        right: {
          slug: right.slug,
          name: right.name,
          category: right.category,
          priceUsd: right.priceUsd,
          priceEur: right.priceEur,
          priceJpy: right.priceJpy,
          warrantyYears: right.warrantyYears,
          maxLoadKg: right.maxLoadKg,
          fit: rightFit,
          idealFor: right.idealFor,
          walkAwayWhen: right.walkAwayWhen,
          specUrl: `${SITE.url}/gear/${right.slug}/`,
        },
        interactiveStudioUrl: `${SITE.url}/?h=${bio.heightCm}&w=${bio.weightKg}&model=${left.slug}#studio`,
      };
    },
  },
];
