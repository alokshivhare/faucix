import json

# Product definitions
products = []

# --- 1. METRO+ COLLECTION (100 Series) ---
metro_items = [
    ("101", "Short Body Bib Tap", 165, "S.C.- 40", "M.C.- 240", "Short body wall-mounted bib tap featuring ergonomic quarter-turn lever and high-grade polymer casting.", ["Smooth quarter-turn ceramic disc motion", "High-efficiency anti-splash aerator", "1/2 inch BSP standardized thread", "Leak-proof dual gasket seal"]),
    ("102", "Long Body Bib Tap", 195, "S.C.- 30", "M.C.- 180", "Extended reach wall bib tap suitable for utility wash areas, balconies, and deep wall recesses.", ["Extended 5-inch projection neck", "Smooth flow anti-splash nozzle", "Sturdy reinforced wall flange", "High chemical and hardness resistance"]),
    ("103", "Angle Body Bib Tap", 165, "S.C.- 60", "M.C.- 360", "Compact angle stop cock designed for geyser inlets, health faucet points, and flush tank isolation.", ["Heavy-duty angle cock body", "Standard 1/2 inch male thread fitting", "Precision flow shutoff control", "Includes matching decorative wall flange"]),
    ("104", "Short Sink Tap", 450, "S.C.- 20", "M.C.- 120", "Wall-mounted kitchen sink tap with compact swivel spout for flexible counter cleaning and rinsing.", ["360-degree smooth swivel spout", "High arc clearing deep kitchen cookware", "Durable polymer threaded inlet", "Tested for continuous daily operation"]),
    ("105", "Swan Tap", 452, "S.C.- 20", "M.C.- 120", "Elegant swan neck basin tap with arched high-spout clearance for bathroom counter basins and vanity sinks.", ["Graceful arched swan spout architecture", "Optimized laminar water stream", "Smooth quarter-turn lever control", "Resistant to limescale and water stains"]),
    ("106", "Ultra Pillar Cock", 260, "S.C.- 20", "M.C.- 120", "Counter-top pillar tap designed for direct installation into washbasins and vanity counters.", ["Sturdy base mount with heavy lock nut", "Smooth ergonomic top lever", "Foam flow aerator for water saving", "High-impact non-rusting polymer body"]),
    ("107", "2 in 1 Bib Tap", 402, "S.C.- 16", "M.C.- 96", "Dual-outlet bib tap providing simultaneous connections for standard bucket filling and a hand shower or washing machine.", ["Dual independent flow control handles", "Standard auxiliary connection point", "Compact wall-mount configuration", "Solid leak-tested brass/polymer core"]),
    ("108", "2 in 1 Angle Tap", 400, "S.C.- 16", "M.C.- 96", "Dual-outlet angle valve connecting health faucets and cisterns from a single plumbing wall inlet.", ["Two outlet ports from one wall connection", "Independent shutoff knobs", "Saves wall tile drilling and extra piping", "High burst pressure resistance"]),
    ("109", "Nozzle Tap", 205, "S.C.- 40", "M.C.- 240", "Wall bib tap with serrated hose nozzle barb for garden hoses, car washing, and cleaning connections.", ["Ribbed hose barb for secure pipe grip", "High volume unrestricted water delivery", "Weather and UV resistant polymer", "Ideal for gardens, garages, and utility sinks"])
]

for code, name, mrp, sc, mc, desc, feats in metro_items:
    products.append({
        "id": f"prod-metro-{code}",
        "slug": f"metro-plus-{code}-{name.lower().replace(' ', '-').replace('/', '-')}",
        "code": code,
        "name": f"{name} (Metro+)",
        "category": "Taps and Faucets",
        "categorySlug": "taps-and-faucets",
        "collection": "Metro+ Collection",
        "collectionSlug": "metro-plus",
        "modelFamily": "Metro+ 100",
        "mrp": mrp,
        "innerPackaging": sc,
        "masterPackaging": mc,
        "description": desc,
        "keyFeatures": feats,
        "isFeatured": code in ["101", "102", "105"],
        "image": f"/assets/products/metro_tap_{code}.png",
        "gallery": [f"/assets/products/metro_tap_{code}.png", "/assets/catalogue_pages/page_04_metro_taps_100.png"],
        "specifications": {
            "Series": "Metro+ Collection (100 Series)",
            "Model Code": code,
            "Material": "Engineering Polymer",
            "Inlet Thread": "1/2 inch BSP Standard",
            "Inner Sub-Carton (S.C.)": sc,
            "Master Carton (M.C.)": mc,
            "Working Pressure": "0.5 to 5 Bar",
            "Finish": "White Body with Royal Blue Handle",
        }
    })

