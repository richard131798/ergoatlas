/**
 * ErgoAtlas — Complete 4-Locale UI, Chrome, Preset & Regional Dealer Registry
 * Locales: EN (en_US), DE (de_DE), FR (fr_FR), JA (ja_JP)
 * Enforces Full-Chrome Parity across <header>, <footer>, preset pills, status badges, and regional dealers.
 */

export type LangCode = 'en' | 'de' | 'fr' | 'ja';

export interface DealerMeta {
  slug: string;
  name: string;
  region: string;
  badge: string;
  ctaLabel: string;
  baseUrl: string;
  currency: 'USD' | 'EUR' | 'JPY';
}

export const REGIONAL_DEALERS: Record<LangCode, DealerMeta[]> = {
  en: [
    {
      slug: 'herman-miller',
      name: 'Herman Miller Store',
      region: 'US',
      badge: '12-Year Official Warranty',
      ctaLabel: 'Check Price at Herman Miller →',
      baseUrl: 'https://store.hermanmiller.com/office-chairs',
      currency: 'USD',
    },
    {
      slug: 'steelcase',
      name: 'Steelcase Store',
      region: 'US',
      badge: 'Authorized US Direct',
      ctaLabel: 'Check Price at Steelcase →',
      baseUrl: 'https://store.steelcase.com/seating/office-chairs',
      currency: 'USD',
    },
    {
      slug: 'flexispot',
      name: 'FlexiSpot US',
      region: 'US',
      badge: 'BIFMA E7 · 15-Yr Frame',
      ctaLabel: 'Check Price at FlexiSpot →',
      baseUrl: 'https://www.flexispot.com/height-adjustable-desks',
      currency: 'USD',
    },
    {
      slug: 'uplift',
      name: 'Uplift Desk',
      region: 'US',
      badge: 'V2 & V2-Commercial US',
      ctaLabel: 'Configure at Uplift Desk →',
      baseUrl: 'https://www.upliftdesk.com/standing-desks/',
      currency: 'USD',
    },
    {
      slug: 'secretlab',
      name: 'Secretlab US',
      region: 'US',
      badge: 'TITAN Evo & MAGNUS Pro',
      ctaLabel: 'Shop Official Secretlab →',
      baseUrl: 'https://secretlab.co/collections/gaming-chairs',
      currency: 'USD',
    },
    {
      slug: 'haworth',
      name: 'Haworth Store',
      region: 'US',
      badge: 'Fern & Zody II Direct',
      ctaLabel: 'Check Price at Haworth →',
      baseUrl: 'https://store.haworth.com/collections/seating',
      currency: 'USD',
    },
    {
      slug: 'branch',
      name: 'Branch Furniture',
      region: 'US',
      badge: 'Direct Value Studio',
      ctaLabel: 'View at Branch →',
      baseUrl: 'https://www.branchfurniture.com/collections/office-chairs',
      currency: 'USD',
    },
    {
      slug: 'desky',
      name: 'Desky US',
      region: 'US',
      badge: 'Solid Hardwood Dual',
      ctaLabel: 'Explore at Desky →',
      baseUrl: 'https://desky.com/collections/standing-desks',
      currency: 'USD',
    },
  ],
  de: [
    {
      slug: 'flexispot-de',
      name: 'FlexiSpot DE',
      region: 'DE / AT / EU',
      badge: 'EU 230V · Bis 15 J. Garantie',
      ctaLabel: 'Preis bei FlexiSpot DE prüfen →',
      baseUrl: 'https://www.flexispot.de/hoehenverstellbare-schreibtische',
      currency: 'EUR',
    },
    {
      slug: 'interstuhl-de',
      name: 'Interstuhl DE',
      region: 'DE / EU',
      badge: 'Made in Germany · DIN EN 1335',
      ctaLabel: 'Bei Interstuhl DE ansehen →',
      baseUrl: 'https://www.interstuhl.com/de-de/produkte',
      currency: 'EUR',
    },
    {
      slug: 'secretlab-eu',
      name: 'Secretlab EU',
      region: 'EU',
      badge: 'EU-Lager · TITAN Evo & MAGNUS',
      ctaLabel: 'Bei Secretlab EU prüfen →',
      baseUrl: 'https://secretlab.eu/collections/gaming-chairs',
      currency: 'EUR',
    },
  ],
  fr: [
    {
      slug: 'flexispot-fr',
      name: 'FlexiSpot FR',
      region: 'FR / BE / EU',
      badge: '230V Europe · Garantie 15 ans',
      ctaLabel: 'Voir le prix sur FlexiSpot FR →',
      baseUrl: 'https://www.flexispot.fr/bureau-assis-debout',
      currency: 'EUR',
    },
    {
      slug: 'secretlab-eu',
      name: 'Secretlab EU',
      region: 'FR / EU',
      badge: 'Livraison UE · TITAN Evo & MAGNUS',
      ctaLabel: 'Voir sur Secretlab EU →',
      baseUrl: 'https://secretlab.eu/collections/gaming-chairs',
      currency: 'EUR',
    },
    {
      slug: 'interstuhl-fr',
      name: 'Interstuhl France',
      region: 'FR / EU',
      badge: 'Norme EN 1335 · Garantie 10 ans',
      ctaLabel: 'Découvrir Interstuhl FR →',
      baseUrl: 'https://www.interstuhl.com/fr-fr/produits',
      currency: 'EUR',
    },
  ],
  ja: [
    {
      slug: 'flexispot-jp',
      name: 'FlexiSpot Japan',
      region: 'JP',
      badge: '日本正規100V・最長15年保証',
      ctaLabel: 'FlexiSpot公式で価格を見る →',
      baseUrl: 'https://www.flexispot.jp/standing-desk',
      currency: 'JPY',
    },
    {
      slug: 'okamura-jp',
      name: 'Okamura (オカムラ公式)',
      region: 'JP',
      badge: '国内設計・コンテッサ＆シルフィー',
      ctaLabel: 'オカムラ製品仕様を見る →',
      baseUrl: 'https://www.okamura.co.jp/product/office/',
      currency: 'JPY',
    },
    {
      slug: 'kagg-jp',
      name: 'Kagg.jp (オフィス家具正規)',
      region: 'JP',
      badge: 'Herman Miller / Steelcase / Okamura国内正規',
      ctaLabel: 'Kagg.jpで国内正規価格を見る →',
      baseUrl: 'https://www.kagg.jp/office-chairs/',
      currency: 'JPY',
    },
  ],
};

export interface ThemeStrings {
  light: string;
  noir: string;
  toggleAria: string;
  menuLabel: string;
  menuAria: string;
}

export interface StudioStrings {
  depthLabel: string;
  sizeLabel: string;
  deskWord: string;
  chairWord: string;
  arcWord: string;
  standPrefix: string;
  eyePrefix: string;
  displayWord: string;
  clearsBifmaTpl: string;
  needsTallFrameTpl: string;
  aeronFitPrefix: string;
  secretlabFitPrefix: string;
  svgFloorDatum: string;
  svgFixed: string;
  svgSeat: string;
  svgSitDesk: string;
  svgTopBezel: string;
  svgStandDesk: string;
  svgStdMaxTpl: string;
  seatedLabel: string;
  standingLabel: string;
  clearsLowStopTpl: string;
  aboveLowStopTpl: string;
  clearsCeilingTpl: string;
  belowCeilingTpl: string;
  seatMinAboveTpl: string;
  seatMaxBelowTpl: string;
  seatClearsTpl: string;
  panDepthDeepTpl: string;
  panDepthShortTpl: string;
  travelLabel: string;
  topLabel: string;
  seatLabel: string;
  depthShortLabel: string;
  fixedSuffix: string;
  stageSuffix: string;
  yrWarrantyTpl: string;
  sortLabel: string;
  sortFlagship: string;
  sortLowestPrice: string;
  sortHighestLoad: string;
  exactFitLabel: string;
  workableLabel: string;
  mismatchLabel: string;
  toastPngSavedTpl: string;
  toastSocialSavedTpl: string;
  toastSvgSaved: string;
  toastCopyFailed: string;
  noMatches: string;
  footrestNeededTpl: string;
  loadExceededTpl: string;
  sku2dMismatchTpl: string;
  undersizedWord: string;
  oversizedWord: string;
  effectiveTopTpl: string;
  top3Kicker: string;
  top3Title: string;
  top3ChairTag: string;
  top3DeskTag: string;
  top3FixTag: string;
  top3ValueTag: string;
  top3FixTitle: string;
  top3FixSubTpl: string;
  top3FixBadge: string;
  top3FixCta: string;
  top3CheckPrice: string;
  bpHeaderTitle: string;
  bpStandardsTag: string;
  bpFitLabel: string;
  bpProfileTitleTpl: string;
  bpFootwear: string;
  bpWeight: string;
  bpProp: string;
  bpDisplay: string;
  bpTop: string;
  bpSeatHeight: string;
  bpSeatDepth: string;
  bpSeatedDesk: string;
  bpStandingDesk: string;
  bpTopBezel: string;
  bpViewDist: string;
  bpFixedDeltaTpl: string;
  bpDeltaHighNote: string;
  bpDeltaLowNote: string;
  bpDeltaOkNote: string;
  bpTopChairs: string;
  bpTopDesks: string;
  bpElevationTag: string;
  bpFooter: string;
  embedAttrLead: string;
  embedAttrLink: string;
  stipendKicker: string;
  stipendTitle: string;
  stipendProfileHeading: string;
  stipendTargetsHeading: string;
  stipendHardwareHeading: string;
  stipendRiskHeading: string;
  stipendStandardsNote: string;
}

export interface LocalizedComparison {
  title: string;
  verdict: string;
}

