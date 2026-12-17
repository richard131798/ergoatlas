#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ERGO_ITEMS,
  CHAIRS,
  DESKS,
  PRIMARY_STANDARDS,
  EDITORIAL_LEAD,
  SPEC_VERIFIED_ISO,
  WORKBENCH_BOUNDS,
  computeBiomechanics,
  getEffectiveDeskRange,
  cmToInches,
  formatHeightImperial,
} from '../src/data/ergoData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, '../public/data');
fs.mkdirSync(outDir, { recursive: true });

function csvEscape(val) {
  if (val === null || val === undefined) return '';
  const s = String(val);
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function writeCsv(filePath, headers, rows) {
  const lines = [
    headers.map(csvEscape).join(','),
    ...rows.map((row) => headers.map((h) => csvEscape(row[h])).join(',')),
  ];
  fs.writeFileSync(filePath, `${lines.join('\n')}\n`, 'utf8');
}

// 1. ergoatlas-36-specs.csv
const specHeaders = [
  'slug',
  'name',
  'brand',
  'category',
  'size_code',
  'regional_availability',
  'price_usd',
  'price_eur',
  'price_jpy',
  'warranty_years',
  'max_load_kg',
  'seat_height_min_cm',
  'seat_height_max_cm',
  'seat_depth_min_cm',
  'seat_depth_max_cm',
  'armrest_min_cm',
  'armrest_max_cm',
  'fit_height_min_cm',
  'fit_height_max_cm',
  'desk_spec_basis',
  'desk_height_min_cm',
  'desk_height_max_cm',
  'effective_desk_min_25mm_cm',
  'effective_desk_max_25mm_cm',
  'stage_count',
  'frame_columns',
  'desktop_depth_cm',
  'bifma_compliant',
  'dealer_us',
  'dealer_de',
  'dealer_fr',
  'dealer_jp',
  'spec_source_label',
  'spec_source_url',
  'verified_date',
  'canonical_url',
];

const specRows = ERGO_ITEMS.map((item) => {
  const eff = item.category === 'desk' ? getEffectiveDeskRange(item, 2.5) : null;
  return {
    slug: item.slug,
    name: item.name,
    brand: item.brand,
    category: item.category,
    size_code: item.sizeCode ?? 'Std',
    regional_availability: item.regionalAvailability ?? 'global',
    price_usd: item.priceUsd,
    price_eur: item.priceEur,
    price_jpy: item.priceJpy,
    warranty_years: item.warrantyYears,
    max_load_kg: item.maxLoadKg,
    seat_height_min_cm: item.seatHeightMinCm ?? '',
    seat_height_max_cm: item.seatHeightMaxCm ?? '',
    seat_depth_min_cm: item.seatDepthMinCm ?? '',
    seat_depth_max_cm: item.seatDepthMaxCm ?? '',
    armrest_min_cm: item.armrestMinCm ?? '',
    armrest_max_cm: item.armrestMaxCm ?? '',
    fit_height_min_cm: item.fitHeightMinCm ?? '',
    fit_height_max_cm: item.fitHeightMaxCm ?? '',
    desk_spec_basis: item.deskSpecBasis ?? '',
    desk_height_min_cm: item.deskHeightMinCm ?? '',
    desk_height_max_cm: item.deskHeightMaxCm ?? '',
    effective_desk_min_25mm_cm: eff ? eff.minCm : '',
    effective_desk_max_25mm_cm: eff ? eff.maxCm : '',
    stage_count: item.stageCount ?? '',
    frame_columns: item.frameColumns ?? '',
    desktop_depth_cm: item.desktopDepthCm ?? '',
    bifma_compliant: item.category === 'desk' ? Boolean(item.bifmaCompliant) : '',
    dealer_us: item.regionalDealers.us,
    dealer_de: item.regionalDealers.de,
    dealer_fr: item.regionalDealers.fr,
    dealer_jp: item.regionalDealers.jp,
    spec_source_label: item.fieldNotes.specSourceLabel,
    spec_source_url: item.fieldNotes.specSourceUrl,
    verified_date: item.fieldNotes.verifiedDate,
    canonical_url: `https://ergoatlas.com/gear/${item.slug}/`,
  };
});

const specsCsvPath = path.join(outDir, 'ergoatlas-36-specs.csv');
writeCsv(specsCsvPath, specHeaders, specRows);

// 2. ergoatlas-36-specs.json
const specsJson = {
  name: 'ErgoAtlas 36-Model Ergonomic Hardware Specifications',
  version: '2026.2',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  attribution: 'ErgoAtlas (https://ergoatlas.com)',
  verifiedDate: SPEC_VERIFIED_ISO,
  editorialLead: EDITORIAL_LEAD,
  counts: {
    total: ERGO_ITEMS.length,
    chairs: CHAIRS.length,
    desks: DESKS.length,
  },
  standards: PRIMARY_STANDARDS,
  items: ERGO_ITEMS.map((item) => {
    const eff = item.category === 'desk' ? getEffectiveDeskRange(item, 2.5) : null;
    return {
      ...item,
      ...(eff ? { effectiveDeskRange25mmCm: { minCm: eff.minCm, maxCm: eff.maxCm } } : {}),
      canonicalUrl: `https://ergoatlas.com/gear/${item.slug}/`,
    };
  }),
};

const specsJsonPath = path.join(outDir, 'ergoatlas-36-specs.json');
fs.writeFileSync(specsJsonPath, `${JSON.stringify(specsJson, null, 2)}\n`, 'utf8');

// 3. bifma-heights-145-208.csv (1 cm increments 145–208 cm for barefoot 0 cm + sneakers 2.5 cm)
const heightHeaders = [
  'height_cm',
  'height_imperial',
  'shoe_cm',
  'effective_height_cm',
  'popliteal_seat_height_cm',
  'popliteal_seat_height_in',
  'target_seat_depth_cm',
  'sitting_elbow_rest_cm',
  'sitting_desk_height_cm',
  'sitting_desk_height_in',
  'standing_desk_height_cm',
  'standing_desk_height_in',
  'sitting_eye_cm',
  'standing_eye_cm',
  'monitor_top_bezel_sit_cm',
  'monitor_top_bezel_stand_cm',
  'fixed_74cm_delta_cm',
  'footrest_height_cm',
  'aeron_size_at_75kg',
  'secretlab_size_at_75kg',
];

const heightRows = [];
for (let h = WORKBENCH_BOUNDS.heightMinCm; h <= WORKBENCH_BOUNDS.heightMaxCm; h += 1) {
  for (const shoeCm of [0, 2.5]) {
    const bio = computeBiomechanics({
      heightCm: h,
      weightKg: WORKBENCH_BOUNDS.defaultWeightKg,
      shoeCm,
      proportion: 'balanced',
      monitorInches: 27,
      fixedDeskCm: 74,
      desktopThicknessCm: 2.5,
    });
    heightRows.push({
      height_cm: bio.heightCm,
      height_imperial: formatHeightImperial(bio.heightCm),
      shoe_cm: bio.shoeCm,
      effective_height_cm: bio.effectiveHeightCm,
      popliteal_seat_height_cm: bio.poplitealHeightCm,
      popliteal_seat_height_in: cmToInches(bio.poplitealHeightCm),
      target_seat_depth_cm: bio.buttockPoplitealCm,
      sitting_elbow_rest_cm: bio.sittingElbowRestCm,
      sitting_desk_height_cm: bio.sittingElbowCm,
      sitting_desk_height_in: cmToInches(bio.sittingElbowCm),
      standing_desk_height_cm: bio.standingElbowCm,
      standing_desk_height_in: cmToInches(bio.standingElbowCm),
      sitting_eye_cm: bio.sittingEyeCm,
      standing_eye_cm: bio.standingEyeCm,
      monitor_top_bezel_sit_cm: bio.monitorTopBezelSitCm,
      monitor_top_bezel_stand_cm: bio.monitorTopBezelStandCm,
      fixed_74cm_delta_cm: bio.fixedDeskDeltaCm,
      footrest_height_cm: bio.footrestHeightCm,
      aeron_size_at_75kg: bio.recommendedAeronSize,
      secretlab_size_at_75kg: bio.recommendedSecretlabSize,
    });
  }
}

const heightsCsvPath = path.join(outDir, 'bifma-heights-145-208.csv');
writeCsv(heightsCsvPath, heightHeaders, heightRows);

console.log(
  `Generated open CC BY 4.0 datasets:\n` +
    `  - ${path.relative(process.cwd(), specsCsvPath)} (${specRows.length} items)\n` +
    `  - ${path.relative(process.cwd(), specsJsonPath)} (${specsJson.items.length} items)\n` +
    `  - ${path.relative(process.cwd(), heightsCsvPath)} (${heightRows.length} rows, 145–208 cm × [0, 2.5] cm footwear)`
);