# --- 2. GOLDEN+ COLLECTION (200 Series) ---
golden_items = [
    ("201", "Short Body Bib Tap", 160, "S.C.- 40", "M.C.- 240", "Short body bib tap from the Golden+ series featuring sculpted fluted knob for enhanced tactile grip.", ["Fluted flaring control knob", "Smooth water delivery", "Corrosion-free polymer construction", "1/2 inch standard plumbing thread"]),
    ("202", "Long Body Bib Tap", 190, "S.C.- 30", "M.C.- 180", "Extended body bib tap with fluted knob control, ideal for deep sink counters and utility areas.", ["Extended forward reach", "Ergonomic scalloped knob control", "Anti-splash internal aerator", "Sturdy reinforced wall mounting"]),
    ("203", "Angle Body Bib Tap", 160, "S.C.- 60", "M.C.- 360", "Fluted knob angle valve for precise isolation of sanitary appliances and water heaters.", ["Quick turn on/off knob action", "Compact wall footprint", "High burst pressure resilience", "Includes matching wall flange"]),
    ("204", "Short Sink Tap", 445, "S.C.- 20", "M.C.- 120", "Wall-mounted kitchen sink faucet with fluted control knob and swivel arc spout.", ["360-degree swivel spout", "High flow discharge", "Smooth quarter-turn fluted knob", "Resistant to oil and kitchen detergents"]),
    ("205", "Swan Tap", 447, "S.C.- 20", "M.C.- 120", "Gracefully curved swan neck basin tap styled with the signature Golden+ fluted control knob.", ["High clearance swan neck arch", "Foam flow water-saving aerator", "Smooth rotational action", "Easy to clean stain-resistant surface"]),
    ("206", "Ultra Pillar Cock", 260, "S.C.- 20", "M.C.- 120", "Counter-top basin pillar cock with vertical fluted knob for refined bathroom counters.", ["Table/counter mounted design", "Heavy threaded shank and back nut", "Splash-free columnar water delivery", "Sturdy non-deforming polymer casting"]),
    ("207", "2 in 1 Bib Tap", 397, "S.C.- 16", "M.C.- 96", "Dual-control bib tap with dual fluted knobs for dual outlet convenience.", ["Two independent fluted flow controls", "Separate bucket and hand spray outlets", "Eliminates need for extra plumbing line", "Heavy internal valve seating"]),
    ("208", "2 in 1 Angle Tap", 395, "S.C.- 16", "M.C.- 96", "Dual-outlet angle stop valve with dual fluted knobs for sanitary installations.", ["Dual outlet isolation from one inlet", "Dual independent shutoff valves", "Standardized 1/2 inch threading", "Pressure tested for high-rise buildings"]),
    ("209", "Nozzle Tap", 200, "S.C.- 40", "M.C.- 240", "Fluted knob bib tap with serrated hose nozzle adapter for garden and utility hoses.", ["Ribbed barb for 1/2 inch and 3/4 inch pipes", "Strong hose grip prevent slippage", "Fluted grip knob for wet hands", "High weather and UV endurance"])
]

for code, name, mrp, sc, mc, desc, feats in golden_items:
    products.append({
        "id": f"prod-golden-{code}",
        "slug": f"golden-plus-{code}-{name.lower().replace(' ', '-').replace('/', '-')}",
        "code": code,
        "name": f"{name} (Golden+)",
        "category": "Taps and Faucets",
        "categorySlug": "taps-and-faucets",
        "collection": "Golden+ Collection",
        "collectionSlug": "golden-series",
        "modelFamily": "Golden+ 200",
        "mrp": mrp,
        "innerPackaging": sc,
        "masterPackaging": mc,
        "description": desc,
        "keyFeatures": feats,
        "isFeatured": code in ["201", "205"],
        "image": f"/assets/products/golden_tap_{code}.png",
        "gallery": [f"/assets/products/golden_tap_{code}.png", "/assets/catalogue_pages/page_06_golden_taps_200.png"],
        "specifications": {
            "Series": "Golden+ Collection (200 Series)",
            "Model Code": code,
            "Material": "Virgin Engineering Polymer",
            "Handle Style": "Sculpted Fluted Scallop Knob",
            "Inlet Thread": "1/2 inch BSP Standard",
            "Inner Sub-Carton (S.C.)": sc,
            "Master Carton (M.C.)": mc,
            "Finish": "White Body with Royal Blue Fluted Knob",
        }
    })