export interface LocaleBundle {
  lang: LangCode;
  ogLocale: string;
  htmlLang: string;
  currencySymbol: string;
  currencyCode: 'USD' | 'EUR' | 'JPY';
  brandSubtitle: string;
  folioPlate: string;
  folioMeta: string;
  eyebrow: string;
  heroTitlePre: string;
  heroTitleEm: string;
  heroTitlePost: string;
  heroSub: string;
  presetsLabel: string;
  presetLabels: Record<string, string>;
  theme: ThemeStrings;
  studio: StudioStrings;
  controls: {
    heightLabel: string;
    weightLabel: string;
    footwearLabel: string;
    proportionLabel: string;
    monitorLabel: string;
    fixedDeskLabel: string;
    desktopThicknessLabel: string;
    unitToggle: string;
    shoes: Record<'0' | '2.5' | '3.5', string>;
    proportions: Record<'balanced' | 'long-legs' | 'long-torso', string>;
    thicknesses: Record<'0' | '2.5' | '3.8', string>;
  };
  metrics: {
    seatHeight: string;
    seatDepth: string;
    seatedDesk: string;
    standingDesk: string;
    monitorTopSit: string;
    monitorTopStand: string;
    viewingDistance: string;
    aeronSize: string;
    secretlabSize: string;
    fixedDeskDelta: string;
    footrestWarning: string;
    footrestClear: string;
  };
  statusBadges: {
    exact: string;
    marginal: string;
    mismatch: string;
    bifmaPass: string;
    bifmaFail: string;
  };
  actions: {
    copySpec: string;
    copied: string;
    exportSvg: string;
    socialCard45: string;
    stipendPdf: string;
    embedWidget: string;
    shareSetup: string;
    inspectModel: string;
    compareModels: string;
    openInStudio: string;
  };
  sections: {
    stageCaption: string;
    matchedChairs: string;
    matchedDesks: string;
    walkAwayTitle: string;
    dealerHeading: string;
    dealerDisclaimer: string;
    regionalNotice: string;
  };
  nav: { label: string; href: string }[];
  footerLinks: { label: string; href: string }[];
  footerIndexHeading: string;
  footerFreeDisclosureLabel: string;
  footerContactLabel: string;
  footerBenchmarksLabel: string;
  footerRefundLabel: string;
  specVerifiedBadge: string;
  medicalDisclaimerShort: string;
  colophonCopy: string;
  pageTitle: string;
  pageDesc: string;
}

