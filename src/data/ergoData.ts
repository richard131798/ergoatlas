/**
 * ErgoAtlas — Single Canonical Truth Table & BIFMA G1-2013 / ISO 9241-5 Biomechanics Engine
 * 36 calibrated hardware specifications (22 ergonomic chairs + 14 standing desks),
 * 18 head-to-head comparisons, 18 continuous height fit profiles (5'0"–6'5"), and 6 zero-clamp presets.
 */

export type ItemCategory = 'chair' | 'desk';
export type RegionCode = 'us' | 'de' | 'fr' | 'jp';
export type SizeCode = 'A' | 'B' | 'C' | 'S' | 'R' | 'XL' | 'Std';
export type ProportionType = 'balanced' | 'long-legs' | 'long-torso';
export type ShoeHeightCm = 0 | 2.5 | 3.5;
export type MonitorInches = 24 | 27 | 32 | 34 | 49;
export type DesktopThicknessCm = 0 | 1.9 | 2.5 | 3.8;
export type DeskSpecBasis = 'frame-only' | 'with-25mm-top';
export type RegionalAvailability = 'global' | 'us-direct' | 'eu-primary' | 'jp-primary';

export const PROPORTION_INVERSE_FACTOR = 0.965;

export const SPEC_VERIFIED_DATE = 'December 2026';
export const SPEC_VERIFIED_ISO = '2026-12-01';

export const EDITORIAL_LEAD = {
  name: 'ErgoAtlas Biomechanics Desk',
  role: 'Industrial Ergonomics & Anthropometry Verification Lab',
  org: 'ErgoAtlas Calibration Desk',
  bio: 'Independent workstation anthropometry verification desk specializing in ANSI/BIFMA G1-2013, ISO 9241-5, and DIN EN 1335 dimensional normalization across commercial seating and motorized desk frames.',
  url: 'https://ergoatlas.com/about/#editorial-board',
} as const;

export const MEDICAL_DISCLAIMER =
  'Ergonomic Engineering Reference — Not Medical Advice: ErgoAtlas provides dimensional workstation calculations derived from ANSI/BIFMA G1-2013, ISO 9241-5:2024, and ANSUR II anthropometric distributions for furniture sizing and layout planning. It does not diagnose, treat, or replace clinical evaluation by a licensed physical therapist, occupational therapist, or physician for acute or chronic musculoskeletal conditions.';

export interface PrimaryStandardRef {
  code: string;
  title: string;
  publisher: string;
  url: string;
  scope: string;
}

export const PRIMARY_STANDARDS: PrimaryStandardRef[] = [
  {
    code: 'ANSI/BIFMA G1-2013',
    title: 'Ergonomics Guideline for Furniture Used in Office Work Spaces Designed for Computer Use',
    publisher: 'BIFMA',
    url: 'https://www.bifma.org/page/StandardsOverview',
    scope: '5th-percentile female to 95th-percentile male seated/standing surface bounds (57.4–122+ cm) and chair seat-height travel.',
  },
  {
    code: 'ISO 9241-5:2024',
    title: 'Ergonomics of Human-System Interaction — Part 5: Workstation Layout and Postural Requirements',
    publisher: 'ISO',
    url: 'https://www.iso.org/standard/79165.html',
    scope: 'Popliteal knee clearance (5–8 cm), viewing distance arcs by display diagonal, downward gaze angles, and sit-stand postural variation.',
  },
  {
    code: 'DIN EN 1335 / EN 527',
    title: 'European Office Work Chair & Work Table Dimensional Requirements',
    publisher: 'DIN (Deutsches Institut für Normung)',
    url: 'https://www.din.de/en',
    scope: 'European Type A/B/C chair adjustability envelopes and 65–125 cm sit-stand work table classification used across DACH and France.',
  },
  {
    code: 'ANSUR II',
    title: 'Anthropometric Survey of U.S. Army Personnel (2012 Dataset)',
    publisher: 'Penn State Open Design Lab',
    url: 'https://www.openlab.psu.edu/datasets/ansur2/',
    scope: 'Empirical stature-to-popliteal, buttock-popliteal femur length, seated elbow rest, and eye-height ratios across 6,068 measured adults.',
  },
  {
    code: 'OSHA eTool',
    title: 'Computer Workstations — Good Working Positions & Component Checklists',
    publisher: 'U.S. Occupational Safety and Health Administration',
    url: 'https://www.osha.gov/etools/computer-workstations',
    scope: 'Neutral wrist, elbow, thigh, and top-of-screen eye alignment benchmarks for daily computer workstation setup.',
  },
  {
    code: 'Cornell Ergonomics',
    title: 'CUergo — Ergonomic Guidelines for Arranging a Computer Workstation',
    publisher: 'Cornell University Ergonomics Web',
    url: 'https://ergo.human.cornell.edu/ergoguide.html',
    scope: 'Neutral-reach keyboard zones, footrest compensation rules for fixed-height desks, and sit-stand transition cadence.',
  },
  {
    code: 'CDC / NIOSH',
    title: 'Ergonomics and Work-Related Musculoskeletal Disorders (WMSDs)',
    publisher: 'National Institute for Occupational Safety and Health',
    url: 'https://www.cdc.gov/niosh/ergonomics/about/index.html',
    scope: 'Evidence-based workplace controls for minimizing static trapezius, lumbar, and wrist-extension loading during prolonged desk work.',
  },
];

export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  changes: string[];
}

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: 'v2026.2',
    date: '2026-12-01',
    title: '2D Height × Weight Matrices, Desktop Elevation Normalization & Direct Regional Dealer Audit',
    changes: [
      'Upgraded Herman Miller Aeron (A/B/C) and Secretlab TITAN Evo (S/R/XL) sizing logic from 1D stature cutoffs to true 2D Height × Weight matrices matching manufacturer load and seat-width envelopes.',
      'Normalized all 14 standing desks to top-of-desktop surface elevation by tagging frame-only specs (FlexiSpot E7/E7 Pro/E7Q/E5, Desky Dual 60.0 cm frame, Jarvis Extended) vs 25 mm top-included specs (Uplift V2/V2-Commercial, Steelcase Solo, MAGNUS Pro, IKEA MITTZON).',
      'Audited all 144 regional dealer mappings across US/DE/FR/JP to eliminate cross-brand redirects and add verified direct regional stores (Herman Miller DE/FR, Steelcase DE/FR, Haworth EU, Interstuhl FR, Secretlab JP, Vitra, Humanscale, IKEA, Autonomous, Okamura Global).',
      'Added owner fieldNotes (return freight policy, box weight/assembly, mechanical wear quirks, verified spec links) and published CC BY 4.0 open CSV/JSON datasets.',
    ],
  },
  {
    version: 'v2026.1',
    date: '2026-09-15',
    title: 'Initial 36-Model Canonical Ledger & BIFMA G1-2013 / ISO 9241-5 Workbench',
    changes: [
      'Calibrated 22 flagship ergonomic chairs and 14 standing desks across US, EU, and Japan with millimeter seat-height, seat-depth, armrest, and desk-travel bounds.',
      'Published 18 head-to-head comparisons, 18 stature fit blueprints (5\'0"–6\'5"), multilingual DE/FR/JA hubs, and read-only MCP / WebMCP endpoints.',
    ],
  },
];

export const WORKBENCH_BOUNDS = {
  heightMinCm: 145,
  heightMaxCm: 208,
  weightMinKg: 40,
  weightMaxKg: 180,
  fixedDeskMinCm: 66,
  fixedDeskMaxCm: 82,
  defaultHeightCm: 175,
  defaultWeightKg: 75,
  defaultShoeCm: 2.5 as ShoeHeightCm,
  defaultProportion: 'balanced' as ProportionType,
  defaultMonitorInches: 27 as MonitorInches,
  defaultFixedDeskCm: 74,
  defaultDesktopThicknessCm: 2.5 as DesktopThicknessCm,
} as const;

export const DESKTOP_THICKNESS_OPTIONS: { value: DesktopThicknessCm; label: string; shortLabel: string }[] = [
  { value: 0, label: 'Frame Only (0 mm)', shortLabel: 'Frame' },
  { value: 1.9, label: 'Slim Bamboo / Laminate (19 mm / 0.75")', shortLabel: '19 mm' },
  { value: 2.5, label: 'Standard Desktop (25 mm / 1.0")', shortLabel: '25 mm' },
  { value: 3.8, label: 'Thick Butcher Block (38 mm / 1.5")', shortLabel: '38 mm' },
];

export const SHOE_OPTIONS: { value: ShoeHeightCm; label: string; shortLabel: string }[] = [
  { value: 0, label: 'Barefoot / Socks (0 cm)', shortLabel: '0 cm' },
  { value: 2.5, label: 'Sneakers / Indoor (2.5 cm)', shortLabel: '+2.5 cm' },
  { value: 3.5, label: 'Dress Shoes / Boots (3.5 cm)', shortLabel: '+3.5 cm' },
];

export const PROPORTION_OPTIONS: { value: ProportionType; label: string; hint: string }[] = [
  { value: 'balanced', label: 'Balanced Ratio', hint: 'Standard 50/50 leg-to-torso proportion' },
  { value: 'long-legs', label: 'Longer Legs', hint: '+3.5% femur/tibia length · higher seat pan' },
  { value: 'long-torso', label: 'Longer Torso', hint: '+3.5% torso height · higher elbow & eye line' },
];

export const MONITOR_OPTIONS: {
  inches: MonitorInches;
  label: string;
  aspect: string;
  viewMinCm: number;
  viewMaxCm: number;
  panelHeightCm: number;
}[] = [
  { inches: 24, label: '24" Standard', aspect: '16:9', viewMinCm: 50, viewMaxCm: 72, panelHeightCm: 30.0 },
  { inches: 27, label: '27" QHD / 4K', aspect: '16:9', viewMinCm: 56, viewMaxCm: 82, panelHeightCm: 33.6 },
  { inches: 32, label: '32" 4K Studio', aspect: '16:9', viewMinCm: 66, viewMaxCm: 96, panelHeightCm: 39.8 },
  { inches: 34, label: '34" Ultrawide', aspect: '21:9', viewMinCm: 64, viewMaxCm: 92, panelHeightCm: 33.6 },
  { inches: 49, label: '49" Super-Wide', aspect: '32:9', viewMinCm: 75, viewMaxCm: 105, panelHeightCm: 33.6 },
];

export interface RegionalDealers {
  us: string;
  de: string;
  fr: string;
  jp: string;
}

export interface ItemFieldNotes {
  returnPolicy: string;
  assemblyNote: string;
  wearQuirk: string;
  specSourceLabel: string;
  specSourceUrl: string;
  verifiedDate: string;
}

export interface ErgonomicItem {
  slug: string;
  name: string;
  brand: string;
  category: ItemCategory;
  regionFocus: RegionCode[];
  regionalAvailability?: RegionalAvailability;
  sizeCode?: SizeCode;
  priceUsd: number;
  priceEur: number;
  priceJpy: number;
  warrantyYears: number;
  maxLoadKg: number;
  // Chair mechanical bounds
  seatHeightMinCm?: number;
  seatHeightMaxCm?: number;
  seatDepthMinCm?: number;
  seatDepthMaxCm?: number;
  armrestMinCm?: number;
  armrestMaxCm?: number;
  fitHeightMinCm?: number;
  fitHeightMaxCm?: number;
  lumbarType?: string;
  reclineMechanism?: string;
  // Desk mechanical bounds
  deskHeightMinCm?: number;
  deskHeightMaxCm?: number;
  deskSpecBasis?: DeskSpecBasis;
  stageCount?: 2 | 3;
  frameColumns?: 2 | 4;
  desktopDepthCm?: number;
  bifmaCompliant?: boolean;
  // Editorial E-E-A-T & Commerce
  tagline: string;
  uniqueIntro: string;
  idealFor: string;
  walkAwayWhen: string;
  fitNotes: string;
  fieldNotes: ItemFieldNotes;
  dealerSlug: string;
  regionalDealers: RegionalDealers;
  dealerQuery: string;
}

export type ErgoItem = ErgonomicItem;