# --- 3. SMART BOPP COLLECTION (300 Series) ---
smart_items = [
    ("301", "Short Body Bib Tap", 120, "S.C.- 80", "M.C.- 480", "Economical short body bib tap manufactured with durable BOPP polymer, designed for project supplies.", ["Tough BOPP polymer composition", "Smooth quarter-turn operation", "High volume trade carton packing", "Standard 1/2 inch inlet"]),
    ("302", "Long Body Bib Tap", 135, "S.C.- 60", "M.C.- 360", "BOPP long body tap offering extended reach at value pricing for multi-unit housing and commercial setups.", ["Long spout projection", "Smooth rotary action", "Corrosion and rust proof", "Packaged in high-capacity cartons"]),
    ("303", "Angle Body Bib Tap", 120, "S.C.- 100", "M.C.- 600", "Cost-effective angle stop cock with high master carton capacity of 600 pcs, ideal for large contractors.", ["Rapid shut-off flow control", "Heavy packaging count (600 M.C.)", "Standard 1/2 inch connection", "Includes wall flange"]),
    ("304", "Short Sink Tap", 325, "S.C.- 30", "M.C.- 180", "BOPP series kitchen sink tap with reliable swivel neck for residential and commercial sculleries.", ["Swivel movement spout", "High flow discharge", "Smooth water control handle", "Chemical and hard water resistant"]),
    ("305", "Swan Tap", 327, "S.C.- 30", "M.C.- 180", "Swan neck basin tap from the Smart BOPP series, combining graceful aesthetics with budget-friendly procurement.", ["Arched swan neck profile", "Easy quarter-turn control", "Non-scaling internal waterway", "Standard basin deck/wall mount"]),
    ("306", "Ultra Pillar Cock", 145, "S.C.- 70", "M.C.- 420", "Counter basin pillar tap engineered from tough BOPP polymer for reliable long-term service.", ["Vertical pillar cock format", "Tight-fitting counter base washer", "Consistent splash-free laminar flow", "Master box packing of 420 pcs"]),
    ("307", "2 in 1 Bib Tap", 305, "S.C.- 25", "M.C.- 150", "Budget-conscious 2-in-1 bib tap delivering two controllable water ports from one plumbing point.", ["Two outlet water connections", "Dual independent control handles", "Compact wall-mount profile", "Ideal for utility and bathroom points"]),
    ("308", "2 in 1 Angle Tap", 302, "S.C.- 25", "M.C.- 150", "Dual-port angle valve from the Smart BOPP series, providing reliable two-way water feed.", ["Splits one line into two controllable ports", "Independent quarter-turn valves", "High burst pressure resistance", "Durable polymer body"]),
    ("309", "Nozzle Tap", 145, "S.C.- 70", "M.C.- 420", "BOPP nozzle bib tap fitted with garden pipe barb for outdoor and utility cleaning applications.", ["Serrated barb for hose grip", "Unrestricted flow delivery", "UV and heat resistant BOPP body", "Master carton of 420 pcs"])
]

for code, name, mrp, sc, mc, desc, feats in smart_items:
    products.append({
        "id": f"prod-smart-{code}",
        "slug": f"smart-bopp-{code}-{name.lower().replace(' ', '-').replace('/', '-')}",
        "code": code,
        "name": f"{name} (Smart BOPP)",
        "category": "Taps and Faucets",
        "categorySlug": "taps-and-faucets",
        "collection": "Faucix Smart Collection",
        "collectionSlug": "smart-collection",
        "modelFamily": "Smart BOPP 300",
        "mrp": mrp,
        "innerPackaging": sc,
        "masterPackaging": mc,
        "description": desc,
        "keyFeatures": feats,
        "isFeatured": code in ["301", "302"],
        "image": f"/assets/products/smart_tap_{code}.png",
        "gallery": [f"/assets/products/smart_tap_{code}.png", "/assets/catalogue_pages/page_08_metro_smart_taps_300.png"],
        "specifications": {
            "Series": "Smart BOPP Collection (300 Series)",
            "Model Code": code,
            "Material": "BOPP Polymer Engineering",
            "Inlet Thread": "1/2 inch BSP Standard",
            "Inner Sub-Carton (S.C.)": sc,
            "Master Carton (M.C.)": mc,
            "Finish": "White Body with Blue Control Lever",
        }
    })