export const LOCALES: Record<LangCode, LocaleBundle> = {
  en: {
    lang: 'en',
    ogLocale: 'en_US',
    htmlLang: 'en',
    currencySymbol: '$',
    currencyCode: 'USD',
    brandSubtitle: 'Architectural Biomechanics & Fit Atlas',
    folioPlate: 'EDITION 2026 · 36 CALIBRATED CHAIRS & DESKS',
    folioMeta: 'BIFMA G1-2013 & ISO 9241-5 Workstation Geometry Ledger',
    eyebrow: '1:1 Anthropometric Studio',
    heroTitlePre: 'Workstation ',
    heroTitleEm: 'Biomechanics',
    heroTitlePost: ' & Hardware Fit Atlas',
    heroSub:
      'Calculate exact seated desk height, standing elbow elevation, seat depth, and monitor eye-line—then verify mechanical travel across 22 flagship chairs and 14 standing desks.',
    presetsLabel: 'Body Presets',
    presetLabels: {
      'petite-5-2': '5\'2" Petite (157 cm)',
      'compact-5-4': '5\'4" Aeron A/B (163 cm)',
      'jp-5-6': '5\'6" Barefoot (168 cm)',
      'median-5-9': '5\'9" Median (175 cm)',
      'tall-6-1': '6\'1" Long-Leg (185 cm)',
      'xl-6-4': '6\'4" Ultrawide (193 cm)',
    },
    theme: {
      light: 'Light',
      noir: 'Noir',
      toggleAria: 'Toggle Light Limestone and Matte Noir lighting',
      menuLabel: 'Menu',
      menuAria: 'Open navigation menu',
    },
    studio: {
      depthLabel: 'Depth',
      sizeLabel: 'Size',
      deskWord: 'Desk',
      chairWord: 'Chair',
      arcWord: 'arc',
      standPrefix: 'Stand',
      eyePrefix: 'Eye',
      displayWord: 'Display',
      clearsBifmaTpl: 'Clears {val} BIFMA frames',
      needsTallFrameTpl: 'Needs {val} tall frame',
      aeronFitPrefix: 'Size',
      secretlabFitPrefix: 'Size',
      svgFloorDatum: '0.0 FLOOR DATUM',
      svgFixed: 'FIXED',
      svgSeat: 'SEAT',
      svgSitDesk: 'SIT DESK',
      svgTopBezel: 'TOP BEZEL',
      svgStandDesk: 'STAND DESK',
      svgStdMaxTpl: '{val} STD DESK MAX',
      seatedLabel: 'Seated',
      standingLabel: 'Standing',
      clearsLowStopTpl: 'Seated {target} clears {min} low stop',
      aboveLowStopTpl: 'Desk min {min} is {delta} above seated elbow',
      clearsCeilingTpl: 'Standing {target} clears {max} ceiling',
      belowCeilingTpl: 'Desk max {max} stops {diff} below standing elbow',
      seatMinAboveTpl: 'Seat min {min} sits {delta} above target',
      seatMaxBelowTpl: 'Seat max {max} stops {diff} short of target',
      seatClearsTpl: 'Seat {target} clears {min}–{max}',
      panDepthDeepTpl: 'Pan depth +{diff} deep',
      panDepthShortTpl: 'Pan depth -{diff} short',
      travelLabel: 'Travel',
      topLabel: 'Top',
      seatLabel: 'Seat',
      depthShortLabel: 'Depth',
      fixedSuffix: 'fixed',
      stageSuffix: '-stage',
      yrWarrantyTpl: '{yr} yr warranty',
      sortLabel: 'Sort',
      sortFlagship: 'Flagship Fit',
      sortLowestPrice: 'Lowest Price',
      sortHighestLoad: 'Highest Load',
      exactFitLabel: 'Exact Fit',
      workableLabel: 'Workable',
      mismatchLabel: 'Mismatch',
      toastPngSavedTpl: 'Blueprint PNG saved ({val})',
      toastSocialSavedTpl: '4:5 Social Card saved ({val})',
      toastSvgSaved: '1:1 Elevation SVG saved',
      toastCopyFailed: 'Copy failed',
      noMatches: 'No hardware models match this filter.',
      footrestNeededTpl: 'Footrest needed: +{val}',
      loadExceededTpl: 'Weight {w} exceeds {max} kg load limit',
      sku2dMismatchTpl: '2D Height × Weight matrix recommends {series} Size {rec} ({h} / {w}) — Size {sku} seat width/depth is {dir}',
      undersizedWord: 'undersized',
      oversizedWord: 'oversized',
      effectiveTopTpl: '{min}–{max} ({top})',
      top3Kicker: 'Live Biomechanical Shortlist',
      top3Title: 'Top 3 Exact-Fit Picks for Your Geometry',
      top3ChairTag: '#1 Exact-Fit Chair',
      top3DeskTag: '#1 Exact-Fit Standing Desk',
      top3FixTag: '#3 Shrug-Tax Fix · Arm + Footrest',
      top3ValueTag: '#3 Best-Value Exact-Fit',
      top3FixTitle: 'Ergotron LX / HX Monitor Arm + Footrest',
      top3FixSubTpl: 'Fixed desk sits +{delta} above neutral elbows. Add a +{delta} footrest or switch to a 58 cm BIFMA desk, and clamp a Constant Force arm for exact {bezel} eye-line.',
      top3FixBadge: '10-Yr Constant Force · ISO 9241-5',
      top3FixCta: 'View Ergotron Arms →',
      top3CheckPrice: 'Check Live Price →',
      bpHeaderTitle: 'ERGOATLAS  ·  1:1 · WORKSTATION BIOMECHANICS BLUEPRINT',
      bpStandardsTag: 'BIFMA G1-2013 & ISO 9241-5',
      bpFitLabel: 'FIT',
      bpProfileTitleTpl: '{h} ({imp}) Ergonomic Specification',
      bpFootwear: 'FOOTWEAR',
      bpWeight: 'WEIGHT',
      bpProp: 'PROPORTION',
      bpDisplay: 'DISPLAY',
      bpTop: 'TOP',
      bpSeatHeight: 'SEAT PAN HEIGHT',
      bpSeatDepth: 'TARGET SEAT DEPTH',
      bpSeatedDesk: 'SEATED DESK HEIGHT',
      bpStandingDesk: 'STANDING DESK HEIGHT',
      bpTopBezel: 'TOP BEZEL (SEATED)',
      bpViewDist: 'VIEWING DISTANCE',
      bpFixedDeltaTpl: 'FIXED {desk} DESK DELTA: {delta}',
      bpDeltaHighNote: 'TOO HIGH — FOOTREST OR 58 CM BIFMA DESK ADVISED',
      bpDeltaLowNote: 'TOO LOW — RAISE DESK OR USE STANDING FRAME',
      bpDeltaOkNote: 'WITHIN NEUTRAL SHOULDER MARGIN',
      bpTopChairs: 'TOP MECHANICALLY VERIFIED CHAIRS',
      bpTopDesks: 'TOP MECHANICALLY VERIFIED STANDING DESKS',
      bpElevationTag: '1:1 SEATED ELEVATION · SHRUG-TAX OVERLAY',
      bpFooter: 'ergoatlas.com  ·  36-Model Architectural Biomechanics & Fit Atlas',
      embedAttrLead: '1:1 BIFMA G1-2013 Studio · Full 36-Model Atlas at',
      embedAttrLink: 'ergoatlas.com ↗',
      stipendKicker: 'WFH ERGONOMIC STIPEND SPECIFICATION · ANSI/BIFMA G1-2013 & ISO 9241-5',
      stipendTitle: 'Workstation Anthropometric Calibration & Hardware Justification',
      stipendProfileHeading: '1. Employee Anthropometric Profile',
      stipendTargetsHeading: '2. Calibrated Workstation Target Dimensions',
      stipendHardwareHeading: '3. Mechanically Verified Commercial Hardware',
      stipendRiskHeading: '4. Fixed-Desk Clearance Assessment',
      stipendStandardsNote: 'Methodology: ANSI/BIFMA G1-2013, ISO 9241-5:2024, DIN EN 1335, and ANSUR II anthropometric distributions. Generated locally via ergoatlas.com.',
    },
    controls: {
      heightLabel: 'Standing Height',
      weightLabel: 'Body Weight',
      footwearLabel: 'Footwear Heel',
      proportionLabel: 'Body Proportion',
      monitorLabel: 'Primary Display',
      fixedDeskLabel: 'Current Fixed Desk',
      desktopThicknessLabel: 'Desktop Thickness',
      unitToggle: 'cm / in',
      shoes: {
        '0': 'Barefoot (0 cm)',
        '2.5': 'Sneakers (+2.5 cm)',
        '3.5': 'Boots (+3.5 cm)',
      },
      proportions: {
        balanced: 'Balanced',
        'long-legs': 'Longer Legs',
        'long-torso': 'Longer Torso',
      },
      thicknesses: {
        '0': '0 mm Frame',
        '2.5': '25 mm / 1"',
        '3.8': '38 mm / 1.5"',
      },
    },
    metrics: {
      seatHeight: 'Seat Pan Height',
      seatDepth: 'Target Seat Depth',
      seatedDesk: 'Seated Desk Height',
      standingDesk: 'Standing Desk Height',
      monitorTopSit: 'Top Bezel (Seated)',
      monitorTopStand: 'Top Bezel (Standing)',
      viewingDistance: 'Viewing Distance',
      aeronSize: 'Aeron Size Match',
      secretlabSize: 'TITAN Evo Size',
      fixedDeskDelta: 'vs Fixed Desk',
      footrestWarning: 'Footrest or low-travel BIFMA desk required',
      footrestClear: 'Fixed desk sits within neutral shoulder margin',
    },
    statusBadges: {
      exact: 'Exact Fit',
      marginal: 'Marginal Fit',
      mismatch: 'Mismatch',
      bifmaPass: 'BIFMA G1 Pass',
      bifmaFail: 'Non-BIFMA Floor',
    },
    actions: {
      copySpec: 'Copy Spec Sheet',
      copied: 'Copied to Clipboard',
      exportSvg: 'Download 1:1 Elevation SVG',
      socialCard45: '4:5 Social Card',
      stipendPdf: 'WFH Stipend PDF',
      embedWidget: '<> Embed Studio',
      shareSetup: 'Share Link',
      inspectModel: 'Full Spec & Fit →',
      compareModels: 'Compare Head-to-Head →',
      openInStudio: 'Load in 1:1 Studio →',
    },
    sections: {
      stageCaption: 'FIG. I · 1:1 PROPORTIONAL WORKSTATION ELEVATION (BIFMA G1-2013 / ISO 9241-5)',
      matchedChairs: 'Mechanically Verified Chairs for Your Geometry',
      matchedDesks: 'Mechanically Verified Standing Desks for Your Geometry',
      walkAwayTitle: 'Who Should Skip / When to Walk Away',
      dealerHeading: 'Authorized Regional Retailers',
      dealerDisclaimer:
        'Disclosure: Outbound retailer links may earn an affiliate commission at zero extra cost to you. Mechanical fit scores are calculated purely from published millimeter travel specs.',
      regionalNotice: 'Showing US MSRP & authorized North American dealers.',
    },
    nav: [
      { label: '1:1 Studio', href: '/#studio' },
      { label: '36 Specs', href: '/gear/' },
      { label: 'Compare', href: '/compare/' },
      { label: 'By Height', href: '/height/' },
      { label: 'Benchmarks', href: '/benchmarks/' },
      { label: 'Dossiers', href: '/dossiers/' },
    ],
    footerLinks: [
      { label: '36 Hardware Specs', href: '/gear/' },
      { label: '18 Comparisons', href: '/compare/' },
      { label: 'Height Fit Profiles', href: '/height/' },
      { label: 'BIFMA Benchmarks', href: '/benchmarks/' },
      { label: 'Ergonomic Dossiers', href: '/dossiers/' },
      { label: 'About & Methodology', href: '/about/' },
      { label: 'Privacy', href: '/privacy/' },
      { label: 'Terms', href: '/terms/' },
    ],
    footerIndexHeading: 'ErgoAtlas Reference Index',
    footerFreeDisclosureLabel: 'Free & Disclosure',
    footerContactLabel: 'Contact',
    footerBenchmarksLabel: 'BIFMA Benchmarks',
    footerRefundLabel: 'Refund',
    specVerifiedBadge: 'Spec Sheets Verified: Dec 2026',
    medicalDisclaimerShort:
      'Ergonomic Engineering Reference — Not Medical Advice: Calculations follow ANSI/BIFMA G1-2013, ISO 9241-5:2024, and ANSUR II for furniture sizing and do not replace clinical diagnosis or physical therapy.',
    colophonCopy:
      'ErgoAtlas computes workstation geometry privately in your browser against BIFMA G1-2013 and ISO 9241-5 anthropometric tables.',
    pageTitle: 'ErgoAtlas — Workstation Biomechanics & 36 Chair/Desk Fit Atlas',
    pageDesc:
      '1:1 ergonomic desk & chair height calculator verified against 36 flagship chairs and standing desks (Aeron, Leap V2, Embody, FlexiSpot E7, Uplift V2).',
  },

  de: {
    lang: 'de',
    ogLocale: 'de_DE',
    htmlLang: 'de',
    currencySymbol: '€',
    currencyCode: 'EUR',
    brandSubtitle: 'Architektur-Biomechanik & Maß-Atlas',
    folioPlate: 'AUSGABE 2026 · 36 KALIBRIERTE STÜHLE & TISCHE',
    folioMeta: 'DIN EN 1335, BIFMA G1-2013 & ISO 9241-5 Arbeitsplatz-Geometrie',
    eyebrow: '1:1 Anthropometrie-Studio',
    heroTitlePre: 'Ergonomie-',
    heroTitleEm: 'Schreibtisch',
    heroTitlePost: ' & Bürostuhl Maß-Atlas',
    heroSub:
      'Berechnen Sie exakte Sitzhöhe, Sitztiefe, Sitz-/Steh-Tischhöhe und Monitor-Blicklinie nach ISO 9241-5 — direkt geprüft gegen 22 Bürostühle und 14 Stehschreibtische.',
    presetsLabel: 'Körper-Vorlagen',
    presetLabels: {
      'petite-5-2': '157 cm · Kompakt',
      'compact-5-4': '163 cm · Aeron A/B',
      'jp-5-6': '168 cm · Barfuß',
      'median-5-9': '175 cm · Durchschnitt',
      'tall-6-1': '185 cm · Lange Beine',
      'xl-6-4': '193 cm · Ultrawide XL',
    },
    theme: {
      light: 'Hell',
      noir: 'Noir',
      toggleAria: 'Zwischen hellem Kalkstein- und dunklem Noir-Design wechseln',
      menuLabel: 'Menü',
      menuAria: 'Navigationsmenü öffnen',
    },
    studio: {
      depthLabel: 'Tiefe',
      sizeLabel: 'Größe',
      deskWord: 'Tisch',
      chairWord: 'Stuhl',
      arcWord: 'Sehabstand',
      standPrefix: 'Stehen',
      eyePrefix: 'Auge',
      displayWord: 'Monitor',
      clearsBifmaTpl: 'Passt unter {val} BIFMA-Rahmen',
      needsTallFrameTpl: 'Benötigt {val} Hochhub-Rahmen',
      aeronFitPrefix: 'Größe',
      secretlabFitPrefix: 'Größe',
      svgFloorDatum: '0,0 BODEN-BEZUGSLINIE',
      svgFixed: 'FIXTISCH',
      svgSeat: 'SITZ',
      svgSitDesk: 'SITZ-TISCH',
      svgTopBezel: 'OBERKANTE',
      svgStandDesk: 'STEH-TISCH',
      svgStdMaxTpl: '{val} STD-TISCH MAX',
      seatedLabel: 'Sitzen',
      standingLabel: 'Stehen',
      clearsLowStopTpl: 'Sitzen {target} liegt über {min} Tiefhub',
      aboveLowStopTpl: 'Tisch-Min {min} liegt {delta} über Sitz-Ellbogen',
      clearsCeilingTpl: 'Stehen {target} bleibt unter {max} Maximalhub',
      belowCeilingTpl: 'Tisch-Max {max} bleibt {diff} unter Steh-Ellbogen',
      seatMinAboveTpl: 'Sitz-Min {min} liegt {delta} über Zielhöhe',
      seatMaxBelowTpl: 'Sitz-Max {max} liegt {diff} unter Zielhöhe',
      seatClearsTpl: 'Sitz {target} passt in {min}–{max}',
      panDepthDeepTpl: 'Sitztiefe +{diff} zu tief',
      panDepthShortTpl: 'Sitztiefe -{diff} zu kurz',
      travelLabel: 'Hub',
      topLabel: 'Platte',
      seatLabel: 'Sitz',
      depthShortLabel: 'Tiefe',
      fixedSuffix: 'fest',
      stageSuffix: '-stufig',
      yrWarrantyTpl: '{yr} J. Garantie',
      sortLabel: 'Sortierung',
      sortFlagship: 'Flaggschiff-Fit',
      sortLowestPrice: 'Günstigster Preis',
      sortHighestLoad: 'Höchste Traglast',
      exactFitLabel: 'Exakte Passform',
      workableLabel: 'Grenzbereich',
      mismatchLabel: 'Fehlpassung',
      toastPngSavedTpl: 'Bauplan PNG gespeichert ({val})',
      toastSocialSavedTpl: '4:5 Social-Karte gespeichert ({val})',
      toastSvgSaved: '1:1 Maßzeichnung SVG gespeichert',
      toastCopyFailed: 'Kopieren fehlgeschlagen',
      noMatches: 'Keine Modelle entsprechen diesem Filter.',
      footrestNeededTpl: 'Fußstütze nötig: +{val}',
      loadExceededTpl: 'Gewicht {w} überschreitet {max} kg Traglast',
      sku2dMismatchTpl: '2D-Größe×Gewicht-Matrix empfiehlt {series} Größe {rec} ({h} / {w}) — Größe {sku} ist {dir}',
      undersizedWord: 'zu schmal/kurz',
      oversizedWord: 'zu groß',
      effectiveTopTpl: '{min}–{max} ({top})',
      top3Kicker: 'Biomechanische Vorauswahl',
      top3Title: 'Top-3 Exakt-Passungen für Ihre Körpermaße',
      top3ChairTag: '#1 Exakt-Passung Bürostuhl',
      top3DeskTag: '#1 Exakt-Passung Stehschreibtisch',
      top3FixTag: '#3 Schulter-Fix · Monitorarm & Fußstütze',
      top3ValueTag: '#3 Preis-Leistungs-Passung',
      top3FixTitle: 'Ergotron LX / HX Monitorarm + Fußstütze',
      top3FixSubTpl: 'Ihr Fixtisch liegt +{delta} über neutraler Ellbogenhöhe. Nutzen Sie eine +{delta}-Fußstütze oder einen 58-cm-BIFMA-Tisch plus Monitorarm für {bezel} Blicklinie.',
      top3FixBadge: '10 J. Constant Force · ISO 9241-5',
      top3FixCta: 'Ergotron Arme prüfen →',
      top3CheckPrice: 'Live-Preis prüfen →',
      bpHeaderTitle: 'ERGOATLAS  ·  1:1 · ARBEITSPLATZ-BIOMECHANIK BAUPLAN',
      bpStandardsTag: 'DIN EN 1335 · ISO 9241-5 · BIFMA G1',
      bpFitLabel: 'PASSFORM',
      bpProfileTitleTpl: '{h} ({imp}) Ergonomie-Spezifikation',
      bpFootwear: 'SCHUHABSATZ',
      bpWeight: 'GEWICHT',
      bpProp: 'PROPORTION',
      bpDisplay: 'MONITOR',
      bpTop: 'PLATTE',
      bpSeatHeight: 'SITZHÖHE (ZIEL)',
      bpSeatDepth: 'SITZTIEFE (ZIEL)',
      bpSeatedDesk: 'TISCHHÖHE SITZEN',
      bpStandingDesk: 'TISCHHÖHE STEHEN',
      bpTopBezel: 'MONITOR-OBERKANTE',
      bpViewDist: 'SEHABSTAND',
      bpFixedDeltaTpl: 'FIXTISCH {desk} ABWEICHUNG: {delta}',
      bpDeltaHighNote: 'ZU HOCH — FUSSSTÜTZE ODER 58 CM BIFMA-TISCH EMPFOHLEN',
      bpDeltaLowNote: 'ZU TIEF — TISCH ERHÖHEN ODER STEHSCHREIBTISCH NUTZEN',
      bpDeltaOkNote: 'IM NEUTRALEN SCHULTERBEREICH',
      bpTopChairs: 'TOP MECHANISCH GEPRÜFTE BÜROSTÜHLE',
      bpTopDesks: 'TOP MECHANISCH GEPRÜFTE STEHSCHREIBTISCHE',
      bpElevationTag: '1:1 SEITENANSICHT · FIXTISCH-ABWEICHUNG',
      bpFooter: 'ergoatlas.com/de/  ·  36-Modelle Ergonomie- & Maß-Atlas',
      embedAttrLead: '1:1 BIFMA G1-2013 Studio · Alle 36 Modelle auf',
      embedAttrLink: 'ergoatlas.com ↗',
      stipendKicker: 'ARBEITSPLATZ-NACHWEIS · DIN EN 1335, ISO 9241-5 & BIFMA G1-2013',
      stipendTitle: 'Anthropometrische Arbeitsplatz-Kalibrierung & Hardware-Empfehlung',
      stipendProfileHeading: '1. Körpermaße & Rahmenbedingungen',
      stipendTargetsHeading: '2. Berechnete Soll-Maße (ISO 9241-5)',
      stipendHardwareHeading: '3. Mechanisch geprüfte Möbel-Empfehlungen',
      stipendRiskHeading: '4. Bewertung des vorhandenen Fixtisches',
      stipendStandardsNote: 'Grundlage: ANSI/BIFMA G1-2013, ISO 9241-5:2024, DIN EN 1335 und ANSUR II. Lokal berechnet über ergoatlas.com/de/.',
    },
    controls: {
      heightLabel: 'Körpergröße',
      weightLabel: 'Körpergewicht',
      footwearLabel: 'Schuhabsatz',
      proportionLabel: 'Proportion',
      monitorLabel: 'Hauptmonitor',
      fixedDeskLabel: 'Aktueller Tisch',
      desktopThicknessLabel: 'Plattenstärke',
      unitToggle: 'cm / Zoll',
      shoes: {
        '0': 'Barfuß (0 cm)',
        '2.5': 'Sneaker (+2,5 cm)',
        '3.5': 'Stiefel (+3,5 cm)',
      },
      proportions: {
        balanced: 'Ausgewogen',
        'long-legs': 'Längere Beine',
        'long-torso': 'Längerer Oberkörper',
      },
      thicknesses: {
        '0': '0 mm Gestell',
        '2.5': '25 mm Std',
        '3.8': '38 mm Massiv',
      },
    },
    metrics: {
      seatHeight: 'Sitzhöhe (Ziel)',
      seatDepth: 'Sitztiefe (Ziel)',
      seatedDesk: 'Tischhöhe (Sitzen)',
      standingDesk: 'Tischhöhe (Stehen)',
      monitorTopSit: 'Oberkante Monitor (Sitz)',
      monitorTopStand: 'Oberkante Monitor (Steh)',
      viewingDistance: 'Sehabstand',
      aeronSize: 'Aeron Größe',
      secretlabSize: 'TITAN Evo Größe',
      fixedDeskDelta: 'Abweichung Fixtisch',
      footrestWarning: 'Fußstütze oder BIFMA-Tiefhub-Tisch erforderlich',
      footrestClear: 'Fixtisch liegt im neutralen Schulterbereich',
    },
    statusBadges: {
      exact: 'Exakte Passform',
      marginal: 'Grenzbereich',
      mismatch: 'Fehlpassung',
      bifmaPass: 'BIFMA G1 Konform',
      bifmaFail: 'Hoher Mindest-Hub',
    },
    actions: {
      copySpec: 'Maßblatt kopieren',
      copied: 'Kopiert',
      exportSvg: '1:1 Maßzeichnung SVG',
      socialCard45: '4:5 Social-Karte',
      stipendPdf: 'Arbeitgeber-PDF',
      embedWidget: '<> Einbetten',
      shareSetup: 'Link teilen',
      inspectModel: 'Daten & Passform →',
      compareModels: 'Direktvergleich →',
      openInStudio: 'Im 1:1 Studio laden →',
    },
    sections: {
      stageCaption: 'ABB. I · 1:1 PROPORTIONALE ARBEITSPLATZ-ZEICHNUNG (ISO 9241-5 / DIN EN 1335)',
      matchedChairs: 'Mechanisch passende Bürostühle für Ihre Körpermaße',
      matchedDesks: 'Mechanisch passende Stehschreibtische (230V EU)',
      walkAwayTitle: 'Wann Sie dieses Modell meiden sollten',
      dealerHeading: 'Autorisierte DACH & EU Händler (230V)',
      dealerDisclaimer:
        'Hinweis: Ausgehende Händler-Links können eine Affiliate-Provision enthalten (ohne Mehrkosten für Sie). Alle Passform-Werte basieren ausschließlich auf Hersteller-Millimeterdaten.',
      regionalNotice: 'EUR-Richtpreise inkl. MwSt. & DACH/EU-Händler (Interstuhl, FlexiSpot DE, Secretlab EU).',
    },
    nav: [
      { label: '1:1 Studio', href: '/de/#studio' },
      { label: '36 Modelle', href: '/de/geraete/' },
      { label: 'Vergleiche', href: '/compare/' },
      { label: 'Nach Größe', href: '/height/' },
      { label: 'Benchmarks', href: '/benchmarks/' },
      { label: 'Dossiers', href: '/dossiers/' },
    ],
    footerLinks: [
      { label: 'Startseite (DE)', href: '/de/' },
      { label: '36 Hardware-Profile', href: '/de/geraete/' },
      { label: '18 Direktvergleiche', href: '/compare/' },
      { label: 'Tischhöhe nach Größe', href: '/height/' },
      { label: 'BIFMA Benchmarks', href: '/benchmarks/' },
      { label: 'Dossiers', href: '/dossiers/' },
      { label: 'Über ErgoAtlas', href: '/about/' },
      { label: 'Datenschutz', href: '/privacy/' },
      { label: 'Nutzungsbedingungen', href: '/terms/' },
    ],
    footerIndexHeading: 'ErgoAtlas DE Verzeichnis',
    footerFreeDisclosureLabel: 'Kostenlos & Offenlegung',
    footerContactLabel: 'Kontakt',
    footerBenchmarksLabel: 'BIFMA Benchmarks',
    footerRefundLabel: 'Widerruf',
    specVerifiedBadge: 'Datenblätter geprüft: Dez. 2026',
    medicalDisclaimerShort:
      'Ergonomie-Ingenieurreferenz — Keine medizinische Beratung: Alle Werte basieren auf DIN EN 1335, ISO 9241-5:2024 und BIFMA G1-2013 für die Möbeldimensionierung und ersetzen keine ärztliche oder physiotherapeutische Diagnose.',
    colophonCopy:
      'ErgoAtlas berechnet Arbeitsplatz-Geometrie lokal im Browser nach ISO 9241-5, DIN EN 1335 und BIFMA G1-2013.',
    pageTitle: 'ErgoAtlas DE — Schreibtischhöhe & Bürostuhl Ergonomie-Rechner',
    pageDesc:
      'Exakte Sitz- & Stehschreibtisch-Höhe nach Körpergröße (ISO 9241-5) — verglichen mit Interstuhl EVERYis1, FlexiSpot E7, Aeron & Leap V2.',
  },

  fr: {
    lang: 'fr',
    ogLocale: 'fr_FR',
    htmlLang: 'fr',
    currencySymbol: '€',
    currencyCode: 'EUR',
    brandSubtitle: 'Atlas Biomécanique & Mobilier Ergonomique',
    folioPlate: 'ÉDITION 2026 · 36 SIÈGES & BUREAUX CALIBRÉS',
    folioMeta: 'Géométrie de poste ISO 9241-5, EN 1335 & BIFMA G1-2013',
    eyebrow: 'Studio Anthropométrique 1:1',
    heroTitlePre: 'Hauteur de ',
    heroTitleEm: 'Bureau',
    heroTitlePost: ' & Atlas Fauteuils Ergonomiques',
    heroSub:
      'Calculez votre hauteur d\'assise, profondeur de siège, hauteur assis-debout et ligne de regard écran — puis vérifiez la compatibilité mécanique sur 36 modèles phares.',
    presetsLabel: 'Profils Rapides',
    presetLabels: {
      'petite-5-2': '157 cm · Petit gabarit',
      'compact-5-4': '163 cm · Limite Aeron A/B',
      'jp-5-6': '168 cm · Pieds nus',
      'median-5-9': '175 cm · Médian',
      'tall-6-1': '185 cm · Jambes longues',
      'xl-6-4': '193 cm · Écran 49" XL',
    },
    theme: {
      light: 'Clair',
      noir: 'Noir',
      toggleAria: 'Basculer entre le thème Clair et Noir mat',
      menuLabel: 'Menu',
      menuAria: 'Ouvrir le menu de navigation',
    },
    studio: {
      depthLabel: 'Profondeur',
      sizeLabel: 'Taille',
      deskWord: 'Bureau',
      chairWord: 'Siège',
      arcWord: 'distance',
      standPrefix: 'Debout',
      eyePrefix: 'Œil',
      displayWord: 'Écran',
      clearsBifmaTpl: 'Sous le plafond BIFMA {val}',
      needsTallFrameTpl: 'Châssis haut {val} requis',
      aeronFitPrefix: 'Taille',
      secretlabFitPrefix: 'Taille',
      svgFloorDatum: '0,0 RÉFÉRENCE SOL',
      svgFixed: 'FIXE',
      svgSeat: 'ASSISE',
      svgSitDesk: 'BUREAU ASSIS',
      svgTopBezel: 'HAUT ÉCRAN',
      svgStandDesk: 'BUREAU DEBOUT',
      svgStdMaxTpl: '{val} MAX STANDARD',
      seatedLabel: 'Assis',
      standingLabel: 'Debout',
      clearsLowStopTpl: 'Assis {target} passe le plancher {min}',
      aboveLowStopTpl: 'Bureau min {min} dépasse le coude assis de {delta}',
      clearsCeilingTpl: 'Debout {target} sous le plafond {max}',
      belowCeilingTpl: 'Bureau max {max} manque {diff} debout',
      seatMinAboveTpl: 'Assise min {min} dépasse la cible de {delta}',
      seatMaxBelowTpl: 'Assise max {max} manque {diff} sur la cible',
      seatClearsTpl: 'Assise {target} dans la plage {min}–{max}',
      panDepthDeepTpl: 'Profondeur +{diff} trop longue',
      panDepthShortTpl: 'Profondeur -{diff} trop courte',
      travelLabel: 'Course',
      topLabel: 'Plateau',
      seatLabel: 'Assise',
      depthShortLabel: 'Prof.',
      fixedSuffix: 'fixe',
      stageSuffix: ' segments',
      yrWarrantyTpl: 'Garantie {yr} ans',
      sortLabel: 'Tri',
      sortFlagship: 'Références',
      sortLowestPrice: 'Prix croissant',
      sortHighestLoad: 'Charge max',
      exactFitLabel: 'Accord Exact',
      workableLabel: 'Ajustable',
      mismatchLabel: 'Inadapté',
      toastPngSavedTpl: 'Plan PNG enregistré ({val})',
      toastSocialSavedTpl: 'Carte 4:5 enregistrée ({val})',
      toastSvgSaved: 'Plan 1:1 SVG enregistré',
      toastCopyFailed: 'Échec de la copie',
      noMatches: 'Aucun modèle ne correspond à ce filtre.',
      footrestNeededTpl: 'Repose-pieds requis : +{val}',
      loadExceededTpl: 'Poids {w} dépasse la charge max {max} kg',
      sku2dMismatchTpl: 'Matrice 2D Taille × Poids : {series} Taille {rec} recommandée ({h} / {w}) — Taille {sku} {dir}',
      undersizedWord: 'trop étroite/courte',
      oversizedWord: 'surdimensionnée',
      effectiveTopTpl: '{min}–{max} ({top})',
      top3Kicker: 'Présélection Biomécanique en Direct',
      top3Title: 'Top 3 des Choix Exactement Adaptés',
      top3ChairTag: '#1 Fauteuil Accord Exact',
      top3DeskTag: '#1 Bureau Assis-Debout Exact',
      top3FixTag: '#3 Correctif Épaules · Bras + Repose-pieds',
      top3ValueTag: '#3 Meilleur Rapport Qualité-Prix',
      top3FixTitle: 'Bras Moniteur Ergotron LX / HX + Repose-pieds',
      top3FixSubTpl: 'Votre bureau fixe dépasse vos coudes de +{delta}. Ajoutez un repose-pieds +{delta} ou un bureau BIFMA 58 cm, et un bras Constant Force pour aligner l\'écran à {bezel}.',
      top3FixBadge: 'Garantie 10 ans · ISO 9241-5',
      top3FixCta: 'Voir les bras Ergotron →',
      top3CheckPrice: 'Voir le prix →',
      bpHeaderTitle: 'ERGOATLAS  ·  1:1 · PLAN BIOMÉCANIQUE DE POSTE',
      bpStandardsTag: 'ISO 9241-5 · EN 1335 · BIFMA G1',
      bpFitLabel: 'SCORE',
      bpProfileTitleTpl: 'Spécification Ergonomique {h} ({imp})',
      bpFootwear: 'SEMELLE',
      bpWeight: 'POIDS',
      bpProp: 'MORPHOLOGIE',
      bpDisplay: 'ÉCRAN',
      bpTop: 'PLATEAU',
      bpSeatHeight: 'HAUTEUR D\'ASSISE',
      bpSeatDepth: 'PROFONDEUR ASSISE',
      bpSeatedDesk: 'BUREAU ASSIS',
      bpStandingDesk: 'BUREAU DEBOUT',
      bpTopBezel: 'HAUT ÉCRAN (ASSIS)',
      bpViewDist: 'DISTANCE ŒIL-ÉCRAN',
      bpFixedDeltaTpl: 'ÉCART BUREAU FIXE {desk} : {delta}',
      bpDeltaHighNote: 'TROP HAUT — REPOSE-PIEDS OU BUREAU BIFMA 58 CM RECOMMANDÉ',
      bpDeltaLowNote: 'TROP BAS — REHAUSSER LE BUREAU OU CADRE ASSIS-DEBOUT',
      bpDeltaOkNote: 'DANS LA MARGE NEUTRE DES ÉPAULES',
      bpTopChairs: 'MEILLEURS FAUTEUILS VÉRIFIÉS MÉCANIQUEMENT',
      bpTopDesks: 'MEILLEURS BUREAUX ASSIS-DEBOUT VÉRIFIÉS',
      bpElevationTag: 'ÉLÉVATION ASSISE 1:1 · ÉCART BUREAU FIXE',
      bpFooter: 'ergoatlas.com/fr/  ·  Atlas Biomécanique 36 Modèles',
      embedAttrLead: 'Studio 1:1 BIFMA G1-2013 · Atlas complet 36 modèles sur',
      embedAttrLink: 'ergoatlas.com ↗',
      stipendKicker: 'JUSTIFICATIF TÉLÉTRAVAIL · ISO 9241-5, EN 1335 & BIFMA G1-2013',
      stipendTitle: 'Calibration Anthropométrique du Poste & Recommandation Matériel',
      stipendProfileHeading: '1. Profil Anthropométrique de l\'Utilisateur',
      stipendTargetsHeading: '2. Cotes Cibles du Poste de Travail',
      stipendHardwareHeading: '3. Mobilier Professionnel Vérifié Mécaniquement',
      stipendRiskHeading: '4. Diagnostic du Bureau Fixe Actuel',
      stipendStandardsNote: 'Normes : ANSI/BIFMA G1-2013, ISO 9241-5:2024, EN 1335 et ANSUR II. Généré localement sur ergoatlas.com/fr/.',
    },
    controls: {
      heightLabel: 'Votre taille',
      weightLabel: 'Poids corporel',
      footwearLabel: 'Semelle / Chaussures',
      proportionLabel: 'Morphologie',
      monitorLabel: 'Écran principal',
      fixedDeskLabel: 'Bureau fixe actuel',
      desktopThicknessLabel: 'Épaisseur plateau',
      unitToggle: 'cm / po',
      shoes: {
        '0': 'Pieds nus (0 cm)',
        '2.5': 'Baskets (+2,5 cm)',
        '3.5': 'Bottes (+3,5 cm)',
      },
      proportions: {
        balanced: 'Équilibrée',
        'long-legs': 'Jambes longues',
        'long-torso': 'Buste long',
      },
      thicknesses: {
        '0': '0 mm Cadre',
        '2.5': '25 mm Std',
        '3.8': '38 mm Épais',
      },
    },
    metrics: {
      seatHeight: 'Hauteur d\'assise',
      seatDepth: 'Profondeur d\'assise',
      seatedDesk: 'Bureau (Assis)',
      standingDesk: 'Bureau (Debout)',
      monitorTopSit: 'Haut écran (Assis)',
      monitorTopStand: 'Haut écran (Debout)',
      viewingDistance: 'Distance œil-écran',
      aeronSize: 'Taille Aeron',
      secretlabSize: 'Taille TITAN Evo',
      fixedDeskDelta: 'Écart bureau fixe',
      footrestWarning: 'Repose-pieds ou bureau BIFMA bas indispensable',
      footrestClear: 'Bureau fixe dans la tolérance neutre',
    },
    statusBadges: {
      exact: 'Accord Exact',
      marginal: 'Ajustement Limite',
      mismatch: 'Inadapté',
      bifmaPass: 'Conforme BIFMA G1',
      bifmaFail: 'Plancher Haut',
    },
    actions: {
      copySpec: 'Copier la fiche',
      copied: 'Copié',
      exportSvg: 'Télécharger Plan 1:1 SVG',
      socialCard45: 'Carte 4:5 Social',
      stipendPdf: 'PDF Télétravail',
      embedWidget: '<> Intégrer',
      shareSetup: 'Partager le lien',
      inspectModel: 'Fiche & Mesures →',
      compareModels: 'Comparatif →',
      openInStudio: 'Ouvrir dans le Studio →',
    },
    sections: {
      stageCaption: 'FIG. I · ÉLÉVATION PROPORTIONNELLE 1:1 DU POSTE (ISO 9241-5 / BIFMA G1)',
      matchedChairs: 'Fauteuils ergonomiques compatibles avec votre morphologie',
      matchedDesks: 'Bureaux assis-debout compatibles (Europe 230V)',
      walkAwayTitle: 'Quand passer votre chemin',
      dealerHeading: 'Revendeurs Officiels France & UE (230V)',
      dealerDisclaimer:
        'Transparence : les liens vers les boutiques partenaires peuvent générer une commission sans surcoût pour vous. Les scores mécaniques reposent uniquement sur les cotes constructeur.',
      regionalNotice: 'Tarifs indicatifs EUR TTC & distribution France / UE (FlexiSpot FR, Secretlab EU, Interstuhl).',
    },
    nav: [
      { label: 'Studio 1:1', href: '/fr/#studio' },
      { label: '36 Modèles', href: '/fr/equipements/' },
      { label: 'Comparatifs', href: '/compare/' },
      { label: 'Par Taille', href: '/height/' },
      { label: 'Repères', href: '/benchmarks/' },
      { label: 'Dossiers', href: '/dossiers/' },
    ],
    footerLinks: [
      { label: 'Accueil (FR)', href: '/fr/' },
      { label: '36 Fiches Matériel', href: '/fr/equipements/' },
      { label: '18 Comparatifs', href: '/compare/' },
      { label: 'Hauteur par Taille', href: '/height/' },
      { label: 'Repères BIFMA', href: '/benchmarks/' },
      { label: 'Dossiers', href: '/dossiers/' },
      { label: 'À propos', href: '/about/' },
      { label: 'Confidentialité', href: '/privacy/' },
      { label: 'Conditions', href: '/terms/' },
    ],
    footerIndexHeading: 'Index ErgoAtlas FR',
    footerFreeDisclosureLabel: 'Gratuit & Transparence',
    footerContactLabel: 'Contact',
    footerBenchmarksLabel: 'Repères BIFMA',
    footerRefundLabel: 'Remboursement',
    specVerifiedBadge: 'Fiches vérifiées : Déc. 2026',
    medicalDisclaimerShort:
      'Référence d\'ingénierie ergonomique — Non médical : calculs issus des normes ISO 9241-5:2024, EN 1335 et BIFMA G1-2013 pour le dimensionnement du mobilier, ne remplaçant pas un avis médical ou kinésithérapeutique.',
    colophonCopy:
      'ErgoAtlas calcule votre ergonomie de poste localement dans le navigateur selon les normes ISO 9241-5 et BIFMA G1-2013.',
    pageTitle: 'ErgoAtlas FR — Calculateur Hauteur Bureau Assis-Debout & Fauteuil',
    pageDesc:
      'Calculez la hauteur idéale de bureau assis-debout et de chaise ergonomique (ISO 9241-5) — FlexiSpot E7, Herman Miller Aeron, Steelcase Leap V2.',
  },

  ja: {
    lang: 'ja',
    ogLocale: 'ja_JP',
    htmlLang: 'ja',
    currencySymbol: '¥',
    currencyCode: 'JPY',
    brandSubtitle: '人間工学ワークステーション適合アトラス',
    folioPlate: '2026年版 · 36機種 チェア＆昇降デスク実測データ',
    folioMeta: 'ISO 9241-5・JIS・BIFMA G1-2013 準拠バイオメカニクス計算',
    eyebrow: '1:1 人体寸法スタジオ',
    heroTitlePre: '身長別 ',
    heroTitleEm: 'デスク高さ',
    heroTitlePost: '・エルゴチェア適合アトラス',
    heroSub:
      '身長・履物・体格比・モニターサイズから理想の座面高・座面奥行・着座/立位デスク高・目線位置を1mm単位で算出し、オカムラ・アーロン・FlexiSpot全36機種の可動域と照合します。',
    presetsLabel: '体格プリセット',
    presetLabels: {
      'petite-5-2': '157 cm · 小柄・裸足',
      'compact-5-4': '163 cm · アーロンA/B境界',
      'jp-5-6': '168 cm · 日本人標準・裸足',
      'median-5-9': '175 cm · 標準 32型4K',
      'tall-6-1': '185 cm · 高身長・脚長',
      'xl-6-4': '193 cm · 49型ウルトラワイド',
    },
    theme: {
      light: 'ライト',
      noir: 'ノワール',
      toggleAria: 'ライトとノワールの表示テーマを切り替え',
      menuLabel: 'メニュー',
      menuAria: 'ナビゲーションメニューを開く',
    },
    studio: {
      depthLabel: '奥行',
      sizeLabel: 'サイズ',
      deskWord: 'デスク',
      chairWord: 'チェア',
      arcWord: '視距離',
      standPrefix: '立位',
      eyePrefix: '目線',
      displayWord: 'モニター',
      clearsBifmaTpl: 'BIFMA {val} 標準枠に適合',
      needsTallFrameTpl: '{val} 高身長フレーム推奨',
      aeronFitPrefix: 'サイズ',
      secretlabFitPrefix: 'サイズ',
      svgFloorDatum: '0.0 床面基準ライン',
      svgFixed: '固定デスク',
      svgSeat: '座面',
      svgSitDesk: '着座デスク',
      svgTopBezel: '画面上端',
      svgStandDesk: '立位デスク',
      svgStdMaxTpl: '{val} 標準上限',
      seatedLabel: '着座',
      standingLabel: '立位',
      clearsLowStopTpl: '着座 {target} が下限 {min} をクリア',
      aboveLowStopTpl: '下限 {min} が着座肘高より {delta} 高め',
      clearsCeilingTpl: '立位 {target} が上限 {max} 以内',
      belowCeilingTpl: '上限 {max} が立位肘高より {diff} 不足',
      seatMinAboveTpl: '最低座面 {min} が理想より {delta} 高め',
      seatMaxBelowTpl: '最高座面 {max} が理想より {diff} 不足',
      seatClearsTpl: '理想座面 {target} が {min}–{max} に適合',
      panDepthDeepTpl: '座面奥行 +{diff} 深め',
      panDepthShortTpl: '座面奥行 -{diff} 浅め',
      travelLabel: '昇降幅',
      topLabel: '天板奥行',
      seatLabel: '座面',
      depthShortLabel: '奥行',
      fixedSuffix: '固定',
      stageSuffix: '段階',
      yrWarrantyTpl: '{yr}年保証',
      sortLabel: '並び替え',
      sortFlagship: '標準・上位順',
      sortLowestPrice: '価格が安い順',
      sortHighestLoad: '耐荷重が高い順',
      exactFitLabel: '完全適合',
      workableLabel: '要調整',
      mismatchLabel: '可動域外',
      toastPngSavedTpl: '設計図PNGを保存しました（{val}）',
      toastSocialSavedTpl: '4:5 SNSカードを保存しました（{val}）',
      toastSvgSaved: '1:1 側面図SVGを保存しました',
      toastCopyFailed: 'コピーに失敗しました',
      noMatches: '条件に一致するモデルがありません。',
      footrestNeededTpl: 'フットレスト推奨: +{val}',
      loadExceededTpl: '体重（{w}）が耐荷重 {max} kg を超過',
      sku2dMismatchTpl: '身長×体重2D基準では{series} サイズ{rec}（{h} / {w}）を推奨 — サイズ{sku}は{dir}',
      undersizedWord: '小さすぎ',
      oversizedWord: '大きすぎ',
      effectiveTopTpl: '{min}–{max}（{top}）',
      top3Kicker: '体格ベース最適3選',
      top3Title: 'あなたの体格に完全適合するトップ3',
      top3ChairTag: '#1 完全適合オフィスチェア',
      top3DeskTag: '#1 完全適合電動昇降デスク',
      top3FixTag: '#3 肩負担対策 · モニターアーム＆足置き',
      top3ValueTag: '#3 コスパ最優秀適合モデル',
      top3FixTitle: 'Ergotron LX / HX モニターアーム＋フットレスト',
      top3FixSubTpl: '固定デスクが理想着座肘高より +{delta} 高い状態です。+{delta} のフットレスト追加または58 cm対応昇降デスクへの切替と、目線 {bezel} に合わせるモニターアーム導入を推奨します。',
      top3FixBadge: '10年保証 Constant Force · ISO 9241-5',
      top3FixCta: 'Ergotronアームを見る →',
      top3CheckPrice: '最新価格を見る →',
      bpHeaderTitle: 'ERGOATLAS  ·  1:1 · ワークステーション人間工学設計図',
      bpStandardsTag: 'ISO 9241-5 · JIS · BIFMA G1-2013',
      bpFitLabel: '適合度',
      bpProfileTitleTpl: '身長 {h}（{imp}）ワークステーション寸法仕様',
      bpFootwear: '履物',
      bpWeight: '体重',
      bpProp: '体格比',
      bpDisplay: 'モニター',
      bpTop: '天板厚',
      bpSeatHeight: '理想座面高',
      bpSeatDepth: '理想座面奥行',
      bpSeatedDesk: '着座デスク高',
      bpStandingDesk: '立位デスク高',
      bpTopBezel: '画面上端（着座）',
      bpViewDist: '推奨視距離',
      bpFixedDeltaTpl: '固定デスク {desk} との差：{delta}',
      bpDeltaHighNote: '高すぎ — フットレストまたは58cm対応BIFMA昇降デスク推奨',
      bpDeltaLowNote: '低すぎ — 電動昇降デスクまたは天板嵩上げ推奨',
      bpDeltaOkNote: '肩負担の少ない適正範囲内',
      bpTopChairs: '可動域が完全一致する上位オフィスチェア',
      bpTopDesks: '可動域が完全一致する上位電動昇降デスク',
      bpElevationTag: '1:1 着座側面図 · 固定デスク差オーバーレイ',
      bpFooter: 'ergoatlas.com/ja/  ·  全36機種 人体寸法＆家具適合アトラス',
      embedAttrLead: '1:1 BIFMA G1-2013 スタジオ · 全36機種一覧は',
      embedAttrLink: 'ergoatlas.com ↗',
      stipendKicker: '在宅勤務手当・備品申請用 人間工学仕様書 · ISO 9241-5 / BIFMA G1-2013',
      stipendTitle: 'ワークステーション人体寸法算出および適合家具の選定根拠',
      stipendProfileHeading: '1. 利用者体格プロフィール',
      stipendTargetsHeading: '2. 基準寸法（着座・立位・モニター目線）',
      stipendHardwareHeading: '3. 可動域検証済み 推奨オフィス家具',
      stipendRiskHeading: '4. 既存固定デスクとの適合診断',
      stipendStandardsNote: '算出根拠：ANSI/BIFMA G1-2013、ISO 9241-5:2024、ANSUR II人体寸法データ。ergoatlas.com/ja/ にてローカル生成。',
    },
    controls: {
      heightLabel: '身長',
      weightLabel: '体重',
      footwearLabel: '室内履き・靴底',
      proportionLabel: '体格バランス',
      monitorLabel: 'メインモニター',
      fixedDeskLabel: '現在の固定デスク高',
      desktopThicknessLabel: '天板の厚み',
      unitToggle: 'cm / inch',
      shoes: {
        '0': '裸足・靴下 (0 cm)',
        '2.5': 'スリッパ・靴 (+2.5 cm)',
        '3.5': '厚底・ブーツ (+3.5 cm)',
      },
      proportions: {
        balanced: '標準バランス',
        'long-legs': '脚長め',
        'long-torso': '座高高め',
      },
      thicknesses: {
        '0': '0 mm 脚のみ',
        '2.5': '25 mm 標準',
        '3.8': '38 mm 厚天板',
      },
    },
    metrics: {
      seatHeight: '理想座面高',
      seatDepth: '理想座面奥行',
      seatedDesk: '着座デスク高',
      standingDesk: '立位デスク高',
      monitorTopSit: '画面上端 (着座)',
      monitorTopStand: '画面上端 (立位)',
      viewingDistance: '推奨視距離',
      aeronSize: 'アーロン推奨サイズ',
      secretlabSize: 'TITAN Evoサイズ',
      fixedDeskDelta: '固定デスクとの差',
      footrestWarning: 'フットレストまたは58cm対応BIFMA昇降デスク推奨',
      footrestClear: '現在の固定デスク高は肩負担の少ない範囲です',
    },
    statusBadges: {
      exact: '完全適合',
      marginal: '要調整',
      mismatch: '可動域外',
      bifmaPass: 'BIFMA G1適合',
      bifmaFail: '下限高め',
    },
    actions: {
      copySpec: '寸法シートをコピー',
      copied: 'コピーしました',
      exportSvg: '1:1 側面図SVGを保存',
      socialCard45: '4:5 SNSカード',
      stipendPdf: '在宅手当用PDF',
      embedWidget: '<> 埋め込み',
      shareSetup: 'URLを共有',
      inspectModel: '詳細スペック・適合判定 →',
      compareModels: '2機種を比較 →',
      openInStudio: '1:1スタジオで検証 →',
    },
    sections: {
      stageCaption: '図 I · 1:1 ワークステーション側面寸法図 (ISO 9241-5 / BIFMA G1-2013)',
      matchedChairs: 'あなたの体格に可動域が一致するオフィスチェア',
      matchedDesks: 'あなたの体格に一致する電動昇降デスク (国内100V対応)',
      walkAwayTitle: 'このモデルを避けるべき条件（購入前チェック）',
      dealerHeading: '日本国内 正規取扱店 (100V・国内保証)',
      dealerDisclaimer:
        '開示事項：外部販売店リンクにはアフィリエイト提携が含まれる場合がありますが、追加費用は発生しません。適合スコアは各メーカー公表の可動域スペックのみで自動計算されます。',
      regionalNotice: '日本円目安価格・国内100V正規流通（FlexiSpot公式・オカムラ・Kagg.jp）を表示しています。',
    },
    nav: [
      { label: '1:1スタジオ', href: '/ja/#studio' },
      { label: '36機種一覧', href: '/ja/gear/' },
      { label: 'モデル比較', href: '/compare/' },
      { label: '身長別ガイド', href: '/height/' },
      { label: '基準データ', href: '/benchmarks/' },
      { label: '解説記事', href: '/dossiers/' },
    ],
    footerLinks: [
      { label: 'トップ (日本語)', href: '/ja/' },
      { label: '36機種スペック一覧', href: '/ja/gear/' },
      { label: '18組 徹底比較', href: '/compare/' },
      { label: '身長別デスク高さ', href: '/height/' },
      { label: 'BIFMA 基準データ', href: '/benchmarks/' },
      { label: 'エルゴノミクス解説', href: '/dossiers/' },
      { label: '計測基準について', href: '/about/' },
      { label: 'プライバシー', href: '/privacy/' },
      { label: '利用規約', href: '/terms/' },
    ],
    footerIndexHeading: 'ErgoAtlas 日本語インデックス',
    footerFreeDisclosureLabel: '無料・広告開示',
    footerContactLabel: 'お問い合わせ',
    footerBenchmarksLabel: 'BIFMA 基準データ',
    footerRefundLabel: '返金ポリシー',
    specVerifiedBadge: '公式仕様検証済：2026年12月',
    medicalDisclaimerShort:
      '人間工学設計リファレンス（医療助言ではありません）：本ツールの数値はANSI/BIFMA G1-2013・ISO 9241-5・ANSUR IIに基づく家具選定目安であり、医師や理学療法士による診断・治療を代替するものではありません。',
    colophonCopy:
      'ErgoAtlasはBIFMA G1-2013およびISO 9241-5の人体寸法基準に基づき、すべての計算をブラウザ内で完結させます。',
    pageTitle: 'ErgoAtlas JP — 身長別デスク高さ＆オフィスチェア適合シミュレーター',
    pageDesc:
      '身長・裸足/靴・体格から理想の昇降デスク高さ・座面高を算出。オカムラ コンテッサ/シルフィー、アーロン、FlexiSpot E7全36機種と即座に照合。',
  },
};

