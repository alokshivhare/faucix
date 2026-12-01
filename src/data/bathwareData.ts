export interface Product {
  id: string;
  slug: string;
  code: string;
  name: string;
  category: string;
  categorySlug: string;
  collection: string;
  collectionSlug: string;
  mrp: number;
  type?: string;
  capacity?: string;
  innerPackaging?: string;
  masterPackaging?: string;
  description: string;
  keyFeatures: string[];
  isFeatured?: boolean;
  image?: string;
  gallery?: string[];
  modelFamily?: string;
  specifications?: Record<string, string>;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  productCount: number;
  image: string;
  iconName: string;
  popularHighlight: string;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  bannerImage: string;
  highlightSpecs: string[];
}

export const BRAND_CONFIG = {
  name: "FAUCIX Bathware",
  legalName: "Faucix Bathware Pvt. Ltd.",
  tagline: "Premium flushing and sanitary solutions.",
  motto: "Designed for Performance. Crafted for Elegance.",
  website: "https://faucix.com/",
  email: "info@faucix.com",
  salesPhone: "+91 9630899231",
  salesPhoneClean: "919630899231",
  salesPhoneTel: "+919630899231",
  supportPhone: "+91 7566990637",
  supportPhoneClean: "917566990637",
  supportPhoneTel: "+917566990637",
  whatsappGreeting: "Hello FAUCIX Team, I am contacting you regarding bathware dealership and wholesale pricing.",
  privacyPolicyUrl: "/privacy-policy",
  officeAddress: {
    line1: "B-896, Behind Hotel Subh Mangal Grand",
    line2: "Anand Nagar",
    city: "Gwalior",
    state: "Madhya Pradesh",
    pincode: "474012",
    country: "India",
  },
  assets: {
    logo: "/assets/aistudio/Faucix1_b5f36a42.png",
    cataloguePdf: "https://drive.google.com/file/d/1hUSuK6tg1ZwWDkgmgrD8vAe-ml7DJ-6S/view",
    metroPoster: "/assets/catalogue_pages/page_03_metro_poster.png",
    goldenPoster: "/assets/catalogue_pages/page_05_golden_poster.png",
    cisternPoster: "/assets/catalogue_pages/page_11_sanitary_poster.png",
    pipesPoster: "/assets/catalogue_pages/page_09_pipes_poster.png",
    cisternProduct: "/assets/products/cistern_401_royal.png",
  },
  colors: {
    navy: "#0F172A", // refined deep slate-charcoal
    aqua: "#0D9488", // muted architectural teal accent
    cyan: "#F0FDFA", // ultra-light clean tint
    background: "#FFFFFF", // pure crisp white
    lightNeutral: "#FAFAFA", // soft warm-white / porcelain
    bodyText: "#1E293B", // crisp modern slate-charcoal
    mutedText: "#64748B", // neutral slate
    borders: "#E2E8F0", // clean razor-thin borders
  },
  businessModel: {
    type: "B2B Bathware & Sanitary Fittings Brand",
    sourcing: "OEM Sourcing Model with Strict Quality Audits",
    channel: "Dealer, Distributor, Wholesaler & Project Buyer Network",
  },
};

export const BRAND_VALUES = [
  {
    title: "Quality-Focused Products",
    description: "Engineered polymer formulations and leak-tested designs ensuring long-lasting performance in Indian water conditions.",
  },
  {
    title: "Practical Product Design",
    description: "Ergonomic grips, smooth water delivery, and standardized threading for effortless plumbing installation and maintenance.",
  },
  {
    title: "A Broad Product Portfolio",
    description: "Comprehensive catalogue spanning cisterns, seat covers, PTMT faucets, heat-resistant connection pipes, and installation hardware.",
  },
  {
    title: "Dealer-Focused Partnerships",
    description: "Structured carton packaging, transparent trade margins, and dependable inventory dispatch designed to support retailer growth.",
  },
  {
    title: "Distribution-Led Growth",
    description: "Dedicated territory support, fast turnaround times, and marketing collateral enabling distributor confidence.",
  },
  {
    title: "Responsive Business Support",
    description: "Direct access to regional sales heads and technical support for prompt order handling and billing assistance.",
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "cat-1",
    slug: "taps-and-faucets",
    name: "Taps and Faucets",
    shortDescription: "Precision bib taps, pillar cocks, sink taps, and swan neck faucets from Metro+, Golden+, and Smart BOPP series.",
    productCount: 27,
    image: "/assets/products/metro_tap_101.png",
    iconName: "Droplets",
    popularHighlight: "Metro+ (100), Golden+ (200) & Smart (300) Series",
  },
  {
    id: "cat-2",
    slug: "ptmt-taps-and-showers",
    name: "PTMT Taps and Showers",
    shortDescription: "Corrosion-free overhead showers, health faucets, and American jet sprays engineered for optimal flow.",
    productCount: 8,
    image: "/assets/products/shower_ptmt_501_502.png",
    iconName: "ShowerHead",
    popularHighlight: "PTMT Overhead Showers 4x4, 6x6 & Jet Sprays",
  },
  {
    id: "cat-3",
    slug: "flushing-cisterns",
    name: "Flushing Cisterns",
    shortDescription: "Heavy-duty side-handle, top-push, and dual-flush cisterns with integrated freshener and water-saving flush valves.",
    productCount: 6,
    image: "/assets/products/cistern_401_royal.png",
    iconName: "Sparkles",
    popularHighlight: "ROYAL, ROYAL GOLD, PREMIUM & CLASSIC",
  },
  {
    id: "cat-4",
    slug: "toilet-seat-covers",
    name: "Toilet Seat Covers",
    shortDescription: "Solid, stain-resistant commode seat covers designed for standard EWC and Anglo-Indian sanitary pans.",
    productCount: 2,
    image: "/assets/products/seat_cover_407_ewc.png",
    iconName: "ShieldCheck",
    popularHighlight: "EWC (407) & Anglo-Indian (408) Seat Covers",
  },
  {
    id: "cat-5",
    slug: "connection-pipes-and-waste-pipes",
    name: "Connection Pipes and Waste Pipes",
    shortDescription: "70°C heat-resistant braided connection pipes, suction waste pipes, and collapsible waste pipes.",
    productCount: 10,
    image: "/assets/products/connection_pipe_braided.png",
    iconName: "Workflow",
    popularHighlight: "6\" to 60\" 70°C Heat-Resistant Pipes",
  },
  {
    id: "cat-6",
    slug: "couplings-and-installation-hardware",
    name: "Couplings and Installation Hardware",
    shortDescription: "Stainless steel and mild steel fasteners, L&Key fasteners, and heavy-duty waste couplings.",
    productCount: 4,
    image: "/assets/products/accessory_510_waste_coupling.png",
    iconName: "Wrench",
    popularHighlight: "Waste Couplings & S.S./M.S. Fasteners",
  },
];

export const COLLECTIONS: Collection[] = [
  {
    id: "col-metro-plus",
    slug: "metro-plus",
    name: "Metro+ Collection",
    tagline: "Modern Design. Everyday Reliability.",
    description: "The flagship FAUCIX series engineered for robust daily operation, smooth water dispensation, and leak-proof performance across bib taps, sink taps, and pillar cocks.",
    bannerImage: "/assets/catalogue_pages/page_03_metro_poster.png",
    highlightSpecs: ["Durable Polymer Construction", "Smooth Operation", "Leak Proof Performance", "Master Packaging 96 to 600 Pcs"],
  },
  {
    id: "col-golden-series",
    slug: "golden-series",
    name: "Golden+ Collection",
    tagline: "Luxury Aesthetics. Everyday Resilience.",
    description: "Refined bathroom and basin faucets styled with ergonomic fluted control knobs, crafted to bring an aesthetic upgrade to contemporary home washbasins and vanity counters.",
    bannerImage: "/assets/catalogue_pages/page_05_golden_poster.png",
    highlightSpecs: ["Fluted Ergonomic Controls", "High Flow Aeration", "Non-Corrosive Polymer Body", "Inner Box 16 to 60 Pcs, Master Carton 96 to 360 Pcs"],
  },
  {
    id: "col-smart-bopp",
    slug: "smart-collection",
    name: "Faucix Smart Collection",
    tagline: "Everyday Flow Better.",
    description: "Streamlined BOPP taps designed for cost-effective installations, housing projects, and commercial spaces requiring dependable durability and smooth quarter-turn action.",
    bannerImage: "/assets/catalogue_pages/page_07_smart_poster.png",
    highlightSpecs: ["BOPP Polymer Engineering", "High Mineral Resistance", "Effortless Quarter-Turn Action", "High Volume Packaging 150 to 600 Pcs"],
  },
  {
    id: "col-sanitary-cisterns",
    slug: "cisterns-sanitary",
    name: "Flushing Cisterns & Seat Covers",
    tagline: "Cleaner. Smarter. Water Saving.",
    description: "High-performance flushing cisterns including Royal, Royal Gold, Premium Top Push, Classic Dual Push, and Antique models, paired with ergonomic EWC seat covers.",
    bannerImage: "/assets/catalogue_pages/page_11_sanitary_poster.png",
    highlightSpecs: ["Water Saving Flush Dynamics", "Tough Non-Yellowing Casing", "Heavy Duty Internal Flush Valves", "Standardized S.C.-10 / M.C.-250 Packs"],
  },
  {
    id: "col-connection-pipes",
    slug: "connection-pipes",
    name: "Tougher Connection Pipes",
    tagline: "Tested up to 70°C for Real-Life Conditions.",
    description: "Heat-resistant, high-pressure braided connection pipes engineered to handle both standard cold water and geyser hot water cycles without bursting or leaking.",
    bannerImage: "/assets/catalogue_pages/page_09_pipes_poster.png",
    highlightSpecs: ["Tested up to 70°C Heat Resistance", "Braided Leak-Proof Casing", "Available in White & Black", "Lengths from 6\" to 60\""],
  },
  {
    id: "col-health-faucets",
    slug: "health-faucets",
    name: "Health Faucet Collection",
    tagline: "Ergonomic Precision Sprays for Hygiene.",
    description: "Prime, Nova Grey, Nova Blue, Maxxo, and Grenito health faucets fitted with flexible shower tubes and wall hooks for convenient hygiene in modern washrooms.",
    bannerImage: "/assets/catalogue_pages/page_12_health_faucets.png",
    highlightSpecs: ["Includes 1m Shower Tube & ABS Hook", "High Burst Pressure Tolerances", "Choice of White, Black & Chrome Finishes", "Inner Box 30 / 90 Pcs"],
  },
];