# --- 4. FLUSHING CISTERNS (400 Series) ---
cistern_items = [
    ("401", "ROYAL Side Handle Cistern", 1425, "S.C.- 10", "M.C.- 250", "8.5 Litres", "Side-handle flushing cistern", "Flagship side-handle flushing cistern built with an integrated air freshener, side-inlet mechanism, and heavy body construction for smooth daily flushing.", ["Integrated air freshener", "Side inlet design", "Heavy body construction", "Smooth and consistent flushing", "8.5 Litres reservoir capacity"], True, "cistern_401_royal.png"),
    ("402", "ROYAL GOLD Side Handle Cistern", 1700, "S.C.- 10", "M.C.- 250", "10 Litres", "Side-handle flushing cistern", "Premium 10-litre side-handle flushing cistern with a built-in air freshener system, heavy body construction, and side-inlet flush mechanism.", ["Built-in air freshener system", "Side-inlet flushing mechanism", "Premium heavy body construction", "10 Litres large capacity reservoir", "Smooth lever actuation"], True, "cistern_402_royal_gold.png"),
    ("403", "PREMIUM Top Push Cistern", 2150, "S.C.- 10", "M.C.- 250", "10 Litres", "Top-push single-button flushing cistern", "Modern top-push cistern with a single-button actuator and 10-litre reservoir capacity designed for sleek modern bathrooms.", ["Top-push single-button operation", "10 Litres water capacity", "Modern slimline aesthetic with aqua trim", "Rapid water discharge valve", "Anti-leak silicone seals"], True, "cistern_403_premium.png"),
    ("404", "CLASSIC Dual Push Cistern", 2450, "S.C.- 10", "M.C.- 250", None, "Dual-push water saving flushing cistern", "Dual-push flushing cistern engineered for water conservation, featuring half-flush and full-flush button controls.", ["Dual-push flush mechanism (half & full flush)", "Water conservation engineering", "Durable non-yellowing polymer casing", "Smooth dual push button", "Quiet reservoir filling"], True, "cistern_404_classic.png"),
    ("405", "ANTIQUE Front Push Cistern", 1725, "S.C.- 10", "M.C.- 250", None, "Front-push flushing cistern", "Front-push flushing cistern featuring distinctive black and gold antique styling accents for luxury heritage bathrooms.", ["Front-mounted push button", "Distinctive black/gold antique style trim", "Heavy polymer structure", "Smooth discharge cycle", "Includes wall mounting bracket"], False, "cistern_405_antique.png"),
    ("406", "ROYAL Top Push Cistern", 1700, "S.C.- 10", "M.C.- 250", None, "Top-push flushing cistern", "Clean white top-push flushing cistern engineered for effortless actuation and dependable flush cycles.", ["Top-push flushing button", "Compact space-saving wall profile", "Heavy-duty fill valve and float assembly", "Standardized S.C.-10 / M.C.-250 trade pack"], False, "cistern_406_royal_top.png"),
]

for code, name, mrp, sc, mc, cap, typ, desc, feats, feat_flag, img in cistern_items:
    prod = {
        "id": f"prod-cistern-{code}",
        "slug": f"cistern-{code}-{name.lower().replace(' ', '-')}",
        "code": code,
        "name": name,
        "category": "Flushing Cisterns",
        "categorySlug": "flushing-cisterns",
        "collection": "Flushing Cisterns & Seat Covers",
        "collectionSlug": "cisterns-sanitary",
        "modelFamily": "FAUCIX Cistern",
        "type": typ,
        "mrp": mrp,
        "innerPackaging": sc,
        "masterPackaging": mc,
        "description": desc,
        "keyFeatures": feats,
        "isFeatured": feat_flag,
        "image": f"/assets/products/{img}",
        "gallery": [f"/assets/products/{img}", "/assets/catalogue_pages/page_13_cisterns_1.png"],
        "specifications": {
            "Product Code": code,
            "Flush Mechanism": typ,
            "Inner Sub-Carton (S.C.)": sc,
            "Master Carton (M.C.)": mc,
            "Body Material": "UV-Stabilized High Grade Polymer",
            "Mounting": "Wall Mounted with Concealed Bracket",
        }
    }
    if cap:
        prod["capacity"] = cap
        prod["specifications"]["Capacity"] = cap
    products.append(prod)