export const COMPARISON_LOCALIZATIONS: Record<'de' | 'fr' | 'ja', Record<string, LocalizedComparison>> = {
  de: {
    'interstuhl-every-is1-vs-steelcase-leap-v2': {
      title: 'Interstuhl EVERYis1 vs. Steelcase Leap V2',
      verdict:
        'EVERYis1 siegt im DACH-Raum mit 90 % der Leap-Kinematik für 546 € weniger; der Leap V2 überzeugt bei 181 kg Traglast und Feinjustierung der Lordose.',
    },
    'flexispot-e7-vs-e7-pro': {
      title: 'FlexiSpot E7 vs. E7 Pro: T- vs. C-Gestell',
      verdict:
        'E7 unter 168 cm dank 58,0 cm BIFMA-Tiefhub; E7 Pro ab 185 cm wegen 128,5 cm Maximalhöhe, 200 kg Traglast und integrierter Kabelwanne.',
    },
    'ikea-mittzon-vs-flexispot-e7': {
      title: 'IKEA MITTZON vs. FlexiSpot E7 im Vergleich',
      verdict:
        'Der FlexiSpot E7 schlägt MITTZON in jeder mechanischen Kennzahl: 3-stufiger 58-cm-Tiefhub, doppelte Traglast (161 kg), 15 J. Garantie und günstigerer EU-Preis.',
    },
    'aeron-vs-leap-v2': {
      title: 'Herman Miller Aeron vs. Steelcase Leap V2',
      verdict:
        'Der Leap V2 passt dank 7,6-cm-Sitztiefenverstellung sicherer von 152–198 cm; Aeron B gewinnt bei Netz-Belüftung im Sommer und straffer aufrechter Haltung.',
    },
    'aeron-size-b-vs-size-c': {
      title: 'Aeron Größe B vs. Größe C: Exakte Grenzen',
      verdict:
        'Ab 183 cm direkt zu Größe C (47,0 cm Sitztiefe) greifen; zwischen 163 und 180 cm bei Größe B bleiben, damit der vordere Rahmen die Kniekehlen freilässt.',
    },
    'flexispot-e7q-vs-secretlab-magnus-pro-xl': {
      title: 'FlexiSpot E7Q Odin vs. MAGNUS Pro XL',
      verdict:
        'Der 4-Bein-E7Q siegt klar bei Standstabilität, 300 kg Traglast, 15 Jahren Garantie und 60,5 cm Mindesthöhe zum identischen 999-€-Preis.',
    },
    'aeron-vs-embody': {
      title: 'Aeron vs. Embody: Maß- & Passform-Urteil',
      verdict:
        'Embody gewinnt bei dynamischer Bewegung und rahmenloser Sitztiefenverstellung; Aeron B überzeugt durch 8Z-Netzbelüftung und deutlich niedrigeren Preis.',
    },
    'secretlab-regular-vs-xl': {
      title: 'Secretlab TITAN Evo Regular vs. XL',
      verdict:
        'XL ab 186 cm oder über 95 kg wegen 180-kg-Heavy-Duty-Fußkreuz wählen; zwischen 172 und 185 cm bei Regular bleiben.',
    },
    'okamura-contessa-2-vs-aeron': {
      title: 'Okamura Contessa Seconda vs. Aeron B',
      verdict:
        'Contessa Seconda punktet mit Hebeln direkt in den Armlehnen und verstellbarer Sitztiefe; Aeron B bietet 40,6 cm Tiefposition und 8Z-Netzkühlung.',
    },
    'aeron-size-a-vs-size-b': {
      title: 'Aeron Größe A vs. Größe B für kompakte Nutzer',
      verdict:
        'Unter 163 cm Größe A (37,5 cm Sitzhöhe, 40,6 cm Tiefe) wählen; ab 165 cm auf Größe B wechseln.',
    },
  },
  fr: {
    'flexispot-e7-vs-e7-pro': {
      title: 'FlexiSpot E7 vs E7 Pro : Cadre T ou Cadre C',
      verdict:
        'Choisissez le E7 sous 168 cm pour son plancher BIFMA à 58,0 cm ; passez au E7 Pro dès 185 cm pour ses 128,5 cm de plafond, 200 kg et goulotte aimantée.',
    },
    'ikea-mittzon-vs-flexispot-e7': {
      title: 'IKEA MITTZON vs FlexiSpot E7 : Verdict Mécanique',
      verdict:
        'Le FlexiSpot E7 surclasse le MITTZON sur chaque cote : 3 segments à 58 cm, charge doublée (161 kg), garantie 15 ans et meilleur tarif UE.',
    },
    'aeron-vs-embody': {
      title: 'Aeron vs Embody : Cotes & Verdict Biomécanique',
      verdict:
        'L\'Embody l\'emporte sur la liberté de mouvement et la profondeur réglable sans cadre dur ; l\'Aeron B garde l\'avantage sur la fraîcheur estivale et le budget.',
    },
    'aeron-vs-leap-v2': {
      title: 'Herman Miller Aeron vs Steelcase Leap V2',
      verdict:
        'Le Leap V2 sécurise la morphologie de 152 à 198 cm grâce à sa translation d\'assise de 7,6 cm ; l\'Aeron B reste la référence maille pour pièces chaudes.',
    },
    'interstuhl-every-is1-vs-steelcase-leap-v2': {
      title: 'Interstuhl EVERYis1 vs Steelcase Leap V2',
      verdict:
        'L\'EVERYis1 domine en Europe en offrant 90 % de la cinématique du Leap pour 546 € de moins ; le Leap V2 s\'impose pour 181 kg et réglage lombaire poussé.',
    },
    'secretlab-regular-vs-xl': {
      title: 'Secretlab TITAN Evo Regular vs XL : Seuils',
      verdict:
        'Optez pour le XL dès 186 cm ou plus de 95 kg grâce au châssis 180 kg ; restez sur le Regular entre 172 et 185 cm.',
    },
    'aeron-size-b-vs-size-c': {
      title: 'Aeron Taille B vs Taille C : Seuil Exact',
      verdict:
        'Passez en Taille C dès 183 cm pour ses 47,0 cm de profondeur ; restez en Taille B de 163 à 180 cm afin de préserver l\'arrière du genou.',
    },
    'flexispot-e7q-vs-secretlab-magnus-pro-xl': {
      title: 'FlexiSpot E7Q Odin vs MAGNUS Pro XL',
      verdict:
        'Le E7Q 4 pieds l\'emporte net sur la rigidité debout, 300 kg de charge, 15 ans de garantie et plancher à 60,5 cm au même prix de 999 €.',
    },
    'okamura-contessa-2-vs-aeron': {
      title: 'Okamura Contessa Seconda vs Aeron B',
      verdict:
        'La Contessa Seconda séduit par ses palettes au bout des accoudoirs et son assise coulissante ; l\'Aeron B descend 1,4 cm plus bas avec maille 8Z.',
    },
    'aeron-size-a-vs-size-b': {
      title: 'Aeron Taille A vs Taille B : Petits Gabarits',
      verdict:
        'Choisissez la Taille A sous 163 cm (37,5 cm de hauteur min, 40,6 cm de profondeur) ; passez à la Taille B à partir de 165 cm.',
    },
  },
  ja: {
    'okamura-contessa-2-vs-aeron': {
      title: 'オカムラ コンテッサ セコンダ vs アーロン Size B',
      verdict:
        '国内サポート・肘先スマートオペレーション・座面奥行スライドならコンテッサ優位。下限40.6 cmの低座面と通気性メッシュならアーロンBが有力。',
    },
    'aeron-size-a-vs-size-b': {
      title: 'アーロンチェア Size A vs Size B：小柄・裸足の境界',
      verdict:
        '身長163 cm未満（特に裸足環境）は最低座面37.5 cm・奥行40.6 cmのSize Aが必須。165 cm以上からSize Bへ移行するのが安全です。',
    },
    'flexispot-e7-vs-e7-pro': {
      title: 'FlexiSpot E7 vs E7 Pro：T字脚とコの字脚の選び方',
      verdict:
        '168 cm未満や裸足着座なら下限58.0 cmのBIFMA準拠E7。185 cm以上・耐荷重200 kg・配線トレー重視なら上限128.5 cmのE7 Proが最適です。',
    },
    'flexispot-e7q-vs-secretlab-magnus-pro-xl': {
      title: 'FlexiSpot E7Q Odin（4本脚） vs MAGNUS Pro XL',
      verdict:
        '立位での揺れゼロ・耐荷重300 kg・15年保証・下限60.5 cmでE7Qが圧倒。1本ケーブル電源脚と磁気マットの配線美観のみMAGNUS Pro XLが優勢。',
    },
    'aeron-vs-embody': {
      title: 'アーロン vs エンボディ：座面奥行・姿勢自由度の結論',
      verdict:
        'あぐらや頻繁な姿勢変更・座面奥行調整には外枠のないエンボディが圧勝。夏場の通気性と前傾チルト・価格差ではアーロンBに軍配。',
    },
    'aeron-vs-leap-v2': {
      title: 'ハーマンミラー アーロン vs スチールケース Leap V2',
      verdict:
        '座面高39.4 cm・奥行スライド7.6 cmのLeap V2は152〜198 cmで失敗しにくい万能機。通気性メッシュと軽快なロッキングならアーロンB。',
    },
    'interstuhl-every-is1-vs-steelcase-leap-v2': {
      title: 'Interstuhl EVERYis1 vs Steelcase Leap V2',
      verdict:
        'ドイツ製DIN EN 1335準拠のコストパフォーマンスではEVERYis1、耐荷重181 kgと精密なランバー硬度調整ではLeap V2が優位。',
    },
    'ikea-mittzon-vs-flexispot-e7': {
      title: 'IKEA MITTZON vs FlexiSpot E7：下限高と耐荷重比較',
      verdict:
        '3段脚58.0 cm下限・耐荷重161 kg・15年保証のすべてでFlexiSpot E7が上回ります。MITTZONは店舗即日持ち帰りと80 cm天板が強み。',
    },
    'aeron-size-b-vs-size-c': {
      title: 'アーロンチェア Size B vs Size C：183 cm境界ライン',
      verdict:
        '183 cm以上または大柄な体格は座面奥行47.0 cmのSize C。163〜180 cmは膝裏の圧迫を避けるためSize Bが適正です。',
    },
    'secretlab-regular-vs-xl': {
      title: 'Secretlab TITAN Evo Regular vs XL：身長・耐荷重境界',
      verdict:
        '186 cm以上または95 kg超は耐荷重180 kgのXL。172〜185 cmの標準体格は座面が深すぎないRegularが適合します。',
    },
  },
};

export function localizeComparison(
  slug: string,
  lang: LangCode,
  fallbackTitle: string,
  fallbackVerdict: string
): LocalizedComparison {
  if (lang === 'en') return { title: fallbackTitle, verdict: fallbackVerdict };
  return COMPARISON_LOCALIZATIONS[lang]?.[slug] || { title: fallbackTitle, verdict: fallbackVerdict };
}

export function getLocale(lang?: string): LocaleBundle {
  if (lang === 'de' || lang === 'fr' || lang === 'ja') return LOCALES[lang];
  return LOCALES.en;
}