export const PRODUCTS: Product[] = [
  {
    "id": "prod-metro-101",
    "slug": "metro-plus-101-short-body-bib-tap",
    "code": "101",
    "name": "Short Body Bib Tap (Metro+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Metro+ Collection",
    "collectionSlug": "metro-plus",
    "modelFamily": "Metro+ 100",
    "mrp": 165,
    "innerPackaging": "S.C.- 40",
    "masterPackaging": "M.C.- 240",
    "description": "Short body wall-mounted bib tap featuring ergonomic quarter-turn lever and high-grade polymer casting.",
    "keyFeatures": [
      "Smooth quarter-turn ceramic disc motion",
      "High-efficiency anti-splash aerator",
      "1/2 inch BSP standardized thread",
      "Leak-proof dual gasket seal"
    ],
    "isFeatured": true,
    "image": "/assets/products/metro_tap_101.png",
    "gallery": [
      "/assets/products/metro_tap_101.png",
      "/assets/catalogue_pages/page_04_metro_taps_100.png"
    ],
    "specifications": {
      "Series": "Metro+ Collection (100 Series)",
      "Model Code": "101",
      "Material": "Engineering Polymer",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 40",
      "Master Carton (M.C.)": "M.C.- 240",
      "Working Pressure": "0.5 to 5 Bar",
      "Finish": "White Body with Royal Blue Handle"
    }
  },
  {
    "id": "prod-metro-102",
    "slug": "metro-plus-102-long-body-bib-tap",
    "code": "102",
    "name": "Long Body Bib Tap (Metro+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Metro+ Collection",
    "collectionSlug": "metro-plus",
    "modelFamily": "Metro+ 100",
    "mrp": 195,
    "innerPackaging": "S.C.- 30",
    "masterPackaging": "M.C.- 180",
    "description": "Extended reach wall bib tap suitable for utility wash areas, balconies, and deep wall recesses.",
    "keyFeatures": [
      "Extended 5-inch projection neck",
      "Smooth flow anti-splash nozzle",
      "Sturdy reinforced wall flange",
      "High chemical and hardness resistance"
    ],
    "isFeatured": true,
    "image": "/assets/products/metro_tap_102.png",
    "gallery": [
      "/assets/products/metro_tap_102.png",
      "/assets/catalogue_pages/page_04_metro_taps_100.png"
    ],
    "specifications": {
      "Series": "Metro+ Collection (100 Series)",
      "Model Code": "102",
      "Material": "Engineering Polymer",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 30",
      "Master Carton (M.C.)": "M.C.- 180",
      "Working Pressure": "0.5 to 5 Bar",
      "Finish": "White Body with Royal Blue Handle"
    }
  },
  {
    "id": "prod-metro-103",
    "slug": "metro-plus-103-angle-body-bib-tap",
    "code": "103",
    "name": "Angle Body Bib Tap (Metro+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Metro+ Collection",
    "collectionSlug": "metro-plus",
    "modelFamily": "Metro+ 100",
    "mrp": 165,
    "innerPackaging": "S.C.- 60",
    "masterPackaging": "M.C.- 360",
    "description": "Compact angle stop cock designed for geyser inlets, health faucet points, and flush tank isolation.",
    "keyFeatures": [
      "Heavy-duty angle cock body",
      "Standard 1/2 inch male thread fitting",
      "Precision flow shutoff control",
      "Includes matching decorative wall flange"
    ],
    "isFeatured": false,
    "image": "/assets/products/metro_tap_103.png",
    "gallery": [
      "/assets/products/metro_tap_103.png",
      "/assets/catalogue_pages/page_04_metro_taps_100.png"
    ],
    "specifications": {
      "Series": "Metro+ Collection (100 Series)",
      "Model Code": "103",
      "Material": "Engineering Polymer",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 60",
      "Master Carton (M.C.)": "M.C.- 360",
      "Working Pressure": "0.5 to 5 Bar",
      "Finish": "White Body with Royal Blue Handle"
    }
  },
  {
    "id": "prod-metro-104",
    "slug": "metro-plus-104-short-sink-tap",
    "code": "104",
    "name": "Short Sink Tap (Metro+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Metro+ Collection",
    "collectionSlug": "metro-plus",
    "modelFamily": "Metro+ 100",
    "mrp": 450,
    "innerPackaging": "S.C.- 20",
    "masterPackaging": "M.C.- 120",
    "description": "Wall-mounted kitchen sink tap with compact swivel spout for flexible counter cleaning and rinsing.",
    "keyFeatures": [
      "360-degree smooth swivel spout",
      "High arc clearing deep kitchen cookware",
      "Durable polymer threaded inlet",
      "Tested for continuous daily operation"
    ],
    "isFeatured": false,
    "image": "/assets/products/metro_tap_104.png",
    "gallery": [
      "/assets/products/metro_tap_104.png",
      "/assets/catalogue_pages/page_04_metro_taps_100.png"
    ],
    "specifications": {
      "Series": "Metro+ Collection (100 Series)",
      "Model Code": "104",
      "Material": "Engineering Polymer",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 20",
      "Master Carton (M.C.)": "M.C.- 120",
      "Working Pressure": "0.5 to 5 Bar",
      "Finish": "White Body with Royal Blue Handle"
    }
  },
  {
    "id": "prod-metro-105",
    "slug": "metro-plus-105-swan-tap",
    "code": "105",
    "name": "Swan Tap (Metro+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Metro+ Collection",
    "collectionSlug": "metro-plus",
    "modelFamily": "Metro+ 100",
    "mrp": 452,
    "innerPackaging": "S.C.- 20",
    "masterPackaging": "M.C.- 120",
    "description": "Elegant swan neck basin tap with arched high-spout clearance for bathroom counter basins and vanity sinks.",
    "keyFeatures": [
      "Graceful arched swan spout architecture",
      "Optimized laminar water stream",
      "Smooth quarter-turn lever control",
      "Resistant to limescale and water stains"
    ],
    "isFeatured": true,
    "image": "/assets/products/metro_tap_105.png",
    "gallery": [
      "/assets/products/metro_tap_105.png",
      "/assets/catalogue_pages/page_04_metro_taps_100.png"
    ],
    "specifications": {
      "Series": "Metro+ Collection (100 Series)",
      "Model Code": "105",
      "Material": "Engineering Polymer",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 20",
      "Master Carton (M.C.)": "M.C.- 120",
      "Working Pressure": "0.5 to 5 Bar",
      "Finish": "White Body with Royal Blue Handle"
    }
  },
  {
    "id": "prod-metro-106",
    "slug": "metro-plus-106-ultra-pillar-cock",
    "code": "106",
    "name": "Ultra Pillar Cock (Metro+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Metro+ Collection",
    "collectionSlug": "metro-plus",
    "modelFamily": "Metro+ 100",
    "mrp": 260,
    "innerPackaging": "S.C.- 20",
    "masterPackaging": "M.C.- 120",
    "description": "Counter-top pillar tap designed for direct installation into washbasins and vanity counters.",
    "keyFeatures": [
      "Sturdy base mount with heavy lock nut",
      "Smooth ergonomic top lever",
      "Foam flow aerator for water saving",
      "High-impact non-rusting polymer body"
    ],
    "isFeatured": false,
    "image": "/assets/products/metro_tap_106.png",
    "gallery": [
      "/assets/products/metro_tap_106.png",
      "/assets/catalogue_pages/page_04_metro_taps_100.png"
    ],
    "specifications": {
      "Series": "Metro+ Collection (100 Series)",
      "Model Code": "106",
      "Material": "Engineering Polymer",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 20",
      "Master Carton (M.C.)": "M.C.- 120",
      "Working Pressure": "0.5 to 5 Bar",
      "Finish": "White Body with Royal Blue Handle"
    }
  },
  {
    "id": "prod-metro-107",
    "slug": "metro-plus-107-2-in-1-bib-tap",
    "code": "107",
    "name": "2 in 1 Bib Tap (Metro+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Metro+ Collection",
    "collectionSlug": "metro-plus",
    "modelFamily": "Metro+ 100",
    "mrp": 402,
    "innerPackaging": "S.C.- 16",
    "masterPackaging": "M.C.- 96",
    "description": "Dual-outlet bib tap providing simultaneous connections for standard bucket filling and a hand shower or washing machine.",
    "keyFeatures": [
      "Dual independent flow control handles",
      "Standard auxiliary connection point",
      "Compact wall-mount configuration",
      "Solid leak-tested brass/polymer core"
    ],
    "isFeatured": false,
    "image": "/assets/products/metro_tap_107.png",
    "gallery": [
      "/assets/products/metro_tap_107.png",
      "/assets/catalogue_pages/page_04_metro_taps_100.png"
    ],
    "specifications": {
      "Series": "Metro+ Collection (100 Series)",
      "Model Code": "107",
      "Material": "Engineering Polymer",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 16",
      "Master Carton (M.C.)": "M.C.- 96",
      "Working Pressure": "0.5 to 5 Bar",
      "Finish": "White Body with Royal Blue Handle"
    }
  },
  {
    "id": "prod-metro-108",
    "slug": "metro-plus-108-2-in-1-angle-tap",
    "code": "108",
    "name": "2 in 1 Angle Tap (Metro+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Metro+ Collection",
    "collectionSlug": "metro-plus",
    "modelFamily": "Metro+ 100",
    "mrp": 400,
    "innerPackaging": "S.C.- 16",
    "masterPackaging": "M.C.- 96",
    "description": "Dual-outlet angle valve connecting health faucets and cisterns from a single plumbing wall inlet.",
    "keyFeatures": [
      "Two outlet ports from one wall connection",
      "Independent shutoff knobs",
      "Saves wall tile drilling and extra piping",
      "High burst pressure resistance"
    ],
    "isFeatured": false,
    "image": "/assets/products/metro_tap_108.png",
    "gallery": [
      "/assets/products/metro_tap_108.png",
      "/assets/catalogue_pages/page_04_metro_taps_100.png"
    ],
    "specifications": {
      "Series": "Metro+ Collection (100 Series)",
      "Model Code": "108",
      "Material": "Engineering Polymer",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 16",
      "Master Carton (M.C.)": "M.C.- 96",
      "Working Pressure": "0.5 to 5 Bar",
      "Finish": "White Body with Royal Blue Handle"
    }
  },
  {
    "id": "prod-metro-109",
    "slug": "metro-plus-109-nozzle-tap",
    "code": "109",
    "name": "Nozzle Tap (Metro+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Metro+ Collection",
    "collectionSlug": "metro-plus",
    "modelFamily": "Metro+ 100",
    "mrp": 205,
    "innerPackaging": "S.C.- 40",
    "masterPackaging": "M.C.- 240",
    "description": "Wall bib tap with serrated hose nozzle barb for garden hoses, car washing, and cleaning connections.",
    "keyFeatures": [
      "Ribbed hose barb for secure pipe grip",
      "High volume unrestricted water delivery",
      "Weather and UV resistant polymer",
      "Ideal for gardens, garages, and utility sinks"
    ],
    "isFeatured": false,
    "image": "/assets/products/metro_tap_109.png",
    "gallery": [
      "/assets/products/metro_tap_109.png",
      "/assets/catalogue_pages/page_04_metro_taps_100.png"
    ],
    "specifications": {
      "Series": "Metro+ Collection (100 Series)",
      "Model Code": "109",
      "Material": "Engineering Polymer",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 40",
      "Master Carton (M.C.)": "M.C.- 240",
      "Working Pressure": "0.5 to 5 Bar",
      "Finish": "White Body with Royal Blue Handle"
    }
  },
  {
    "id": "prod-golden-201",
    "slug": "golden-plus-201-short-body-bib-tap",
    "code": "201",
    "name": "Short Body Bib Tap (Golden+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Golden+ Collection",
    "collectionSlug": "golden-series",
    "modelFamily": "Golden+ 200",
    "mrp": 160,
    "innerPackaging": "S.C.- 40",
    "masterPackaging": "M.C.- 240",
    "description": "Short body bib tap from the Golden+ series featuring sculpted fluted knob for enhanced tactile grip.",
    "keyFeatures": [
      "Fluted flaring control knob",
      "Smooth water delivery",
      "Corrosion-free polymer construction",
      "1/2 inch standard plumbing thread"
    ],
    "isFeatured": true,
    "image": "/assets/products/golden_tap_201.png",
    "gallery": [
      "/assets/products/golden_tap_201.png",
      "/assets/catalogue_pages/page_06_golden_taps_200.png"
    ],
    "specifications": {
      "Series": "Golden+ Collection (200 Series)",
      "Model Code": "201",
      "Material": "Virgin Engineering Polymer",
      "Handle Style": "Sculpted Fluted Scallop Knob",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 40",
      "Master Carton (M.C.)": "M.C.- 240",
      "Finish": "White Body with Royal Blue Fluted Knob"
    }
  },
  {
    "id": "prod-golden-202",
    "slug": "golden-plus-202-long-body-bib-tap",
    "code": "202",
    "name": "Long Body Bib Tap (Golden+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Golden+ Collection",
    "collectionSlug": "golden-series",
    "modelFamily": "Golden+ 200",
    "mrp": 190,
    "innerPackaging": "S.C.- 30",
    "masterPackaging": "M.C.- 180",
    "description": "Extended body bib tap with fluted knob control, ideal for deep sink counters and utility areas.",
    "keyFeatures": [
      "Extended forward reach",
      "Ergonomic scalloped knob control",
      "Anti-splash internal aerator",
      "Sturdy reinforced wall mounting"
    ],
    "isFeatured": false,
    "image": "/assets/products/golden_tap_202.png",
    "gallery": [
      "/assets/products/golden_tap_202.png",
      "/assets/catalogue_pages/page_06_golden_taps_200.png"
    ],
    "specifications": {
      "Series": "Golden+ Collection (200 Series)",
      "Model Code": "202",
      "Material": "Virgin Engineering Polymer",
      "Handle Style": "Sculpted Fluted Scallop Knob",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 30",
      "Master Carton (M.C.)": "M.C.- 180",
      "Finish": "White Body with Royal Blue Fluted Knob"
    }
  },
  {
    "id": "prod-golden-203",
    "slug": "golden-plus-203-angle-body-bib-tap",
    "code": "203",
    "name": "Angle Body Bib Tap (Golden+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Golden+ Collection",
    "collectionSlug": "golden-series",
    "modelFamily": "Golden+ 200",
    "mrp": 160,
    "innerPackaging": "S.C.- 60",
    "masterPackaging": "M.C.- 360",
    "description": "Fluted knob angle valve for precise isolation of sanitary appliances and water heaters.",
    "keyFeatures": [
      "Quick turn on/off knob action",
      "Compact wall footprint",
      "High burst pressure resilience",
      "Includes matching wall flange"
    ],
    "isFeatured": false,
    "image": "/assets/products/golden_tap_203.png",
    "gallery": [
      "/assets/products/golden_tap_203.png",
      "/assets/catalogue_pages/page_06_golden_taps_200.png"
    ],
    "specifications": {
      "Series": "Golden+ Collection (200 Series)",
      "Model Code": "203",
      "Material": "Virgin Engineering Polymer",
      "Handle Style": "Sculpted Fluted Scallop Knob",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 60",
      "Master Carton (M.C.)": "M.C.- 360",
      "Finish": "White Body with Royal Blue Fluted Knob"
    }
  },
  {
    "id": "prod-golden-204",
    "slug": "golden-plus-204-short-sink-tap",
    "code": "204",
    "name": "Short Sink Tap (Golden+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Golden+ Collection",
    "collectionSlug": "golden-series",
    "modelFamily": "Golden+ 200",
    "mrp": 445,
    "innerPackaging": "S.C.- 20",
    "masterPackaging": "M.C.- 120",
    "description": "Wall-mounted kitchen sink faucet with fluted control knob and swivel arc spout.",
    "keyFeatures": [
      "360-degree swivel spout",
      "High flow discharge",
      "Smooth quarter-turn fluted knob",
      "Resistant to oil and kitchen detergents"
    ],
    "isFeatured": false,
    "image": "/assets/products/golden_tap_204.png",
    "gallery": [
      "/assets/products/golden_tap_204.png",
      "/assets/catalogue_pages/page_06_golden_taps_200.png"
    ],
    "specifications": {
      "Series": "Golden+ Collection (200 Series)",
      "Model Code": "204",
      "Material": "Virgin Engineering Polymer",
      "Handle Style": "Sculpted Fluted Scallop Knob",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 20",
      "Master Carton (M.C.)": "M.C.- 120",
      "Finish": "White Body with Royal Blue Fluted Knob"
    }
  },
  {
    "id": "prod-golden-205",
    "slug": "golden-plus-205-swan-tap",
    "code": "205",
    "name": "Swan Tap (Golden+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Golden+ Collection",
    "collectionSlug": "golden-series",
    "modelFamily": "Golden+ 200",
    "mrp": 447,
    "innerPackaging": "S.C.- 20",
    "masterPackaging": "M.C.- 120",
    "description": "Gracefully curved swan neck basin tap styled with the signature Golden+ fluted control knob.",
    "keyFeatures": [
      "High clearance swan neck arch",
      "Foam flow water-saving aerator",
      "Smooth rotational action",
      "Easy to clean stain-resistant surface"
    ],
    "isFeatured": true,
    "image": "/assets/products/golden_tap_205.png",
    "gallery": [
      "/assets/products/golden_tap_205.png",
      "/assets/catalogue_pages/page_06_golden_taps_200.png"
    ],
    "specifications": {
      "Series": "Golden+ Collection (200 Series)",
      "Model Code": "205",
      "Material": "Virgin Engineering Polymer",
      "Handle Style": "Sculpted Fluted Scallop Knob",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 20",
      "Master Carton (M.C.)": "M.C.- 120",
      "Finish": "White Body with Royal Blue Fluted Knob"
    }
  },
  {
    "id": "prod-golden-206",
    "slug": "golden-plus-206-ultra-pillar-cock",
    "code": "206",
    "name": "Ultra Pillar Cock (Golden+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Golden+ Collection",
    "collectionSlug": "golden-series",
    "modelFamily": "Golden+ 200",
    "mrp": 260,
    "innerPackaging": "S.C.- 20",
    "masterPackaging": "M.C.- 120",
    "description": "Counter-top basin pillar cock with vertical fluted knob for refined bathroom counters.",
    "keyFeatures": [
      "Table/counter mounted design",
      "Heavy threaded shank and back nut",
      "Splash-free columnar water delivery",
      "Sturdy non-deforming polymer casting"
    ],
    "isFeatured": false,
    "image": "/assets/products/golden_tap_206.png",
    "gallery": [
      "/assets/products/golden_tap_206.png",
      "/assets/catalogue_pages/page_06_golden_taps_200.png"
    ],
    "specifications": {
      "Series": "Golden+ Collection (200 Series)",
      "Model Code": "206",
      "Material": "Virgin Engineering Polymer",
      "Handle Style": "Sculpted Fluted Scallop Knob",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 20",
      "Master Carton (M.C.)": "M.C.- 120",
      "Finish": "White Body with Royal Blue Fluted Knob"
    }
  },
  {
    "id": "prod-golden-207",
    "slug": "golden-plus-207-2-in-1-bib-tap",
    "code": "207",
    "name": "2 in 1 Bib Tap (Golden+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Golden+ Collection",
    "collectionSlug": "golden-series",
    "modelFamily": "Golden+ 200",
    "mrp": 397,
    "innerPackaging": "S.C.- 16",
    "masterPackaging": "M.C.- 96",
    "description": "Dual-control bib tap with dual fluted knobs for dual outlet convenience.",
    "keyFeatures": [
      "Two independent fluted flow controls",
      "Separate bucket and hand spray outlets",
      "Eliminates need for extra plumbing line",
      "Heavy internal valve seating"
    ],
    "isFeatured": false,
    "image": "/assets/products/golden_tap_207.png",
    "gallery": [
      "/assets/products/golden_tap_207.png",
      "/assets/catalogue_pages/page_06_golden_taps_200.png"
    ],
    "specifications": {
      "Series": "Golden+ Collection (200 Series)",
      "Model Code": "207",
      "Material": "Virgin Engineering Polymer",
      "Handle Style": "Sculpted Fluted Scallop Knob",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 16",
      "Master Carton (M.C.)": "M.C.- 96",
      "Finish": "White Body with Royal Blue Fluted Knob"
    }
  },
  {
    "id": "prod-golden-208",
    "slug": "golden-plus-208-2-in-1-angle-tap",
    "code": "208",
    "name": "2 in 1 Angle Tap (Golden+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Golden+ Collection",
    "collectionSlug": "golden-series",
    "modelFamily": "Golden+ 200",
    "mrp": 395,
    "innerPackaging": "S.C.- 16",
    "masterPackaging": "M.C.- 96",
    "description": "Dual-outlet angle stop valve with dual fluted knobs for sanitary installations.",
    "keyFeatures": [
      "Dual outlet isolation from one inlet",
      "Dual independent shutoff valves",
      "Standardized 1/2 inch threading",
      "Pressure tested for high-rise buildings"
    ],
    "isFeatured": false,
    "image": "/assets/products/golden_tap_208.png",
    "gallery": [
      "/assets/products/golden_tap_208.png",
      "/assets/catalogue_pages/page_06_golden_taps_200.png"
    ],
    "specifications": {
      "Series": "Golden+ Collection (200 Series)",
      "Model Code": "208",
      "Material": "Virgin Engineering Polymer",
      "Handle Style": "Sculpted Fluted Scallop Knob",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 16",
      "Master Carton (M.C.)": "M.C.- 96",
      "Finish": "White Body with Royal Blue Fluted Knob"
    }
  },
  {
    "id": "prod-golden-209",
    "slug": "golden-plus-209-nozzle-tap",
    "code": "209",
    "name": "Nozzle Tap (Golden+)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Golden+ Collection",
    "collectionSlug": "golden-series",
    "modelFamily": "Golden+ 200",
    "mrp": 200,
    "innerPackaging": "S.C.- 40",
    "masterPackaging": "M.C.- 240",
    "description": "Fluted knob bib tap with serrated hose nozzle adapter for garden and utility hoses.",
    "keyFeatures": [
      "Ribbed barb for 1/2 inch and 3/4 inch pipes",
      "Strong hose grip prevent slippage",
      "Fluted grip knob for wet hands",
      "High weather and UV endurance"
    ],
    "isFeatured": false,
    "image": "/assets/products/golden_tap_209.png",
    "gallery": [
      "/assets/products/golden_tap_209.png",
      "/assets/catalogue_pages/page_06_golden_taps_200.png"
    ],
    "specifications": {
      "Series": "Golden+ Collection (200 Series)",
      "Model Code": "209",
      "Material": "Virgin Engineering Polymer",
      "Handle Style": "Sculpted Fluted Scallop Knob",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 40",
      "Master Carton (M.C.)": "M.C.- 240",
      "Finish": "White Body with Royal Blue Fluted Knob"
    }
  },
  {
    "id": "prod-smart-301",
    "slug": "smart-bopp-301-short-body-bib-tap",
    "code": "301",
    "name": "Short Body Bib Tap (Smart BOPP)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Faucix Smart Collection",
    "collectionSlug": "smart-collection",
    "modelFamily": "Smart BOPP 300",
    "mrp": 120,
    "innerPackaging": "S.C.- 80",
    "masterPackaging": "M.C.- 480",
    "description": "Economical short body bib tap manufactured with durable BOPP polymer, designed for project supplies.",
    "keyFeatures": [
      "Tough BOPP polymer composition",
      "Smooth quarter-turn operation",
      "High volume trade carton packing",
      "Standard 1/2 inch inlet"
    ],
    "isFeatured": true,
    "image": "/assets/products/smart_tap_301.png",
    "gallery": [
      "/assets/products/smart_tap_301.png",
      "/assets/catalogue_pages/page_08_metro_smart_taps_300.png"
    ],
    "specifications": {
      "Series": "Smart BOPP Collection (300 Series)",
      "Model Code": "301",
      "Material": "BOPP Polymer Engineering",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 80",
      "Master Carton (M.C.)": "M.C.- 480",
      "Finish": "White Body with Blue Control Lever"
    }
  },
  {
    "id": "prod-smart-302",
    "slug": "smart-bopp-302-long-body-bib-tap",
    "code": "302",
    "name": "Long Body Bib Tap (Smart BOPP)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Faucix Smart Collection",
    "collectionSlug": "smart-collection",
    "modelFamily": "Smart BOPP 300",
    "mrp": 135,
    "innerPackaging": "S.C.- 60",
    "masterPackaging": "M.C.- 360",
    "description": "BOPP long body tap offering extended reach at value pricing for multi-unit housing and commercial setups.",
    "keyFeatures": [
      "Long spout projection",
      "Smooth rotary action",
      "Corrosion and rust proof",
      "Packaged in high-capacity cartons"
    ],
    "isFeatured": true,
    "image": "/assets/products/smart_tap_302.png",
    "gallery": [
      "/assets/products/smart_tap_302.png",
      "/assets/catalogue_pages/page_08_metro_smart_taps_300.png"
    ],
    "specifications": {
      "Series": "Smart BOPP Collection (300 Series)",
      "Model Code": "302",
      "Material": "BOPP Polymer Engineering",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 60",
      "Master Carton (M.C.)": "M.C.- 360",
      "Finish": "White Body with Blue Control Lever"
    }
  },
  {
    "id": "prod-smart-303",
    "slug": "smart-bopp-303-angle-body-bib-tap",
    "code": "303",
    "name": "Angle Body Bib Tap (Smart BOPP)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Faucix Smart Collection",
    "collectionSlug": "smart-collection",
    "modelFamily": "Smart BOPP 300",
    "mrp": 120,
    "innerPackaging": "S.C.- 100",
    "masterPackaging": "M.C.- 600",
    "description": "Cost-effective angle stop cock with high master carton capacity of 600 pcs, ideal for large contractors.",
    "keyFeatures": [
      "Rapid shut-off flow control",
      "Heavy packaging count (600 M.C.)",
      "Standard 1/2 inch connection",
      "Includes wall flange"
    ],
    "isFeatured": false,
    "image": "/assets/products/smart_tap_303.png",
    "gallery": [
      "/assets/products/smart_tap_303.png",
      "/assets/catalogue_pages/page_08_metro_smart_taps_300.png"
    ],
    "specifications": {
      "Series": "Smart BOPP Collection (300 Series)",
      "Model Code": "303",
      "Material": "BOPP Polymer Engineering",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 100",
      "Master Carton (M.C.)": "M.C.- 600",
      "Finish": "White Body with Blue Control Lever"
    }
  },
  {
    "id": "prod-smart-304",
    "slug": "smart-bopp-304-short-sink-tap",
    "code": "304",
    "name": "Short Sink Tap (Smart BOPP)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Faucix Smart Collection",
    "collectionSlug": "smart-collection",
    "modelFamily": "Smart BOPP 300",
    "mrp": 325,
    "innerPackaging": "S.C.- 30",
    "masterPackaging": "M.C.- 180",
    "description": "BOPP series kitchen sink tap with reliable swivel neck for residential and commercial sculleries.",
    "keyFeatures": [
      "Swivel movement spout",
      "High flow discharge",
      "Smooth water control handle",
      "Chemical and hard water resistant"
    ],
    "isFeatured": false,
    "image": "/assets/products/smart_tap_304.png",
    "gallery": [
      "/assets/products/smart_tap_304.png",
      "/assets/catalogue_pages/page_08_metro_smart_taps_300.png"
    ],
    "specifications": {
      "Series": "Smart BOPP Collection (300 Series)",
      "Model Code": "304",
      "Material": "BOPP Polymer Engineering",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 30",
      "Master Carton (M.C.)": "M.C.- 180",
      "Finish": "White Body with Blue Control Lever"
    }
  },
  {
    "id": "prod-smart-305",
    "slug": "smart-bopp-305-swan-tap",
    "code": "305",
    "name": "Swan Tap (Smart BOPP)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Faucix Smart Collection",
    "collectionSlug": "smart-collection",
    "modelFamily": "Smart BOPP 300",
    "mrp": 327,
    "innerPackaging": "S.C.- 30",
    "masterPackaging": "M.C.- 180",
    "description": "Swan neck basin tap from the Smart BOPP series, combining graceful aesthetics with budget-friendly procurement.",
    "keyFeatures": [
      "Arched swan neck profile",
      "Easy quarter-turn control",
      "Non-scaling internal waterway",
      "Standard basin deck/wall mount"
    ],
    "isFeatured": false,
    "image": "/assets/products/smart_tap_305.png",
    "gallery": [
      "/assets/products/smart_tap_305.png",
      "/assets/catalogue_pages/page_08_metro_smart_taps_300.png"
    ],
    "specifications": {
      "Series": "Smart BOPP Collection (300 Series)",
      "Model Code": "305",
      "Material": "BOPP Polymer Engineering",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 30",
      "Master Carton (M.C.)": "M.C.- 180",
      "Finish": "White Body with Blue Control Lever"
    }
  },
  {
    "id": "prod-smart-306",
    "slug": "smart-bopp-306-ultra-pillar-cock",
    "code": "306",
    "name": "Ultra Pillar Cock (Smart BOPP)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Faucix Smart Collection",
    "collectionSlug": "smart-collection",
    "modelFamily": "Smart BOPP 300",
    "mrp": 145,
    "innerPackaging": "S.C.- 70",
    "masterPackaging": "M.C.- 420",
    "description": "Counter basin pillar tap engineered from tough BOPP polymer for reliable long-term service.",
    "keyFeatures": [
      "Vertical pillar cock format",
      "Tight-fitting counter base washer",
      "Consistent splash-free laminar flow",
      "Master box packing of 420 pcs"
    ],
    "isFeatured": false,
    "image": "/assets/products/smart_tap_306.png",
    "gallery": [
      "/assets/products/smart_tap_306.png",
      "/assets/catalogue_pages/page_08_metro_smart_taps_300.png"
    ],
    "specifications": {
      "Series": "Smart BOPP Collection (300 Series)",
      "Model Code": "306",
      "Material": "BOPP Polymer Engineering",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 70",
      "Master Carton (M.C.)": "M.C.- 420",
      "Finish": "White Body with Blue Control Lever"
    }
  },
  {
    "id": "prod-smart-307",
    "slug": "smart-bopp-307-2-in-1-bib-tap",
    "code": "307",
    "name": "2 in 1 Bib Tap (Smart BOPP)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Faucix Smart Collection",
    "collectionSlug": "smart-collection",
    "modelFamily": "Smart BOPP 300",
    "mrp": 305,
    "innerPackaging": "S.C.- 25",
    "masterPackaging": "M.C.- 150",
    "description": "Budget-conscious 2-in-1 bib tap delivering two controllable water ports from one plumbing point.",
    "keyFeatures": [
      "Two outlet water connections",
      "Dual independent control handles",
      "Compact wall-mount profile",
      "Ideal for utility and bathroom points"
    ],
    "isFeatured": false,
    "image": "/assets/products/smart_tap_307.png",
    "gallery": [
      "/assets/products/smart_tap_307.png",
      "/assets/catalogue_pages/page_08_metro_smart_taps_300.png"
    ],
    "specifications": {
      "Series": "Smart BOPP Collection (300 Series)",
      "Model Code": "307",
      "Material": "BOPP Polymer Engineering",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 25",
      "Master Carton (M.C.)": "M.C.- 150",
      "Finish": "White Body with Blue Control Lever"
    }
  },
  {
    "id": "prod-smart-308",
    "slug": "smart-bopp-308-2-in-1-angle-tap",
    "code": "308",
    "name": "2 in 1 Angle Tap (Smart BOPP)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Faucix Smart Collection",
    "collectionSlug": "smart-collection",
    "modelFamily": "Smart BOPP 300",
    "mrp": 302,
    "innerPackaging": "S.C.- 25",
    "masterPackaging": "M.C.- 150",
    "description": "Dual-port angle valve from the Smart BOPP series, providing reliable two-way water feed.",
    "keyFeatures": [
      "Splits one line into two controllable ports",
      "Independent quarter-turn valves",
      "High burst pressure resistance",
      "Durable polymer body"
    ],
    "isFeatured": false,
    "image": "/assets/products/smart_tap_308.png",
    "gallery": [
      "/assets/products/smart_tap_308.png",
      "/assets/catalogue_pages/page_08_metro_smart_taps_300.png"
    ],
    "specifications": {
      "Series": "Smart BOPP Collection (300 Series)",
      "Model Code": "308",
      "Material": "BOPP Polymer Engineering",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 25",
      "Master Carton (M.C.)": "M.C.- 150",
      "Finish": "White Body with Blue Control Lever"
    }
  },
  {
    "id": "prod-smart-309",
    "slug": "smart-bopp-309-nozzle-tap",
    "code": "309",
    "name": "Nozzle Tap (Smart BOPP)",
    "category": "Taps and Faucets",
    "categorySlug": "taps-and-faucets",
    "collection": "Faucix Smart Collection",
    "collectionSlug": "smart-collection",
    "modelFamily": "Smart BOPP 300",
    "mrp": 145,
    "innerPackaging": "S.C.- 70",
    "masterPackaging": "M.C.- 420",
    "description": "BOPP nozzle bib tap fitted with garden pipe barb for outdoor and utility cleaning applications.",
    "keyFeatures": [
      "Serrated barb for hose grip",
      "Unrestricted flow delivery",
      "UV and heat resistant BOPP body",
      "Master carton of 420 pcs"
    ],
    "isFeatured": false,
    "image": "/assets/products/smart_tap_309.png",
    "gallery": [
      "/assets/products/smart_tap_309.png",
      "/assets/catalogue_pages/page_08_metro_smart_taps_300.png"
    ],
    "specifications": {
      "Series": "Smart BOPP Collection (300 Series)",
      "Model Code": "309",
      "Material": "BOPP Polymer Engineering",
      "Inlet Thread": "1/2 inch BSP Standard",
      "Inner Sub-Carton (S.C.)": "S.C.- 70",
      "Master Carton (M.C.)": "M.C.- 420",
      "Finish": "White Body with Blue Control Lever"
    }
  },
  {
    "id": "prod-cistern-401",
    "slug": "cistern-401-royal-side-handle-cistern",
    "code": "401",
    "name": "ROYAL Side Handle Cistern",
    "category": "Flushing Cisterns",
    "categorySlug": "flushing-cisterns",
    "collection": "Flushing Cisterns & Seat Covers",
    "collectionSlug": "cisterns-sanitary",
    "modelFamily": "FAUCIX Cistern",
    "type": "Side-handle flushing cistern",
    "mrp": 1425,
    "innerPackaging": "S.C.- 10",
    "masterPackaging": "M.C.- 250",
    "description": "Flagship side-handle flushing cistern built with an integrated air freshener, side-inlet mechanism, and heavy body construction for smooth daily flushing.",
    "keyFeatures": [
      "Integrated air freshener",
      "Side inlet design",
      "Heavy body construction",
      "Smooth and consistent flushing",
      "8.5 Litres reservoir capacity"
    ],
    "isFeatured": true,
    "image": "/assets/products/cistern_401_royal.png",
    "gallery": [
      "/assets/products/cistern_401_royal.png",
      "/assets/catalogue_pages/page_13_cisterns_1.png"
    ],
    "specifications": {
      "Product Code": "401",
      "Flush Mechanism": "Side-handle flushing cistern",
      "Inner Sub-Carton (S.C.)": "S.C.- 10",
      "Master Carton (M.C.)": "M.C.- 250",
      "Body Material": "UV-Stabilized High Grade Polymer",
      "Mounting": "Wall Mounted with Concealed Bracket",
      "Capacity": "8.5 Litres"
    },
    "capacity": "8.5 Litres"
  },
  {
    "id": "prod-cistern-402",
    "slug": "cistern-402-royal-gold-side-handle-cistern",
    "code": "402",
    "name": "ROYAL GOLD Side Handle Cistern",
    "category": "Flushing Cisterns",
    "categorySlug": "flushing-cisterns",
    "collection": "Flushing Cisterns & Seat Covers",
    "collectionSlug": "cisterns-sanitary",
    "modelFamily": "FAUCIX Cistern",
    "type": "Side-handle flushing cistern",
    "mrp": 1700,
    "innerPackaging": "S.C.- 10",
    "masterPackaging": "M.C.- 250",
    "description": "Premium 10-litre side-handle flushing cistern with a built-in air freshener system, heavy body construction, and side-inlet flush mechanism.",
    "keyFeatures": [
      "Built-in air freshener system",
      "Side-inlet flushing mechanism",
      "Premium heavy body construction",
      "10 Litres large capacity reservoir",
      "Smooth lever actuation"
    ],
    "isFeatured": true,
    "image": "/assets/products/cistern_402_royal_gold.png",
    "gallery": [
      "/assets/products/cistern_402_royal_gold.png",
      "/assets/catalogue_pages/page_13_cisterns_1.png"
    ],
    "specifications": {
      "Product Code": "402",
      "Flush Mechanism": "Side-handle flushing cistern",
      "Inner Sub-Carton (S.C.)": "S.C.- 10",
      "Master Carton (M.C.)": "M.C.- 250",
      "Body Material": "UV-Stabilized High Grade Polymer",
      "Mounting": "Wall Mounted with Concealed Bracket",
      "Capacity": "10 Litres"
    },
    "capacity": "10 Litres"
  },
  {
    "id": "prod-cistern-403",
    "slug": "cistern-403-premium-top-push-cistern",
    "code": "403",
    "name": "PREMIUM Top Push Cistern",
    "category": "Flushing Cisterns",
    "categorySlug": "flushing-cisterns",
    "collection": "Flushing Cisterns & Seat Covers",
    "collectionSlug": "cisterns-sanitary",
    "modelFamily": "FAUCIX Cistern",
    "type": "Top-push single-button flushing cistern",
    "mrp": 2150,
    "innerPackaging": "S.C.- 10",
    "masterPackaging": "M.C.- 250",
    "description": "Modern top-push cistern with a single-button actuator and 10-litre reservoir capacity designed for sleek modern bathrooms.",
    "keyFeatures": [
      "Top-push single-button operation",
      "10 Litres water capacity",
      "Modern slimline aesthetic with aqua trim",
      "Rapid water discharge valve",
      "Anti-leak silicone seals"
    ],
    "isFeatured": true,
    "image": "/assets/products/cistern_403_premium.png",
    "gallery": [
      "/assets/products/cistern_403_premium.png",
      "/assets/catalogue_pages/page_13_cisterns_1.png"
    ],
    "specifications": {
      "Product Code": "403",
      "Flush Mechanism": "Top-push single-button flushing cistern",
      "Inner Sub-Carton (S.C.)": "S.C.- 10",
      "Master Carton (M.C.)": "M.C.- 250",
      "Body Material": "UV-Stabilized High Grade Polymer",
      "Mounting": "Wall Mounted with Concealed Bracket",
      "Capacity": "10 Litres"
    },
    "capacity": "10 Litres"
  },
  {
    "id": "prod-cistern-404",
    "slug": "cistern-404-classic-dual-push-cistern",
    "code": "404",
    "name": "CLASSIC Dual Push Cistern",
    "category": "Flushing Cisterns",
    "categorySlug": "flushing-cisterns",
    "collection": "Flushing Cisterns & Seat Covers",
    "collectionSlug": "cisterns-sanitary",
    "modelFamily": "FAUCIX Cistern",
    "type": "Dual-push water saving flushing cistern",
    "mrp": 2450,
    "innerPackaging": "S.C.- 10",
    "masterPackaging": "M.C.- 250",
    "description": "Dual-push flushing cistern engineered for water conservation, featuring half-flush and full-flush button controls.",
    "keyFeatures": [
      "Dual-push flush mechanism (half & full flush)",
      "Water conservation engineering",
      "Durable non-yellowing polymer casing",
      "Smooth dual push button",
      "Quiet reservoir filling"
    ],
    "isFeatured": true,
    "image": "/assets/products/cistern_404_classic.png",
    "gallery": [
      "/assets/products/cistern_404_classic.png",
      "/assets/catalogue_pages/page_13_cisterns_1.png"
    ],
    "specifications": {
      "Product Code": "404",
      "Flush Mechanism": "Dual-push water saving flushing cistern",
      "Inner Sub-Carton (S.C.)": "S.C.- 10",
      "Master Carton (M.C.)": "M.C.- 250",
      "Body Material": "UV-Stabilized High Grade Polymer",
      "Mounting": "Wall Mounted with Concealed Bracket"
    }
  },
  {
    "id": "prod-cistern-405",
    "slug": "cistern-405-antique-front-push-cistern",
    "code": "405",
    "name": "ANTIQUE Front Push Cistern",
    "category": "Flushing Cisterns",
    "categorySlug": "flushing-cisterns",
    "collection": "Flushing Cisterns & Seat Covers",
    "collectionSlug": "cisterns-sanitary",
    "modelFamily": "FAUCIX Cistern",
    "type": "Front-push flushing cistern",
    "mrp": 1725,
    "innerPackaging": "S.C.- 10",
    "masterPackaging": "M.C.- 250",
    "description": "Front-push flushing cistern featuring distinctive black and gold antique styling accents for luxury heritage bathrooms.",
    "keyFeatures": [
      "Front-mounted push button",
      "Distinctive black/gold antique style trim",
      "Heavy polymer structure",
      "Smooth discharge cycle",
      "Includes wall mounting bracket"
    ],
    "isFeatured": false,
    "image": "/assets/products/cistern_405_antique.png",
    "gallery": [
      "/assets/products/cistern_405_antique.png",
      "/assets/catalogue_pages/page_13_cisterns_1.png"
    ],
    "specifications": {
      "Product Code": "405",
      "Flush Mechanism": "Front-push flushing cistern",
      "Inner Sub-Carton (S.C.)": "S.C.- 10",
      "Master Carton (M.C.)": "M.C.- 250",
      "Body Material": "UV-Stabilized High Grade Polymer",
      "Mounting": "Wall Mounted with Concealed Bracket"
    }
  },
  {
    "id": "prod-cistern-406",
    "slug": "cistern-406-royal-top-push-cistern",
    "code": "406",
    "name": "ROYAL Top Push Cistern",
    "category": "Flushing Cisterns",
    "categorySlug": "flushing-cisterns",
    "collection": "Flushing Cisterns & Seat Covers",
    "collectionSlug": "cisterns-sanitary",
    "modelFamily": "FAUCIX Cistern",
    "type": "Top-push flushing cistern",
    "mrp": 1700,
    "innerPackaging": "S.C.- 10",
    "masterPackaging": "M.C.- 250",
    "description": "Clean white top-push flushing cistern engineered for effortless actuation and dependable flush cycles.",
    "keyFeatures": [
      "Top-push flushing button",
      "Compact space-saving wall profile",
      "Heavy-duty fill valve and float assembly",
      "Standardized S.C.-10 / M.C.-250 trade pack"
    ],
    "isFeatured": false,
    "image": "/assets/products/cistern_406_royal_top.png",
    "gallery": [
      "/assets/products/cistern_406_royal_top.png",
      "/assets/catalogue_pages/page_13_cisterns_1.png"
    ],
    "specifications": {
      "Product Code": "406",
      "Flush Mechanism": "Top-push flushing cistern",
      "Inner Sub-Carton (S.C.)": "S.C.- 10",
      "Master Carton (M.C.)": "M.C.- 250",
      "Body Material": "UV-Stabilized High Grade Polymer",
      "Mounting": "Wall Mounted with Concealed Bracket"
    }
  },
  {
    "id": "prod-seat-407",
    "slug": "seat-cover-407-ewc-seat-cover",
    "code": "407",
    "name": "EWC Seat Cover",
    "category": "Toilet Seat Covers",
    "categorySlug": "toilet-seat-covers",
    "collection": "Flushing Cisterns & Seat Covers",
    "collectionSlug": "cisterns-sanitary",
    "modelFamily": "Seat Cover",
    "mrp": 840,
    "innerPackaging": "S.C.- 20",
    "masterPackaging": "M.C.- 300",
    "description": "Ergonomic European Water Closet (EWC) seat cover with sturdy hinges and stain-resistant smooth polymer finish.",
    "keyFeatures": [
      "Ergonomic oval contour for maximum comfort",
      "Non-yellowing, chemical resistant polymer",
      "Heavy-duty adjustable hinge bolts",
      "Buffer pads prevent pan impact and noise",
      "S.C.- 20 / M.C.- 300 trade packaging"
    ],
    "isFeatured": true,
    "image": "/assets/products/seat_cover_407_ewc.png",
    "gallery": [
      "/assets/products/seat_cover_407_ewc.png",
      "/assets/catalogue_pages/page_14_cisterns_seat_covers.png"
    ],
    "specifications": {
      "Product Code": "407",
      "Pan Compatibility": "EWC Commode",
      "Material": "Solid Stain-Proof Polymer",
      "Hinges": "Heavy-Duty Adjustable Bolt Kit",
      "Inner Sub-Carton (S.C.)": "S.C.- 20",
      "Master Carton (M.C.)": "M.C.- 300"
    }
  },
  {
    "id": "prod-seat-408",
    "slug": "seat-cover-408-anglo-indian-seat-cover",
    "code": "408",
    "name": "Anglo Indian Seat Cover",
    "category": "Toilet Seat Covers",
    "categorySlug": "toilet-seat-covers",
    "collection": "Flushing Cisterns & Seat Covers",
    "collectionSlug": "cisterns-sanitary",
    "modelFamily": "Seat Cover",
    "mrp": 840,
    "innerPackaging": "S.C.- 20",
    "masterPackaging": "M.C.- 300",
    "description": "Specially profiled seat cover designed for Anglo-Indian commode pans with reinforced hinge assembly.",
    "keyFeatures": [
      "Custom profile for Anglo-Indian pans",
      "Solid non-cracking polymer construction",
      "Stain resistant, easy-clean surface",
      "Universal adjustable hinge fixtures",
      "Master carton of 300 pcs"
    ],
    "isFeatured": false,
    "image": "/assets/products/seat_cover_408_anglo.png",
    "gallery": [
      "/assets/products/seat_cover_408_anglo.png",
      "/assets/catalogue_pages/page_14_cisterns_seat_covers.png"
    ],
    "specifications": {
      "Product Code": "408",
      "Pan Compatibility": "Anglo Indian Commode",
      "Material": "Solid Stain-Proof Polymer",
      "Hinges": "Heavy-Duty Adjustable Bolt Kit",
      "Inner Sub-Carton (S.C.)": "S.C.- 20",
      "Master Carton (M.C.)": "M.C.- 300"
    }
  },
  {
    "id": "prod-health-3001_W",
    "slug": "health-faucet-3001-w-prime-health-faucet",
    "code": "3001-W",
    "name": "Prime Health Faucet",
    "category": "PTMT Taps and Showers",
    "categorySlug": "ptmt-taps-and-showers",
    "collection": "Health Faucet Collection",
    "collectionSlug": "health-faucets",
    "modelFamily": "Health Faucet",
    "type": "With White Shower Tube 1mtr. & ABS Hook",
    "mrp": 570,
    "innerPackaging": "Inner Box: 30 Pcs",
    "masterPackaging": "M.C.- 180 Pcs",
    "description": "Ergonomic white health faucet with high-pressure trigger and 1-meter flexible shower tube.",
    "keyFeatures": [
      "High pressure precision spray nozzle",
      "Includes 1 meter flexible shower tube & ABS wall hook",
      "Ergonomic trigger with positive shut-off",
      "Leak-proof dual O-ring seal"
    ],
    "isFeatured": true,
    "image": "/assets/products/health_faucet_3001_w.png",
    "gallery": [
      "/assets/products/health_faucet_3001_w.png",
      "/assets/catalogue_pages/page_12_health_faucets.png"
    ],
    "specifications": {
      "Product Code": "3001-W",
      "Accessories Included": "With White Shower Tube 1mtr. & ABS Hook",
      "Inner Box Packaging": "Inner Box: 30 Pcs",
      "Master Carton": "M.C.- 180 Pcs",
      "Pressure Rating": "Tested to 10 Bar burst pressure",
      "Application": "Toilet Bidet Hygiene"
    }
  },
  {
    "id": "prod-health-3002_W",
    "slug": "health-faucet-3002-w-nova-grey-health-faucet",
    "code": "3002-W",
    "name": "Nova Grey Health Faucet",
    "category": "PTMT Taps and Showers",
    "categorySlug": "ptmt-taps-and-showers",
    "collection": "Health Faucet Collection",
    "collectionSlug": "health-faucets",
    "modelFamily": "Health Faucet",
    "type": "With White Shower Tube 1mtr. & ABS Hook",
    "mrp": 550,
    "innerPackaging": "Inner Box: 30 Pcs",
    "masterPackaging": "M.C.- 180 Pcs",
    "description": "Contemporary grey accented health faucet gun with 1-meter white shower tube and ABS mounting bracket.",
    "keyFeatures": [
      "Modern grey accent faceplate",
      "1 meter white braided shower tube",
      "ABS wall hook included",
      "Smooth thumb trigger movement"
    ],
    "isFeatured": false,
    "image": "/assets/products/health_faucet_3002_w.png",
    "gallery": [
      "/assets/products/health_faucet_3002_w.png",
      "/assets/catalogue_pages/page_12_health_faucets.png"
    ],
    "specifications": {
      "Product Code": "3002-W",
      "Accessories Included": "With White Shower Tube 1mtr. & ABS Hook",
      "Inner Box Packaging": "Inner Box: 30 Pcs",
      "Master Carton": "M.C.- 180 Pcs",
      "Pressure Rating": "Tested to 10 Bar burst pressure",
      "Application": "Toilet Bidet Hygiene"
    }
  },
  {
    "id": "prod-health-3003_W",
    "slug": "health-faucet-3003-w-nova-blue-health-faucet",
    "code": "3003-W",
    "name": "Nova Blue Health Faucet",
    "category": "PTMT Taps and Showers",
    "categorySlug": "ptmt-taps-and-showers",
    "collection": "Health Faucet Collection",
    "collectionSlug": "health-faucets",
    "modelFamily": "Health Faucet",
    "type": "With White Shower Tube 1mtr. & ABS Hook",
    "mrp": 550,
    "innerPackaging": "Inner Box: 30 Pcs",
    "masterPackaging": "M.C.- 180 Pcs",
    "description": "Signature blue accented health faucet gun complete with 1-meter shower hose and wall bracket.",
    "keyFeatures": [
      "Signature FAUCIX blue spray faceplate",
      "Anti-clog rubberized spray nozzles",
      "Complete with 1m hose & ABS wall bracket",
      "Sturdy burst-tested construction"
    ],
    "isFeatured": false,
    "image": "/assets/products/health_faucet_3003_w.png",
    "gallery": [
      "/assets/products/health_faucet_3003_w.png",
      "/assets/catalogue_pages/page_12_health_faucets.png"
    ],
    "specifications": {
      "Product Code": "3003-W",
      "Accessories Included": "With White Shower Tube 1mtr. & ABS Hook",
      "Inner Box Packaging": "Inner Box: 30 Pcs",
      "Master Carton": "M.C.- 180 Pcs",
      "Pressure Rating": "Tested to 10 Bar burst pressure",
      "Application": "Toilet Bidet Hygiene"
    }
  },
  {
    "id": "prod-health-3004_W",
    "slug": "health-faucet-3004-w-maxxo-health-faucet",
    "code": "3004-W",
    "name": "Maxxo Health Faucet",
    "category": "PTMT Taps and Showers",
    "categorySlug": "ptmt-taps-and-showers",
    "collection": "Health Faucet Collection",
    "collectionSlug": "health-faucets",
    "modelFamily": "Health Faucet",
    "type": "With Black Shower Tube 1mtr. & ABS Hook",
    "mrp": 750,
    "innerPackaging": "Inner Box: 30 Pcs",
    "masterPackaging": "M.C.- 180 Pcs",
    "description": "Matte black premium health faucet with matching 1-meter black shower tube and ABS hook for luxury baths.",
    "keyFeatures": [
      "All-black contemporary aesthetic",
      "Includes 1 meter black flexible tube & hook",
      "High-pressure focused jet spray",
      "Resistant to scaling and corrosion"
    ],
    "isFeatured": true,
    "image": "/assets/products/health_faucet_3004_w.png",
    "gallery": [
      "/assets/products/health_faucet_3004_w.png",
      "/assets/catalogue_pages/page_12_health_faucets.png"
    ],
    "specifications": {
      "Product Code": "3004-W",
      "Accessories Included": "With Black Shower Tube 1mtr. & ABS Hook",
      "Inner Box Packaging": "Inner Box: 30 Pcs",
      "Master Carton": "M.C.- 180 Pcs",
      "Pressure Rating": "Tested to 10 Bar burst pressure",
      "Application": "Toilet Bidet Hygiene"
    }
  },
  {
    "id": "prod-health-3005_W",
    "slug": "health-faucet-3005-w-grenito-health-faucet",
    "code": "3005-W",
    "name": "Grenito Health Faucet",
    "category": "PTMT Taps and Showers",
    "categorySlug": "ptmt-taps-and-showers",
    "collection": "Health Faucet Collection",
    "collectionSlug": "health-faucets",
    "modelFamily": "Health Faucet",
    "type": "With Chrome Shower Tube 1mtr. & ABS Hook (Upcoming Collection)",
    "mrp": 1005,
    "innerPackaging": "Inner Box: 90 Pcs",
    "masterPackaging": "M.C.- 180 Pcs",
    "description": "Chrome finish premium health faucet gun with 1-meter stainless steel flexible tube and chrome bracket.",
    "keyFeatures": [
      "Full chrome finish spray gun",
      "Includes 1 meter stainless steel flexible tube",
      "High-spec commercial design (Upcoming Collection)",
      "Inner box packaging: 90 Pcs"
    ],
    "isFeatured": false,
    "image": "/assets/products/health_faucet_3005_w.png",
    "gallery": [
      "/assets/products/health_faucet_3005_w.png",
      "/assets/catalogue_pages/page_12_health_faucets.png"
    ],
    "specifications": {
      "Product Code": "3005-W",
      "Accessories Included": "With Chrome Shower Tube 1mtr. & ABS Hook (Upcoming Collection)",
      "Inner Box Packaging": "Inner Box: 90 Pcs",
      "Master Carton": "M.C.- 180 Pcs",
      "Pressure Rating": "Tested to 10 Bar burst pressure",
      "Application": "Toilet Bidet Hygiene"
    }
  },
  {
    "id": "prod-health-503",
    "slug": "health-faucet-503-american-jet-spray-1-ft",
    "code": "503",
    "name": "American JET Spray 1 ft",
    "category": "PTMT Taps and Showers",
    "categorySlug": "ptmt-taps-and-showers",
    "collection": "Health Faucet Collection",
    "collectionSlug": "health-faucets",
    "modelFamily": "Health Faucet",
    "type": "1 ft Spray with Mounting Clamp",
    "mrp": 369,
    "innerPackaging": "S.C.- 10",
    "masterPackaging": "M.C.- 90",
    "description": "American style 1-foot toilet jet spray with stainless steel braided hose and commode mounting bracket.",
    "keyFeatures": [
      "1 ft high pressure flexible hose",
      "Heavy brass spray tip for focused stream",
      "Universal commode hinge clamp bracket",
      "Convenient hygiene next to toilet seat"
    ],
    "isFeatured": true,
    "image": "/assets/products/jet_spray_503.png",
    "gallery": [
      "/assets/products/jet_spray_503.png",
      "/assets/catalogue_pages/page_12_health_faucets.png"
    ],
    "specifications": {
      "Product Code": "503",
      "Accessories Included": "1 ft Spray with Mounting Clamp",
      "Inner Box Packaging": "S.C.- 10",
      "Master Carton": "M.C.- 90",
      "Pressure Rating": "Tested to 10 Bar burst pressure",
      "Application": "Toilet Bidet Hygiene"
    }
  },
  {
    "id": "prod-shower-501",
    "slug": "ptmt-shower-501-ptmt-shower-4x4",
    "code": "501",
    "name": "PTMT Shower 4X4",
    "category": "PTMT Taps and Showers",
    "categorySlug": "ptmt-taps-and-showers",
    "collection": "Health Faucet Collection",
    "collectionSlug": "health-faucets",
    "modelFamily": "PTMT Shower",
    "mrp": 380,
    "innerPackaging": "Packaging: 30 Pcs",
    "masterPackaging": "M.C.- 120 Pcs",
    "description": "Overhead rainfall shower with swivel ball joint and 4x4 inch faceplate.",
    "keyFeatures": [
      "4x4 inch compact rainfall faceplate",
      "Swivel brass ball joint for angle adjustment",
      "Anti-clog silicone water jets",
      "Standard 1/2 inch shower arm thread"
    ],
    "isFeatured": false,
    "image": "/assets/products/shower_ptmt_501_502.png",
    "gallery": [
      "/assets/products/shower_ptmt_501_502.png",
      "/assets/catalogue_pages/page_15_showers_jet_spray.png"
    ],
    "specifications": {
      "Product Code": "501",
      "Size": "4x4 Inch",
      "Swivel Joint": "Adjustable Brass Ball Joint",
      "Packaging": "Packaging: 30 Pcs",
      "Thread": "1/2 inch BSP Standard"
    }
  },
  {
    "id": "prod-shower-502",
    "slug": "ptmt-shower-502-ptmt-shower-6x6",
    "code": "502",
    "name": "PTMT Shower 6X6",
    "category": "PTMT Taps and Showers",
    "categorySlug": "ptmt-taps-and-showers",
    "collection": "Health Faucet Collection",
    "collectionSlug": "health-faucets",
    "modelFamily": "PTMT Shower",
    "mrp": 530,
    "innerPackaging": "Packaging: 30 Pcs",
    "masterPackaging": "M.C.- 120 Pcs",
    "description": "Wide-spread 6x6 inch overhead rainfall shower with self-cleaning nozzles.",
    "keyFeatures": [
      "6x6 inch broad coverage shower head",
      "Soothing drenching rain pattern",
      "Rust-free polymer construction",
      "Easy angle adjust swivel ball joint"
    ],
    "isFeatured": true,
    "image": "/assets/products/shower_ptmt_501_502.png",
    "gallery": [
      "/assets/products/shower_ptmt_501_502.png",
      "/assets/catalogue_pages/page_15_showers_jet_spray.png"
    ],
    "specifications": {
      "Product Code": "502",
      "Size": "6x6 Inch",
      "Swivel Joint": "Adjustable Brass Ball Joint",
      "Packaging": "Packaging: 30 Pcs",
      "Thread": "1/2 inch BSP Standard"
    }
  },
  {
    "id": "prod-pipe-cp-06",
    "slug": "connection-pipe-cp-06-6-inches-connection-pipe",
    "code": "CP-06",
    "name": "6 Inches Connection Pipe",
    "category": "Connection Pipes and Waste Pipes",
    "categorySlug": "connection-pipes-and-waste-pipes",
    "collection": "Tougher Connection Pipes",
    "collectionSlug": "connection-pipes",
    "modelFamily": "70\u00b0 Heat Resistant Pipe",
    "type": "6 Inches (150 mm) - Tested upto 70\u00b0C",
    "mrp": 90,
    "innerPackaging": "Inner Pouch: 2 Pcs",
    "masterPackaging": "Master Box: 100 Pcs",
    "description": "Heavy-duty 6 Inches (150 mm) braided flexible connection pipe tested up to 70\u00b0C heat resistance, engineered to handle geyser hot water cycles and high water pressure without cracking.",
    "keyFeatures": [
      "Tested up to 70\u00b0C heat resistance for geysers",
      "Leak proof crimped brass / polymer nuts",
      "Durable high tensile braided outer sleeve",
      "Available in White and Black options",
      "Inner Pouch Pack of 2, Master Box Pack"
    ],
    "isFeatured": false,
    "image": "/assets/products/connection_pipe_braided.png",
    "gallery": [
      "/assets/products/connection_pipe_braided.png",
      "/assets/catalogue_pages/page_09_pipes_poster.png",
      "/assets/catalogue_pages/page_10_connection_pipes.png"
    ],
    "specifications": {
      "Product Code": "CP-06",
      "Length": "6 Inches (150 mm)",
      "Temperature Tolerance": "Tested up to 70\u00b0C",
      "Inner Pouch Pack": "Inner Pouch: 2 Pcs",
      "Master Box Pack": "Master Box: 100 Pcs",
      "Inlet Fitting": "1/2 inch BSP Brass Nut with Rubber Washer",
      "Available Colours": "White and Black"
    }
  },
  {
    "id": "prod-pipe-cp-12",
    "slug": "connection-pipe-cp-12-12-inches-connection-pipe",
    "code": "CP-12",
    "name": "12 Inches Connection Pipe",
    "category": "Connection Pipes and Waste Pipes",
    "categorySlug": "connection-pipes-and-waste-pipes",
    "collection": "Tougher Connection Pipes",
    "collectionSlug": "connection-pipes",
    "modelFamily": "70\u00b0 Heat Resistant Pipe",
    "type": "12 Inches (300 mm) - Tested upto 70\u00b0C",
    "mrp": 105,
    "innerPackaging": "Inner Pouch: 2 Pcs",
    "masterPackaging": "Master Box: 150 Pcs",
    "description": "Heavy-duty 12 Inches (300 mm) braided flexible connection pipe tested up to 70\u00b0C heat resistance, engineered to handle geyser hot water cycles and high water pressure without cracking.",
    "keyFeatures": [
      "Tested up to 70\u00b0C heat resistance for geysers",
      "Leak proof crimped brass / polymer nuts",
      "Durable high tensile braided outer sleeve",
      "Available in White and Black options",
      "Inner Pouch Pack of 2, Master Box Pack"
    ],
    "isFeatured": false,
    "image": "/assets/products/connection_pipe_braided.png",
    "gallery": [
      "/assets/products/connection_pipe_braided.png",
      "/assets/catalogue_pages/page_09_pipes_poster.png",
      "/assets/catalogue_pages/page_10_connection_pipes.png"
    ],
    "specifications": {
      "Product Code": "CP-12",
      "Length": "12 Inches (300 mm)",
      "Temperature Tolerance": "Tested up to 70\u00b0C",
      "Inner Pouch Pack": "Inner Pouch: 2 Pcs",
      "Master Box Pack": "Master Box: 150 Pcs",
      "Inlet Fitting": "1/2 inch BSP Brass Nut with Rubber Washer",
      "Available Colours": "White and Black"
    }
  },
  {
    "id": "prod-pipe-cp-18",
    "slug": "connection-pipe-cp-18-18-inches-connection-pipe",
    "code": "CP-18",
    "name": "18 Inches Connection Pipe",
    "category": "Connection Pipes and Waste Pipes",
    "categorySlug": "connection-pipes-and-waste-pipes",
    "collection": "Tougher Connection Pipes",
    "collectionSlug": "connection-pipes",
    "modelFamily": "70\u00b0 Heat Resistant Pipe",
    "type": "18 Inches (450 mm) - Tested upto 70\u00b0C",
    "mrp": 120,
    "innerPackaging": "Inner Pouch: 2 Pcs",
    "masterPackaging": "Master Box: 120 Pcs",
    "description": "Heavy-duty 18 Inches (450 mm) braided flexible connection pipe tested up to 70\u00b0C heat resistance, engineered to handle geyser hot water cycles and high water pressure without cracking.",
    "keyFeatures": [
      "Tested up to 70\u00b0C heat resistance for geysers",
      "Leak proof crimped brass / polymer nuts",
      "Durable high tensile braided outer sleeve",
      "Available in White and Black options",
      "Inner Pouch Pack of 2, Master Box Pack"
    ],
    "isFeatured": true,
    "image": "/assets/products/connection_pipe_braided.png",
    "gallery": [
      "/assets/products/connection_pipe_braided.png",
      "/assets/catalogue_pages/page_09_pipes_poster.png",
      "/assets/catalogue_pages/page_10_connection_pipes.png"
    ],
    "specifications": {
      "Product Code": "CP-18",
      "Length": "18 Inches (450 mm)",
      "Temperature Tolerance": "Tested up to 70\u00b0C",
      "Inner Pouch Pack": "Inner Pouch: 2 Pcs",
      "Master Box Pack": "Master Box: 120 Pcs",
      "Inlet Fitting": "1/2 inch BSP Brass Nut with Rubber Washer",
      "Available Colours": "White and Black"
    }
  },
  {
    "id": "prod-pipe-cp-24",
    "slug": "connection-pipe-cp-24-24-inches-connection-pipe",
    "code": "CP-24",
    "name": "24 Inches Connection Pipe",
    "category": "Connection Pipes and Waste Pipes",
    "categorySlug": "connection-pipes-and-waste-pipes",
    "collection": "Tougher Connection Pipes",
    "collectionSlug": "connection-pipes",
    "modelFamily": "70\u00b0 Heat Resistant Pipe",
    "type": "24 Inches (600 mm) - Tested upto 70\u00b0C",
    "mrp": 135,
    "innerPackaging": "Inner Pouch: 2 Pcs",
    "masterPackaging": "Master Box: 100 Pcs",
    "description": "Heavy-duty 24 Inches (600 mm) braided flexible connection pipe tested up to 70\u00b0C heat resistance, engineered to handle geyser hot water cycles and high water pressure without cracking.",
    "keyFeatures": [
      "Tested up to 70\u00b0C heat resistance for geysers",
      "Leak proof crimped brass / polymer nuts",
      "Durable high tensile braided outer sleeve",
      "Available in White and Black options",
      "Inner Pouch Pack of 2, Master Box Pack"
    ],
    "isFeatured": true,
    "image": "/assets/products/connection_pipe_braided.png",
    "gallery": [
      "/assets/products/connection_pipe_braided.png",
      "/assets/catalogue_pages/page_09_pipes_poster.png",
      "/assets/catalogue_pages/page_10_connection_pipes.png"
    ],
    "specifications": {
      "Product Code": "CP-24",
      "Length": "24 Inches (600 mm)",
      "Temperature Tolerance": "Tested up to 70\u00b0C",
      "Inner Pouch Pack": "Inner Pouch: 2 Pcs",
      "Master Box Pack": "Master Box: 100 Pcs",
      "Inlet Fitting": "1/2 inch BSP Brass Nut with Rubber Washer",
      "Available Colours": "White and Black"
    }
  },
  {
    "id": "prod-pipe-cp-30",
    "slug": "connection-pipe-cp-30-30-inches-connection-pipe",
    "code": "CP-30",
    "name": "30 Inches Connection Pipe",
    "category": "Connection Pipes and Waste Pipes",
    "categorySlug": "connection-pipes-and-waste-pipes",
    "collection": "Tougher Connection Pipes",
    "collectionSlug": "connection-pipes",
    "modelFamily": "70\u00b0 Heat Resistant Pipe",
    "type": "30 Inches (750 mm) - Tested upto 70\u00b0C",
    "mrp": 145,
    "innerPackaging": "Inner Pouch: 2 Pcs",
    "masterPackaging": "Master Box: 100 Pcs",
    "description": "Heavy-duty 30 Inches (750 mm) braided flexible connection pipe tested up to 70\u00b0C heat resistance, engineered to handle geyser hot water cycles and high water pressure without cracking.",
    "keyFeatures": [
      "Tested up to 70\u00b0C heat resistance for geysers",
      "Leak proof crimped brass / polymer nuts",
      "Durable high tensile braided outer sleeve",
      "Available in White and Black options",
      "Inner Pouch Pack of 2, Master Box Pack"
    ],
    "isFeatured": false,
    "image": "/assets/products/connection_pipe_braided.png",
    "gallery": [
      "/assets/products/connection_pipe_braided.png",
      "/assets/catalogue_pages/page_09_pipes_poster.png",
      "/assets/catalogue_pages/page_10_connection_pipes.png"
    ],
    "specifications": {
      "Product Code": "CP-30",
      "Length": "30 Inches (750 mm)",
      "Temperature Tolerance": "Tested up to 70\u00b0C",
      "Inner Pouch Pack": "Inner Pouch: 2 Pcs",
      "Master Box Pack": "Master Box: 100 Pcs",
      "Inlet Fitting": "1/2 inch BSP Brass Nut with Rubber Washer",
      "Available Colours": "White and Black"
    }
  },
  {
    "id": "prod-pipe-cp-36",
    "slug": "connection-pipe-cp-36-36-inches-connection-pipe",
    "code": "CP-36",
    "name": "36 Inches Connection Pipe",
    "category": "Connection Pipes and Waste Pipes",
    "categorySlug": "connection-pipes-and-waste-pipes",
    "collection": "Tougher Connection Pipes",
    "collectionSlug": "connection-pipes",
    "modelFamily": "70\u00b0 Heat Resistant Pipe",
    "type": "36 Inches (900 mm) - Tested upto 70\u00b0C",
    "mrp": 160,
    "innerPackaging": "Inner Pouch: 2 Pcs",
    "masterPackaging": "Master Box: 80 Pcs",
    "description": "Heavy-duty 36 Inches (900 mm) braided flexible connection pipe tested up to 70\u00b0C heat resistance, engineered to handle geyser hot water cycles and high water pressure without cracking.",
    "keyFeatures": [
      "Tested up to 70\u00b0C heat resistance for geysers",
      "Leak proof crimped brass / polymer nuts",
      "Durable high tensile braided outer sleeve",
      "Available in White and Black options",
      "Inner Pouch Pack of 2, Master Box Pack"
    ],
    "isFeatured": false,
    "image": "/assets/products/connection_pipe_braided.png",
    "gallery": [
      "/assets/products/connection_pipe_braided.png",
      "/assets/catalogue_pages/page_09_pipes_poster.png",
      "/assets/catalogue_pages/page_10_connection_pipes.png"
    ],
    "specifications": {
      "Product Code": "CP-36",
      "Length": "36 Inches (900 mm)",
      "Temperature Tolerance": "Tested up to 70\u00b0C",
      "Inner Pouch Pack": "Inner Pouch: 2 Pcs",
      "Master Box Pack": "Master Box: 80 Pcs",
      "Inlet Fitting": "1/2 inch BSP Brass Nut with Rubber Washer",
      "Available Colours": "White and Black"
    }
  },
  {
    "id": "prod-pipe-cp-48",
    "slug": "connection-pipe-cp-48-48-inches-connection-pipe",
    "code": "CP-48",
    "name": "48 Inches Connection Pipe",
    "category": "Connection Pipes and Waste Pipes",
    "categorySlug": "connection-pipes-and-waste-pipes",
    "collection": "Tougher Connection Pipes",
    "collectionSlug": "connection-pipes",
    "modelFamily": "70\u00b0 Heat Resistant Pipe",
    "type": "48 Inches (1200 mm) - Tested upto 70\u00b0C",
    "mrp": 182,
    "innerPackaging": "Inner Pouch: 2 Pcs",
    "masterPackaging": "Master Box: 60 Pcs",
    "description": "Heavy-duty 48 Inches (1200 mm) braided flexible connection pipe tested up to 70\u00b0C heat resistance, engineered to handle geyser hot water cycles and high water pressure without cracking.",
    "keyFeatures": [
      "Tested up to 70\u00b0C heat resistance for geysers",
      "Leak proof crimped brass / polymer nuts",
      "Durable high tensile braided outer sleeve",
      "Available in White and Black options",
      "Inner Pouch Pack of 2, Master Box Pack"
    ],
    "isFeatured": false,
    "image": "/assets/products/connection_pipe_braided.png",
    "gallery": [
      "/assets/products/connection_pipe_braided.png",
      "/assets/catalogue_pages/page_09_pipes_poster.png",
      "/assets/catalogue_pages/page_10_connection_pipes.png"
    ],
    "specifications": {
      "Product Code": "CP-48",
      "Length": "48 Inches (1200 mm)",
      "Temperature Tolerance": "Tested up to 70\u00b0C",
      "Inner Pouch Pack": "Inner Pouch: 2 Pcs",
      "Master Box Pack": "Master Box: 60 Pcs",
      "Inlet Fitting": "1/2 inch BSP Brass Nut with Rubber Washer",
      "Available Colours": "White and Black"
    }
  },
  {
    "id": "prod-pipe-cp-60",
    "slug": "connection-pipe-cp-60-60-inches-connection-pipe",
    "code": "CP-60",
    "name": "60 Inches Connection Pipe",
    "category": "Connection Pipes and Waste Pipes",
    "categorySlug": "connection-pipes-and-waste-pipes",
    "collection": "Tougher Connection Pipes",
    "collectionSlug": "connection-pipes",
    "modelFamily": "70\u00b0 Heat Resistant Pipe",
    "type": "60 Inches (1500 mm) - Tested upto 70\u00b0C",
    "mrp": 192,
    "innerPackaging": "Inner Pouch: 2 Pcs",
    "masterPackaging": "Master Box: 60 Pcs",
    "description": "Heavy-duty 60 Inches (1500 mm) braided flexible connection pipe tested up to 70\u00b0C heat resistance, engineered to handle geyser hot water cycles and high water pressure without cracking.",
    "keyFeatures": [
      "Tested up to 70\u00b0C heat resistance for geysers",
      "Leak proof crimped brass / polymer nuts",
      "Durable high tensile braided outer sleeve",
      "Available in White and Black options",
      "Inner Pouch Pack of 2, Master Box Pack"
    ],
    "isFeatured": false,
    "image": "/assets/products/connection_pipe_braided.png",
    "gallery": [
      "/assets/products/connection_pipe_braided.png",
      "/assets/catalogue_pages/page_09_pipes_poster.png",
      "/assets/catalogue_pages/page_10_connection_pipes.png"
    ],
    "specifications": {
      "Product Code": "CP-60",
      "Length": "60 Inches (1500 mm)",
      "Temperature Tolerance": "Tested up to 70\u00b0C",
      "Inner Pouch Pack": "Inner Pouch: 2 Pcs",
      "Master Box Pack": "Master Box: 60 Pcs",
      "Inlet Fitting": "1/2 inch BSP Brass Nut with Rubber Washer",
      "Available Colours": "White and Black"
    }
  },
  {
    "id": "prod-acc-505",
    "slug": "hardware-505-suction-waste-pipe",
    "code": "505",
    "name": "Suction Waste Pipe",
    "category": "Connection Pipes and Waste Pipes",
    "categorySlug": "connection-pipes-and-waste-pipes",
    "collection": "Flushing Cisterns & Seat Covers",
    "collectionSlug": "cisterns-sanitary",
    "modelFamily": "Hardware & Accessories",
    "mrp": 110,
    "innerPackaging": "S.C.- 60",
    "masterPackaging": "M.C.- 360",
    "description": "Heavy suction waste pipe with leak-proof collar designed for washbasins and kitchen sinks.",
    "keyFeatures": [
      "Ribbed suction design for smooth drainage",
      "Heavy duty non-collapsing polymer",
      "Standard washbasin coupling fit",
      "S.C.- 60 / M.C.- 360 trade packing"
    ],
    "isFeatured": true,
    "image": "/assets/products/accessory_505_suction_pipe.png",
    "gallery": [
      "/assets/products/accessory_505_suction_pipe.png",
      "/assets/catalogue_pages/page_16_accessories.png"
    ],
    "specifications": {
      "Product Code": "505",
      "Packaging (S.C.)": "S.C.- 60",
      "Master Carton (M.C.)": "M.C.- 360",
      "Standard Compatibility": "Standard Indian Plumbing Fittings"
    }
  },
  {
    "id": "prod-acc-506",
    "slug": "hardware-506-collapsible-waste-pipe",
    "code": "506",
    "name": "Collapsible Waste Pipe",
    "category": "Connection Pipes and Waste Pipes",
    "categorySlug": "connection-pipes-and-waste-pipes",
    "collection": "Flushing Cisterns & Seat Covers",
    "collectionSlug": "cisterns-sanitary",
    "modelFamily": "Hardware & Accessories",
    "mrp": 115,
    "innerPackaging": "S.C.- 50",
    "masterPackaging": "M.C.- 250",
    "description": "Extendable accordion collapsible waste pipe providing flexible routing in tight sink cabinets.",
    "keyFeatures": [
      "Expandable and bendable accordion tube",
      "Easy hand-tightening sink adapter",
      "Adapts to misaligned floor drain outlets",
      "S.C.- 50 / M.C.- 250 trade packaging"
    ],
    "isFeatured": false,
    "image": "/assets/products/accessory_506_collapsible_pipe.png",
    "gallery": [
      "/assets/products/accessory_506_collapsible_pipe.png",
      "/assets/catalogue_pages/page_16_accessories.png"
    ],
    "specifications": {
      "Product Code": "506",
      "Packaging (S.C.)": "S.C.- 50",
      "Master Carton (M.C.)": "M.C.- 250",
      "Standard Compatibility": "Standard Indian Plumbing Fittings"
    }
  },
  {
    "id": "prod-acc-507_s_s_",
    "slug": "hardware-507-s-s--fastner-s.s.-(stainless-steel)",
    "code": "507 S.S.",
    "name": "Fastner S.S. (Stainless Steel)",
    "category": "Couplings and Installation Hardware",
    "categorySlug": "couplings-and-installation-hardware",
    "collection": "Metro+ Collection",
    "collectionSlug": "metro-plus",
    "modelFamily": "Hardware & Accessories",
    "mrp": 149,
    "innerPackaging": "Master Pack",
    "masterPackaging": "M.C.- 100",
    "description": "High tensile Stainless Steel wall mounting fastener kit for commodes, cisterns, and washbasins.",
    "keyFeatures": [
      "Corrosion-proof Stainless Steel (S.S.) bolts",
      "Heavy nylon wall expansion plugs",
      "High load-bearing capacity",
      "Master carton pack of 100 sets"
    ],
    "isFeatured": false,
    "image": "/assets/products/accessory_507_508_fastner.png",
    "gallery": [
      "/assets/products/accessory_507_508_fastner.png",
      "/assets/catalogue_pages/page_16_accessories.png"
    ],
    "specifications": {
      "Product Code": "507 S.S.",
      "Packaging (S.C.)": "Master Pack",
      "Master Carton (M.C.)": "M.C.- 100",
      "Standard Compatibility": "Standard Indian Plumbing Fittings"
    }
  },
  {
    "id": "prod-acc-508_m_s_",
    "slug": "hardware-508-m-s--fastner-m.s.-(mild-steel)",
    "code": "508 M.S.",
    "name": "Fastner M.S. (Mild Steel)",
    "category": "Couplings and Installation Hardware",
    "categorySlug": "couplings-and-installation-hardware",
    "collection": "Metro+ Collection",
    "collectionSlug": "metro-plus",
    "modelFamily": "Hardware & Accessories",
    "mrp": 99,
    "innerPackaging": "Master Pack",
    "masterPackaging": "M.C.- 100",
    "description": "Cost-effective Mild Steel wall mounting fastener bolt set for sanitary fixtures.",
    "keyFeatures": [
      "Durable Mild Steel (M.S.) zinc coated",
      "Includes heavy expansion wall anchors",
      "Standardized plumbing installation size",
      "Master carton pack of 100 sets"
    ],
    "isFeatured": false,
    "image": "/assets/products/accessory_507_508_fastner.png",
    "gallery": [
      "/assets/products/accessory_507_508_fastner.png",
      "/assets/catalogue_pages/page_16_accessories.png"
    ],
    "specifications": {
      "Product Code": "508 M.S.",
      "Packaging (S.C.)": "Master Pack",
      "Master Carton (M.C.)": "M.C.- 100",
      "Standard Compatibility": "Standard Indian Plumbing Fittings"
    }
  },
  {
    "id": "prod-acc-509",
    "slug": "hardware-509-l&key-fastner",
    "code": "509",
    "name": "L&Key Fastner",
    "category": "Couplings and Installation Hardware",
    "categorySlug": "couplings-and-installation-hardware",
    "collection": "Metro+ Collection",
    "collectionSlug": "metro-plus",
    "modelFamily": "Hardware & Accessories",
    "mrp": 880,
    "innerPackaging": "Master Pack",
    "masterPackaging": "M.C.- 50",
    "description": "Heavy-duty L&Key specialized mounting fastener set for wall-hung toilet pans and concealed installations.",
    "keyFeatures": [
      "Specialized L-Key tightening system",
      "Heavy solid anchor bolts for wall-hung pans",
      "Zero-play rigid installation",
      "Master carton pack of 50 sets"
    ],
    "isFeatured": false,
    "image": "/assets/products/accessory_509_lkey_fastner.png",
    "gallery": [
      "/assets/products/accessory_509_lkey_fastner.png",
      "/assets/catalogue_pages/page_16_accessories.png"
    ],
    "specifications": {
      "Product Code": "509",
      "Packaging (S.C.)": "Master Pack",
      "Master Carton (M.C.)": "M.C.- 50",
      "Standard Compatibility": "Standard Indian Plumbing Fittings"
    }
  },
  {
    "id": "prod-acc-510",
    "slug": "hardware-510-waste-coupling",
    "code": "510",
    "name": "Waste Coupling",
    "category": "Couplings and Installation Hardware",
    "categorySlug": "couplings-and-installation-hardware",
    "collection": "Metro+ Collection",
    "collectionSlug": "metro-plus",
    "modelFamily": "Hardware & Accessories",
    "mrp": 79,
    "innerPackaging": "Master Pack",
    "masterPackaging": "M.C.- 120",
    "description": "Standard washbasin waste coupling with smooth pop-up drain strainer and rubber sealing washer.",
    "keyFeatures": [
      "Smooth drain discharge grill",
      "Standardized basin drain hole fit",
      "Crack and chemical resistant polymer",
      "Master carton pack of 120 pcs"
    ],
    "isFeatured": true,
    "image": "/assets/products/accessory_510_waste_coupling.png",
    "gallery": [
      "/assets/products/accessory_510_waste_coupling.png",
      "/assets/catalogue_pages/page_16_accessories.png"
    ],
    "specifications": {
      "Product Code": "510",
      "Packaging (S.C.)": "Master Pack",
      "Master Carton (M.C.)": "M.C.- 120",
      "Standard Compatibility": "Standard Indian Plumbing Fittings"
    }
  }
];