# --- 5. TOILET SEAT COVERS (400 Series) ---
seat_items = [
    ("407", "EWC Seat Cover", 840, "S.C.- 20", "M.C.- 300", "Ergonomic European Water Closet (EWC) seat cover with sturdy hinges and stain-resistant smooth polymer finish.", ["Ergonomic oval contour for maximum comfort", "Non-yellowing, chemical resistant polymer", "Heavy-duty adjustable hinge bolts", "Buffer pads prevent pan impact and noise", "S.C.- 20 / M.C.- 300 trade packaging"], "seat_cover_407_ewc.png"),
    ("408", "Anglo Indian Seat Cover", 840, "S.C.- 20", "M.C.- 300", "Specially profiled seat cover designed for Anglo-Indian commode pans with reinforced hinge assembly.", ["Custom profile for Anglo-Indian pans", "Solid non-cracking polymer construction", "Stain resistant, easy-clean surface", "Universal adjustable hinge fixtures", "Master carton of 300 pcs"], "seat_cover_408_anglo.png"),
]

for code, name, mrp, sc, mc, desc, feats, img in seat_items:
    products.append({
        "id": f"prod-seat-{code}",
        "slug": f"seat-cover-{code}-{name.lower().replace(' ', '-')}",
        "code": code,
        "name": name,
        "category": "Toilet Seat Covers",
        "categorySlug": "toilet-seat-covers",
        "collection": "Flushing Cisterns & Seat Covers",
        "collectionSlug": "cisterns-sanitary",
        "modelFamily": "Seat Cover",
        "mrp": mrp,
        "innerPackaging": sc,
        "masterPackaging": mc,
        "description": desc,
        "keyFeatures": feats,
        "isFeatured": code == "407",
        "image": f"/assets/products/{img}",
        "gallery": [f"/assets/products/{img}", "/assets/catalogue_pages/page_14_cisterns_seat_covers.png"],
        "specifications": {
            "Product Code": code,
            "Pan Compatibility": "EWC Commode" if "EWC" in name else "Anglo Indian Commode",
            "Material": "Solid Stain-Proof Polymer",
            "Hinges": "Heavy-Duty Adjustable Bolt Kit",
            "Inner Sub-Carton (S.C.)": sc,
            "Master Carton (M.C.)": mc,
        }
    })