export const ERGO_ITEMS: ErgonomicItem[] = [
  // =========================================================================
  // 22 FLAGSHIP ERGONOMIC CHAIRS
  // =========================================================================
  {
    slug: 'herman-miller-aeron-a',
    name: 'Herman Miller Aeron Remastered (Size A)',
    brand: 'Herman Miller',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'A',
    priceUsd: 1445,
    priceEur: 1490,
    priceJpy: 249700,
    warrantyYears: 12,
    maxLoadKg: 136,
    seatHeightMinCm: 37.5,
    seatHeightMaxCm: 48.3,
    seatDepthMinCm: 40.6,
    seatDepthMaxCm: 40.6,
    armrestMinCm: 17.3,
    armrestMaxCm: 27.4,
    fitHeightMinCm: 147,
    fitHeightMaxCm: 175,
    lumbarType: 'PostureFit SL dual-pad sacral + lumbar',
    reclineMechanism: 'Harmonic 2 synchronous tilt with forward-tilt lock',
    tagline: 'True 37.5 cm low-cylinder mesh reference engineered for petite frames.',
    uniqueIntro:
      'The Herman Miller Aeron Remastered Size A drops its 8Z Pellicle seat pan to 37.5 cm, reaching 3.1 cm lower than Size B and 7.5 cm lower than standard gaming seats. Its fixed 40.6 cm seat depth keeps a full 5–7 cm popliteal gap behind the knees for users between 147 cm and 175 cm without needing a seat slider. Backed by a 12-year, 24/7 three-shift commercial warranty, it pairs a narrow 46.7 cm seat width with PostureFit SL sacral stabilization.',
    idealFor: 'Petite users 147–172 cm (4\'10"–5\'8") who want zero foam heat retention and exact heel-to-floor geometry without a footrest.',
    walkAwayWhen:
      'Skip Size A above 175 cm or 75 kg, or whenever you like sitting cross-legged—its rigid molded outer seat rim presses into wider thighs and tucked ankles immediately.',
    fitNotes:
      'Fixed 40.6 cm seat depth cannot slide forward; verify your buttock-popliteal length is at least 44 cm so the front frame stays clear of your calf crease.',
    fieldNotes: {
      returnPolicy: '30-day direct return window; Herman Miller US charges a $59 return pickup fee per chair (free in EU under statutory returns).',
      assemblyNote: 'Arrives 100% factory-assembled in an oversized 24 kg upright carton—roll straight out of the box with zero tools.',
      wearQuirk: 'The soft foam insert under the front mesh lip compresses after 4–5 years of daily use (an easy $25 field swap); the 8Z Pellicle mesh itself stays taut.',
      specSourceLabel: 'Herman Miller Aeron Remastered Spec Sheet',
      specSourceUrl: 'https://store.hermanmiller.com/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'herman-miller',
    regionalDealers: { us: 'herman-miller', de: 'herman-miller-de', fr: 'herman-miller-fr', jp: 'kagg-jp' },
    dealerQuery: 'Aeron Size A',
  },
  {
    slug: 'herman-miller-aeron-b',
    name: 'Herman Miller Aeron Remastered (Size B)',
    brand: 'Herman Miller',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'B',
    priceUsd: 1445,
    priceEur: 1490,
    priceJpy: 249700,
    warrantyYears: 12,
    maxLoadKg: 159,
    seatHeightMinCm: 40.6,
    seatHeightMaxCm: 52.1,
    seatDepthMinCm: 43.2,
    seatDepthMaxCm: 43.2,
    armrestMinCm: 19.1,
    armrestMaxCm: 29.2,
    fitHeightMinCm: 160,
    fitHeightMaxCm: 191,
    lumbarType: 'PostureFit SL dual-pad sacral + lumbar',
    reclineMechanism: 'Harmonic 2 synchronous tilt with optional 5° forward tilt',
    tagline: 'The 43.2 cm fixed-depth industrial mesh benchmark for median-frame professionals.',
    uniqueIntro:
      'Size B is the core Herman Miller Aeron Remastered chassis, spanning a 40.6–52.1 cm pneumatic seat range and a fixed 43.2 cm 8Z Pellicle suspension pan. Eight graduated tension zones distribute ischial pressure while eliminating trapped body heat across 10-hour engineering and studio shifts. Its Harmonic 2 tilt mechanism balances smoothly across 159 kg capacity and carries a full 12-year factory warranty.',
    idealFor: 'Users 163–185 cm (5\'4"–6\'1") who maintain disciplined upright or reclined posture and prioritize breathable mesh over plush foam.',
    walkAwayWhen:
      'Pass on Size B below 160 cm barefoot (the 40.6 cm minimum height loads the hamstrings), above 185 cm or 95+ kg with broad shoulders, or if you routinely tuck a foot under your leg.',
    fitNotes:
      'Between 180–185 cm, measure your seated shoulder-blade clearance against the upper plastic backrest frame; broad shoulders often prefer Size C.',
    fieldNotes: {
      returnPolicy: '30-day return window; $59 US pickup fee on direct store orders, while authorized local dealers sometimes apply 10–15% restocking fees.',
      assemblyNote: 'Ships fully assembled in a 26 kg upright carton; keep the shipping box for 30 days because repacking an Aeron without it is difficult.',
      wearQuirk: 'Armrest flip-locks and sliding pads can develop 2–3 mm lateral play over 3+ years; tightening the internal arm yolk bolt restores factory snap.',
      specSourceLabel: 'Herman Miller Aeron Size B Specs',
      specSourceUrl: 'https://store.hermanmiller.com/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'herman-miller',
    regionalDealers: { us: 'herman-miller', de: 'herman-miller-de', fr: 'herman-miller-fr', jp: 'kagg-jp' },
    dealerQuery: 'Aeron Size B',
  },
  {
    slug: 'herman-miller-aeron-c',
    name: 'Herman Miller Aeron Remastered (Size C)',
    brand: 'Herman Miller',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'C',
    priceUsd: 1445,
    priceEur: 1490,
    priceJpy: 249700,
    warrantyYears: 12,
    maxLoadKg: 159,
    seatHeightMinCm: 40.6,
    seatHeightMaxCm: 52.1,
    seatDepthMinCm: 47.0,
    seatDepthMaxCm: 47.0,
    armrestMinCm: 19.1,
    armrestMaxCm: 29.2,
    fitHeightMinCm: 178,
    fitHeightMaxCm: 208,
    lumbarType: 'PostureFit SL dual-pad sacral + lumbar',
    reclineMechanism: 'Harmonic 2 synchronous tilt with forward-tilt lock',
    tagline: '47.0 cm deep-pan suspension built for tall frames and broad shoulders.',
    uniqueIntro:
      'The Herman Miller Aeron Remastered Size C widens the seat pan to 54.6 cm and stretches fixed seat depth to 47.0 cm so tall users above 183 cm retain full femur support without hovering over the front lip. Its taller backrest shell clears broader scapulae while keeping the same 40.6–52.1 cm cylinder travel and 159 kg load rating. Every structural pivot, gas lift, and 8Z Pellicle membrane is covered for 12 years.',
    idealFor: 'Tall or broad-shouldered users 183–206 cm (6\'0"–6\'9") whose knees overhang standard 43 cm mesh pans.',
    walkAwayWhen:
      'Avoid Size C if you stand under 178 cm and weigh under 95 kg—the fixed 47.0 cm front frame digs right behind the knees and numbs calves within 20 minutes.',
    fitNotes:
      'At 196 cm+ barefoot or in boots, confirm your popliteal height stays under 52.1 cm; very long-legged users above 200 cm may need tall casters (+1.5 cm).',
    fieldNotes: {
      returnPolicy: '30-day direct return window with $59 US return shipping; Size C lead times run 1–2 weeks longer than Size B on custom finishes.',
      assemblyNote: 'Arrives 100% assembled at ~28 kg total carton weight; check doorway widths (72 cm wide box) before delivery.',
      wearQuirk: 'The wider 54.6 cm aluminum base and heavier tilt spring benefit from periodic graphite-free silicone checks on the tilt housing if an occasional click appears under 110+ kg loads.',
      specSourceLabel: 'Herman Miller Aeron Size C Specs',
      specSourceUrl: 'https://store.hermanmiller.com/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'herman-miller',
    regionalDealers: { us: 'herman-miller', de: 'herman-miller-de', fr: 'herman-miller-fr', jp: 'kagg-jp' },
    dealerQuery: 'Aeron Size C',
  },
  {
    slug: 'herman-miller-embody',
    name: 'Herman Miller Embody',
    brand: 'Herman Miller',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 1895,
    priceEur: 1790,
    priceJpy: 295900,
    warrantyYears: 12,
    maxLoadKg: 136,
    seatHeightMinCm: 40.6,
    seatHeightMaxCm: 52.1,
    seatDepthMinCm: 38.1,
    seatDepthMaxCm: 45.7,
    armrestMinCm: 16.5,
    armrestMaxCm: 29.0,
    fitHeightMinCm: 158,
    fitHeightMaxCm: 198,
    lumbarType: 'BackFit pixel-matrix spine contour (dynamic)',
    reclineMechanism: 'Synchronized dynamic spine-flex tilt',
    tagline: 'Dynamic pixel-matrix spine support with a frameless 38.1–45.7 cm rolling seat pan.',
    uniqueIntro:
      'The Herman Miller Embody replaces rigid plastic seat rims with a 4-layer suspended pixel-matrix cushion that rolls between 38.1 cm and 45.7 cm in depth. Its narrow, articulating BackFit spine aligns thoracic and lumbar curvature continuously as you lean, keeping shoulders free to rotate across multi-monitor setups. Armrests travel across a wide 16.5–29.0 cm vertical stroke with inward width swing for narrow-desk typing.',
    idealFor: 'Programmers, editors, and all-day seated workers 160–193 cm who shift postures constantly and hate hard mesh perimeter frames.',
    walkAwayWhen:
      'Look elsewhere if 4D depth-sliding or pivoting arm pads are mandatory (Embody only adjusts height and width), or if you refuse to add a third-party Atlas headrest.',
    fitNotes:
      'Roll the front seat extender out in 1 cm increments until three fingers fit comfortably behind your knees; tighten BackFit only until thoracic contact feels neutral.',
    fieldNotes: {
      returnPolicy: '30-day direct return window ($59 US return freight); custom fabrics outside Sync/Medley quick-ship carry non-returnable build-to-order rules.',
      assemblyNote: 'Delivered fully assembled in a 29 kg tall box—zero bolts or Allen keys required.',
      wearQuirk: 'The flexing polymer pixel backrest produces faint plastic creaks on some units during lateral twists, especially on the Logitech Gaming edition foam layer.',
      specSourceLabel: 'Herman Miller Embody Product Details',
      specSourceUrl: 'https://store.hermanmiller.com/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'herman-miller',
    regionalDealers: { us: 'herman-miller', de: 'herman-miller-de', fr: 'herman-miller-fr', jp: 'kagg-jp' },
    dealerQuery: 'Embody',
  },
  {
    slug: 'herman-miller-mirra-2',
    name: 'Herman Miller Mirra 2',
    brand: 'Herman Miller',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 1395,
    priceEur: 1350,
    priceJpy: 216700,
    warrantyYears: 12,
    maxLoadKg: 159,
    seatHeightMinCm: 40.6,
    seatHeightMaxCm: 52.1,
    seatDepthMinCm: 41.3,
    seatDepthMaxCm: 45.7,
    armrestMinCm: 17.8,
    armrestMaxCm: 28.6,
    fitHeightMinCm: 158,
    fitHeightMaxCm: 195,
    lumbarType: 'Butterfly suspension back + dual-tab adjustable lumbar',
    reclineMechanism: 'Harmonic 2 tilt with optional forward seat angle',
    tagline: 'AireWeave mesh seat with a FlexFront waterfall lip and crisp Butterfly back.',
    uniqueIntro:
      'The Herman Miller Mirra 2 solves the Aeron\'s biggest compromise by adding a collapsible FlexFront seat lip that tunes effective seat depth from 41.3 cm to 45.7 cm. Its hybrid polymer-and-fabric Butterfly backrest flexes across the spine while offering firmer, more immediate upper-back resistance than 8Z Pellicle mesh. Rated to 159 kg with a 12-year warranty, it hits the exact 40.6–52.1 cm seat height window at a lower price than the Embody.',
    idealFor: 'Active task workers 160–190 cm who want mesh cooling plus adjustable seat depth and firmer forward-leaning support.',
    walkAwayWhen:
      'Reconsider Mirra 2 if you wear thin shirts and dislike crisp polymer back feedback—the TriFlex/Butterfly spine feels noticeably firmer than Steelcase Leap or Embody.',
    fitNotes:
      'Use the FlexFront release levers under the seat front to drop the edge down by 4.4 cm when switching from reclined reading to upright typing.',
    fieldNotes: {
      returnPolicy: '30-day direct return ($59 US pickup fee); stock Graphite Butterfly configurations ship faster than custom studio colorways.',
      assemblyNote: 'Arrives fully assembled at ~23 kg—only unwrap plastic protective film and adjust FlexFront.',
      wearQuirk: 'The twin lumbar adjustment tabs on the rear spine can slip downward slowly if pressed forcefully; cleaning the vertical rail restores friction hold.',
      specSourceLabel: 'Herman Miller Mirra 2 Spec Sheet',
      specSourceUrl: 'https://store.hermanmiller.com/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'herman-miller',
    regionalDealers: { us: 'herman-miller', de: 'herman-miller-de', fr: 'herman-miller-fr', jp: 'kagg-jp' },
    dealerQuery: 'Mirra 2',
  },
  {
    slug: 'herman-miller-sayl',
    name: 'Herman Miller Sayl',
    brand: 'Herman Miller',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 895,
    priceEur: 860,
    priceJpy: 138600,
    warrantyYears: 12,
    maxLoadKg: 159,
    seatHeightMinCm: 40.6,
    seatHeightMaxCm: 52.1,
    seatDepthMinCm: 40.6,
    seatDepthMaxCm: 45.7,
    armrestMinCm: 17.8,
    armrestMaxCm: 27.9,
    fitHeightMinCm: 155,
    fitHeightMaxCm: 185,
    lumbarType: '3D Intelligent elastomer suspension back + optional lumbar clip',
    reclineMechanism: 'Harmonic tilt with optional forward tilt',
    tagline: 'Frameless elastomer suspension geometry with compact footprint under $900.',
    uniqueIntro:
      'Designed by Yves Béhar around suspension-bridge tension geometry, the Herman Miller Sayl removes hard perimeter frames from the backrest entirely using variable-density elastomer strands. Its contoured foam seat slides from 40.6 cm to 45.7 cm and drops to 40.6 cm height, making it unusually nimble in compact apartments and Japanese study rooms. It retains Herman Miller\'s full 12-year warranty and 159 kg rating at roughly half the Embody\'s cost.',
    idealFor: 'Design-conscious users 155–183 cm in compact spaces who want unrestricted shoulder movement and a 12-year warranty under $900.',
    walkAwayWhen:
      'Rule out the Sayl if you stand taller than 185 cm (its mid-height elastomer backrest stops short of tall shoulder blades) or want strong, pronounced lower-lumbar push.',
    fitNotes:
      'Order the adjustable seat-depth and height-adjustable arm spec; the fixed-arm, fixed-depth studio base version sacrifices key biomechanical tuning.',
    fieldNotes: {
      returnPolicy: '30-day direct return window ($59 US pickup fee); quick-ship Gaming and Studio black/white trims qualify for hassle-free returns.',
      assemblyNote: 'Arrives pre-assembled in a lighter 20 kg carton—easy to carry up apartment stairs solo.',
      wearQuirk: 'White and Fog elastomer Y-towers collect dust inside the open lattice pockets and can lightly stain from dark raw denim over years of rubbing.',
      specSourceLabel: 'Herman Miller Sayl Specification',
      specSourceUrl: 'https://store.hermanmiller.com/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'herman-miller',
    regionalDealers: { us: 'herman-miller', de: 'herman-miller-de', fr: 'herman-miller-fr', jp: 'kagg-jp' },
    dealerQuery: 'Sayl',
  },
  {
    slug: 'steelcase-leap-v2',
    name: 'Steelcase Leap V2',
    brand: 'Steelcase',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 1299,
    priceEur: 1195,
    priceJpy: 198000,
    warrantyYears: 12,
    maxLoadKg: 181,
    seatHeightMinCm: 39.4,
    seatHeightMaxCm: 52.1,
    seatDepthMinCm: 40.0,
    seatDepthMaxCm: 47.6,
    armrestMinCm: 17.8,
    armrestMaxCm: 27.9,
    fitHeightMinCm: 152,
    fitHeightMaxCm: 198,
    lumbarType: 'LiveBack flex shell + independent height & firmness lumbar dial',
    reclineMechanism: 'Natural Glide System (seat glides forward during recline)',
    tagline: 'Widest biomechanical envelope in class: 39.4 cm low seat, 7.6 cm depth travel, 181 kg rating.',
    uniqueIntro:
      'The Steelcase Leap V2 spans a 39.4–52.1 cm seat height range and a 40.0–47.6 cm sliding seat pan, fitting more human body geometries accurately than any fixed-size mesh chair. Its LiveBack torsion shell morphs to your lumbar curve while the Natural Glide linkage keeps your eyes and hands at a constant distance from the keyboard when reclining. Rated to 181 kg (400 lb) with full 4D armrests and a 12-year warranty, it is the safest single-SKU ergonomic reference.',
    idealFor: 'Anyone 155–196 cm—especially users with lower-back stiffness or mixed desk heights—who wants independent lumbar tension and 4D arms.',
    walkAwayWhen:
      'Not the right seat for uncooled summer rooms above 27 °C (upholstered foam holds noticeably more heat than Aeron mesh) or for anyone craving a bouncy, weightless rocking recline.',
    fitNotes:
      'Start with the lower-back firmness dial at 30% tension; cranking it to maximum immediately causes lumbar soreness for most neutral spines.',
    fieldNotes: {
      returnPolicy: '30-day free return shipping on standard Steelcase Store US/EU orders (zero pickup fee if returned in original carton).',
      assemblyNote: 'Ships fully assembled in a sturdy 27 kg upright box—simply lift out and remove base protective sleeves.',
      wearQuirk: 'The top-activated pneumatic cylinder occasionally needs a 1/4-turn set-screw tweak after 4–5 years if the seat slowly creeps down; replacement arm pads take 5 minutes with a Torx T20.',
      specSourceLabel: 'Steelcase Leap Specifications',
      specSourceUrl: 'https://store.steelcase.com/seating/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'steelcase',
    regionalDealers: { us: 'steelcase', de: 'steelcase-de', fr: 'steelcase-fr', jp: 'kagg-jp' },
    dealerQuery: 'Leap',
  },
  {
    slug: 'steelcase-gesture',
    name: 'Steelcase Gesture',
    brand: 'Steelcase',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 1449,
    priceEur: 1349,
    priceJpy: 219000,
    warrantyYears: 12,
    maxLoadKg: 181,
    seatHeightMinCm: 40.6,
    seatHeightMaxCm: 53.3,
    seatDepthMinCm: 40.0,
    seatDepthMaxCm: 47.0,
    armrestMinCm: 17.8,
    armrestMaxCm: 28.6,
    fitHeightMinCm: 157,
    fitHeightMaxCm: 201,
    lumbarType: '3D LiveBack synchronized upper/lower shell + optional height lumbar',
    reclineMechanism: 'Core Equalizer tension-linked tilt (4 stop positions)',
    tagline: '360° articulating armrests built for multi-device, tablet, and narrow-keyboard ergonomics.',
    uniqueIntro:
      'Engineered from Steelcase\'s global study of 2,000 workers across nine postures, the Steelcase Gesture pairs a 40.6–53.3 cm seat lift with the widest-sweeping 360° articulating armrests on the market. Its arm cylinders pull inward tightly enough to support elbows while holding a smartphone or compact 60% mechanical keyboard without shrugging the trapezius. The 40.0–47.0 cm sliding seat pan and 181 kg chassis accommodate tall frames up to 201 cm.',
    idealFor: 'Multi-screen coders, writers, and tall users 165–201 cm who rely on exact elbow support during typing, drawing, or mobile work.',
    walkAwayWhen:
      'Hold off on the Gesture if your lower back demands aggressive dial-in lumbar push (its optional lumbar slider is milder than Leap V2) or if you prefer a thick, plush cushion over firm thin foam.',
    fitNotes:
      'Gesture\'s seat foam is denser and thinner than Leap V2; align seat height so thighs slope slightly downward (95°–100° hip angle) to unload sit-bone pressure.',
    fieldNotes: {
      returnPolicy: '30-day free returns on quick-ship Steelcase Store US/EU builds; factory headrest must be ordered upfront because it cannot be retrofitted cleanly.',
      assemblyNote: 'Delivered 100% assembled at ~31 kg—one of the heaviest task chairs in this ledger, so plan two-person stair carry.',
      wearQuirk: 'The sleek thin-profile seat cushion can feel firm on bony sit-bones after 6+ straight hours; the 360° arm joints remain remarkably tight even past year 5.',
      specSourceLabel: 'Steelcase Gesture Technical Specs',
      specSourceUrl: 'https://store.steelcase.com/seating/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'steelcase',
    regionalDealers: { us: 'steelcase', de: 'steelcase-de', fr: 'steelcase-fr', jp: 'kagg-jp' },
    dealerQuery: 'Gesture',
  },
  {
    slug: 'steelcase-karman',
    name: 'Steelcase Karman',
    brand: 'Steelcase',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 949,
    priceEur: 990,
    priceJpy: 164000,
    warrantyYears: 12,
    maxLoadKg: 159,
    seatHeightMinCm: 40.6,
    seatHeightMaxCm: 52.1,
    seatDepthMinCm: 43.2,
    seatDepthMaxCm: 43.2,
    armrestMinCm: 17.8,
    armrestMaxCm: 27.9,
    fitHeightMinCm: 158,
    fitHeightMaxCm: 193,
    lumbarType: 'Intermix proprietary textile tension + optional floating lumbar',
    reclineMechanism: 'Weight-activated HybridFlex torsion recline (4 stops)',
    tagline: '13.2 kg ultra-light hybrid mesh-over-cushion frame with zero hard seat edges.',
    uniqueIntro:
      'The Steelcase Karman fuses proprietary Intermix woven textile over a thin integrated foam pad inside a flexing polymer perimeter, removing the hard plastic edge that plagues conventional mesh chairs. Weighing only 13.2 kg yet rated to 159 kg for 12 years, it automatically calibrates recline resistance to your body mass without manual cranking. Its 40.6–52.1 cm height range and 43.2 cm effective seat depth hit the median ergonomic sweet spot cleanly.',
    idealFor: 'Hot-climate professionals 163–188 cm who want Aeron-level breathability without hard rim pressure on the outer thighs.',
    walkAwayWhen:
      'Think twice before choosing Karman if you need a sliding seat pan (depth is locked at 43.2 cm), heavy manual tilt-tension resistance, or upper-back coverage above 193 cm.',
    fitNotes:
      'Add the optional height-adjustable lumbar band at purchase; without it, the Intermix backrest feels noticeably softer than Leap V2.',
    fieldNotes: {
      returnPolicy: '30-day free return shipping via Steelcase Store US/EU on standard Intermix colorways.',
      assemblyNote: 'Arrives fully assembled at an ultra-light ~17 kg boxed weight—effortless solo unboxing.',
      wearQuirk: 'The single-dial 4-position tilt knob offers limited tension increase for heavier sitters above 100 kg who like reclining slowly without bottoming out.',
      specSourceLabel: 'Steelcase Karman Specification Sheet',
      specSourceUrl: 'https://store.steelcase.com/seating/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'steelcase',
    regionalDealers: { us: 'steelcase', de: 'steelcase-de', fr: 'steelcase-fr', jp: 'kagg-jp' },
    dealerQuery: 'Karman',
  },
  {
    slug: 'steelcase-amia',
    name: 'Steelcase Amia',
    brand: 'Steelcase',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 999,
    priceEur: 890,
    priceJpy: 158000,
    warrantyYears: 12,
    maxLoadKg: 181,
    seatHeightMinCm: 40.6,
    seatHeightMaxCm: 53.3,
    seatDepthMinCm: 39.4,
    seatDepthMaxCm: 47.0,
    armrestMinCm: 17.8,
    armrestMaxCm: 27.9,
    fitHeightMinCm: 155,
    fitHeightMaxCm: 195,
    lumbarType: 'LiveLumbar internal flexors (height adjustable)',
    reclineMechanism: 'Synchronized tilt with upright lock + tension dial',
    tagline: 'Plush waterfall cushion and neutral LiveLumbar flex with 181 kg commercial durability.',
    uniqueIntro:
      'Often called the unsung sibling of the Leap V2, the Steelcase Amia delivers a thicker, flatter seat cushion with a flexible front waterfall edge across a 39.4–47.0 cm depth slide. Its LiveLumbar system embeds interconnected flexors inside an upholstered backrest for balanced lower-back support without an aggressive ridge. Sharing the Leap\'s 4D armrests, 181 kg rating, and 12-year warranty at $300 less, it excels for users who find aggressive lumbar bars fatiguing.',
    idealFor: 'Users 158–193 cm seeking all-day seat-cushion comfort, full 4D Steelcase arms, and gentle neutral lumbar support under $1,000.',
    walkAwayWhen:
      'Cross Amia off your shortlist if you rely on intermediate recline lock angles (it only locks fully upright, depending on tension dial balance when leaning back) or aggressive thoracic curvature.',
    fitNotes:
      'Dial tilt tension slightly higher than neutral so you can float at 105°–110° smoothly despite the absence of intermediate back-stop locks.',
    fieldNotes: {
      returnPolicy: '30-day free returns on standard Steelcase Store finishes; also widely available refurbished with third-party 12-year warranties.',
      assemblyNote: 'Ships fully assembled in a ~26 kg upright carton—roll out and set height/depth in under two minutes.',
      wearQuirk: 'The thick seat cushion retains plush rebound for years, though the simple upright-only tilt stop forces users who like lounging to wind the tension knob frequently.',
      specSourceLabel: 'Steelcase Amia Product Sheet',
      specSourceUrl: 'https://store.steelcase.com/seating/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'steelcase',
    regionalDealers: { us: 'steelcase', de: 'steelcase-de', fr: 'steelcase-fr', jp: 'kagg-jp' },
    dealerQuery: 'Amia',
  },
  {
    slug: 'secretlab-titan-evo-s',
    name: 'Secretlab TITAN Evo (Small)',
    brand: 'Secretlab',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'S',
    priceUsd: 519,
    priceEur: 519,
    priceJpy: 84900,
    warrantyYears: 5,
    maxLoadKg: 90,
    seatHeightMinCm: 44.0,
    seatHeightMaxCm: 51.5,
    seatDepthMinCm: 46.5,
    seatDepthMaxCm: 46.5,
    armrestMinCm: 17.0,
    armrestMaxCm: 25.0,
    fitHeightMinCm: 150,
    fitHeightMaxCm: 169,
    lumbarType: 'L-ADAPT 4-way integrated mechanical lumbar',
    reclineMechanism: 'Multi-tilt lock + 165° independent backrest recline',
    tagline: 'Compact high-back racing ergonomics with 4-way internal lumbar and magnetic pillow.',
    uniqueIntro:
      'The Secretlab TITAN Evo Small trims the flagship chassis to a 46.5 cm fixed seat depth and 44.0–51.5 cm height travel, pairing cold-cure firm foam with an internal 4-way L-ADAPT lumbar plate. Its magnetic CloudSwap 4D armrest tops and magnetic memory-foam head pillow hold steady across 165° lounge recline. However, even in Small, the 44.0 cm minimum seat pan sits 4.6 cm higher than a Leap V2 and 6.5 cm higher than an Aeron Size A.',
    idealFor: 'Gamers and creators 160–169 cm who want a tall headrest, 165° recline, and firm flat-wing seating around $519.',
    walkAwayWhen:
      'Leave TITAN Evo Small alone if you sit barefoot under 160 cm without a footrest (the 44.0 cm minimum height lifts heels off the floor) or exceed its 90 kg load rating.',
    fitNotes:
      'Because the fixed 46.5 cm seat pan is deep for petite femurs, pair with a 6–8 cm angled footrest if your barefoot height is under 163 cm.',
    fieldNotes: {
      returnPolicy: '49-day return window, but the buyer pays return shipping freight (~$60–$110 US/EU depending on zone); 5-year warranty requires sharing a photo to extend from 3 to 5 years.',
      assemblyNote: 'Flat-pack 33 kg box; 20–25 minute assembly using the included magnetic screw guide and long-handle hex driver.',
      wearQuirk: 'Cold-cure seat foam feels board-firm during the first 2–3 weeks of break-in; the internal L-ADAPT lumbar shell can develop a light plastic click if dialed to maximum depth.',
      specSourceLabel: 'Secretlab TITAN Evo Size Guide',
      specSourceUrl: 'https://secretlab.co/collections/gaming-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'secretlab',
    regionalDealers: { us: 'secretlab', de: 'secretlab-eu', fr: 'secretlab-eu', jp: 'secretlab-jp' },
    dealerQuery: 'TITAN Evo Small',
  },
  {
    slug: 'secretlab-titan-evo-r',
    name: 'Secretlab TITAN Evo (Regular)',
    brand: 'Secretlab',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'R',
    priceUsd: 549,
    priceEur: 549,
    priceJpy: 89900,
    warrantyYears: 5,
    maxLoadKg: 100,
    seatHeightMinCm: 45.0,
    seatHeightMaxCm: 54.5,
    seatDepthMinCm: 49.0,
    seatDepthMaxCm: 49.0,
    armrestMinCm: 17.5,
    armrestMaxCm: 26.0,
    fitHeightMinCm: 170,
    fitHeightMaxCm: 189,
    lumbarType: 'L-ADAPT 4-way integrated mechanical lumbar',
    reclineMechanism: 'Multi-tilt lock + 165° independent backrest recline',
    tagline: 'Firm cold-cure high-back chassis with 49.0 cm deep pan and 4-way L-ADAPT lumbar.',
    uniqueIntro:
      'The Secretlab TITAN Evo Regular is engineered around a 49.0 cm deep pebble seat base and a 45.0–54.5 cm pneumatic height stroke, rated for users 170–189 cm up to 100 kg. Unlike soft bucket gaming chairs, its medium-firm cold-cure foam prevents pelvic sink while the 4-way internal lumbar adjusts both depth and vertical position. Magnetic 4D armrests and the 165° lever recline bridge desk work and controller gaming.',
    idealFor: 'Hybrid work-and-gaming users 173–188 cm under 100 kg who want a tall integrated headrest, firm flat cushion, and sub-$560 pricing.',
    walkAwayWhen:
      'Skip Regular if you measure under 172 cm (the fixed 49.0 cm seat depth and 45.0 cm floor height pinch behind the knees), exceed 100 kg, or expect synchronized task-chair recline.',
    fitNotes:
      'Choose SoftWeave Plus fabric over NEO Hybrid Leatherette if your room exceeds 24 °C—cold-cure foam runs warm under vinyl.',
    fieldNotes: {
      returnPolicy: '49-day return period with buyer-paid return courier freight (~$65–$120); disassemble carefully to avoid scratching the Class-4 cylinder taper.',
      assemblyNote: 'Ships flat-packed at ~34.5 kg; slide-in backrest bracket allows single-person assembly in roughly 20 minutes.',
      wearQuirk: 'The CloudSwap magnetic PU armrest tops show edge wear around year 2–3 on heavy typing desks, though magnetic replacements swap on in five seconds without tools.',
      specSourceLabel: 'Secretlab TITAN Evo Regular Specs',
      specSourceUrl: 'https://secretlab.co/collections/gaming-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'secretlab',
    regionalDealers: { us: 'secretlab', de: 'secretlab-eu', fr: 'secretlab-eu', jp: 'secretlab-jp' },
    dealerQuery: 'TITAN Evo Regular',
  },
  {
    slug: 'secretlab-titan-evo-xl',
    name: 'Secretlab TITAN Evo (XL)',
    brand: 'Secretlab',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'XL',
    priceUsd: 599,
    priceEur: 599,
    priceJpy: 99900,
    warrantyYears: 5,
    maxLoadKg: 180,
    seatHeightMinCm: 46.0,
    seatHeightMaxCm: 55.5,
    seatDepthMinCm: 50.0,
    seatDepthMaxCm: 50.0,
    armrestMinCm: 18.0,
    armrestMaxCm: 26.5,
    fitHeightMinCm: 181,
    fitHeightMaxCm: 205,
    lumbarType: 'L-ADAPT 4-way integrated mechanical lumbar',
    reclineMechanism: 'Heavy-duty XL multi-tilt + 165° backrest recline',
    tagline: 'Heavy-duty 180 kg Class-4 chassis with 50.0 cm deep seat and 55.5 cm max lift.',
    uniqueIntro:
      'Built on a reinforced heavy-duty tilt mechanism and aluminum wheelbase rated to 180 kg (395 lb), the Secretlab TITAN Evo XL pushes seat depth to 50.0 cm and maximum seat height to 55.5 cm. That extra 1.0 cm of height and wider 49 cm usable base width solve the cramped-thigh problem common to standard office chairs for frames above 188 cm. Its magnetic head pillow and L-ADAPT 4-way lumbar scale cleanly with long torsos.',
    idealFor: 'Tall or heavier users 185–205 cm (6\'1"–6\'9") up to 180 kg who need extra-deep 50 cm thigh support and a true high-back headrest.',
    walkAwayWhen:
      'Steer clear of XL below 181 cm and 95 kg—the 46.0 cm floor height and 50.0 cm pan length slide shorter spines forward off the lumbar plate and flare elbows outward.',
    fitNotes:
      'Verify armrest minimum width spacing matches your shoulder breadth; narrower users under 85 kg often find XL armrests sit too wide apart.',
    fieldNotes: {
      returnPolicy: '49-day return window with customer-funded return shipping (~$85–$140 due to oversized XL carton weight).',
      assemblyNote: 'Heavy ~37.5 kg flat-pack carton; the reinforced XL aluminum base and tilt mechanism are noticeably bulkier to align solo.',
      wearQuirk: 'The heavy-duty tilt housing holds 130+ kg loads cleanly, though re-torquing the four under-seat M8 bolts after 60 days prevents creaks.',
      specSourceLabel: 'Secretlab TITAN Evo XL Specs',
      specSourceUrl: 'https://secretlab.co/collections/gaming-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'secretlab',
    regionalDealers: { us: 'secretlab', de: 'secretlab-eu', fr: 'secretlab-eu', jp: 'secretlab-jp' },
    dealerQuery: 'TITAN Evo XL',
  },
  {
    slug: 'haworth-fern',
    name: 'Haworth Fern',
    brand: 'Haworth',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 1149,
    priceEur: 1090,
    priceJpy: 185000,
    warrantyYears: 12,
    maxLoadKg: 147,
    seatHeightMinCm: 41.9,
    seatHeightMaxCm: 54.6,
    seatDepthMinCm: 39.4,
    seatDepthMaxCm: 47.0,
    armrestMinCm: 17.8,
    armrestMaxCm: 27.9,
    fitHeightMinCm: 160,
    fitHeightMaxCm: 198,
    lumbarType: 'Wave Suspension frond-stem flex back + optional lumbar',
    reclineMechanism: 'Synchronized tilt with 5-stop back lock + optional forward tilt',
    tagline: 'Tall frameless Wave Suspension backrest reaching 54.6 cm seat height for long torsos.',
    uniqueIntro:
      'The Haworth Fern replaces conventional hard backrest frames with a multi-layered Wave Suspension frond spine that flexes laterally as you reach across a wide desk. Its tall 61 cm backrest supports tall torsos up to 198 cm while its cylinder reaches 54.6 cm—2.5 cm higher than an Aeron or Embody. A 39.4–47.0 cm sliding foam cushion and crisp 4D armrests complete a 12-year commercial package.',
    idealFor: 'Tall-torso users 168–198 cm who want a frameless, hammock-like upper back with more recline freedom than the Embody.',
    walkAwayWhen:
      'Pass on the Fern if you sit barefoot under 160 cm (its 41.9 cm seat floor runs tall) or if sliding the seat pan forward past 45 cm bothers you because of the exposed rear cushion gap.',
    fitNotes:
      'Skip the optional pneumatic lumbar pillow if you dislike pronounced lower-back pressure—Fern\'s base Digital Knit or mesh frond wave already carries built-in lumbar tension.',
    fieldNotes: {
      returnPolicy: '30-day free return shipping on in-stock Haworth Store US/EU chairs; custom configure-to-order upholstery may carry lead times of 4–6 weeks.',
      assemblyNote: 'Arrives 100% assembled in a ~26 kg upright shipping carton with zero tools needed.',
      wearQuirk: 'Sliding the seat pan to maximum 47.0 cm opens a ~3.5 cm gap at the tailbone; tall users above 190 cm notice it quickly unless seated back upright.',
      specSourceLabel: 'Haworth Fern Product Sheet',
      specSourceUrl: 'https://store.haworth.com/collections/seating',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'haworth',
    regionalDealers: { us: 'haworth', de: 'haworth-eu', fr: 'haworth-eu', jp: 'kagg-jp' },
    dealerQuery: 'Fern',
  },
  {
    slug: 'haworth-zody-2',
    name: 'Haworth Zody II',
    brand: 'Haworth',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 1099,
    priceEur: 980,
    priceJpy: 174000,
    warrantyYears: 12,
    maxLoadKg: 147,
    seatHeightMinCm: 40.6,
    seatHeightMaxCm: 53.3,
    seatDepthMinCm: 40.6,
    seatDepthMaxCm: 48.3,
    armrestMinCm: 17.8,
    armrestMaxCm: 27.9,
    fitHeightMinCm: 158,
    fitHeightMaxCm: 198,
    lumbarType: 'Asymmetrical PAL dual-side lumbar + pelvic sacral pad',
    reclineMechanism: 'Dual-posture synchronized tilt with 5° forward tilt',
    tagline: 'Independent left/right asymmetrical lumbar tuning plus a generous 48.3 cm max seat depth.',
    uniqueIntro:
      'The Haworth Zody II is the only flagship task chair featuring an independently tensioned left-and-right PAL (Pelvic & Asymmetrical Lumbar) system, letting users with minor scoliosis or one-sided back tension balance support separately. Its updated seat pan travels from 40.6 cm to 48.3 cm—1.3 cm deeper than the Fern and Aeron C—paired with a 40.6–53.3 cm height lift. Optional dual-posture perch mode adds active forward-leaning relief for standing-desk transitions.',
    idealFor: 'Users 160–196 cm with asymmetrical lower-back tension, or long-femur sitters needing 48.3 cm seat depth with a 12-year warranty.',
    walkAwayWhen:
      'Look past Zody II if you want a sink-in plush lounge cushion (its task foam stays deliberately supportive and firm) or dislike visible mechanical PAL paddles behind the mesh.',
    fitNotes:
      'Adjust the PAL height tab first to your belt-line L3–L5 curve, then rotate the left and right paddles independently until spinal load feels symmetrical.',
    fieldNotes: {
      returnPolicy: '30-day free returns on quick-ship Haworth Store US/EU builds; 12-year commercial warranty covers 24/7 multi-shift use (fabric/mesh 5–12 years by grade).',
      assemblyNote: 'Arrives fully factory-assembled in a ~24 kg box—no wrenching required.',
      wearQuirk: 'The soft TPU arm caps on older Zody generations could split along the edge after 5+ years; Zody II revised the cap material, and spare pads swap cleanly with two underside screws.',
      specSourceLabel: 'Haworth Zody II Technical Sheet',
      specSourceUrl: 'https://store.haworth.com/collections/seating',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'haworth',
    regionalDealers: { us: 'haworth', de: 'haworth-eu', fr: 'haworth-eu', jp: 'kagg-jp' },
    dealerQuery: 'Zody II',
  },
  {
    slug: 'branch-ergonomic-pro',
    name: 'Branch Ergonomic Chair Pro',
    brand: 'Branch',
    category: 'chair',
    regionFocus: ['us'],
    regionalAvailability: 'us-direct',
    sizeCode: 'Std',
    priceUsd: 499,
    priceEur: 489,
    priceJpy: 78000,
    warrantyYears: 7,
    maxLoadKg: 125,
    seatHeightMinCm: 43.2,
    seatHeightMaxCm: 53.3,
    seatDepthMinCm: 41.9,
    seatDepthMaxCm: 48.3,
    armrestMinCm: 17.8,
    armrestMaxCm: 26.7,
    fitHeightMinCm: 160,
    fitHeightMaxCm: 193,
    lumbarType: '2-way height & depth adjustable lumbar pad',
    reclineMechanism: '5-point synchronized tilt with forward seat tilt',
    tagline: '14-point adjustment including 5D armrests, seat slide, and forward tilt at $499.',
    uniqueIntro:
      'The Branch Ergonomic Chair Pro packs commercial-grade kinematics—5D rotating armrests, a 41.9–48.3 cm seat slider, forward seat tilt, and 2-way lumbar depth tuning—into a $499 chassis backed by a 7-year warranty. Its higher-density dual-zone foam cushion and tensioned nylon mesh backrest step sharply above entry-level sub-$300 office chairs. The main mechanical constraint is a 43.2 cm minimum seat height, favoring average-to-tall statures.',
    idealFor: 'Remote workers 165–191 cm on a strict $500 ceiling who want real 5D armrests, forward tilt, and seat depth adjustment.',
    walkAwayWhen:
      'Skip Branch Pro if you work barefoot below 163 cm (the 43.2 cm seat floor demands a footrest), weigh more than 125 kg, or expect Steelcase-level 12-year zero-play armrest machining.',
    fitNotes:
      'Use the 5D inward arm rotation for laptop or compact keyboard work; verify the lumbar depth slider is pulled back if you prefer neutral spinal contact.',
    fieldNotes: {
      returnPolicy: '30-day return window in the US/Canada with a flat $40–$50 return shipping fee; original box required for parcel pickup.',
      assemblyNote: 'Flat-pack 22 kg box; bolts together cleanly in ~15 minutes using the single supplied hex key.',
      wearQuirk: 'The 5D rotating arm joints carry slightly more tactile play than $1,200 commercial chairs, and the firm lumbar pad pushes forward noticeably even in its shallowest notch.',
      specSourceLabel: 'Branch Ergonomic Pro Spec Sheet',
      specSourceUrl: 'https://www.branchfurniture.com/collections/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'branch',
    regionalDealers: { us: 'branch', de: 'branch', fr: 'branch', jp: 'branch' },
    dealerQuery: 'Ergonomic Chair Pro',
  },
  {
    slug: 'branch-verve',
    name: 'Branch Verve',
    brand: 'Branch',
    category: 'chair',
    regionFocus: ['us'],
    regionalAvailability: 'us-direct',
    sizeCode: 'Std',
    priceUsd: 549,
    priceEur: 529,
    priceJpy: 84000,
    warrantyYears: 7,
    maxLoadKg: 125,
    seatHeightMinCm: 41.9,
    seatHeightMaxCm: 52.1,
    seatDepthMinCm: 43.2,
    seatDepthMaxCm: 48.3,
    armrestMinCm: 17.0,
    armrestMaxCm: 25.4,
    fitHeightMinCm: 160,
    fitHeightMaxCm: 188,
    lumbarType: '3D knit suspended back + sliding lumbar bar',
    reclineMechanism: 'Synchronized tilt with tension knob + 5-position lock',
    tagline: 'Residential 3D-knit V-frame silhouette with 41.9 cm seat low-point and sliding pan.',
    uniqueIntro:
      'The Branch Verve bridges architectural home-office styling and task ergonomics with a breathable 3D-knit suspended backrest mounted to a coral, mist, or obsidian aluminum V-frame. It drops 1.3 cm lower than the Branch Pro (41.9 cm minimum seat height) and slides across a 43.2–48.3 cm seat depth range. With six adjustment points and a 7-year warranty, it targets living-space workspaces where bulky black mesh clashes.',
    idealFor: 'Design-forward home offices and users 163–185 cm who want soft 3D-knit warmth and clean geometry under $550.',
    walkAwayWhen:
      'Rule out the Verve if you rely on 4D width- or pivot-adjustable armrests (Verve arms travel strictly up and down), stand taller than 188 cm, or sit under 160 cm where 43.2 cm min depth runs long.',
    fitNotes:
      'Because Verve\'s armrests only adjust vertically (17.0–25.4 cm), verify your shoulder width aligns naturally with the 50 cm inside-arm span before committing.',
    fieldNotes: {
      returnPolicy: '30-day return window with a $40–$50 US/Canada return shipping deduction; ships primarily within North America.',
      assemblyNote: 'Flat-pack 21 kg carton; takes roughly 15 minutes solo to bolt the aluminum V-spine onto the seat chassis.',
      wearQuirk: 'The light Mist and Coral 3D-knit upholstery cleans cleanly with mild soap but shows coffee or denim transfer faster than Charcoal; armrests cannot narrow inward for slim frames.',
      specSourceLabel: 'Branch Verve Specification',
      specSourceUrl: 'https://www.branchfurniture.com/collections/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'branch',
    regionalDealers: { us: 'branch', de: 'branch', fr: 'branch', jp: 'branch' },
    dealerQuery: 'Verve',
  },
  {
    slug: 'okamura-contessa-2',
    name: 'Okamura Contessa Seconda',
    brand: 'Okamura',
    category: 'chair',
    regionFocus: ['jp', 'us', 'de', 'fr'],
    regionalAvailability: 'jp-primary',
    sizeCode: 'Std',
    priceUsd: 1695,
    priceEur: 1590,
    priceJpy: 248600,
    warrantyYears: 12,
    maxLoadKg: 136,
    seatHeightMinCm: 42.0,
    seatHeightMaxCm: 52.0,
    seatDepthMinCm: 40.0,
    seatDepthMaxCm: 45.0,
    armrestMinCm: 17.0,
    armrestMaxCm: 27.0,
    fitHeightMinCm: 155,
    fitHeightMaxCm: 192,
    lumbarType: 'Contoured smart-mesh back + optional height/depth lumbar',
    reclineMechanism: 'Smart Operation armrest-tip height & recline paddles (5 stops)',
    tagline: 'Giugiaro-styled Japanese flagship with fingertip armrest height and recline levers.',
    uniqueIntro:
      'Co-developed by Okamura and Italdesign Giugiaro, the Contessa Seconda embeds both pneumatic height and 5-step recline lock levers directly into the ends of its 4D armrests so you never reach beneath the seat. Its 40.0–45.0 cm sliding seat pan is available in breathable mesh or multi-density cushion, engineered specifically for crisp Japanese and international corporate ergonomics. A rigid cast-aluminum frame and 12-year warranty anchor its flagship durability.',
    idealFor: 'Users 160–190 cm—especially in Japan or design studios—who frequently shift between upright focus and locked recline via fingertip controls.',
    walkAwayWhen:
      'Pass on Contessa Seconda above 193 cm with long femurs (its sliding pan maxes out at 45.0 cm) or if you want a loose, continuous rocking tilt instead of stepped lock stops.',
    fitNotes:
      'Left armrest tip toggles recline lock; right armrest tip controls seat height (42.0–52.0 cm). Add the optional large headrest if you work reclined above 110°.',
    fieldNotes: {
      returnPolicy: 'In Japan, Kagg.jp and Okamura authorized dealers treat custom-built Contessa orders as non-returnable after dispatch—sit-test at an Okamura showroom first.',
      assemblyNote: 'Delivered 100% factory-assembled (~28 kg) in Japan and commercial US/EU deliveries; zero assembly required.',
      wearQuirk: 'The braided Bowden control cables inside the armrest arms stay crisp for a decade, though sharp impacts against desk edges can scuff the silver-painted outer arm paddles.',
      specSourceLabel: 'Okamura Contessa Seconda Catalog',
      specSourceUrl: 'https://www.okamura.co.jp/product/office/',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'okamura-jp',
    regionalDealers: { us: 'okamura-global', de: 'okamura-global', fr: 'okamura-global', jp: 'okamura-jp' },
    dealerQuery: 'Contessa Seconda',
  },
  {
    slug: 'okamura-sylphy',
    name: 'Okamura Sylphy',
    brand: 'Okamura',
    category: 'chair',
    regionFocus: ['jp', 'us'],
    regionalAvailability: 'jp-primary',
    sizeCode: 'Std',
    priceUsd: 895,
    priceEur: 840,
    priceJpy: 118800,
    warrantyYears: 8,
    maxLoadKg: 136,
    seatHeightMinCm: 42.0,
    seatHeightMaxCm: 52.0,
    seatDepthMinCm: 41.0,
    seatDepthMaxCm: 46.0,
    armrestMinCm: 17.5,
    armrestMaxCm: 27.5,
    fitHeightMinCm: 150,
    fitHeightMaxCm: 188,
    lumbarType: 'Back Curve Adjustment (narrow/wide lateral shell wrap)',
    reclineMechanism: 'Ankle-tilt synchronized recline with 10° forward-tilt typing mode',
    tagline: 'Japan\'s top-selling ergonomic task chair with lateral Back Curve wrap and 10° forward tilt.',
    uniqueIntro:
      'The Okamura Sylphy introduces a mechanical Back Curve lever on both sides of the backrest that physically narrows or widens the lateral lumbar wrap to match slender or broader torsos. Its multi-density urethane cushion softens toward the front edge to protect thigh circulation across a 41.0–46.0 cm depth slide, while its 10° forward-tilt mechanism excels for upright writing and coding. Priced around ¥118,800 in Japan, it dominates sub-$1,000 Asian ergonomic benchmarks.',
    idealFor: 'Slender-to-average frames 155–185 cm and upright typists who use forward tilt daily and want tailored lateral back hug.',
    walkAwayWhen:
      'Skip Sylphy above 190 cm or if you carry broad athletic shoulders—even set to its widest Back Curve detent, the shell wraps tighter than a Steelcase Gesture or Aeron Size C.',
    fitNotes:
      'In Japan, Okamura also offers a low-cylinder variant dropping seat height to 38.2–48.2 cm; users under 158 cm should verify cylinder code before checkout.',
    fieldNotes: {
      returnPolicy: 'Authorized Japanese retailers ship completed custom builds with zero-cancellation policies once production begins; US/EU availability runs through commercial contract dealers.',
      assemblyNote: 'Arrives fully assembled at ~22 kg via scheduled furniture delivery in Japan; check elevator clearance for extra-high headrest SKUs.',
      wearQuirk: 'The tri-density cushion keeps its front waterfall softness cleanly for years, but the optional nylon casters mark soft tatami or unsealed pine floors unless upgraded to urethane.',
      specSourceLabel: 'Okamura Sylphy Official Specs',
      specSourceUrl: 'https://www.okamura.co.jp/product/office/',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'okamura-jp',
    regionalDealers: { us: 'okamura-global', de: 'okamura-global', fr: 'okamura-global', jp: 'okamura-jp' },
    dealerQuery: 'Sylphy',
  },
  {
    slug: 'interstuhl-every-is1',
    name: 'Interstuhl EVERYis1',
    brand: 'Interstuhl',
    category: 'chair',
    regionFocus: ['de', 'fr', 'us'],
    regionalAvailability: 'eu-primary',
    sizeCode: 'Std',
    priceUsd: 749,
    priceEur: 649,
    priceJpy: 112000,
    warrantyYears: 10,
    maxLoadKg: 120,
    seatHeightMinCm: 41.0,
    seatHeightMaxCm: 52.0,
    seatDepthMinCm: 41.0,
    seatDepthMaxCm: 47.0,
    armrestMinCm: 18.0,
    armrestMaxCm: 28.0,
    fitHeightMinCm: 156,
    fitHeightMaxCm: 195,
    lumbarType: 'Auto-tension mesh + height-adjustable flex lumbar bar',
    reclineMechanism: 'German Autolift weight-sensing synchronous mechanism (DIN EN 1335)',
    tagline: 'German-engineered DIN EN 1335 benchmark with Autolift synchro tilt and 10-year warranty.',
    uniqueIntro:
      'Manufactured in Meßstetten, Germany, the Interstuhl EVERYis1 brings certified DIN EN 1335 Type A commercial ergonomics to Europe at €649 with a full 10-year guarantee. Its Autolift synchronized tilt calibrates counter-force automatically to body weight across a 41.0–52.0 cm height travel and 41.0–47.0 cm sliding seat pan. Tight 4D armrest tolerances and optional seat-tilt declination deliver a clinical, zero-rattle feel.',
    idealFor: 'DACH and EU professionals 160–193 cm seeking German-made EN 1335 compliance, sliding seat depth, and 10-year warranty under €700.',
    walkAwayWhen:
      'Cross EVERYis1 off if you weigh over 120 kg, live in North America without local contract dealer access, or prefer deep plush lounge padding over firm German task seating.',
    fitNotes:
      'Specify the optional seat-depth adjustment (+6 cm slide) and 4D armrests at configuration; base EU office fleet SKUs sometimes omit the slider.',
    fieldNotes: {
      returnPolicy: '14-day EU statutory distance-selling return on standard stock SKUs via Interstuhl Online Shop; bespoke B2B upholstery fabrics are built to order.',
      assemblyNote: 'Usually ships fully assembled or 2-step drop-in cylinder (19 kg carton) across Germany and France in 5–10 business days.',
      wearQuirk: 'The Autolift spring targets 55–110 kg riders cleanly; very light sitters under 52 kg sometimes find the recline resistance slightly stiff even at minimum trim.',
      specSourceLabel: 'Interstuhl EVERYis1 DIN EN 1335 Sheet',
      specSourceUrl: 'https://www.interstuhl.com/de-de/produkte',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'interstuhl-de',
    regionalDealers: { us: 'interstuhl-de', de: 'interstuhl-de', fr: 'interstuhl-fr', jp: 'kagg-jp' },
    dealerQuery: 'EVERYis1',
  },
  {
    slug: 'vitra-id-trim',
    name: 'Vitra ID Trim',
    brand: 'Vitra',
    category: 'chair',
    regionFocus: ['de', 'fr', 'us', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 1295,
    priceEur: 1145,
    priceJpy: 192000,
    warrantyYears: 10,
    maxLoadKg: 120,
    seatHeightMinCm: 40.0,
    seatHeightMaxCm: 52.0,
    seatDepthMinCm: 40.0,
    seatDepthMaxCm: 45.0,
    armrestMinCm: 19.0,
    armrestMaxCm: 29.0,
    fitHeightMinCm: 158,
    fitHeightMaxCm: 196,
    lumbarType: 'Integrated stitched sandwich lumbar padding + optional adjustable insert',
    reclineMechanism: 'FlowMotion synchronized mechanism with forward tilt',
    tagline: 'Antonio Citterio Swiss architectural precision with FlowMotion forward-tilt kinematics.',
    uniqueIntro:
      'Designed by Antonio Citterio for Vitra, the ID Trim pairs tailored horizontal upholstery with the FlowMotion synchronized mechanism, allowing smooth forward-tilt engagement that tracks pelvic pitch down to 40.0 cm seat height. Its 40.0–45.0 cm seat slider and optional 3D armrests maintain an understated European boardroom silhouette without sacrificing 10-year commercial reliability. In Europe, it competes head-on with Steelcase Leap V2 at lower local pricing.',
    idealFor: 'Architects and European studio professionals 160–192 cm who want FlowMotion forward tilt and tailored fabric over exposed plastic mesh.',
    walkAwayWhen:
      'Avoid Vitra ID Trim above 120 kg, if long femurs require seat depth beyond 45.0 cm, or if you need maximum open-mesh airflow in humid summer climates.',
    fitNotes:
      'Configure the FlowMotion mechanism with both forward tilt and seat-depth slide; the simplified standard mechanism omits forward pitch.',
    fieldNotes: {
      returnPolicy: '14–30 day return window on quick-ship Vitra Online Shop stock; custom Plano/Silk Mesh studio fabrics carry 4–8 week build times and non-returnable terms.',
      assemblyNote: 'Delivered fully assembled (~21 kg) from Vitra Weil am Rhein or regional US depots—zero tools required.',
      wearQuirk: 'The stitched sandwich backrest ages gracefully with minimal sag, though the minimalist 2D/3D armrest caps feel firmer than Steelcase\'s soft-touch polyurethane pads.',
      specSourceLabel: 'Vitra ID Trim Product Documentation',
      specSourceUrl: 'https://www.vitra.com/',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'vitra',
    regionalDealers: { us: 'vitra', de: 'vitra', fr: 'vitra', jp: 'kagg-jp' },
    dealerQuery: 'ID Trim',
  },
  {
    slug: 'humanscale-freedom',
    name: 'Humanscale Freedom',
    brand: 'Humanscale',
    category: 'chair',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 1399,
    priceEur: 1290,
    priceJpy: 215000,
    warrantyYears: 15,
    maxLoadKg: 136,
    seatHeightMinCm: 40.6,
    seatHeightMaxCm: 53.3,
    seatDepthMinCm: 41.3,
    seatDepthMaxCm: 47.6,
    armrestMinCm: 15.2,
    armrestMaxCm: 27.9,
    fitHeightMinCm: 158,
    fitHeightMaxCm: 196,
    lumbarType: 'Pivoting dual-panel backrest (automatic thoracic/lumbar balance)',
    reclineMechanism: 'Counterbalance weight-sensitive physics (zero knobs, zero locks)',
    tagline: 'Knob-free counterbalance recline, synchronous drop-down arms, and 15-year warranty.',
    uniqueIntro:
      'Engineered by Niels Diffrient to eliminate manual tension dials and tilt locks, the Humanscale Freedom uses your own body weight and a pivoting backrest to counterbalance every recline angle effortlessly. Its synchronous armrests move together in one fluid lift from 15.2 cm to 27.9 cm—dropping low enough to slide cleanly under shallow desks—while the contoured seat slides across 41.3–47.6 cm. A 15-year structural warranty outlasts every rival in this atlas.',
    idealFor: 'Reclined readers, executives, and minimalists 162–195 cm who hate fiddling with tension knobs and want armrests that stay level as you lean back.',
    walkAwayWhen:
      'Skip Freedom if you insist on locking the backrest rigidly at 90° upright (there is zero tilt lock by design) or if a petite frame under 52 kg under-loads the counterbalance spring.',
    fitNotes:
      'The dynamic articulating headrest version moves forward automatically as you recline, keeping eyes aligned with your display without neck crane.',
    fieldNotes: {
      returnPolicy: '30-day return window on standard Humanscale Store orders; verify whether return freight applies to custom leather/gel-seat builds.',
      assemblyNote: 'Arrives 95% assembled (~25 kg)—drop the upper seat/back assembly onto the gas lift and base in under 3 minutes.',
      wearQuirk: 'The optional Technogel seat cushion stays supple for years, but standard Wave textile can pill along the front edge after 4–5 years; spare slip-on seat pads are readily available.',
      specSourceLabel: 'Humanscale Freedom Product Specs',
      specSourceUrl: 'https://www.humanscale.com/products/seating/freedom-headrest-executive-chair',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'humanscale',
    regionalDealers: { us: 'humanscale', de: 'humanscale', fr: 'humanscale', jp: 'kagg-jp' },
    dealerQuery: 'Humanscale Freedom',
  },

  // =========================================================================
  // 14 FLAGSHIP STANDING DESKS
  // =========================================================================
  {
    slug: 'flexispot-e7',
    name: 'FlexiSpot E7',
    brand: 'FlexiSpot',
    category: 'desk',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 499,
    priceEur: 469,
    priceJpy: 69800,
    warrantyYears: 15,
    maxLoadKg: 161,
    deskHeightMinCm: 58.0,
    deskHeightMaxCm: 123.0,
    deskSpecBasis: 'frame-only',
    stageCount: 3,
    frameColumns: 2,
    desktopDepthCm: 76,
    bifmaCompliant: true,
    tagline: 'BIFMA G1-compliant 58.0–123.0 cm 3-stage T-frame with 161 kg load and 15-year warranty.',
    uniqueIntro:
      'The FlexiSpot E7 hits the rare ANSI/BIFMA G1-2013 compliance band—dropping all the way to 58.0 cm frame height (60.5 cm with a 25 mm top) and rising to 123.0 cm on thick 3-stage dual-motor T-columns—for roughly half the cost of commercial US rivals. Its 161 kg (355 lb) lifting capacity and 15-year warranty handle heavy solid-wood slabs and multi-monitor booms with minimal lateral wobble. Available locally with regional voltage in the US, Germany, France, and Japan, it is the value geometry anchor of ErgoAtlas.',
    idealFor: 'Petite-to-tall users 150–191 cm (4\'11"–6\'3") who need true sub-61 cm seated ergonomics without spending $750+.',
    walkAwayWhen:
      'Skip the E7 if you stand 194 cm or taller (its 123.0 cm frame / 125.5 cm topped ceiling stops short of extra-tall elbows) or want an integrated under-desk magnetic cable shroud built in.',
    fitNotes:
      'Published 58.0–123.0 cm specs are frame-only; adding a standard 2.5 cm desktop puts actual work-surface travel at 60.5–125.5 cm.',
    fieldNotes: {
      returnPolicy: '30-day free return window on direct FlexiSpot US/DE/FR/JP orders with prepaid return labels when kept in original packaging.',
      assemblyNote: 'Frame ships in a dense 33 kg parcel (desktop ships separately); allow 45–60 minutes with a powered drill if mounting an un-drilled third-party hardwood top.',
      wearQuirk: 'The touch-capacitive keypad USB-A port outputs slow 5V/0.5A power and occasionally triggers unintended presses if brushed by chair armrests unless child-lock is toggled.',
      specSourceLabel: 'FlexiSpot E7 Frame Specification',
      specSourceUrl: 'https://www.flexispot.com/height-adjustable-desks',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'flexispot',
    regionalDealers: { us: 'flexispot', de: 'flexispot-de', fr: 'flexispot-fr', jp: 'flexispot-jp' },
    dealerQuery: 'E7',
  },
  {
    slug: 'flexispot-e7-pro',
    name: 'FlexiSpot E7 Pro',
    brand: 'FlexiSpot',
    category: 'desk',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 599,
    priceEur: 549,
    priceJpy: 79800,
    warrantyYears: 15,
    maxLoadKg: 200,
    deskHeightMinCm: 63.5,
    deskHeightMaxCm: 128.5,
    deskSpecBasis: 'frame-only',
    stageCount: 3,
    frameColumns: 2,
    desktopDepthCm: 76,
    bifmaCompliant: false,
    tagline: '200 kg C-frame with magnetic cable shroud and 128.5 cm frame ceiling for tall users.',
    uniqueIntro:
      'The FlexiSpot E7 Pro shifts from a center T-leg to an offset C-frame geometry, freeing extra under-desk knee room while raising lifting capacity to 200 kg (440 lb) and maximum standing frame height to 128.5 cm (131.0 cm with a 25 mm top). It ships standard with an integrated steel cable management tray and magnetic fabric shroud that hides power bricks cleanly. That C-frame architecture raises minimum seated frame height to 63.5 cm, trading petite reach for tall-user headroom.',
    idealFor: 'Users 168–201 cm (5\'6"–6\'7") running heavy dual-monitor or studio rigs who want clean cable concealment and 131 cm topped standing reach.',
    walkAwayWhen:
      'Avoid the E7 Pro below 165 cm barefoot—its 63.5 cm frame minimum (66.0 cm with a 25 mm top) sits 4–6 cm above petite seated elbows and misses BIFMA G1 low-range targets.',
    fitNotes:
      'Published 63.5–128.5 cm specs are frame-only (66.0–131.0 cm with a 2.5 cm top). Choose E7 below 165 cm and E7 Pro above 188 cm.',
    fieldNotes: {
      returnPolicy: '30-day free returns on FlexiSpot regional stores; 15-year warranty covers frame, motors, controller, and keypad.',
      assemblyNote: 'Heavy ~36 kg frame carton plus separate tabletop; assembly takes ~50 minutes including the under-desk steel cable tray and magnetic cover.',
      wearQuirk: 'The magnetic fabric under-desk cover holds lightweight power bricks cleanly, but thick surge protectors with right-angle plugs can pull the magnetic strip loose unless zip-tied to the steel tray.',
      specSourceLabel: 'FlexiSpot E7 Pro Spec Sheet',
      specSourceUrl: 'https://www.flexispot.com/height-adjustable-desks',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'flexispot',
    regionalDealers: { us: 'flexispot', de: 'flexispot-de', fr: 'flexispot-fr', jp: 'flexispot-jp' },
    dealerQuery: 'E7 Pro',
  },
  {
    slug: 'flexispot-e7q-odin',
    name: 'FlexiSpot E7Q Odin (4-Leg)',
    brand: 'FlexiSpot',
    category: 'desk',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'XL',
    priceUsd: 999,
    priceEur: 999,
    priceJpy: 139800,
    warrantyYears: 15,
    maxLoadKg: 300,
    deskHeightMinCm: 60.5,
    deskHeightMaxCm: 125.5,
    deskSpecBasis: 'frame-only',
    stageCount: 3,
    frameColumns: 4,
    desktopDepthCm: 80,
    bifmaCompliant: false,
    tagline: 'Quad-motor 4-column fortress rated to 300 kg with near-zero front-to-back wobble.',
    uniqueIntro:
      'The FlexiSpot E7Q Odin replaces twin C-columns with four synchronized 3-stage lifting legs and four independent motors rated to 300 kg (660 lb). Front-to-back monitor oscillation at 120 cm standing height drops almost to zero, making it a concrete upgrade for 49" super-ultrawide arms or heavy butcher-block studio desks. Its 60.5–125.5 cm frame range (63.0–128.0 cm with a 25 mm top) covers 160–198 cm statures across an 80 cm deep desktop footprint.',
    idealFor: 'Multi-monitor engineers, audio producers, and heavy-typing tall standers 160–198 cm who refuse any screen shake at full height.',
    walkAwayWhen:
      'Pass on the E7Q if you rely on deep under-desk clamp-on keyboard trays or thick C-clamps near the front rail—the dual perimeter crossbars leave narrow front-edge clamp clearance.',
    fitNotes:
      'Frame-only spec is 60.5–125.5 cm (63.0–128.0 cm topped). Requires an 80–90 cm deep slab so front and rear steel rails leave knee and clamp room.',
    fieldNotes: {
      returnPolicy: '30-day direct return window; repacking the twin 28+ kg steel boxes is arduous, so verify doorway and desktop depth (≥80 cm) beforehand.',
      assemblyNote: 'Frame ships in two heavy boxes totaling ~58 kg before the desktop—plan a two-person flip after assembling upside down (~75 minutes).',
      wearQuirk: 'The 4-column perimeter rail blocks deep rear monitor-arm clamps on desktops narrower than 80 cm; either specify an 80–90 cm top or use through-desk grommet mounts.',
      specSourceLabel: 'FlexiSpot E7Q 4-Leg Technical Specs',
      specSourceUrl: 'https://www.flexispot.com/height-adjustable-desks',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'flexispot',
    regionalDealers: { us: 'flexispot', de: 'flexispot-de', fr: 'flexispot-fr', jp: 'flexispot-jp' },
    dealerQuery: 'E7Q',
  },
  {
    slug: 'flexispot-e5',
    name: 'FlexiSpot E5',
    brand: 'FlexiSpot',
    category: 'desk',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 349,
    priceEur: 329,
    priceJpy: 49800,
    warrantyYears: 10,
    maxLoadKg: 100,
    deskHeightMinCm: 62.0,
    deskHeightMaxCm: 127.0,
    deskSpecBasis: 'frame-only',
    stageCount: 3,
    frameColumns: 2,
    desktopDepthCm: 71,
    bifmaCompliant: false,
    tagline: 'Dual-motor 3-stage budget workhorse with 62.0–127.0 cm frame travel under $350.',
    uniqueIntro:
      'The FlexiSpot E5 brings genuine dual-motor, 3-stage column geometry down to $349 with a 10-year warranty, outperforming single-motor budget desks in both speed and acoustic smoothness. Spanning 62.0 cm to 127.0 cm frame height (64.5–129.5 cm with a 25 mm top) across a 100 kg load rating, it fits users from 163 cm to 200 cm cleanly. Its lighter 71 cm standard top depth and slightly thinner steel leg gauges explain the $150 savings versus the E7.',
    idealFor: 'Budget-disciplined buyers 163–198 cm running single or dual 24"–27" monitors who want dual-motor reliability under $350.',
    walkAwayWhen:
      'Skip the E5 if you mount a heavy 49" super-ultrawide plus PC tower above 115 cm (noticeable front-to-back monitor bob appears near upper travel) or sit barefoot under 160 cm.',
    fitNotes:
      'Frame-only range is 62.0–127.0 cm (64.5–129.5 cm topped). Pair with a 75 cm desktop rather than a 60 cm slab for 27"–32" displays.',
    fieldNotes: {
      returnPolicy: '30-day direct return window on FlexiSpot stores; 10-year frame/motor warranty (shorter than E7\'s 15-year tier).',
      assemblyNote: 'Lighter ~25 kg frame parcel assembles solo in ~40 minutes; pre-drilled pilot holes match FlexiSpot tops cleanly.',
      wearQuirk: 'Thinner column wall gauge and lighter feet introduce mild monitor shake above 112 cm on carpeted floors—solid hardwood or low-pile mats improve stability noticeably.',
      specSourceLabel: 'FlexiSpot E5 Dual-Motor Specs',
      specSourceUrl: 'https://www.flexispot.com/height-adjustable-desks',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'flexispot',
    regionalDealers: { us: 'flexispot', de: 'flexispot-de', fr: 'flexispot-fr', jp: 'flexispot-jp' },
    dealerQuery: 'E5',
  },
  {
    slug: 'uplift-v2',
    name: 'Uplift V2',
    brand: 'Uplift Desk',
    category: 'desk',
    regionFocus: ['us'],
    regionalAvailability: 'us-direct',
    sizeCode: 'Std',
    priceUsd: 699,
    priceEur: 699,
    priceJpy: 109000,
    warrantyYears: 15,
    maxLoadKg: 161,
    deskHeightMinCm: 64.3,
    deskHeightMaxCm: 129.3,
    deskSpecBasis: 'with-25mm-top',
    stageCount: 3,
    frameColumns: 2,
    desktopDepthCm: 76,
    bifmaCompliant: false,
    tagline: 'Modular C-frame icon with 48 accessory mount points and 129.3 cm standing ceiling.',
    uniqueIntro:
      'The Uplift V2 anchors the US standing-desk ecosystem with patented triangular leg wedges, 48 pre-threaded frame mounting holes, a 161 kg (355 lb) lifting capacity, and a 15-year all-inclusive warranty. Its inverted 3-stage C-columns push top-of-desktop standing height to 129.3 cm (50.9" with a 1" / 25 mm top), easily accommodating tall standers up to 203 cm. Its sole biomechanical trade-off is a 64.3 cm minimum seated height, which sits too high for petite users without a keyboard tray.',
    idealFor: 'US buyers 168–203 cm (5\'6"–6\'8") who want unmatched solid-wood top choices, modular rail accessories, and 15-year support.',
    walkAwayWhen:
      'Rule out standard Uplift V2 at 163 cm or shorter (its 64.3 cm minimum work-surface elevation hikes shoulders—step into V2-Commercial instead) or if you live outside North America.',
    fitNotes:
      'Published 64.3–129.3 cm range already includes a standard 25 mm (1") desktop. Choose a 76 cm (30") top over 61 cm for any display 27" or larger.',
    fieldNotes: {
      returnPolicy: '30-day free returns in the contiguous US including prepaid return shipping labels; custom oversized freight tops carry separate return terms.',
      assemblyNote: 'Frame arrives at ~31 kg plus 20–35 kg desktop; threaded machine-screw inserts on Uplift desktops make alignment idiot-proof (~45 minutes).',
      wearQuirk: 'Solid wood tops expand subtly with winter/summer humidity—use the provided oblong washer slots rather than over-torquing wood screws on third-party slabs.',
      specSourceLabel: 'Uplift V2 Frame & Surface Dimensions',
      specSourceUrl: 'https://www.upliftdesk.com/standing-desks/',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'uplift',
    regionalDealers: { us: 'uplift', de: 'uplift', fr: 'uplift', jp: 'uplift' },
    dealerQuery: 'V2 Standing Desk',
  },
  {
    slug: 'uplift-v2-commercial',
    name: 'Uplift V2-Commercial',
    brand: 'Uplift Desk',
    category: 'desk',
    regionFocus: ['us'],
    regionalAvailability: 'us-direct',
    sizeCode: 'Std',
    priceUsd: 769,
    priceEur: 769,
    priceJpy: 118000,
    warrantyYears: 15,
    maxLoadKg: 161,
    deskHeightMinCm: 57.4,
    deskHeightMaxCm: 123.7,
    deskSpecBasis: 'with-25mm-top',
    stageCount: 3,
    frameColumns: 2,
    desktopDepthCm: 76,
    bifmaCompliant: true,
    tagline: 'ANSI/BIFMA G1-2013 gold standard: 57.4 cm ultra-low drop plus steel lower crossbar.',
    uniqueIntro:
      'The Uplift V2-Commercial drops the work surface 6.9 cm lower than the standard Uplift V2—reaching a true ANSI/BIFMA G1-2013 minimum of 57.4 cm (22.6" including a 25 mm desktop) while still climbing to 123.7 cm. A bolted lower steel stability crossbar eliminates lateral wobble at full standing extension while keeping the full 161 kg load capacity and 15-year warranty. It is the premier two-leg desk in North America for petite users and shared-height households.',
    idealFor: 'Petite users 147–170 cm, shared multi-height home offices, and lateral-stability purists up to 193 cm.',
    walkAwayWhen:
      'Pass on V2-Commercial if you stand 195 cm or taller (its 123.7 cm ceiling stops 2–6 cm below tall standing elbows) or frequently kick shins straight forward where the lower crossbar sits.',
    fitNotes:
      'Published 57.4–123.7 cm dimensions already include a 25 mm (1") desktop. The recessed crossbar clears normal 90° seated postures cleanly.',
    fieldNotes: {
      returnPolicy: '30-day free returns in the contiguous US; 15-year all-inclusive warranty covers Jiecang actuators, control box, and keypad.',
      assemblyNote: 'Frame weighs ~35 kg due to the bolted steel lower crossbar; straightforward ~55-minute two-person flip with pre-threaded desktop inserts.',
      wearQuirk: 'The lower crossbar gives best-in-class side-to-side stiffness on a 2-leg frame, though tall users who place an under-desk walking pad must verify deck clearance against the bar.',
      specSourceLabel: 'Uplift V2-Commercial BIFMA Spec Sheet',
      specSourceUrl: 'https://www.upliftdesk.com/standing-desks/',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'uplift',
    regionalDealers: { us: 'uplift', de: 'uplift', fr: 'uplift', jp: 'uplift' },
    dealerQuery: 'V2-Commercial',
  },
  {
    slug: 'desky-dual-hardwood',
    name: 'Desky Dual Hardwood',
    brand: 'Desky',
    category: 'desk',
    regionFocus: ['us', 'de'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 849,
    priceEur: 799,
    priceJpy: 128000,
    warrantyYears: 10,
    maxLoadKg: 140,
    deskHeightMinCm: 60.0,
    deskHeightMaxCm: 125.0,
    deskSpecBasis: 'frame-only',
    stageCount: 3,
    frameColumns: 2,
    desktopDepthCm: 75,
    bifmaCompliant: false,
    tagline: 'Heavy-gauge 3-stage dual-motor frame paired with 25 mm architectural hardwood tops.',
    uniqueIntro:
      'The Desky Dual Hardwood pairs thick-walled 3-stage telescopic columns rated to 140 kg with genuine 25 mm solid walnut, oak, or pheasantwood tops across a 75 cm ergonomic depth. Traveling cleanly from 60.0 cm to 125.0 cm frame height (62.5–127.5 cm with its 25 mm hardwood slab) at 36 mm/sec, it covers a broad 158–198 cm user band while delivering standout lateral rigidity for a two-column C-frame. Its integrated cable channel and 10-year frame warranty target executive and design studios.',
    idealFor: 'Design-oriented users 158–198 cm who want authentic solid hardwood aesthetics paired with fast, rigid dual-motor travel.',
    walkAwayWhen:
      'Skip Desky Dual if you sit barefoot under 158 cm needing true sub-60 cm topped BIFMA drop (its 25 mm slab puts surface minimum at 62.5 cm) or want a sub-$600 laminate desk.',
    fitNotes:
      'Published 60.0–125.0 cm numbers are frame-only; adding the 2.5 cm solid hardwood top brings true work-surface travel to 62.5–127.5 cm.',
    fieldNotes: {
      returnPolicy: '30-day return window; buyers cover return shipping and a potential restocking fee on opened custom solid-hardwood slabs—confirm finish samples first.',
      assemblyNote: 'Frame (~33 kg) plus solid 25 mm hardwood slab (~28–38 kg); two adults strongly recommended for flipping the completed desk (~60 minutes).',
      wearQuirk: 'The matte polyurethane seal on solid walnut and rubberwood tops resists coffee rings well, but hard metal monitor clamps benefit from a thin silicone protection pad underneath.',
      specSourceLabel: 'Desky Dual Frame & Top Specifications',
      specSourceUrl: 'https://desky.com/collections/standing-desks',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'desky',
    regionalDealers: { us: 'desky', de: 'desky', fr: 'desky', jp: 'desky' },
    dealerQuery: 'Dual Hardwood',
  },
  {
    slug: 'branch-standing-desk',
    name: 'Branch Standing Desk',
    brand: 'Branch',
    category: 'desk',
    regionFocus: ['us'],
    regionalAvailability: 'us-direct',
    sizeCode: 'Std',
    priceUsd: 699,
    priceEur: 679,
    priceJpy: 106000,
    warrantyYears: 10,
    maxLoadKg: 125,
    deskHeightMinCm: 63.5,
    deskHeightMaxCm: 132.1,
    deskSpecBasis: 'with-25mm-top',
    stageCount: 3,
    frameColumns: 2,
    desktopDepthCm: 76,
    bifmaCompliant: false,
    tagline: '132.1 cm (52") towering standing ceiling built cleanly for tall users up to 208 cm.',
    uniqueIntro:
      'The Branch Standing Desk separates itself at the upper end of the height spectrum, rising to an industry-leading 132.1 cm (52.0" including its 25 mm top) on dual-motor 3-stage columns so tall users up to 208 cm can stand with neutral 90° elbows. Its matte architectural laminate tops and powder-coated C-legs pair cleanly with minimalist studios under a 10-year warranty and 125 kg load rating. Minimum height starts at 63.5 cm, making it a tall-biased rather than petite-biased frame.',
    idealFor: 'Tall professionals 175–208 cm (5\'9"–6\'10") who max out 123–125 cm frames while standing.',
    walkAwayWhen:
      'Look elsewhere below 163 cm (its 63.5 cm surface floor elevates petite wrists) or if you load more than 125 kg of studio racks and triple-monitor booms.',
    fitNotes:
      'Published 63.5–132.1 cm dimensions include Branch\'s standard 25 mm laminate top. Above 122 cm, mount heavy monitors on a rigid central pole.',
    fieldNotes: {
      returnPolicy: '30-day return window in US/Canada with return shipping deducted ($50–$95 depending on desk size); 10-year structural and motor warranty.',
      assemblyNote: 'Ships in two clean flat boxes (~48 kg combined); pre-installed metal inserts align cleanly in ~40 minutes.',
      wearQuirk: 'The matte white and sage laminate finishes hide glare nicely under studio lights, but the 125 kg frame develops slight front-to-back oscillation when extended past 125 cm.',
      specSourceLabel: 'Branch Standing Desk Dimensions',
      specSourceUrl: 'https://www.branchfurniture.com/collections/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'branch',
    regionalDealers: { us: 'branch', de: 'branch', fr: 'branch', jp: 'branch' },
    dealerQuery: 'Standing Desk',
  },
  {
    slug: 'secretlab-magnus-pro',
    name: 'Secretlab MAGNUS Pro',
    brand: 'Secretlab',
    category: 'desk',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 849,
    priceEur: 849,
    priceJpy: 134900,
    warrantyYears: 5,
    maxLoadKg: 120,
    deskHeightMinCm: 65.0,
    deskHeightMaxCm: 125.0,
    deskSpecBasis: 'with-25mm-top',
    stageCount: 3,
    frameColumns: 2,
    desktopDepthCm: 70,
    bifmaCompliant: false,
    tagline: 'Single-cable power-supply leg column, full-length hinged cable tray, and magnetic steel top.',
    uniqueIntro:
      'The Secretlab MAGNUS Pro routes mains AC power directly up through its left steel leg column into a full-length hinged rear cable trough, reducing an entire workstation to one floor cord. Its steel chassis and full-coverage magnetic leatherette mat lock down anchors and cable sheaths cleanly across a 65.0–125.0 cm dual-motor top-surface stroke. However, the 65.0 cm minimum height and shallower 70 cm desktop depth create hard ergonomic boundaries for petite users and large monitors.',
    idealFor: 'Cable-minimalist builders 170–195 cm running 24"–32" displays on Secretlab monitor arms who want zero visible wiring.',
    walkAwayWhen:
      'Pass on MAGNUS Pro if you sit barefoot under 168 cm (65.0 cm minimum height forces 4–7 cm of shoulder shrug), run a 49" ultrawide on its 70 cm depth, or expect a 10–15 year warranty.',
    fitNotes:
      '65.0–125.0 cm is an integrated steel top-surface specification. Standard thick-clamp monitor arms can foul the hinged rear cable tray—use slim top-mount clamps.',
    fieldNotes: {
      returnPolicy: '49-day return window with customer-paid freight return (~$120–$200 because the steel desk ships in oversized heavy cartons); 5-year warranty.',
      assemblyNote: 'Ships in two very heavy steel boxes (~56 kg combined); requires two people to lift and flip safely (~45 minutes).',
      wearQuirk: 'The hinged rear steel tray limits third-party monitor C-clamp depth to ~10 cm—older bottom-tightening Ergotron clamps are fiddly unless mounted from above.',
      specSourceLabel: 'Secretlab MAGNUS Pro Tech Specs',
      specSourceUrl: 'https://secretlab.co/collections/gaming-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'secretlab',
    regionalDealers: { us: 'secretlab', de: 'secretlab-eu', fr: 'secretlab-eu', jp: 'secretlab-jp' },
    dealerQuery: 'MAGNUS Pro',
  },
  {
    slug: 'secretlab-magnus-pro-xl',
    name: 'Secretlab MAGNUS Pro XL',
    brand: 'Secretlab',
    category: 'desk',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'XL',
    priceUsd: 999,
    priceEur: 999,
    priceJpy: 154900,
    warrantyYears: 5,
    maxLoadKg: 120,
    deskHeightMinCm: 65.0,
    deskHeightMaxCm: 125.0,
    deskSpecBasis: 'with-25mm-top',
    stageCount: 3,
    frameColumns: 2,
    desktopDepthCm: 80,
    bifmaCompliant: false,
    tagline: '177 × 80 cm magnetic power-column desk built for 34"–49" ultrawides and clean cabling.',
    uniqueIntro:
      'The Secretlab MAGNUS Pro XL expands the steel work surface to 177 cm wide by 80 cm deep, adding the critical 10 cm of optical depth needed to keep 32", 34", and 49" screens inside ISO 9241-5 viewing arcs. It retains the signature live power-column leg, full-length hinged cable tray, and 65.0–125.0 cm integrated top travel with a 120 kg load rating. Like the standard MAGNUS Pro, its 65.0 cm floor height favors average-to-tall statures over petite frames.',
    idealFor: 'Ultrawide and dual-display users 172–196 cm who want 80 cm optical depth plus one-cord power routing.',
    walkAwayWhen:
      'Skip MAGNUS Pro XL under 168 cm without a footrest, if you need 4-leg zero-wobble stiffness above 120 cm (FlexiSpot E7Q wins rigidity), or if a 5-year electronics warranty feels short.',
    fitNotes:
      'Integrated steel surface travels 65.0–125.0 cm. The extra 10 cm depth over standard MAGNUS Pro dramatically improves 32" 4K and 49" viewing comfort.',
    fieldNotes: {
      returnPolicy: '49-day return window with customer-funded freight return (~$150–$220 due to the 68 kg XL steel chassis).',
      assemblyNote: 'Two heavy parcels totaling ~68 kg; two-person assembly mandatory (~50 minutes) with clean captive bolts and flush magnetic mat alignment.',
      wearQuirk: 'The 177 cm steel span shows minor front-edge flex when leaning heavily on wrists at 120 cm standing height compared with 4-leg desks, though day-to-day typing remains steady.',
      specSourceLabel: 'Secretlab MAGNUS Pro XL Specs',
      specSourceUrl: 'https://secretlab.co/collections/gaming-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'secretlab',
    regionalDealers: { us: 'secretlab', de: 'secretlab-eu', fr: 'secretlab-eu', jp: 'secretlab-jp' },
    dealerQuery: 'MAGNUS Pro XL',
  },
  {
    slug: 'steelcase-solo',
    name: 'Steelcase Solo',
    brand: 'Steelcase',
    category: 'desk',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 899,
    priceEur: 849,
    priceJpy: 138000,
    warrantyYears: 12,
    maxLoadKg: 125,
    deskHeightMinCm: 57.4,
    deskHeightMaxCm: 123.7,
    deskSpecBasis: 'with-25mm-top',
    stageCount: 3,
    frameColumns: 2,
    desktopDepthCm: 74,
    bifmaCompliant: true,
    tagline: 'Commercial BIFMA G1-2013 sit-stand desk (57.4–123.7 cm) with 12-year Steelcase backing.',
    uniqueIntro:
      'Engineered to corporate fleet durability standards, the Steelcase Solo Extended Range travels from a BIFMA G1-compliant 57.4 cm surface minimum up to 123.7 cm with ultra-quiet dual actuators and built-in anti-collision sensing. Its 74 cm work surface depth accommodates 27"–34" displays cleanly while carrying Steelcase\'s 12-year mechanical and structural warranty. Unlike hobbyist flat-pack frames, every column weld and glide bushing is validated for 20,000+ duty cycles.',
    idealFor: 'Ergonomic purists 147–193 cm—especially petite professionals—seeking certified BIFMA G1 compliance and 12-year corporate reliability.',
    walkAwayWhen:
      'Rule out Solo if you want thick solid-walnut hardwood tops (Steelcase focuses on commercial high-pressure laminates), stand taller than 194 cm, or need 160+ kg payload capacity.',
    fitNotes:
      'Published 57.4–123.7 cm surface travel includes the 25 mm worksurface. Verify the 3-stage Extended Range SKU rather than the 2-stage Basic Range.',
    fieldNotes: {
      returnPolicy: '30-day free return shipping on standard Steelcase Store quick-ship sizes; commercial contract bulk orders follow dealer restocking schedules.',
      assemblyNote: 'Arrives in two reinforced commercial boxes (~50 kg total); fold-out frame brackets cut wrenching time to ~35 minutes.',
      wearQuirk: 'The simple paddle-style up/down actuator lacks numeric OLED memory displays on base trims—upgrade to the programmable digital controller if you share the desk.',
      specSourceLabel: 'Steelcase Solo Sit-to-Stand Specs',
      specSourceUrl: 'https://store.steelcase.com/seating/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'steelcase',
    regionalDealers: { us: 'steelcase', de: 'steelcase-de', fr: 'steelcase-fr', jp: 'kagg-jp' },
    dealerQuery: 'Solo Sit-to-Stand',
  },
  {
    slug: 'autonomous-smartdesk-pro',
    name: 'Autonomous SmartDesk Pro',
    brand: 'Autonomous',
    category: 'desk',
    regionFocus: ['us'],
    regionalAvailability: 'us-direct',
    sizeCode: 'Std',
    priceUsd: 699,
    priceEur: 679,
    priceJpy: 104000,
    warrantyYears: 7,
    maxLoadKg: 140,
    deskHeightMinCm: 66.5,
    deskHeightMaxCm: 132.1,
    deskSpecBasis: 'with-25mm-top',
    stageCount: 3,
    frameColumns: 2,
    desktopDepthCm: 74,
    bifmaCompliant: false,
    tagline: '132.1 cm high-ceiling dual-motor frame built strictly for tall standers.',
    uniqueIntro:
      'The Autonomous SmartDesk Pro pushes maximum work surface height to 132.1 cm (52.0" including its 25 mm top) across a 140 kg dual-motor 3-stage lift, making it one of only two desks in this catalog capable of supporting 205–208 cm standing elbows. Its 4-preset keypad and 74 cm standard depth provide straightforward daily operation backed by a 7-year frame warranty. However, its 66.5 cm minimum seated height is the highest floor in our 14-desk benchmark.',
    idealFor: 'Very tall users 183–208 cm (6\'0"–6\'10") who require 126–132 cm standing elevation and a 140 kg payload.',
    walkAwayWhen:
      'Avoid SmartDesk Pro below 173 cm—its 66.5 cm surface minimum sits too high for median and petite seated elbows unless paired with an under-desk keyboard tray.',
    fitNotes:
      'Published 66.5–132.1 cm travel includes the standard 25 mm desktop. Center heavy power bricks along the crossbar to keep balance crisp above 122 cm.',
    fieldNotes: {
      returnPolicy: '30-day trial window in the contiguous US; confirm return shipping coverage on promotional bundles before discarding inner foam liners.',
      assemblyNote: 'Frame (~31 kg) and tabletop (~19 kg) ship separately; standard ~45-minute build with included Allen driver.',
      wearQuirk: 'The 7-year frame warranty trails Uplift and FlexiSpot (15 years), and the MDF laminate top edges chip more readily than solid bamboo if struck by hard chair arms.',
      specSourceLabel: 'Autonomous SmartDesk Pro Specifications',
      specSourceUrl: 'https://www.autonomous.ai/standing-desks',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'autonomous',
    regionalDealers: { us: 'autonomous', de: 'autonomous', fr: 'autonomous', jp: 'autonomous' },
    dealerQuery: 'SmartDesk Pro',
  },
  {
    slug: 'fully-jarvis-bamboo',
    name: 'Herman Miller Jarvis Bamboo',
    brand: 'Herman Miller',
    category: 'desk',
    regionFocus: ['us', 'de', 'fr', 'jp'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 895,
    priceEur: 870,
    priceJpy: 135000,
    warrantyYears: 15,
    maxLoadKg: 158,
    deskHeightMinCm: 57.9,
    deskHeightMaxCm: 122.7,
    deskSpecBasis: 'frame-only',
    stageCount: 3,
    frameColumns: 2,
    desktopDepthCm: 76,
    bifmaCompliant: true,
    tagline: 'BIFMA G1-compliant 57.9–122.7 cm 3-stage classic with sustainable bamboo top and 15-year warranty.',
    uniqueIntro:
      'Now part of the Herman Miller catalog, the Jarvis Bamboo 3-Stage Extended Range spans 57.9 cm to 122.7 cm frame height (59.8–124.6 cm with its 19 mm bamboo top, or 60.4–125.2 cm with a 25 mm slab)—clearing ANSI/BIFMA G1-2013 low-height targets while lifting 158 kg (350 lb) smoothly. Its sustainably harvested 19 mm laminated bamboo surface resists scratching better than soft pine and offers a contoured ergonomic front edge option across a 76 cm depth. A 15-year mechanical and electrical warranty cements its long-term value.',
    idealFor: 'Users 150–191 cm (4\'11"–6\'3") who want certified low-height BIFMA travel, eco-certified bamboo durability, and 15-year Herman Miller backing.',
    walkAwayWhen:
      'Skip Jarvis Bamboo at 194 cm or taller (even with a bamboo top, max elevation tops out near 125 cm) or if you demand zero front-to-back flex without a lower crossbar.',
    fitNotes:
      'Published 57.9–122.7 cm numbers are Extended Range frame-only (add 1.9 cm for Jarvis bamboo top). Avoid the Mid-Range frame if you are under 168 cm.',
    fieldNotes: {
      returnPolicy: '30-day direct return window through Herman Miller Store ($59–$99 return pickup fee in US); 15-year coverage on frame and actuators.',
      assemblyNote: 'Ships in two well-padded boxes (~46 kg total); threaded steel brass inserts in the bamboo slab assemble cleanly in ~40 minutes.',
      wearQuirk: 'The 19 mm contoured bamboo edge feels gentle on bare wrists, though ultra-heavy dual-monitor spring arms should mount slightly inboard from the bevel.',
      specSourceLabel: 'Herman Miller Jarvis Standing Desk Specs',
      specSourceUrl: 'https://store.hermanmiller.com/office-chairs',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'herman-miller',
    regionalDealers: { us: 'herman-miller', de: 'herman-miller-de', fr: 'herman-miller-fr', jp: 'kagg-jp' },
    dealerQuery: 'Jarvis Bamboo',
  },
  {
    slug: 'ikea-mittzon-electric',
    name: 'IKEA MITTZON Electric',
    brand: 'IKEA',
    category: 'desk',
    regionFocus: ['de', 'fr', 'jp', 'us'],
    regionalAvailability: 'global',
    sizeCode: 'Std',
    priceUsd: 549,
    priceEur: 499,
    priceJpy: 69990,
    warrantyYears: 10,
    maxLoadKg: 80,
    deskHeightMinCm: 65.0,
    deskHeightMaxCm: 125.0,
    deskSpecBasis: 'with-25mm-top',
    stageCount: 2,
    frameColumns: 2,
    desktopDepthCm: 80,
    bifmaCompliant: false,
    tagline: 'Global walk-in retail availability, 80 cm deep top, plug-in module tray, and 10-year warranty.',
    uniqueIntro:
      'Replacing IKEA\'s aging BEKANT line, the IKEA MITTZON Electric delivers a generous 80 cm desktop depth, a built-in rear plug-in cable trough, and a 10-year commercial warranty across stores in the US, Germany, France, and Japan. Its 2-stage electric columns cover 65.0–125.0 cm top-surface height, meeting European EN 527 office norms for average-to-tall workers. The trade-offs are clear: an 80 kg payload ceiling and a 65.0 cm minimum height that excludes petite barefoot sitters.',
    idealFor: 'EU, Japan, and US buyers 170–195 cm who want an 80 cm deep desktop with same-day local showroom pickup and a 10-year warranty.',
    walkAwayWhen:
      'Pass on IKEA MITTZON below 168 cm (its 65.0 cm surface floor sits 4–7 cm above petite seated elbows), if your monitors and PC tower push past its 80 kg ceiling, or if you expect 3-stage E7 rigidity.',
    fitNotes:
      'Published 65.0–125.0 cm range is measured to the top of the included desktop. Its 80 cm depth easily clears 32"–34" displays while keeping towers on the floor.',
    fieldNotes: {
      returnPolicy: 'IKEA 365-day return window (180 days opened in most US/EU/JP markets) with in-store drop-off convenience and a 10-year commercial guarantee.',
      assemblyNote: 'Flat-pack multi-box store pickup (~42 kg combined); IKEA tool-free cam pins plus hex bolts assemble in ~45 minutes.',
      wearQuirk: 'The 2-stage telescopic legs and 80 kg motor limit show mild lateral sway near 120 cm, and the rear plug-in felt cable trough narrows rear C-clamp depth slightly.',
      specSourceLabel: 'IKEA MITTZON Electric Product Sheet',
      specSourceUrl: 'https://www.ikea.com/',
      verifiedDate: SPEC_VERIFIED_ISO,
    },
    dealerSlug: 'ikea',
    regionalDealers: { us: 'ikea', de: 'ikea', fr: 'ikea', jp: 'ikea' },
    dealerQuery: 'MITTZON',
  },
];

export const CHAIRS: ErgonomicItem[] = ERGO_ITEMS.filter((i) => i.category === 'chair');
export const DESKS: ErgonomicItem[] = ERGO_ITEMS.filter((i) => i.category === 'desk');

export function getItem(slug: string): ErgonomicItem | undefined {
  return ERGO_ITEMS.find((i) => i.slug === slug);
}

// =========================================================================
// ANTHROPOMETRIC BIOMECHANICS ENGINE (BIFMA G1-2013 & ISO 9241-5)
// =========================================================================

export interface BiomechanicsInput {
  heightCm: number;
  weightKg?: number;
  shoeCm?: ShoeHeightCm;
  proportion?: ProportionType;
  monitorInches?: MonitorInches;
  fixedDeskCm?: number;
  desktopThicknessCm?: DesktopThicknessCm | number;
}

export interface BiomechanicsResult {
  heightCm: number;
  weightKg: number;
  shoeCm: ShoeHeightCm;
  proportion: ProportionType;
  monitorInches: MonitorInches;
  fixedDeskCm: number;
  desktopThicknessCm: DesktopThicknessCm;
  effectiveHeightCm: number;
  poplitealHeightCm: number;
  buttockPoplitealCm: number;
  rawButtockPoplitealCm: number;
  sittingElbowRestCm: number;
  sittingElbowCm: number;
  standingElbowCm: number;
  sittingEyeCm: number;
  standingEyeCm: number;
  monitorTopBezelSitCm: number;
  monitorTopBezelStandCm: number;
  monitorLiftAboveDeskCm: number;
  viewingDistanceMinCm: number;
  viewingDistanceMaxCm: number;
  fixedDeskDeltaCm: number;
  footrestHeightCm: number;
  needsFootrest: boolean;
  recommendedAeronSize: 'A' | 'B' | 'C';
  recommendedSecretlabSize: 'S' | 'R' | 'XL';
}

export type BiomechanicsOutput = BiomechanicsResult;

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function clampHeightCm(heightCm: number): number {
  if (!Number.isFinite(heightCm)) return WORKBENCH_BOUNDS.defaultHeightCm;
  return Math.max(WORKBENCH_BOUNDS.heightMinCm, Math.min(WORKBENCH_BOUNDS.heightMaxCm, Math.round(heightCm)));
}

export function clampWeightKg(weightKg?: number): number {
  if (typeof weightKg !== 'number' || !Number.isFinite(weightKg)) return WORKBENCH_BOUNDS.defaultWeightKg;
  return Math.max(WORKBENCH_BOUNDS.weightMinKg, Math.min(WORKBENCH_BOUNDS.weightMaxKg, Math.round(weightKg)));
}

export function normalizeDesktopThicknessCm(val?: number): DesktopThicknessCm {
  if (val === 0) return 0;
  if (val === 1.9) return 1.9;
  if (val === 3.8) return 3.8;
  return 2.5;
}

export function getEffectiveDeskRange(
  item: ErgonomicItem,
  desktopThicknessCm = 2.5
): { minCm: number; maxCm: number; includesTop: boolean } {
  const rawMin = item.deskHeightMinCm ?? 62;
  const rawMax = item.deskHeightMaxCm ?? 125;
  const basis: DeskSpecBasis = item.deskSpecBasis ?? 'with-25mm-top';
  const thickness = Number.isFinite(desktopThicknessCm) ? desktopThicknessCm : 2.5;

  if (basis === 'frame-only') {
    return {
      minCm: round1(rawMin + thickness),
      maxCm: round1(rawMax + thickness),
      includesTop: false,
    };
  }

  const delta = thickness - 2.5;
  return {
    minCm: round1(rawMin + delta),
    maxCm: round1(rawMax + delta),
    includesTop: true,
  };
}

export function computeBiomechanics(input: BiomechanicsInput): BiomechanicsResult {
  const heightCm = clampHeightCm(input.heightCm);
  const weightKg = clampWeightKg(input.weightKg);
  const shoeCm: ShoeHeightCm = input.shoeCm === 0 || input.shoeCm === 3.5 ? input.shoeCm : 2.5;
  const proportion: ProportionType =
    input.proportion === 'long-legs' || input.proportion === 'long-torso' ? input.proportion : 'balanced';
  const monitorOpt =
    MONITOR_OPTIONS.find((m) => m.inches === input.monitorInches) || MONITOR_OPTIONS[1]; // default 27"
  const fixedDeskCm =
    typeof input.fixedDeskCm === 'number' && Number.isFinite(input.fixedDeskCm)
      ? Math.max(WORKBENCH_BOUNDS.fixedDeskMinCm, Math.min(WORKBENCH_BOUNDS.fixedDeskMaxCm, round1(input.fixedDeskCm)))
      : WORKBENCH_BOUNDS.defaultFixedDeskCm;
  const desktopThicknessCm = normalizeDesktopThicknessCm(input.desktopThicknessCm);

  const legFactor =
    proportion === 'long-legs' ? 1.035 : proportion === 'long-torso' ? PROPORTION_INVERSE_FACTOR : 1.0;
  const torsoFactor =
    proportion === 'long-torso' ? 1.035 : proportion === 'long-legs' ? PROPORTION_INVERSE_FACTOR : 1.0;

  const effectiveHeightCm = round1(heightCm + shoeCm);
  // ANSUR II / BIFMA G1-2013 popliteal height + footwear heel
  const poplitealHeightCm = round1(heightCm * 0.246 * legFactor + shoeCm);
  // Raw buttock-popliteal femur length minus 6.0 cm knee-edge clearance (5–8 cm ISO 9241-5 band)
  const rawButtockPoplitealCm = round1(heightCm * 0.285 * legFactor);
  const buttockPoplitealCm = round1(rawButtockPoplitealCm - 6.0);
  // Seated elbow rest above seat pan + total seated desk surface height
  const sittingElbowRestCm = round1(heightCm * 0.135 * torsoFactor);
  const sittingElbowCm = round1(poplitealHeightCm + sittingElbowRestCm);
  // Standing elbow height from floor (leg-weighted lower body + torso upper segment)
  const standingElbowCm = round1(heightCm * (0.53 * legFactor + 0.095 * torsoFactor) + shoeCm);
  // Seated & standing eye lines
  const sittingEyeCm = round1(poplitealHeightCm + heightCm * 0.455 * torsoFactor);
  const standingEyeCm = round1(heightCm * 0.936 + shoeCm);
  // Top bezel of primary display 2.0 cm below eye level for 15–20 deg downward gaze
  const monitorTopBezelSitCm = round1(sittingEyeCm - 2.0);
  const monitorTopBezelStandCm = round1(standingEyeCm - 2.0);
  const monitorLiftAboveDeskCm = round1(monitorTopBezelSitCm - sittingElbowCm);

  const fixedDeskDeltaCm = round1(fixedDeskCm - sittingElbowCm);
  const footrestHeightCm = fixedDeskDeltaCm > 2.5 ? round1(fixedDeskDeltaCm) : 0;
  const needsFootrest = fixedDeskDeltaCm > 3.5;

  // True 2D Height × Weight Herman Miller Aeron Remastered A/B/C matrix
  const recommendedAeronSize: 'A' | 'B' | 'C' =
    (heightCm <= 162 && weightKg <= 68) || (heightCm <= 157 && weightKg <= 75)
      ? 'A'
      : heightCm >= 183 || weightKg >= 105 || (heightCm >= 178 && weightKg >= 95)
        ? 'C'
        : 'B';

  // True 2D Height × Weight Secretlab TITAN Evo S/R/XL matrix
  const recommendedSecretlabSize: 'S' | 'R' | 'XL' =
    heightCm <= 169 && weightKg <= 90
      ? 'S'
      : heightCm >= 190 || weightKg > 100 || (heightCm >= 181 && weightKg >= 95)
        ? 'XL'
        : 'R';

  return {
    heightCm,
    weightKg,
    shoeCm,
    proportion,
    monitorInches: monitorOpt.inches,
    fixedDeskCm,
    desktopThicknessCm,
    effectiveHeightCm,
    poplitealHeightCm,
    buttockPoplitealCm,
    rawButtockPoplitealCm,
    sittingElbowRestCm,
    sittingElbowCm,
    standingElbowCm,
    sittingEyeCm,
    standingEyeCm,
    monitorTopBezelSitCm,
    monitorTopBezelStandCm,
    monitorLiftAboveDeskCm,
    viewingDistanceMinCm: monitorOpt.viewMinCm,
    viewingDistanceMaxCm: monitorOpt.viewMaxCm,
    fixedDeskDeltaCm,
    footrestHeightCm,
    needsFootrest,
    recommendedAeronSize,
    recommendedSecretlabSize,
  };
}

// =========================================================================
// MECHANICAL COMPATIBILITY SCORER
// =========================================================================

export type FitStatus = 'exact' | 'marginal' | 'mismatch';

export interface FitScore {
  status: FitStatus;
  score: number;
  headline: string;
  deltas: string[];
}

const AERON_SKU_SIZE: Record<string, 'A' | 'B' | 'C'> = {
  'herman-miller-aeron-a': 'A',
  'herman-miller-aeron-b': 'B',
  'herman-miller-aeron-c': 'C',
};
const AERON_SIZE_RANK: Record<'A' | 'B' | 'C', number> = { A: 0, B: 1, C: 2 };

const SECRETLAB_SKU_SIZE: Record<string, 'S' | 'R' | 'XL'> = {
  'secretlab-titan-evo-s': 'S',
  'secretlab-titan-evo-r': 'R',
  'secretlab-titan-evo-xl': 'XL',
};
const SECRETLAB_SIZE_RANK: Record<'S' | 'R' | 'XL', number> = { S: 0, R: 1, XL: 2 };

export function scoreItemFit(item: ErgonomicItem, bio: BiomechanicsResult): FitScore {
  let penalty = 0;
  let loadExceeded = false;
  let sizeMismatchCap: number | null = null;
  let sizeMismatchSteps = 0;
  let matched2dSku = false;
  const deltas: string[] = [];

  if (item.category === 'chair') {
    const shMin = item.seatHeightMinCm ?? 40;
    const shMax = item.seatHeightMaxCm ?? 52;
    const sdMin = item.seatDepthMinCm ?? 41;
    const sdMax = item.seatDepthMaxCm ?? 46;
    const armMin = item.armrestMinCm ?? 17;
    const armMax = item.armrestMaxCm ?? 28;
    const fhMin = item.fitHeightMinCm ?? 155;
    const fhMax = item.fitHeightMaxCm ?? 195;

    // 0. Structural body-weight load limit check
    if (bio.weightKg > item.maxLoadKg) {
      loadExceeded = true;
      const overKg = round1(bio.weightKg - item.maxLoadKg);
      penalty += 65;
      deltas.push(
        `User weight (${bio.weightKg} kg) exceeds ${item.maxLoadKg} kg rated chair load limit by ${overKg} kg`
      );
    }

    // 0b. 2D Height × Weight multi-size SKU check (Herman Miller Aeron A/B/C & Secretlab TITAN Evo S/R/XL)
    const aeronSku = AERON_SKU_SIZE[item.slug];
    if (aeronSku) {
      if (aeronSku === bio.recommendedAeronSize) {
        matched2dSku = true;
      } else {
        sizeMismatchSteps = Math.abs(AERON_SIZE_RANK[aeronSku] - AERON_SIZE_RANK[bio.recommendedAeronSize]);
        const dir = AERON_SIZE_RANK[aeronSku] < AERON_SIZE_RANK[bio.recommendedAeronSize] ? 'undersized' : 'oversized';
        penalty += sizeMismatchSteps >= 2 ? 62 : 24;
        sizeMismatchCap = sizeMismatchSteps >= 2 ? 38 : 62;
        deltas.push(
          `2D Height × Weight matrix recommends Aeron Size ${bio.recommendedAeronSize} (${bio.heightCm} cm / ${bio.weightKg} kg) — Size ${aeronSku} seat width/depth is ${dir}`
        );
      }
    }

    const secretlabSku = SECRETLAB_SKU_SIZE[item.slug];
    if (secretlabSku) {
      if (secretlabSku === bio.recommendedSecretlabSize) {
        matched2dSku = true;
      } else {
        sizeMismatchSteps = Math.abs(
          SECRETLAB_SIZE_RANK[secretlabSku] - SECRETLAB_SIZE_RANK[bio.recommendedSecretlabSize]
        );
        const dir =
          SECRETLAB_SIZE_RANK[secretlabSku] < SECRETLAB_SIZE_RANK[bio.recommendedSecretlabSize]
            ? 'undersized'
            : 'oversized';
        penalty += sizeMismatchSteps >= 2 ? 62 : 24;
        sizeMismatchCap = sizeMismatchSteps >= 2 ? 38 : 62;
        deltas.push(
          `2D Height × Weight matrix recommends TITAN Evo Size ${bio.recommendedSecretlabSize} (${bio.heightCm} cm / ${bio.weightKg} kg) — Size ${secretlabSku} seat width/depth is ${dir}`
        );
      }
    }

    // 1. Seat height vs popliteal target
    if (bio.poplitealHeightCm < shMin) {
      const diff = round1(shMin - bio.poplitealHeightCm);
      penalty += Math.min(45, Math.round(diff * 12));
      deltas.push(
        `Seat min (${shMin} cm) sits ${diff} cm above your ${bio.poplitealHeightCm} cm popliteal height — footrest needed`
      );
    } else if (bio.poplitealHeightCm > shMax) {
      const diff = round1(bio.poplitealHeightCm - shMax);
      penalty += Math.min(45, Math.round(diff * 12));
      deltas.push(
        `Seat max (${shMax} cm) stops ${diff} cm below your ${bio.poplitealHeightCm} cm popliteal target`
      );
    } else {
      deltas.push(`Seat height (${bio.poplitealHeightCm} cm) sits inside ${shMin}–${shMax} cm cylinder travel`);
    }

    // 2. Seat depth vs buttock-popliteal target (with 1.5 cm ergonomic clearance tolerance)
    if (bio.buttockPoplitealCm < sdMin - 1.5) {
      const diff = round1(sdMin - bio.buttockPoplitealCm);
      penalty += Math.min(38, Math.round(diff * 8));
      deltas.push(
        `Seat depth min (${sdMin} cm) exceeds your ${bio.buttockPoplitealCm} cm target by ${diff} cm — behind-knee pressure risk`
      );
    } else if (bio.buttockPoplitealCm > sdMax + 2.0) {
      const diff = round1(bio.buttockPoplitealCm - sdMax);
      penalty += Math.min(30, Math.round(diff * 6));
      deltas.push(
        `Seat depth max (${sdMax} cm) runs ${diff} cm short of your ${bio.buttockPoplitealCm} cm thigh support target`
      );
    } else {
      const depthDesc = sdMin === sdMax ? `${sdMin} cm fixed pan` : `${sdMin}–${sdMax} cm slide`;
      deltas.push(`Seat depth target (${bio.buttockPoplitealCm} cm) clears ${depthDesc} cleanly`);
    }

    // 3. Armrest vertical travel vs seated elbow rest
    if (bio.sittingElbowRestCm < armMin) {
      const diff = round1(armMin - bio.sittingElbowRestCm);
      penalty += Math.min(18, Math.round(diff * 6));
      deltas.push(`Armrest floor (${armMin} cm) is ${diff} cm above your ${bio.sittingElbowRestCm} cm elbow rest`);
    } else if (bio.sittingElbowRestCm > armMax) {
      const diff = round1(bio.sittingElbowRestCm - armMax);
      penalty += Math.min(18, Math.round(diff * 6));
      deltas.push(`Armrest max (${armMax} cm) stops ${diff} cm short of your ${bio.sittingElbowRestCm} cm elbow rest`);
    }

    // 4. Stature band sanity check (exempt SKU explicitly selected by the 2D Height × Weight matrix)
    if (!matched2dSku) {
      if (bio.heightCm < fhMin) {
        const diff = Math.round(fhMin - bio.heightCm);
        penalty += Math.min(25, diff * 2);
        deltas.push(`Below manufacturer stature floor (${fhMin} cm min) by ${diff} cm`);
      } else if (bio.heightCm > fhMax) {
        const diff = Math.round(bio.heightCm - fhMax);
        penalty += Math.min(25, diff * 2);
        deltas.push(`Above manufacturer stature ceiling (${fhMax} cm max) by ${diff} cm`);
      }
    }
  } else {
    // Desk compatibility — uniformly normalized to top-of-desktop surface elevation
    const { minCm: dMin, maxCm: dMax } = getEffectiveDeskRange(item, bio.desktopThicknessCm);
    const dDepth = item.desktopDepthCm ?? 75;
    const basisNote =
      bio.desktopThicknessCm === 0 ? 'frame-only' : `with ${Math.round(bio.desktopThicknessCm * 10)} mm top`;

    // 1. Seated desk height
    if (bio.sittingElbowCm < dMin) {
      const diff = round1(dMin - bio.sittingElbowCm);
      penalty += Math.min(50, Math.round(diff * 9));
      deltas.push(
        `Effective desk min (${dMin} cm ${basisNote}) sits ${diff} cm above your ${bio.sittingElbowCm} cm seated elbow height`
      );
    } else {
      deltas.push(`Seated target (${bio.sittingElbowCm} cm) clears ${dMin} cm effective surface minimum (${basisNote})`);
    }

    // 2. Standing desk height
    if (bio.standingElbowCm > dMax) {
      const diff = round1(bio.standingElbowCm - dMax);
      penalty += Math.min(50, Math.round(diff * 9));
      deltas.push(
        `Effective desk max (${dMax} cm ${basisNote}) stops ${diff} cm below your ${bio.standingElbowCm} cm standing elbow height`
      );
    } else {
      deltas.push(`Standing target (${bio.standingElbowCm} cm) stays inside ${dMax} cm effective surface ceiling`);
    }

    // 3. Optical depth vs selected display size
    if (dDepth < bio.viewingDistanceMinCm) {
      const diff = round1(bio.viewingDistanceMinCm - dDepth);
      penalty += Math.min(16, Math.round(diff * 2));
      deltas.push(
        `${dDepth} cm desktop depth is ${diff} cm tighter than ${bio.monitorInches}" minimum viewing arc — clamp-on arm advised`
      );
    } else {
      deltas.push(`${dDepth} cm desktop depth supports ${bio.monitorInches}" viewing distance cleanly`);
    }
  }

  let score = Math.max(5, Math.min(100, 100 - penalty));
  if (sizeMismatchCap !== null) {
    score = Math.min(score, sizeMismatchCap);
  }
  if (loadExceeded) {
    score = Math.min(score, 35);
  }
  const status: FitStatus =
    loadExceeded || sizeMismatchSteps >= 2
      ? 'mismatch'
      : score >= 82
        ? 'exact'
        : score >= 58
          ? 'marginal'
          : 'mismatch';
  const headline = loadExceeded
    ? `Load Limit Exceeded (${score}/100)`
    : sizeMismatchSteps >= 2
      ? `2D Size Mismatch (${score}/100)`
      : status === 'exact'
        ? `Exact Mechanical Fit (${score}/100)`
        : status === 'marginal'
          ? `Marginal Fit — Accessory Needed (${score}/100)`
          : `Mechanical Mismatch (${score}/100)`;

  return { status, score, headline, deltas };
}

export function rankItemsForBio(
  category: ItemCategory,
  bio: BiomechanicsResult,
  limit = 5
): { item: ErgonomicItem; fit: FitScore }[] {
  const pool = category === 'chair' ? CHAIRS : DESKS;
  return pool
    .map((item) => ({ item, fit: scoreItemFit(item, bio) }))
    .sort((a, b) => b.fit.score - a.fit.score || a.item.priceUsd - b.item.priceUsd)
    .slice(0, limit);
}

// =========================================================================
// 6 PRESET PROFILES (STRICTLY INSIDE 145–208 CM BOUNDS — ZERO CLAMPING)
// =========================================================================

export interface UserPreset {
  id: string;
  label: string;
  shortLabel: string;
  heightCm: number;
  shoeCm: ShoeHeightCm;
  proportion: ProportionType;
  monitorInches: MonitorInches;
  fixedDeskCm: number;
  note: string;
}

export const USER_PRESETS: UserPreset[] = [
  {
    id: 'petite-5-2',
    label: 'Petite 5\'2" (157 cm)',
    shortLabel: '5\'2" · 157 cm',
    heightCm: 157,
    shoeCm: 0,
    proportion: 'balanced',
    monitorInches: 27,
    fixedDeskCm: 74,
    note: 'Barefoot home office — exposes fixed 74 cm desk & deep seat pan traps.',
  },
  {
    id: 'compact-5-4',
    label: '5\'4" (163 cm) Indoor',
    shortLabel: '5\'4" · 163 cm',
    heightCm: 163,
    shoeCm: 2.5,
    proportion: 'balanced',
    monitorInches: 27,
    fixedDeskCm: 74,
    note: 'Aeron A/B boundary and BIFMA low-desk threshold check.',
  },
  {
    id: 'jp-5-6',
    label: '5\'6" (168 cm) Barefoot',
    shortLabel: '5\'6" · 168 cm',
    heightCm: 168,
    shoeCm: 0,
    proportion: 'balanced',
    monitorInches: 24,
    fixedDeskCm: 72,
    note: 'Japanese & compact apartment barefoot geometry (72 cm standard desk).',
  },
  {
    id: 'median-5-9',
    label: 'Median 5\'9" (175 cm)',
    shortLabel: '5\'9" · 175 cm',
    heightCm: 175,
    shoeCm: 2.5,
    proportion: 'balanced',
    monitorInches: 32,
    fixedDeskCm: 74,
    note: '50th-percentile developer setup with 32" 4K studio display.',
  },
  {
    id: 'tall-6-1',
    label: 'Tall 6\'1" (185 cm)',
    shortLabel: '6\'1" · 185 cm',
    heightCm: 185,
    shoeCm: 2.5,
    proportion: 'long-legs',
    monitorInches: 34,
    fixedDeskCm: 74,
    note: 'Long-leg 34" ultrawide rig — Aeron Size C & 125+ cm standing desk check.',
  },
  {
    id: 'xl-6-4',
    label: 'XL 6\'4" (193 cm)',
    shortLabel: '6\'4" · 193 cm',
    heightCm: 193,
    shoeCm: 3.5,
    proportion: 'long-torso',
    monitorInches: 49,
    fixedDeskCm: 74,
    note: 'Super-ultrawide tall frame — clears 123 cm desk ceiling limit.',
  },
];

// =========================================================================
// 18 HIGH-INTENT HEAD-TO-HEAD COMPARISONS (ZERO HEDGING)
// =========================================================================

export interface ErgoComparison {
  slug: string;
  leftSlug: string;
  rightSlug: string;
  title: string; // <= 55 chars
  description: string; // <= 152 chars
  winnerSlug: string;
  verdictHeadline: string;
  whyLeftWins: string[];
  whyRightWins: string[];
  walkAwayNote: string;
  testHeightCm: number;
}

export const COMPARISONS: ErgoComparison[] = [
  {
    slug: 'aeron-vs-embody',
    leftSlug: 'herman-miller-aeron-b',
    rightSlug: 'herman-miller-embody',
    title: 'Aeron vs Embody: Exact Spec & Fit Verdict',
    description:
      'Compare Herman Miller Aeron Size B vs Embody on seat depth (43.2 vs 38.1–45.7 cm), mesh cooling, spinal flex, and 12-year pricing.',
    winnerSlug: 'herman-miller-embody',
    verdictHeadline: 'Embody wins for all-day movement & adjustable depth; Aeron B wins strictly on summer cooling and $450 lower cost.',
    whyLeftWins: [
      '8Z Pellicle mesh stays completely cool across 10-hour warm-room shifts with zero foam compression.',
      'Optional 5° forward tilt locks in upright focus posture better for intensive typing and spreadsheet work.',
      'Costs $450 less ($1,445 vs $1,895) while carrying the identical 12-year commercial warranty.',
    ],
    whyRightWins: [
      'Frameless rolling seat pan adjusts from 38.1 to 45.7 cm with zero hard plastic thigh rim.',
      'BackFit pixel matrix flexes laterally with your shoulder blades across dual and ultrawide monitors.',
      'Armrests drop to 16.5 cm (2.6 cm lower than Aeron B) for low-elbow typing posture.',
    ],
    walkAwayNote:
      'Skip Aeron B if you ever sit cross-legged or measure outside 163–185 cm; skip Embody if you require 4D sliding arm pads or live without air conditioning.',
    testHeightCm: 175,
  },
  {
    slug: 'leap-v2-vs-gesture',
    leftSlug: 'steelcase-leap-v2',
    rightSlug: 'steelcase-gesture',
    title: 'Steelcase Leap V2 vs Gesture: Biomechanics',
    description:
      'Steelcase Leap V2 vs Gesture compared on lumbar control, 360° armrests, seat height (39.4 vs 40.6 cm), and 181 kg durability.',
    winnerSlug: 'steelcase-leap-v2',
    verdictHeadline: 'Leap V2 wins for lower-back support and $150 savings; Gesture wins strictly on 360° multi-device armrest reach.',
    whyLeftWins: [
      'Independent lumbar height bar plus dedicated lower-back firmness dial outperforms Gesture\'s subtle lumbar.',
      'Drops to 39.4 cm seat height (1.2 cm lower) and slides to 47.6 cm depth for broader body compatibility.',
      'Costs $150 less ($1,299 vs $1,449) with a thicker, more forgiving seat cushion during 10-hour sessions.',
    ],
    whyRightWins: [
      '360° articulating armrests swing closer to the torso than any other chair for compact keyboards and tablets.',
      'Reaches 53.3 cm max seat height (1.2 cm taller) and bolts directly to Steelcase\'s factory headrest.',
      'Continuous 3D LiveBack upper shell feels sleeker and less utilitarian in modern architectural studios.',
    ],
    walkAwayNote:
      'Skip Gesture if you have chronic L4–L5 lower-back fatigue that demands firm lumbar tension; skip Leap V2 if you work reclined on tablets needing narrow inward elbow support.',
    testHeightCm: 178,
  },
  {
    slug: 'aeron-vs-leap-v2',
    leftSlug: 'herman-miller-aeron-b',
    rightSlug: 'steelcase-leap-v2',
    title: 'Herman Miller Aeron vs Steelcase Leap V2',
    description:
      'Aeron Remastered B vs Steelcase Leap V2: mesh vs foam, 43.2 cm fixed pan vs 40.0–47.6 cm slider, lumbar dials, and pricing.',
    winnerSlug: 'steelcase-leap-v2',
    verdictHeadline: 'Leap V2 wins as the safer biomechanical fit across heights 152–198 cm; Aeron B wins for hot rooms and disciplined upright mesh.',
    whyLeftWins: [
      '8Z Pellicle suspension mesh breathes effortlessly and never flattens over a 12-year lifespan.',
      'Harmonic 2 rocking tilt feels lighter and more fluid than Leap\'s sticky Natural Glide recline.',
      'Retains stronger global resale liquidity in corporate secondary markets.',
    ],
    whyRightWins: [
      '7.6 cm sliding seat pan (40.0–47.6 cm) and 39.4 cm low seat prevent sizing gamble completely.',
      'Zero hard perimeter seat frame lets you tuck legs or shift postures without thigh bruising.',
      'Rated to 181 kg (vs 159 kg) with independent lumbar firmness tuning and $146 lower retail price.',
    ],
    walkAwayNote:
      'Never buy Aeron B blind if you sit outside 163–185 cm or dislike strict ergonomic posture enforcement; skip Leap V2 if room temps regularly exceed 27 °C.',
    testHeightCm: 175,
  },
  {
    slug: 'aeron-size-b-vs-size-c',
    leftSlug: 'herman-miller-aeron-b',
    rightSlug: 'herman-miller-aeron-c',
    title: 'Aeron Size B vs Size C: Exact Fit Cutoffs',
    description:
      'Herman Miller Aeron Size B (43.2 cm depth) vs Size C (47.0 cm depth): exact height cutoffs, thigh clearance, and shoulder fit.',
    winnerSlug: 'herman-miller-aeron-c',
    verdictHeadline: 'Buy Size C at 183 cm (6\'0") or taller; stay on Size B between 163 and 180 cm so the front rim stays clear of your knees.',
    whyLeftWins: [
      '43.2 cm fixed seat depth keeps a safe 5–8 cm gap behind the knees for 163–180 cm frames.',
      'Narrower 50.8 cm seat width places the armrests closer to median-width shoulders for neutral wrists.',
      'Easier to tuck under narrower 120 cm European and Japanese desks.',
    ],
    whyRightWins: [
      '47.0 cm seat depth adds 3.8 cm of critical femur support for users 183–208 cm.',
      'Wider 54.6 cm pan eliminates outer-thigh rim pinch for athletic builds above 90 kg.',
      'Taller upper backrest frame clears broad shoulder blades without digging into scapulae.',
    ],
    walkAwayNote:
      'In the 180–183 cm overlap zone, measure your barefoot buttock-popliteal length: under 50 cm stays on Size B; 51 cm+ moves immediately to Size C.',
    testHeightCm: 183,
  },
  {
    slug: 'aeron-size-a-vs-size-b',
    leftSlug: 'herman-miller-aeron-a',
    rightSlug: 'herman-miller-aeron-b',
    title: 'Aeron Size A vs Size B: Petite Fit Cutoff',
    description:
      'Herman Miller Aeron Size A (37.5 cm low) vs Size B (40.6 cm low): exact height cutoffs for petite 4\'10"–5\'8" frames.',
    winnerSlug: 'herman-miller-aeron-a',
    verdictHeadline: 'Buy Size A under 163 cm (5\'4") for its 37.5 cm low drop and 40.6 cm pan; move to Size B at 165 cm and above.',
    whyLeftWins: [
      'Drops to 37.5 cm seat height—3.1 cm lower than Size B—keeping barefoot heels flat on the floor.',
      '40.6 cm fixed seat depth prevents the front lip from compressing calves on short femurs.',
      'Closer armrest spacing matches narrow shoulders without forcing elbows outward.',
    ],
    whyRightWins: [
      'Higher 159 kg load rating (vs 136 kg) and wider 50.8 cm seat pan accommodate broader hips comfortably.',
      '43.2 cm seat depth supports 165–185 cm thighs properly without feeling perched.',
      'Far wider stock availability and faster resale value on the secondary market.',
    ],
    walkAwayNote:
      'Never size up to Size B "for extra room" if you are under 160 cm—excess fixed seat depth forces slouching to escape behind-knee pressure.',
    testHeightCm: 160,
  },
  {
    slug: 'flexispot-e7-vs-uplift-v2',
    leftSlug: 'flexispot-e7',
    rightSlug: 'uplift-v2',
    title: 'FlexiSpot E7 vs Uplift V2: Height & Value',
    description:
      'FlexiSpot E7 (58.0–123.0 cm, $499) vs Uplift V2 (64.3–129.3 cm, $699): BIFMA compliance, stability, warranty, and height verdict.',
    winnerSlug: 'flexispot-e7',
    verdictHeadline: 'FlexiSpot E7 wins for users under 191 cm with BIFMA 58.0 cm low drop and $200 savings; Uplift V2 wins above 192 cm.',
    whyLeftWins: [
      'Reaches 58.0 cm minimum height (6.3 cm lower than Uplift V2), passing ANSI/BIFMA G1-2013 compliance.',
      'Matches Uplift\'s 161 kg lifting capacity and 15-year warranty for $200 less ($499 vs $699).',
      'Ships locally with native regional voltage across US, Germany, France, and Japan.',
    ],
    whyRightWins: [
      'Climbs to 129.3 cm max standing height—6.3 cm taller than the E7—covering tall standers up to 203 cm.',
      '48 pre-threaded accessory mount holes and superior solid walnut/acacia desktop catalog.',
      'Offset C-frame legs leave extra forward knee space versus E7\'s centered T-frame.',
    ],
    walkAwayNote:
      'Skip Uplift V2 if you are under 165 cm (64.3 cm floor is too high—get E7 or V2-Commercial); skip E7 if you stand taller than 193 cm.',
    testHeightCm: 170,
  },
  {
    slug: 'flexispot-e7-vs-e7-pro',
    leftSlug: 'flexispot-e7',
    rightSlug: 'flexispot-e7-pro',
    title: 'FlexiSpot E7 vs E7 Pro: T-Frame vs C-Frame',
    description:
      'FlexiSpot E7 (58.0–123.0 cm) vs E7 Pro (63.5–128.5 cm, 200 kg): exact height thresholds, cable management, and load comparison.',
    winnerSlug: 'flexispot-e7',
    verdictHeadline: 'Pick E7 below 168 cm for BIFMA 58.0 cm drop; pick E7 Pro above 185 cm for 128.5 cm height, 200 kg load, and cable tray.',
    whyLeftWins: [
      'Drops 5.5 cm lower (58.0 vs 63.5 cm), fitting petite seated elbows accurately with zero keyboard tray.',
      'Costs $100 less ($499 vs $599) while carrying the identical 15-year structural warranty.',
      'Balanced T-frame distributes central heavy monitor loads evenly across both feet.',
    ],
    whyRightWins: [
      '200 kg (440 lb) load capacity and 128.5 cm ceiling handle tall 193–201 cm users and heavy solid tops.',
      'Includes an integrated under-desk steel cable tray plus magnetic fabric cover out of the box.',
      'C-frame shifts columns rearward for cleaner under-desk legroom and PC-mount clearance.',
    ],
    walkAwayNote:
      'Do not treat E7 Pro as a universal upgrade—raising minimum desk height from 58.0 to 63.5 cm actively degrades ergonomics for anyone under 163 cm.',
    testHeightCm: 185,
  },
  {
    slug: 'secretlab-regular-vs-xl',
    leftSlug: 'secretlab-titan-evo-r',
    rightSlug: 'secretlab-titan-evo-xl',
    title: 'Secretlab TITAN Evo Regular vs XL Cutoff',
    description:
      'Secretlab TITAN Evo Regular (49 cm depth, 100 kg) vs XL (50 cm depth, 180 kg): exact height and weight cutoff metrics.',
    winnerSlug: 'secretlab-titan-evo-xl',
    verdictHeadline: 'Choose XL at 186 cm (6\'1"+) or over 95 kg for its 180 kg heavy-duty wheelbase; stay on Regular between 172 and 185 cm.',
    whyLeftWins: [
      '45.0 cm minimum seat height and slightly narrower arm spacing fit 172–185 cm builds with less reach.',
      'Saves $50 ($549 vs $599) and occupies less floor footprint in compact bedrooms.',
      '49.0 cm pan avoids pushing average-leg sitters forward off the L-ADAPT lumbar plate.',
    ],
    whyRightWins: [
      'Heavy-duty XL tilt mechanism and wheelbase jump load rating by 80% (180 kg vs 100 kg).',
      'Reaches 55.5 cm max height and 50.0 cm pan depth—the tallest seat lift in our 22-chair atlas.',
      'Wider 49 cm flat seat cushion relieves outer-thigh bolstering for broad builds.',
    ],
    walkAwayNote:
      'Never pick XL under 181 cm—its 46.0 cm minimum height and wide armrests cause dangling heels and flared elbows.',
    testHeightCm: 188,
  },
  {
    slug: 'secretlab-small-vs-regular',
    leftSlug: 'secretlab-titan-evo-s',
    rightSlug: 'secretlab-titan-evo-r',
    title: 'Secretlab TITAN Evo Small vs Regular',
    description:
      'Secretlab TITAN Evo Small (44.0 cm low, 46.5 cm pan) vs Regular (45.0 cm low, 49.0 cm pan): exact 5\'6"–5\'9" sizing cutoff.',
    winnerSlug: 'secretlab-titan-evo-s',
    verdictHeadline: 'Pick Small at 169 cm (5\'6") or shorter to cut 2.5 cm of knee-pinching pan depth; move to Regular at 172 cm+.',
    whyLeftWins: [
      '46.5 cm seat depth trims 2.5 cm off Regular\'s overly deep 49.0 cm cushion for cleaner knee clearance.',
      '44.0 cm minimum floor height and tighter backrest contours align the magnetic pillow with shorter necks.',
      'Saves $30 ($519 vs $549) without losing 4-way L-ADAPT lumbar or CloudSwap 4D arms.',
    ],
    whyRightWins: [
      '100 kg weight rating (vs 90 kg) and taller backrest fit 172–188 cm frames cleanly.',
      '54.5 cm max seat height lifts higher for taller fixed 75–76 cm gaming desks.',
      'Wider shoulder wings avoid squeezing athletic upper backs.',
    ],
    walkAwayNote:
      'If you are under 160 cm barefoot, skip both TITAN Evo sizes and buy Aeron Size A (37.5 cm) or Leap V2 (39.4 cm) instead of forcing a 44 cm gaming pan.',
    testHeightCm: 168,
  },
  {
    slug: 'haworth-fern-vs-embody',
    leftSlug: 'haworth-fern',
    rightSlug: 'herman-miller-embody',
    title: 'Haworth Fern vs Herman Miller Embody',
    description:
      'Haworth Fern ($1,149) vs Embody ($1,895): Wave Suspension vs BackFit spine, 4D arms, seat depth, and $746 price delta.',
    winnerSlug: 'haworth-fern',
    verdictHeadline: 'Haworth Fern wins on value ($746 less), true 4D armrests, and tall-user height; Embody wins on lower seat drop and zero rear pan gap.',
    whyLeftWins: [
      'Costs $746 less ($1,149 vs $1,895) with an identical 12-year commercial warranty.',
      'True 4D armrests adjust height, depth, width, and pivot—Embody lacks depth and pivot adjustment.',
      'Reaches 54.6 cm max seat height and a taller 61 cm frameless backrest for 185–198 cm torsos.',
    ],
    whyRightWins: [
      'Pixel-matrix rolling seat depth (38.1–45.7 cm) leaves zero rear cushion gap at full extension.',
      'Drops to 40.6 cm seat height (1.3 cm lower than Fern) for cleaner 158–165 cm foot contact.',
      'Broad, flat seat pan feels roomier for cross-legged or wide-stance sitters.',
    ],
    walkAwayNote:
      'Skip Fern if you are under 160 cm (41.9 cm seat floor runs tall) or dislike a pronounced rear seat-pan gap when sliding depth to 47 cm; skip Embody if 4D arm pivot is non-negotiable.',
    testHeightCm: 183,
  },
  {
    slug: 'uplift-v2-vs-v2-commercial',
    leftSlug: 'uplift-v2',
    rightSlug: 'uplift-v2-commercial',
    title: 'Uplift V2 vs V2-Commercial: Worth $70 More?',
    description:
      'Uplift V2 (64.3–129.3 cm) vs V2-Commercial (57.4–123.7 cm + crossbar): BIFMA compliance, legroom, and stability verdict.',
    winnerSlug: 'uplift-v2-commercial',
    verdictHeadline: 'Pay the extra $70 for V2-Commercial if anyone using the desk is under 173 cm; pick standard V2 above 193 cm.',
    whyLeftWins: [
      'Reaches 129.3 cm max height (5.6 cm higher), fitting standing users from 194 cm to 203 cm.',
      'Zero lower steel crossbar gives unrestricted shin-stretch space and under-desk hammock support.',
      'Saves $70 ($699 vs $769) with the identical 161 kg lifting motor spec.',
    ],
    whyRightWins: [
      'Drops to 57.4 cm (6.9 cm lower), delivering true ANSI/BIFMA G1-2013 petite seated ergonomics.',
      'Lower bolted steel crossbar cuts side-to-side sway visibly at full standing elevation.',
      'Covers the widest household height range (147–193 cm) on a single 2-column frame.',
    ],
    walkAwayNote:
      'Skip V2-Commercial if you are taller than 194 cm or kick your legs straight out into a footrest under the desk where the crossbar runs.',
    testHeightCm: 163,
  },
  {
    slug: 'secretlab-magnus-pro-vs-uplift-v2',
    leftSlug: 'secretlab-magnus-pro',
    rightSlug: 'uplift-v2',
    title: 'Secretlab MAGNUS Pro vs Uplift V2',
    description:
      'Secretlab MAGNUS Pro (power column, 70 cm depth) vs Uplift V2 (161 kg, 15-yr warranty, 76 cm depth): cable tech vs ergonomics.',
    winnerSlug: 'uplift-v2',
    verdictHeadline: 'Uplift V2 wins on warranty (15 vs 5 yr), payload (161 vs 120 kg), and 76 cm optical depth; MAGNUS Pro wins purely on one-cord cabling.',
    whyLeftWins: [
      'Live AC power column routes mains power inside the leg for a single-cord floor footprint.',
      'Full-length hinged steel cable trough and magnetic desk mat hide messy bricks instantly.',
      'Ready to ship natively across US, EU, and Japan with matched magnetic accessories.',
    ],
    whyRightWins: [
      '3× longer warranty (15 years vs 5 years) and 41 kg higher load rating (161 vs 120 kg).',
      '76 cm standard depth (vs 70 cm) and 129.3 cm ceiling protect viewing distance and tall elbows.',
      'Costs $150 less ($699 vs $849) and accepts standard clamp-on monitor arms without tray interference.',
    ],
    walkAwayNote:
      'Skip MAGNUS Pro if you are under 168 cm (65.0 cm floor), run a 34"–49" monitor (get MAGNUS Pro XL or Uplift 30" deep), or expect 10+ year electronics coverage.',
    testHeightCm: 180,
  },
  {
    slug: 'okamura-contessa-2-vs-aeron',
    leftSlug: 'okamura-contessa-2',
    rightSlug: 'herman-miller-aeron-b',
    title: 'Okamura Contessa Seconda vs Aeron B',
    description:
      'Okamura Contessa Seconda vs Herman Miller Aeron B: armrest-tip controls, sliding seat pan, Japanese pricing, and cooling.',
    winnerSlug: 'okamura-contessa-2',
    verdictHeadline: 'Contessa Seconda wins in Japan and for sliding seat depth + armrest levers; Aeron B wins on lower 40.6 cm drop and US price.',
    whyLeftWins: [
      'Smart Operation armrest paddles adjust seat height and 5-step recline lock without bending down.',
      'Sliding 40.0–45.0 cm seat pan adapts across body proportions rather than locking into one fixed depth.',
      'Available with a factory Giugiaro large headrest and local ¥248,600 Japan service network.',
    ],
    whyRightWins: [
      'Drops 1.4 cm lower (40.6 vs 42.0 cm) and handles 159 kg (vs 136 kg) with PostureFit SL sacral pads.',
      'Costs $250 less in the United States ($1,445 vs $1,695) with wider Size A/B/C chassis choice.',
      '8Z Pellicle suspension seat eliminates foam warmth completely on humid days.',
    ],
    walkAwayNote:
      'Skip Contessa Seconda if you are taller than 192 cm (45.0 cm max depth runs short) or sit barefoot under 160 cm (42.0 cm min height).',
    testHeightCm: 173,
  },
  {
    slug: 'steelcase-karman-vs-aeron',
    leftSlug: 'steelcase-karman',
    rightSlug: 'herman-miller-aeron-b',
    title: 'Steelcase Karman vs Herman Miller Aeron B',
    description:
      'Steelcase Karman ($949, 13.2 kg Intermix) vs Aeron B ($1,445, 8Z Pellicle): rim comfort, cooling, tilt physics, and $496 gap.',
    winnerSlug: 'steelcase-karman',
    verdictHeadline: 'Karman wins for edge-free thigh comfort and $496 lower price; Aeron B wins for manual tension tuning and 5° forward tilt.',
    whyLeftWins: [
      'Flexing polymer frame and Intermix mesh-over-foam eliminate the Aeron\'s hard outer thigh rim completely.',
      'Costs $496 less ($949 vs $1,445) while matching Aeron\'s 159 kg rating and 12-year warranty.',
      'Ultra-light 13.2 kg chassis glides effortlessly on home-office hardwood floors.',
    ],
    whyRightWins: [
      'Manual tilt-tension crank plus 5° forward-tilt lock outperform Karman\'s weight-activated recline for upright typing.',
      'PostureFit SL sacral stabilization delivers firmer lower-spine engagement than Karman\'s light band.',
      'Available in dedicated Size A (37.5 cm) and Size C (47.0 cm) frames for non-median bodies.',
    ],
    walkAwayNote:
      'Skip Karman if you sit outside 163–188 cm (fixed 43.2 cm pan has no Size A/C option) or want firm manual recline resistance.',
    testHeightCm: 175,
  },
  {
    slug: 'branch-ergonomic-pro-vs-steelcase-amia',
    leftSlug: 'branch-ergonomic-pro',
    rightSlug: 'steelcase-amia',
    title: 'Branch Ergonomic Pro vs Steelcase Amia',
    description:
      'Branch Ergonomic Chair Pro ($499, 5D arms) vs Steelcase Amia ($999, 181 kg, 12-yr): half-price challenger vs commercial workhorse.',
    winnerSlug: 'steelcase-amia',
    verdictHeadline: 'Amia wins on 12-year build longevity, 40.6 cm lower seat, and 181 kg durability; Branch Pro wins strictly on a hard $500 budget.',
    whyLeftWins: [
      'Costs exactly half ($499 vs $999) while delivering 5D rotating armrests and a forward seat-tilt lever.',
      'Breathable mesh backrest stays cooler than Amia\'s upholstered LiveLumbar shell.',
      '41.9–48.3 cm seat depth extends 1.3 cm deeper for tall legs.',
    ],
    whyRightWins: [
      'Drops 2.6 cm lower (40.6 vs 43.2 cm) and retracts to 39.4 cm depth—fitting petite 155–165 cm users cleanly.',
      '181 kg commercial load rating, tighter 4D arm tolerances, and 12-year warranty (vs 7 years).',
      'Superior contoured foam density holds support without bottoming out across 8+ year ownership.',
    ],
    walkAwayNote:
      'Skip Branch Pro if you are under 165 cm barefoot (43.2 cm minimum seat height is too tall) or weigh over 125 kg.',
    testHeightCm: 173,
  },
  {
    slug: 'interstuhl-every-is1-vs-steelcase-leap-v2',
    leftSlug: 'interstuhl-every-is1',
    rightSlug: 'steelcase-leap-v2',
    title: 'Interstuhl EVERYis1 vs Steelcase Leap V2',
    description:
      'German Interstuhl EVERYis1 (€649, EN 1335) vs Steelcase Leap V2 (€1,195): EU value, lumbar tuning, seat travel, and warranty.',
    winnerSlug: 'interstuhl-every-is1',
    verdictHeadline: 'EVERYis1 wins in DACH/EU for delivering 90% of Leap kinematics at €546 less; Leap V2 wins for heavy 181 kg builds and lumbar tuning.',
    whyLeftWins: [
      'Costs €546 less in Germany/EU (€649 vs €1,195) with German manufacturing and a 10-year guarantee.',
      'Breathable DIN EN 1335 mesh backrest runs noticeably cooler than Leap\'s upholstered LiveBack.',
      'Autolift mechanism eliminates manual weight-cranking for shared European home offices.',
    ],
    whyRightWins: [
      'Independent lumbar firmness dial and Natural Glide recline excel for sensitive lower backs.',
      'Drops 1.6 cm lower (39.4 vs 41.0 cm) and supports 181 kg (vs 120 kg) under a 12-year warranty.',
      'Thicker front-flex waterfall seat pan feels gentler on hamstrings over 10-hour coding days.',
    ],
    walkAwayNote:
      'Skip EVERYis1 if you weigh above 120 kg or live in North America; skip Leap V2 in Germany if €649 covers your ergonomic spec cleanly.',
    testHeightCm: 178,
  },
  {
    slug: 'flexispot-e7q-vs-secretlab-magnus-pro-xl',
    leftSlug: 'flexispot-e7q-odin',
    rightSlug: 'secretlab-magnus-pro-xl',
    title: 'FlexiSpot E7Q Odin vs MAGNUS Pro XL',
    description:
      'FlexiSpot E7Q 4-Leg (300 kg, 60.5 cm min) vs Secretlab MAGNUS Pro XL (power leg, 65.0 cm min): stability vs cable integration.',
    winnerSlug: 'flexispot-e7q-odin',
    verdictHeadline: 'E7Q Odin wins decisively on 4-leg wobble elimination, 300 kg payload, 15-year warranty, and lower 60.5 cm height at the exact same $999 price.',
    whyLeftWins: [
      'Four motorized columns eliminate front-to-back standing wobble that twin-leg desks cannot hide.',
      'Drops 4.5 cm lower (60.5 vs 65.0 cm), carries 300 kg (vs 120 kg), and triples warranty to 15 years.',
      'Supports real solid-wood slabs up to 240 × 90 cm without proprietary top lock-in.',
    ],
    whyRightWins: [
      'Single-cord live power leg and full-length hinged cable tray beat any aftermarket cable rack.',
      'Magnetic steel surface and full-coverage leatherette mat simplify lighting and audio routing.',
      'Simpler two-column rear clamp clearance for Secretlab\'s own heavy monitor arms.',
    ],
    walkAwayNote:
      'Skip MAGNUS Pro XL if standing monitor stability or 15-year motor coverage matters most; skip E7Q if you refuse to bolt on a separate under-desk power tray.',
    testHeightCm: 185,
  },
  {
    slug: 'ikea-mittzon-vs-flexispot-e7',
    leftSlug: 'ikea-mittzon-electric',
    rightSlug: 'flexispot-e7',
    title: 'IKEA MITTZON vs FlexiSpot E7: Full Verdict',
    description:
      'IKEA MITTZON (2-stage, 65–125 cm, 80 kg) vs FlexiSpot E7 (3-stage, 58–123 cm, 161 kg): stability, BIFMA fit, and real value.',
    winnerSlug: 'flexispot-e7',
    verdictHeadline: 'FlexiSpot E7 beats IKEA MITTZON on every mechanical metric—3-stage BIFMA 58 cm drop, 2× load capacity, 15-year warranty, and lower US/DE price.',
    whyLeftWins: [
      'Walk-in showroom testing and same-day pickup across Europe, Japan, and North America.',
      'Ships standard with an 80 cm deep desktop and integrated rear cable plug-in module.',
      'Climbs 2 cm higher (125 vs 123 cm) for standing users around 193–195 cm.',
    ],
    whyRightWins: [
      '3-stage columns drop 7.0 cm lower (58.0 vs 65.0 cm), achieving full BIFMA G1 petite compliance.',
      'Double the load rating (161 vs 80 kg), noticeably less standing wobble, and 15-year warranty (vs 10 yr).',
      'Costs $50 less in the US ($499 vs $549) and €30 less in Germany (€469 vs €499).',
    ],
    walkAwayNote:
      'Only pick IKEA MITTZON over FlexiSpot E7 if you need same-day local store pickup today and stand at least 170 cm tall with a light single-monitor load under 80 kg.',
    testHeightCm: 170,
  },
];

export function getComparison(slug: string): ErgoComparison | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}

// =========================================================================
// 18 CONTINUOUS HEIGHT-SPECIFIC FIT PROFILES (5'0" / 152 cm — 6'5" / 196 cm)
// =========================================================================

export interface HeightProfile {
  slug: string;
  feet: number;
  inches: number;
  imperialLabel: string;
  heightCm: number;
  uniqueIntro: string;
  trapAlert: string;
  topChairSlugs: string[];
  topDeskSlugs: string[];
}

interface RawHeightSpec {
  feet: number;
  inches: number;
  heightCm: number;
  trapNote: string;
  focusNote: string;
}

const RAW_HEIGHT_SPECS: RawHeightSpec[] = [
  {
    feet: 5,
    inches: 0,
    heightCm: 152,
    trapNote: 'Standard 74 cm fixed desks sit 13.6 cm above your seated elbow line, forcing severe trapezius shrugging and dangling heels.',
    focusNote: 'True 37.5–39.4 cm low-cylinder chairs and BIFMA 57.4–58.0 cm desks eliminate footrest dependence.',
  },
  {
    feet: 5,
    inches: 1,
    heightCm: 155,
    trapNote: 'Standard 74 cm fixed desks sit 12.5 cm above your seated elbow height, compressing forearms against the front edge.',
    focusNote: 'Prioritize seat depth under 41 cm so the front cushion lip never presses into the popliteal artery behind your knees.',
  },
  {
    feet: 5,
    inches: 2,
    heightCm: 157,
    trapNote: 'A 74 cm fixed desk sits 11.7 cm too high for 5\'2" seated elbows, turning standard 44–45 cm gaming chairs into leg-dangling traps.',
    focusNote: 'Aeron Size A (37.5 cm) and Leap V2 (39.4 cm) keep heels anchored while Uplift V2-Commercial drops to 57.4 cm.',
  },
  {
    feet: 5,
    inches: 3,
    heightCm: 160,
    trapNote: 'At 5\'3" (160 cm), a standard 29" (74 cm) fixed desk sits 10.5 cm above your seated elbow height—requiring either a 58 cm BIFMA desk or a raised chair plus 9 cm footrest.',
    focusNote: 'Stay under 41 cm seat depth and avoid 65 cm minimum-height desks like MAGNUS Pro and IKEA MITTZON.',
  },
  {
    feet: 5,
    inches: 4,
    heightCm: 163,
    trapNote: 'A 74 cm fixed desk still runs 9.4 cm above 5\'4" seated elbows, and 163 cm is the exact mechanical boundary between Herman Miller Aeron Size A and Size B.',
    focusNote: 'With sneakers (+2.5 cm), 40.6 cm seat floors become viable; barefoot users still benefit from 39.4 cm Leap V2 or Aeron Size A.',
  },
  {
    feet: 5,
    inches: 5,
    heightCm: 165,
    trapNote: 'Standard 74 cm desks exceed 5\'5" seated elbows by 8.6 cm, while deep 49 cm gaming seat pans still crowd behind the knees.',
    focusNote: 'Sliding seat pans (40–46 cm) and 58 cm BIFMA desks unlock exact neutral wrist and 90° knee alignment.',
  },
  {
    feet: 5,
    inches: 6,
    heightCm: 168,
    trapNote: 'At 5\'6" (168 cm), a fixed 74 cm desk runs 7.5 cm above neutral elbows, and Secretlab TITAN Evo Small vs Regular hits its exact 169 cm cutoff.',
    focusNote: 'Barefoot users need a 62 cm or lower desk floor; with indoor shoes, most 3-stage dual-motor desks align cleanly.',
  },
  {
    feet: 5,
    inches: 7,
    heightCm: 170,
    trapNote: 'Even at 5\'7" (170 cm), a 74 cm fixed desk sits 6.7 cm too high for neutral elbows, triggering subtle wrist extension over 8-hour days.',
    focusNote: 'Nearly all flagship task chairs (Aeron B, Leap V2, Embody, Contessa Seconda) sit squarely inside your mid-cylinder sweet spot.',
  },
  {
    feet: 5,
    inches: 8,
    heightCm: 173,
    trapNote: 'A 74 cm fixed desk sits 5.6 cm above 5\'8" seated elbows, causing elevated shoulders when chair armrests are raised to clear the tabletop.',
    focusNote: 'At 173 cm, prioritize backrest kinematics and lumbar tuning—both seat height (45.1 cm) and depth (43.3 cm) fit standard chassis cleanly.',
  },
  {
    feet: 5,
    inches: 9,
    heightCm: 175,
    trapNote: 'At 5\'9" (175 cm), a 74 cm fixed desk sits 4.8 cm above ideal seated typing height—small enough to ignore on Day 1, large enough to cause neck tightness by Month 3.',
    focusNote: 'This is the 50th-percentile industrial design center: focus on mesh vs foam cooling, armrest 4D precision, and 76+ cm optical desktop depth.',
  },
  {
    feet: 5,
    inches: 10,
    heightCm: 178,
    trapNote: 'Fixed 74 cm desks run 3.7 cm above 5\'10" seated elbows, and standard 60 cm shallow desks leave 32" 4K monitors uncomfortably close.',
    focusNote: 'Every 3-stage standing desk clears both seated (70.3 cm) and standing (113.8 cm) targets with generous stability margin.',
  },
  {
    feet: 5,
    inches: 11,
    heightCm: 180,
    trapNote: 'At 5\'11" (180 cm), 74 cm fixed desks sit 2.9 cm above seated elbows—now close to neutral, while fixed 43.2 cm mesh seats approach their upper femur comfort limit.',
    focusNote: 'Long-legged 5\'11" users should test 46–47 cm seat depth sliders (Leap V2, Zody II, Gesture) rather than short 43 cm fixed pans.',
  },
  {
    feet: 6,
    inches: 0,
    heightCm: 183,
    trapNote: 'At 6\'0" (183 cm), you cross the Aeron Size B → Size C threshold; narrow mid-back chairs begin terminating below your shoulder blades.',
    focusNote: 'Seated elbow height (72.2 cm) finally nears standard 74 cm desks, while standing elbow height (116.9 cm) exposes flimsy 2-stage desk wobble.',
  },
  {
    feet: 6,
    inches: 1,
    heightCm: 185,
    trapNote: 'At 6\'1" (185 cm), shallow 43 cm seat pans leave 4+ cm of upper thigh unsupported, and standard 65 cm monitor arms often run out of vertical post height.',
    focusNote: 'Target 47–50 cm seat depth (Aeron C, Zody II, TITAN Evo XL) and rigid 3-stage or 4-leg desks rated to 125+ cm.',
  },
  {
    feet: 6,
    inches: 2,
    heightCm: 188,
    trapNote: 'At 6\'2" (188 cm), your 120.0 cm standing elbow height pushes budget 123 cm desks into their wobbliest upper 3 cm zone.',
    focusNote: 'Move up to 128–132 cm standing ceilings (FlexiSpot E7 Pro, Uplift V2, Branch Standing Desk) or 4-leg E7Q rigidity.',
  },
  {
    feet: 6,
    inches: 3,
    heightCm: 191,
    trapNote: 'At 6\'3" (191 cm), seated elbows (75.3 cm) rise 1.3 cm ABOVE a standard 74 cm fixed desk, forcing hunched wrists and downward neck crane.',
    focusNote: 'Tall cylinders (53.3–55.5 cm max seat height) and 128+ cm standing desks become mandatory rather than optional.',
  },
  {
    feet: 6,
    inches: 4,
    heightCm: 193,
    trapNote: 'At 6\'4" (193 cm), your 123.1 cm standing elbow target EXCEEDS the mechanical ceiling of FlexiSpot E7 (123.0 cm) and Jarvis Bamboo (122.7 cm).',
    focusNote: 'Require 125.5–132.1 cm max desk travel (E7 Pro, Uplift V2, Branch, E7Q) plus 47–50 cm deep seat pans.',
  },
  {
    feet: 6,
    inches: 5,
    heightCm: 196,
    trapNote: 'At 6\'5" (196 cm), fixed 74 cm desks sit 3.2 cm TOO LOW for seated elbows, and 4 out of 14 standing desks cannot reach your 125.0 cm standing typing height.',
    focusNote: 'Filter strictly for 53.3–55.5 cm max chair lift (Gesture, Fern, TITAN Evo XL) and 128.5–132.1 cm standing desks (E7 Pro, Uplift V2, Branch).',
  },
];

export const HEIGHT_PROFILES: HeightProfile[] = RAW_HEIGHT_SPECS.map((spec, idx) => {
  const bio = computeBiomechanics({
    heightCm: spec.heightCm,
    shoeCm: 2.5,
    proportion: 'balanced',
    monitorInches: spec.heightCm >= 183 ? 32 : 27,
    fixedDeskCm: 74,
  });
  const topChairs = rankItemsForBio('chair', bio, 4).map((r) => r.item.slug);
  const topDesks = rankItemsForBio('desk', bio, 4).map((r) => r.item.slug);
  const imperialLabel = `${spec.feet}'${spec.inches}"`;
  const slug = `${spec.feet}-ft-${spec.inches}-desk-height`;

  const introVariants: string[] = [
    `Standard office furniture rarely accommodates a ${imperialLabel} (${spec.heightCm} cm) frame cleanly: wearing 2.5 cm indoor shoes, BIFMA G1-2013 places your seat pan at ${bio.poplitealHeightCm} cm, seated work surface at ${bio.sittingElbowCm} cm, and standing desk at ${bio.standingElbowCm} cm. Position the upper monitor bezel at ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `At ${imperialLabel} (${spec.heightCm} cm), exact lower-leg clearance governs every hardware choice—indoor footwear puts neutral seat height at ${bio.poplitealHeightCm} cm, seated typing surface at ${bio.sittingElbowCm} cm, and standing height at ${bio.standingElbowCm} cm. Keep your display top edge near ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing) for a relaxed downward gaze. ${spec.focusNote}`,
    `Calibrating a ${imperialLabel} (${spec.heightCm} cm) workstation starts from the heels up: with 2.5 cm sneakers, target a ${bio.poplitealHeightCm} cm seat pan, ${bio.sittingElbowCm} cm seated tabletop, and ${bio.standingElbowCm} cm standing elevation. Align the top bezel at ${bio.monitorTopBezelSitCm} cm while sitting and ${bio.monitorTopBezelStandCm} cm when standing. ${spec.focusNote}`,
    `Few mass-market desks reach the ${bio.sittingElbowCm} cm seated elbow height required for a ${imperialLabel} (${spec.heightCm} cm) build in indoor shoes. Pair a ${bio.poplitealHeightCm} cm chair height with a ${bio.standingElbowCm} cm standing target, keeping the monitor top bezel at ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `${imperialLabel} (${spec.heightCm} cm) marks a pivotal sizing hinge across commercial seating: in 2.5 cm shoes, ANSUR II geometry calls for a ${bio.poplitealHeightCm} cm seat elevation, ${bio.sittingElbowCm} cm seated desk, and ${bio.standingElbowCm} cm standing deck. Set your top display border to ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `Dialing in a ${imperialLabel} (${spec.heightCm} cm) desk removes hidden forearm shear: with 2.5 cm shoes, aim for ${bio.poplitealHeightCm} cm at the seat pan, ${bio.sittingElbowCm} cm for seated typing, and ${bio.standingElbowCm} cm while standing. Hold the upper monitor bezel at ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `Between compact and median frames, a ${imperialLabel} (${spec.heightCm} cm) stature in indoor sneakers lines up with a ${bio.poplitealHeightCm} cm seat pan, ${bio.sittingElbowCm} cm seated surface, and ${bio.standingElbowCm} cm standing elevation. Match display top-bezel height to ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `Most flagship commercial chairs open up at ${imperialLabel} (${spec.heightCm} cm), where 2.5 cm footwear sets neutral seat elevation to ${bio.poplitealHeightCm} cm, seated desk height to ${bio.sittingElbowCm} cm, and standing height to ${bio.standingElbowCm} cm. Place the screen's top border at ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `Workstation setup at ${imperialLabel} (${spec.heightCm} cm) centers on eliminating subtle fixed-desk shrug: in 2.5 cm sneakers, BIFMA G1-2013 sets seat height at ${bio.poplitealHeightCm} cm, seated typing surface at ${bio.sittingElbowCm} cm, and standing work height at ${bio.standingElbowCm} cm, with display top bezel at ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `Sitting squarely at the 50th-percentile industrial benchmark, a ${imperialLabel} (${spec.heightCm} cm) user in 2.5 cm footwear targets a ${bio.poplitealHeightCm} cm seat height, ${bio.sittingElbowCm} cm seated desk, and ${bio.standingElbowCm} cm standing desk. Keep your primary monitor's top bezel near ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `With a ${imperialLabel} (${spec.heightCm} cm) frame and 2.5 cm indoor shoes, ergonomic balance lands at ${bio.poplitealHeightCm} cm seat height, ${bio.sittingElbowCm} cm seated desktop elevation, and ${bio.standingElbowCm} cm standing elevation. Mount the top screen bezel at ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing) to protect cervical posture. ${spec.focusNote}`,
    `Approaching the tall-frame transition at ${imperialLabel} (${spec.heightCm} cm), 2.5 cm shoes establish a ${bio.poplitealHeightCm} cm seat pan, ${bio.sittingElbowCm} cm seated desk surface, and ${bio.standingElbowCm} cm standing work surface. Raise the monitor's upper bezel to ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `Crossing ${imperialLabel} (${spec.heightCm} cm) shifts priorities toward deeper seat pans and stiffer desk columns: in 2.5 cm shoes, target ${bio.poplitealHeightCm} cm seat elevation, ${bio.sittingElbowCm} cm seated desk height, and ${bio.standingElbowCm} cm standing height, with top monitor bezel at ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `At ${imperialLabel} (${spec.heightCm} cm), thigh overhang and short monitor arms replace low-desk clearance as the primary risks—2.5 cm footwear calls for ${bio.poplitealHeightCm} cm seat height, ${bio.sittingElbowCm} cm seated desk height, and ${bio.standingElbowCm} cm standing height. Raise the top bezel to ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `Standing stability becomes non-negotiable at ${imperialLabel} (${spec.heightCm} cm): wearing 2.5 cm shoes puts seated seat height at ${bio.poplitealHeightCm} cm, seated desk height at ${bio.sittingElbowCm} cm, and standing desk height at ${bio.standingElbowCm} cm. Sight your display top border at ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `Once stature reaches ${imperialLabel} (${spec.heightCm} cm), conventional 74 cm tables drop below your ${bio.sittingElbowCm} cm seated elbows—pair a ${bio.poplitealHeightCm} cm seat lift with a ${bio.standingElbowCm} cm standing ceiling and align your top display edge at ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `A ${imperialLabel} (${spec.heightCm} cm) build outgrows multiple mainstream 123 cm standing desks: in 2.5 cm indoor shoes, ISO 9241-5 sets seat elevation at ${bio.poplitealHeightCm} cm, seated desktop at ${bio.sittingElbowCm} cm, and standing desktop at ${bio.standingElbowCm} cm, with top bezel height at ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing). ${spec.focusNote}`,
    `Engineering a pain-free ${imperialLabel} (${spec.heightCm} cm) workstation requires extended-travel hardware at every contact point—2.5 cm footwear demands ${bio.poplitealHeightCm} cm seat height, ${bio.sittingElbowCm} cm seated desk surface, and ${bio.standingElbowCm} cm standing surface, topped by a ${bio.monitorTopBezelSitCm} cm seated (${bio.monitorTopBezelStandCm} cm standing) monitor bezel. ${spec.focusNote}`,
  ];

  return {
    slug,
    feet: spec.feet,
    inches: spec.inches,
    imperialLabel,
    heightCm: spec.heightCm,
    uniqueIntro: introVariants[idx] || introVariants[0],
    trapAlert: spec.trapNote,
    topChairSlugs: topChairs,
    topDeskSlugs: topDesks,
  };
});

export function getHeightProfile(slug: string): HeightProfile | undefined {
  return HEIGHT_PROFILES.find((p) => p.slug === slug);
}

// =========================================================================
// FORMATTING UTILITIES
// =========================================================================

export function cmToInches(cm: number): number {
  return round1(cm / 2.54);
}

export function formatCmIn(cm: number): string {
  return `${round1(cm)} cm (${cmToInches(cm)}")`;
}

export function formatHeightImperial(cm: number): string {
  const totalIn = Math.round(cm / 2.54);
  const ft = Math.floor(totalIn / 12);
  const inch = totalIn % 12;
  return `${ft}'${inch}"`;
}

export function formatPrice(item: ErgonomicItem, lang: 'en' | 'de' | 'fr' | 'ja' = 'en'): string {
  if (lang === 'de' || lang === 'fr') return `€${item.priceEur.toLocaleString('en-US')}`;
  if (lang === 'ja') return `¥${item.priceJpy.toLocaleString('en-US')}`;
  return `$${item.priceUsd.toLocaleString('en-US')}`;
}