# --- 6. HEALTH FAUCETS & JET SPRAYS (3000 Series & 503) ---
health_items = [
    ("3001-W", "Prime Health Faucet", 570, "Inner Box: 30 Pcs", "M.C.- 180 Pcs", "With White Shower Tube 1mtr. & ABS Hook", "Ergonomic white health faucet with high-pressure trigger and 1-meter flexible shower tube.", ["High pressure precision spray nozzle", "Includes 1 meter flexible shower tube & ABS wall hook", "Ergonomic trigger with positive shut-off", "Leak-proof dual O-ring seal"], True, "health_faucet_3001_w.png"),
    ("3002-W", "Nova Grey Health Faucet", 550, "Inner Box: 30 Pcs", "M.C.- 180 Pcs", "With White Shower Tube 1mtr. & ABS Hook", "Contemporary grey accented health faucet gun with 1-meter white shower tube and ABS mounting bracket.", ["Modern grey accent faceplate", "1 meter white braided shower tube", "ABS wall hook included", "Smooth thumb trigger movement"], False, "health_faucet_3002_w.png"),
    ("3003-W", "Nova Blue Health Faucet", 550, "Inner Box: 30 Pcs", "M.C.- 180 Pcs", "With White Shower Tube 1mtr. & ABS Hook", "Signature blue accented health faucet gun complete with 1-meter shower hose and wall bracket.", ["Signature FAUCIX blue spray faceplate", "Anti-clog rubberized spray nozzles", "Complete with 1m hose & ABS wall bracket", "Sturdy burst-tested construction"], False, "health_faucet_3003_w.png"),
    ("3004-W", "Maxxo Health Faucet", 750, "Inner Box: 30 Pcs", "M.C.- 180 Pcs", "With Black Shower Tube 1mtr. & ABS Hook", "Matte black premium health faucet with matching 1-meter black shower tube and ABS hook for luxury baths.", ["All-black contemporary aesthetic", "Includes 1 meter black flexible tube & hook", "High-pressure focused jet spray", "Resistant to scaling and corrosion"], True, "health_faucet_3004_w.png"),
    ("3005-W", "Grenito Health Faucet", 1005, "Inner Box: 90 Pcs", "M.C.- 180 Pcs", "With Chrome Shower Tube 1mtr. & ABS Hook (Upcoming Collection)", "Chrome finish premium health faucet gun with 1-meter stainless steel flexible tube and chrome bracket.", ["Full chrome finish spray gun", "Includes 1 meter stainless steel flexible tube", "High-spec commercial design (Upcoming Collection)", "Inner box packaging: 90 Pcs"], False, "health_faucet_3005_w.png"),
    ("503", "American JET Spray 1 ft", 369, "S.C.- 10", "M.C.- 90", "1 ft Spray with Mounting Clamp", "American style 1-foot toilet jet spray with stainless steel braided hose and commode mounting bracket.", ["1 ft high pressure flexible hose", "Heavy brass spray tip for focused stream", "Universal commode hinge clamp bracket", "Convenient hygiene next to toilet seat"], True, "jet_spray_503.png"),
]

for code, name, mrp, sc, mc, typ, desc, feats, feat_flag, img in health_items:
    products.append({
        "id": f"prod-health-{code.replace('-', '_')}",
        "slug": f"health-faucet-{code.lower()}-{name.lower().replace(' ', '-')}",
        "code": code,
        "name": name,
        "category": "PTMT Taps and Showers",
        "categorySlug": "ptmt-taps-and-showers",
        "collection": "Health Faucet Collection",
        "collectionSlug": "health-faucets",
        "modelFamily": "Health Faucet",
        "type": typ,
        "mrp": mrp,
        "innerPackaging": sc,
        "masterPackaging": mc,
        "description": desc,
        "keyFeatures": feats,
        "isFeatured": feat_flag,
        "image": f"/assets/products/{img}",
        "gallery": [f"/assets/products/{img}", "/assets/catalogue_pages/page_12_health_faucets.png"],
        "specifications": {
            "Product Code": code,
            "Accessories Included": typ,
            "Inner Box Packaging": sc,
            "Master Carton": mc,
            "Pressure Rating": "Tested to 10 Bar burst pressure",
            "Application": "Toilet Bidet Hygiene",
        }
    })

# --- 7. PTMT OVERHEAD SHOWERS (500 Series) ---
shower_items = [
    ("501", "PTMT Shower 4X4", 380, "Packaging: 30 Pcs", "M.C.- 120 Pcs", "Overhead rainfall shower with swivel ball joint and 4x4 inch faceplate.", ["4x4 inch compact rainfall faceplate", "Swivel brass ball joint for angle adjustment", "Anti-clog silicone water jets", "Standard 1/2 inch shower arm thread"]),
    ("502", "PTMT Shower 6X6", 530, "Packaging: 30 Pcs", "M.C.- 120 Pcs", "Wide-spread 6x6 inch overhead rainfall shower with self-cleaning nozzles.", ["6x6 inch broad coverage shower head", "Soothing drenching rain pattern", "Rust-free polymer construction", "Easy angle adjust swivel ball joint"]),
]

for code, name, mrp, sc, mc, desc, feats in shower_items:
    products.append({
        "id": f"prod-shower-{code}",
        "slug": f"ptmt-shower-{code}-{name.lower().replace(' ', '-')}",
        "code": code,
        "name": name,
        "category": "PTMT Taps and Showers",
        "categorySlug": "ptmt-taps-and-showers",
        "collection": "Health Faucet Collection",
        "collectionSlug": "health-faucets",
        "modelFamily": "PTMT Shower",
        "mrp": mrp,
        "innerPackaging": sc,
        "masterPackaging": mc,
        "description": desc,
        "keyFeatures": feats,
        "isFeatured": code == "502",
        "image": "/assets/products/shower_ptmt_501_502.png",
        "gallery": ["/assets/products/shower_ptmt_501_502.png", "/assets/catalogue_pages/page_15_showers_jet_spray.png"],
        "specifications": {
            "Product Code": code,
            "Size": "4x4 Inch" if "4X4" in name else "6x6 Inch",
            "Swivel Joint": "Adjustable Brass Ball Joint",
            "Packaging": sc,
            "Thread": "1/2 inch BSP Standard",
        }
    })

# --- 8. CONNECTION PIPES (70° Heat Resistant) ---
pipe_sizes = [
    ("CP-06", "6 Inches Connection Pipe", 90, "Inner Pouch: 2 Pcs", "Master Box: 100 Pcs", "6 Inches (150 mm)"),
    ("CP-12", "12 Inches Connection Pipe", 105, "Inner Pouch: 2 Pcs", "Master Box: 150 Pcs", "12 Inches (300 mm)"),
    ("CP-18", "18 Inches Connection Pipe", 120, "Inner Pouch: 2 Pcs", "Master Box: 120 Pcs", "18 Inches (450 mm)"),
    ("CP-24", "24 Inches Connection Pipe", 135, "Inner Pouch: 2 Pcs", "Master Box: 100 Pcs", "24 Inches (600 mm)"),
    ("CP-30", "30 Inches Connection Pipe", 145, "Inner Pouch: 2 Pcs", "Master Box: 100 Pcs", "30 Inches (750 mm)"),
    ("CP-36", "36 Inches Connection Pipe", 160, "Inner Pouch: 2 Pcs", "Master Box: 80 Pcs", "36 Inches (900 mm)"),
    ("CP-48", "48 Inches Connection Pipe", 182, "Inner Pouch: 2 Pcs", "Master Box: 60 Pcs", "48 Inches (1200 mm)"),
    ("CP-60", "60 Inches Connection Pipe", 192, "Inner Pouch: 2 Pcs", "Master Box: 60 Pcs", "60 Inches (1500 mm)"),
]

for code, name, mrp, sc, mc, length_str in pipe_sizes:
    products.append({
        "id": f"prod-pipe-{code.lower()}",
        "slug": f"connection-pipe-{code.lower()}-{name.lower().replace(' ', '-')}",
        "code": code,
        "name": name,
        "category": "Connection Pipes and Waste Pipes",
        "categorySlug": "connection-pipes-and-waste-pipes",
        "collection": "Tougher Connection Pipes",
        "collectionSlug": "connection-pipes",
        "modelFamily": "70° Heat Resistant Pipe",
        "type": f"{length_str} - Tested upto 70°C",
        "mrp": mrp,
        "innerPackaging": sc,
        "masterPackaging": mc,
        "description": f"Heavy-duty {length_str} braided flexible connection pipe tested up to 70°C heat resistance, engineered to handle geyser hot water cycles and high water pressure without cracking.",
        "keyFeatures": [
            "Tested up to 70°C heat resistance for geysers",
            "Leak proof crimped brass / polymer nuts",
            "Durable high tensile braided outer sleeve",
            "Available in White and Black options",
            "Inner Pouch Pack of 2, Master Box Pack",
        ],
        "isFeatured": code in ["CP-18", "CP-24"],
        "image": "/assets/products/connection_pipe_braided.png",
        "gallery": ["/assets/products/connection_pipe_braided.png", "/assets/catalogue_pages/page_09_pipes_poster.png", "/assets/catalogue_pages/page_10_connection_pipes.png"],
        "specifications": {
            "Product Code": code,
            "Length": length_str,
            "Temperature Tolerance": "Tested up to 70°C",
            "Inner Pouch Pack": sc,
            "Master Box Pack": mc,
            "Inlet Fitting": "1/2 inch BSP Brass Nut with Rubber Washer",
            "Available Colours": "White and Black",
        }
    })

# --- 9. WASTE PIPES & HARDWARE ACCESSORIES ---
acc_items = [
    ("505", "Suction Waste Pipe", 110, "S.C.- 60", "M.C.- 360", "Heavy suction waste pipe with leak-proof collar designed for washbasins and kitchen sinks.", ["Ribbed suction design for smooth drainage", "Heavy duty non-collapsing polymer", "Standard washbasin coupling fit", "S.C.- 60 / M.C.- 360 trade packing"], "accessory_505_suction_pipe.png", "Connection Pipes and Waste Pipes", "connection-pipes-and-waste-pipes"),
    ("506", "Collapsible Waste Pipe", 115, "S.C.- 50", "M.C.- 250", "Extendable accordion collapsible waste pipe providing flexible routing in tight sink cabinets.", ["Expandable and bendable accordion tube", "Easy hand-tightening sink adapter", "Adapts to misaligned floor drain outlets", "S.C.- 50 / M.C.- 250 trade packaging"], "accessory_506_collapsible_pipe.png", "Connection Pipes and Waste Pipes", "connection-pipes-and-waste-pipes"),
    ("507 S.S.", "Fastner S.S. (Stainless Steel)", 149, "Master Pack", "M.C.- 100", "High tensile Stainless Steel wall mounting fastener kit for commodes, cisterns, and washbasins.", ["Corrosion-proof Stainless Steel (S.S.) bolts", "Heavy nylon wall expansion plugs", "High load-bearing capacity", "Master carton pack of 100 sets"], "accessory_507_508_fastner.png", "Couplings and Installation Hardware", "couplings-and-installation-hardware"),
    ("508 M.S.", "Fastner M.S. (Mild Steel)", 99, "Master Pack", "M.C.- 100", "Cost-effective Mild Steel wall mounting fastener bolt set for sanitary fixtures.", ["Durable Mild Steel (M.S.) zinc coated", "Includes heavy expansion wall anchors", "Standardized plumbing installation size", "Master carton pack of 100 sets"], "accessory_507_508_fastner.png", "Couplings and Installation Hardware", "couplings-and-installation-hardware"),
    ("509", "L&Key Fastner", 880, "Master Pack", "M.C.- 50", "Heavy-duty L&Key specialized mounting fastener set for wall-hung toilet pans and concealed installations.", ["Specialized L-Key tightening system", "Heavy solid anchor bolts for wall-hung pans", "Zero-play rigid installation", "Master carton pack of 50 sets"], "accessory_509_lkey_fastner.png", "Couplings and Installation Hardware", "couplings-and-installation-hardware"),
    ("510", "Waste Coupling", 79, "Master Pack", "M.C.- 120", "Standard washbasin waste coupling with smooth pop-up drain strainer and rubber sealing washer.", ["Smooth drain discharge grill", "Standardized basin drain hole fit", "Crack and chemical resistant polymer", "Master carton pack of 120 pcs"], "accessory_510_waste_coupling.png", "Couplings and Installation Hardware", "couplings-and-installation-hardware"),
]

for code, name, mrp, sc, mc, desc, feats, img, cat, cat_slug in acc_items:
    products.append({
        "id": f"prod-acc-{code.lower().replace(' ', '_').replace('.', '_')}",
        "slug": f"hardware-{code.lower().replace(' ', '-').replace('.', '-')}-{name.lower().replace(' ', '-').replace('/', '-')}",
        "code": code,
        "name": name,
        "category": cat,
        "categorySlug": cat_slug,
        "collection": "Flushing Cisterns & Seat Covers" if "Pipe" in name else "Metro+ Collection",
        "collectionSlug": "cisterns-sanitary" if "Pipe" in name else "metro-plus",
        "modelFamily": "Hardware & Accessories",
        "mrp": mrp,
        "innerPackaging": sc,
        "masterPackaging": mc,
        "description": desc,
        "keyFeatures": feats,
        "isFeatured": code in ["505", "510"],
        "image": f"/assets/products/{img}",
        "gallery": [f"/assets/products/{img}", "/assets/catalogue_pages/page_16_accessories.png"],
        "specifications": {
            "Product Code": code,
            "Packaging (S.C.)": sc,
            "Master Carton (M.C.)": mc,
            "Standard Compatibility": "Standard Indian Plumbing Fittings",
        }
    })

print(f"Total products generated: {len(products)}")

with open("products.json", "w") as f:
    json.dump(products, f, indent=2)

print("Saved products.json")
