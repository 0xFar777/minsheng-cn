import type { ApplicationDetail } from "@/types/application";

export type ApplicationLocaleBundle = Record<string, ApplicationDetail>;

export const APPLICATIONS_LOCALE_EN: ApplicationLocaleBundle = {
  "battery-pack-insulation": {
    seoTitle: "EV Battery & Power Supply Die-Cut Insulation | Minsheng",
    seoDescription:
      "Die-cut fish paper rings, 13 kV Mylar shields, 200°C amber PET tape & EVA/PE cell spacers for EV battery packs and power supplies. Free samples.",
    shortLabel: "Battery & Power",
    title: "EV Battery Pack & Power Supply Insulation Solutions",
    lead: "Precision die-cut dielectric barriers, positive terminal rings, PP holder adhesives, and cell-compression spacers engineered for 18650/21700 packs, prismatic modules, and switching power supplies.",
    badges: [
      "Fish Paper 4–6 kV · Mylar ~13 kV",
      "Optional UL 94 V-0 / VTM-0",
      "PP Holder LSE 300LSE Tapes",
      "18650 / 21700 Auto-Feed Rolls",
    ],
    boundariesHeading: "Critical Engineering Boundaries in Battery & Power Packs",
    boundaries: [
      {
        label: "Dielectric Strength",
        value: "4–6 kV / ~13 kV",
        note: "0.25 mm Fish Paper breaks down at 4–6 kV; 0.125 mm Mylar BOPET breaks down at ~13 kV.",
      },
      {
        label: "Thermal Class Ceiling",
        value: "105°C / 130°C",
        note: "Fish Paper is rated UL Class A 105°C; Mylar BOPET carries IEC Class B 130°C (<0.6% moisture).",
      },
      {
        label: "Low-Chloride Battery Grade",
        value: "≤500 mg/kg",
        note: "Battery-grade vulcanized fiber limits chloride ions to prevent nickel/copper tab corrosion.",
      },
      {
        label: "PP Cell Holder Bonding",
        value: "300LSE System",
        note: "Polypropylene holders require 3M 9495LE (7.1 kV breakdown) or Crown DS613 (120°C) to avoid edge lift.",
      },
    ],
    matrixHeading: "Sub-Assembly Selection Matrix",
    matrixLead:
      "Select dielectric barrier and PSA combinations by electrical stress, PP/metal mating surface, and humidity exposure.",
    matrixColumns: [
      "Pack / Power Zone",
      "Engineering Requirement",
      "Recommended Die-Cut Spec",
      "Supply Form & Adhesive",
    ],
    matrixRows: [
      {
        position: "18650 / 21700 Positive Terminal Rings",
        requirement: "Spot-weld burr puncture resistance & 75–125 s arc resistance",
        recommendedModel: "Fish Paper Insulation",
        productId: "fish-paper",
        backingOrForm: "0.20–0.25 mm single-sided auto-feed glassine rolls",
      },
      {
        position: "Cell-to-PP Holder Mounting",
        requirement: "Prevent edge lift on low-surface-energy PP/PE holders + 7.1 kV dielectric",
        recommendedModel: "3M 9495LE",
        productId: "3m-9495le",
        backingOrForm: "0.17 mm PET carrier (300LSE), kiss-cut or laminated to Fish Paper",
      },
      {
        position: "Switching Power 3D Isolation Barriers",
        requirement: "~13 kV breakdown, <0.6% water absorption, Class B 130°C",
        recommendedModel: "Mylar PET Film",
        productId: "mylar-pet-film",
        backingOrForm: "0.125–0.25 mm FR-PET (VTM-0 / V-0) with radius-creased L/U folds",
      },
      {
        position: "Lithium Cell Strapping & Coil Insulation",
        requirement: "≤200°C short-term fixing, ≥4.5–8.0 kV breakdown, clean removal",
        recommendedModel: "Amber PET High-Temp Tape",
        productId: "pet-amber-high-temp-tape",
        backingOrForm: "0.05–0.08 mm amber BOPET on fluorosilicone PET liner",
      },
      {
        position: "Module Compression & Vibration Buffers",
        requirement: "Closed-cell shock absorption + optional UL 94 V-0 flame retardant",
        recommendedModel: "EVA Foam / PE Foam",
        productId: "eva-foam",
        backingOrForm: "Through-cut loose parts: EVA backed with 3M 9448A; PE (IXPE) paired with LSE 3M 9495LE",
      },
      {
        position: "High-Temp Transformer / Bracket Bonding",
        requirement: "149°C continuous acrylic bond on aluminum/steel, 2,200 V dielectric",
        recommendedModel: "3M 467MP",
        productId: "3m-467mp",
        backingOrForm: "0.06 mm 200MP transfer tape laminated onto Mylar or metal plates",
      },
    ],
    pitfallsHeading: "3 Costly Battery & Power Insulation Mistakes to Avoid",
    pitfalls: [
      {
        title: "Using Standard Tissue Tape on PP Battery Holders",
        detail:
          "Fish Paper itself bonds easily (>45 mN/m), but untreated PP holders lift general acrylics. Always match Fish Paper to 3M 9495LE or 120°C Crown DS613 when bonding to PP.",
      },
      {
        title: "Ignoring Fish Paper Humidity Storage Limits",
        detail:
          "Above 70% RH, vulcanized fiber curls and surface resistivity drops; below 25% RH, tight folds crack. Store sealed at 40–60% RH, or switch damp-heat >10 kV designs to Mylar BOPET.",
      },
      {
        title: "Confusing 200°C Amber PET with 260°C PI Kapton",
        detail:
          "Amber PET saves 65–75% cost for lithium cell wrapping and ≤200°C coils, but BOPET softens around 250–260°C—never send it through 260°C wave or reflow soldering.",
      },
    ],
    faqsHeading: "Battery & Power Supply Die-Cutting FAQ",
    faqs: [
      {
        question:
          "Can you supply 18650 / 21700 Fish Paper rings in rolls for automatic sticking machines?",
        answer:
          "Yes. We convert Fish Paper with hardened rotary or progressive dies onto ≥80 g break-free glassine or PET liners wound to match your automated cell-ring dispenser pitch and core ID.",
      },
      {
        question:
          "Do you supply flame-retardant UL 94 V-0 / VTM-0 insulation materials?",
        answer:
          "Yes. We stock optional UL 94 V-0 Fish Paper (≥0.20 mm), halogen-free FR-PET Mylar (VTM-0 in 0.05–0.20 mm / V-0 in ≥0.25 mm), and flame-retardant EVA/PE foams.",
      },
      {
        question:
          "How do you prevent 3D folded Mylar shields from failing hi-pot along fold lines?",
        answer:
          "Thick Mylar (0.188–0.35 mm) is creased using 0.7–1.0 mm rounded creasing rules rather than sharp cutting blades so the PET film bends cleanly without micro-nicks or voltage breakdown.",
      },
    ],
    ctaHeading: "Send Your Battery or Power Supply CAD for Free Samples",
    ctaSubtitle:
      "Share cell format, dielectric voltage target, PP/metal mating surface, and dispenser pitch—samples ship in 3–5 days.",
  },

  "electronics-cushioning-fpc": {
    seoTitle: "Electronics Cushioning, Silicone Pads & FPC Tapes | Minsheng",
    seoDescription:
      "Die-cut EVA/PU foam gaskets, silicone feet with primer or AB tape, 260°C reflow FPC tapes (tesa 8853/8854) & PET protective films. Free samples.",
    shortLabel: "3C & FPC",
    title: "Consumer Electronics Cushioning, FPC Reflow & Surface Protection",
    lead: "Tight-tolerance die-cut foam gaskets, anti-slip silicone pads, 260°C solder-reflow FPC tapes, 48 μm optical mounting films, and low-residue PET protective films for compact smartphones, speakers, and IoT devices.",
    badges: [
      "tesa 8853 / 8854 260°C Reflow",
      "48 μm tesa 4972 Ultra-Thin PET",
      "Silicone Primer / AB Tape Ready",
      "1–150 g/25mm Protective Films",
    ],
    boundariesHeading: "Design Limits in Compact Electronics Assembly",
    boundaries: [
      {
        label: "FPC Reflow Ceiling",
        value: "260°C Lead-Free",
        note: "tesa 8853 (50 μm) and 8854 (100 μm) use heat-resistant glassine liners that peel cleanly within the rated 260°C reflow window.",
      },
      {
        label: "Ultra-Thin Clearance",
        value: "48–50 μm",
        note: "tesa 4972 (48 μm PET) and tesa 8853 (50 μm) fit LCD bezels and compact handheld stacks cleanly.",
      },
      {
        label: "Silicone Surface Energy",
        value: "20–24 mN/m",
        note: "Untreated silicone rejects acrylic PSAs; requires silicone-specific primer or Silicone AB adhesive.",
      },
      {
        label: "Protective Film Tack",
        value: "1–150 g/25mm",
        note: "Four calibrated tack tiers across Silicone, Acrylic, and PU systems prevent AF/AR glass ghosting.",
      },
    ],
    matrixHeading: "Electronics Component & Material Matrix",
    matrixLead:
      "Match gap clearance, reflow heat, compression deflection, and cosmetic protection to verified materials.",
    matrixColumns: [
      "Device Function / Zone",
      "Key Performance Need",
      "Recommended Die-Cut Spec",
      "Form & Converting Note",
    ],
    matrixRows: [
      {
        position: "FPC Stiffener Pre-Lamination (SMT)",
        requirement: "260°C lead-free solder reflow + ultra-low ooze at 50 μm gap",
        recommendedModel: "tesa 8853",
        productId: "tesa-8853",
        backingOrForm: "50 μm nonwoven on PV41 heat-resistant glassine liner",
      },
      {
        position: "Reflow Foam / Felt & Micro-Rough FPC",
        requirement: "260°C reflow + higher 9.4–10.0 N/cm peel strength",
        recommendedModel: "tesa 8854",
        productId: "tesa-8854",
        backingOrForm: "100 μm nonwoven on 71 μm heat-resistant glassine",
      },
      {
        position: "Speaker / MIC Dust Filters & Acoustic Sponge",
        requirement: "Open-cell 10–80 PPI breathable dust filtration & acoustic absorption (18–80 kg/m³)",
        recommendedModel: "PU Foam",
        productId: "pu-foam",
        backingOrForm: "Carrier-supported tape only (e.g. 3M 9448A or DIC 8800CH; never transfer tape)",
      },
      {
        position: "Battery, Screen Frame & Impact Cushioning",
        requirement: "Closed-cell shock absorption (38°–70° Shore C, optional ESD / UL 94 HF-1)",
        recommendedModel: "EVA Foam",
        productId: "eva-foam",
        backingOrForm: "Bare or backed with permanent ESD option (avoid migratory pink EVA)",
      },
      {
        position: "Device Anti-Slip Feet & Keyboard Bumpers",
        requirement: "High grip, compression set stability & permanent backing",
        recommendedModel: "Silicone Rubber Pad",
        productId: "silicone-pad",
        backingOrForm: "Silicone-primer pretreated + 3M 9448A / 9495LE / 468MP, or Silicone AB",
      },
      {
        position: "LCD Reflection Foils & Slim Bezels",
        requirement: "48 μm total gauge, 9.6 N/cm steel peel, UL 969 rating",
        recommendedModel: "tesa 4972",
        productId: "tesa-4972",
        backingOrForm: "0.048 mm clear PET carrier, kiss-cut sheets or rolls",
      },
      {
        position: "Display / Cover Glass WIP & Shipping Mask",
        requirement: "Anti-ghosting & low-residue in 85°C/85%RH testing, optional dual-side ESD <500 V",
        recommendedModel: "PET Protective Film",
        productId: "pet-protective-film",
        backingOrForm: "2-layer WIP or 3-layer with integral pull tabs & 1/2 step labels",
      },
      {
        position: "Die-Cut Foam / Nameplate General Backing",
        requirement: "Fast wet-out, anti-rebound tissue stability, 70°C continuous",
        recommendedModel: "3M 9448A",
        productId: "3m-9448a",
        backingOrForm: "0.15 mm double-sided tissue tape (black 9448AB for light-blocking)",
      },
    ],
    pitfallsHeading: "3 Electronics Die-Cutting Pitfalls to Avoid",
    pitfalls: [
      {
        title: "Using 3M Primer 94 or K520 on Silicone Rubber Feet",
        detail:
          "3M Primer 94 and K520 are engineered for plastics and EPDM—they do not cross-link to cured silicone rubber. Silicone pads require silicone-specific primer pretreatment or true Silicone AB tape.",
      },
      {
        title: "Putting 48 μm tesa 4972 on Porous Foams or 260°C Reflow",
        detail:
          "At 48 μm total gauge, adhesive thickness is too thin to wet open-cell foams, and 4972 stops at 200°C short-term. Switch to tesa 8853/8854 for 260°C reflow or 3M 9448A / tesa 4965 for foams.",
      },
      {
        title: "Using High-Tack Film on AF-Coated Glass or 2-Layer for Consumer Shipping",
        detail:
          "Aggressive acrylic or silicone masks can leave ghost marks on AF/AR glass after 85°C/85%RH storage. Specify low-tack PU for delicate optics and 3-layer PET with top mask if shipping to end users.",
      },
    ],
    faqsHeading: "Consumer Electronics & FPC Die-Cutting FAQ",
    faqs: [
      {
        question:
          "What peel tab options do you offer for manual assembly of protective films and tiny gaskets?",
        answer:
          "We add integral non-tack folded tabs, chamfered extended pull ears, split backing liners, or 1/2 step release labels so operators peel gaskets and films cleanly and quickly.",
      },
      {
        question:
          "Can you supply black light-blocking tissue tape instead of white translucent tape?",
        answer:
          "Yes. 3M 9448AB provides the black light-blocking carrier variant of 9448A for LED indicators and display bezels alongside black matte Mylar and black PU/EVA foams.",
      },
      {
        question:
          "How do you prevent static dust from sticking to silicone rubber pads and PET protective films?",
        answer:
          "On request, we mask cosmetic silicone surfaces with ESD protective film prior to punching and pack sensitive dual-ESD PET films in sealed protective bags.",
      },
    ],
    ctaHeading: "Get Electronics Sample Kits & DFM Review in 3–5 Days",
    ctaSubtitle:
      "Send your DXF/CAD layout, reflow temperature profile, and mating plastic/glass specs for immediate material pairing.",
  },

  "automotive-outdoor-sealing": {
    seoTitle: "Automotive & Outdoor Weatherproof Die-Cut Seals | Minsheng",
    seoDescription:
      "Weatherproof EPDM/PE foam gaskets, Low-VOC tesa 4965, LSE 3M 9495LE (PP/PE/EPDM) & 3M VHB structural tapes for outdoor & vehicle use. Free samples.",
    shortLabel: "Auto & Outdoor",
    title: "Automotive Interior, Enclosure & Outdoor Weatherproof Sealing",
    lead: "UV-, ozone-, and plasticizer-resistant EPDM and cross-linked PE foam gaskets paired with Low-VOC tesa 4965, 3M 9495LE for PP/EPDM plastics, and 3M VHB structural acrylic tapes for demanding vehicle and outdoor cabinet builds.",
    badges: [
      "EPDM Ozone/UV + PE Closed-Cell",
      "tesa 4965 VDA 278 Low VOC",
      "3M 9495LE LSE PP/PE/EPDM",
      "3M VHB Black / Gray / Clear",
    ],
    boundariesHeading: "Environmental & Bonding Boundaries Outdoors & In-Cabin",
    boundaries: [
      {
        label: "Outdoor & Ozone Endurance",
        value: "-40 to +120°C",
        note: "True EPDM closed-cell foam resists UV, ozone, and rain up to 120°C continuous (130–150°C short-term).",
      },
      {
        label: "In-Cabin VOC & Rail Fire",
        value: "VDA 278 / EN 45545-2",
        note: "tesa 4965 carries VDA 278 Low VOC and DIN EN 45545-2 rail approvals with good plasticizer resistance.",
      },
      {
        label: "LSE Plastic & EPDM Wet-Out",
        value: "13.7 N/cm on PP",
        note: "3M 9495LE delivers strong 300LSE peel on untreated PP/PE/powder-coat (and low-oil EPDM; tesa 4965 remains primary for oil-rich EPDM).",
      },
      {
        label: "Structural Gap-Filling",
        value: "Closed-Cell Acrylic VHB",
        note: "3M VHB Black / Gray replace rivets and liquid sealants on powder coat, glass, and aluminum panels.",
      },
    ],
    matrixHeading: "Automotive & Outdoor Cabinet Material Matrix",
    matrixLead:
      "Pair closed-cell weatherproof foams and viscoelastic structural tapes to match plasticizer migration, LSE plastics, and thermal cycling.",
    matrixColumns: [
      "Sealing / Mounting Zone",
      "Environmental Challenge",
      "Recommended Die-Cut Spec",
      "Lamination & Bonding Note",
    ],
    matrixRows: [
      {
        position: "Outdoor Cabinet & Door Perimeter Gaskets",
        requirement: "Long-term UV, ozone, water seal & compression set recovery",
        recommendedModel: "EPDM Foam",
        productId: "epdm-foam",
        backingOrForm: "Through-cut frames laminated with tesa 4965 (or 3M 9495LE for low-oil EPDM)",
      },
      {
        position: "Waterproof Cushioning & Acoustic Baffles",
        requirement: "True closed-cell IXPE/XPE moisture barrier & dimensional stability",
        recommendedModel: "PE Foam (IXPE/XPE)",
        productId: "pe-foam",
        backingOrForm: "Single/double backed with LSE 3M 9495LE or tesa 4965",
      },
      {
        position: "EPDM Profile & Low-VOC Cabin Trim",
        requirement: "VDA 278 Low VOC, 200°C short / 100°C long, plasticizer tolerance",
        recommendedModel: "tesa 4965",
        productId: "tesa-4965",
        backingOrForm: "205 μm red-MOPP PV0 or PV1/PV4 paper liner for rotary die-cut",
      },
      {
        position: "Untreated PP/PE Bumper, Trim & Powder Coat",
        requirement: "Strong LSE PP/PE peel (13.7 N/cm) with PET anti-stretch stability & 93°C hold",
        recommendedModel: "3M 9495LE",
        productId: "3m-9495le",
        backingOrForm: "0.17 mm 300LSE PET carrier tape (sheets or slit rolls)",
      },
      {
        position: "Powder-Coated Trims, Brackets & Painted Panels",
        requirement: "Very conformable 5952-series black acrylic foam for rough powder coat",
        recommendedModel: "3M VHB Black",
        productId: "3m-vhb-black",
        backingOrForm: "Closed-cell 5952-series acrylic foam (149°C short / 93°C long) with pull tabs",
      },
      {
        position: "Soft PVC Trim, Rail & Metal Stiffener Bonding",
        requirement: "Plasticizer-resistant 4941-series gray foam + EN 45545 rail compliance",
        recommendedModel: "3M VHB Gray",
        productId: "3m-vhb-gray",
        backingOrForm: "4941-series gray VHB strips or gaskets with crisp perimeter edges",
      },
      {
        position: "Moisture-Resistant Mirrors, Light Interior/Exterior Trims (≤70–80°C)",
        requirement: "Conformable PE foam tape for bathroom/furniture mirrors & light trim profiles",
        recommendedModel: "tesa 4952 / 3M 1600T",
        productId: "tesa-4952",
        backingOrForm: "Double-sided PE foam tape for LGA mirror mounting & light trim (non-structural)",
      },
    ],
    pitfallsHeading: "3 Outdoor & Automotive Sealing Pitfalls to Avoid",
    pitfalls: [
      {
        title: "Using EVA or PU Foam for Outdoor UV & Water Seals",
        detail:
          "Standard EVA yellows and hardens under UV, while open-cell PU acts like a sponge in rain. Always specify true EPDM foam or cross-linked IXPE/XPE PE foam for exterior IP sealing.",
      },
      {
        title: "Ignoring EPDM Plasticizer Migration on Thin Tissue Tapes",
        detail:
          "Plasticizers in rubber/EPDM profiles soften general tissue PSAs over time, causing adhesive ooze and bond drop. Specify PET-carrier barriers such as tesa 4965 or 3M 9495LE.",
      },
      {
        title: "Putting General Acrylics on Untreated PP or Textured Powder Coat",
        detail:
          "Automotive PP housings and textured powder coats resist standard 200MP acrylics. Use 3M 9495LE (300LSE) for thin mounts or conformable 3M VHB for structural gaps.",
      },
    ],
    faqsHeading: "Automotive & Outdoor Sealing FAQ",
    faqs: [
      {
        question:
          "How should I choose between tesa 4965 and 3M 9495LE for EPDM and automotive plastics?",
        answer:
          "Choose tesa 4965 when you need VDA 278 Low VOC, EN 45545-2 rail compliance, 200°C short-term heat, or plasticizer resistance on rubber/EPDM. Choose 3M 9495LE for strong peel on untreated PP/PE plastics with PET anti-stretch support.",
      },
      {
        question:
          "Can you die-cut large EPDM frame gaskets without stretching the perimeter?",
        answer:
          "Yes. Laminating EPDM onto a dimensionally stable PET-carrier tape (like tesa 4965 or 3M 9495LE) stabilizes soft rubber during cutting so frame dimensions hold cleanly.",
      },
      {
        question:
          "What minimum edge width and lead time apply to custom VHB and EPDM die-cuts?",
        answer:
          "We supply samples in 3–5 days and standard bulk in ≤7 days. Frame seals are nested efficiently or produced as spliced/kiss-cut kits depending on part geometry.",
      },
    ],
    ctaHeading: "Request Outdoor EPDM, VHB & LSE Tape Sample Kits",
    ctaSubtitle:
      "Send your CAD frame profile and mating plastic/powder-coat details for fast adhesion matching and 3–5 day sample dispatch.",
  },

  "led-thermal-nameplate-masking": {
    seoTitle: "LED Thermal Tape, Nameplate & Powder Coat Masking | Minsheng",
    seoDescription:
      "Die-cut 0.8–1.5 W/m·K fiberglass thermal tape, 3M 467MP/468MP nameplate adhesives, 204°C 3M 8992 & green PET powder-coat masking dots. Free samples.",
    shortLabel: "LED & Metal",
    title: "LED Thermal Bonding, Metal Nameplates & High-Temp Paint Masking",
    lead: "Die-cut ceramic fiberglass thermal tapes for LED bars, 200MP metal nameplate adhesives (3M 467MP / 468MP), high-contrast green PET powder-coating/anodizing masks, and silicone-free crepe paint masking dots.",
    badges: [
      "0.8–1.5 W/m·K Thermal (V-0 Opt.)",
      "3M 467MP / 468MP (149°C Cont.)",
      "Green PET & 3M 8992 Anodizing",
      "Silicone-Free Crepe Masking",
    ],
    boundariesHeading: "Process Boundaries in Lighting, Nameplate & Coating Lines",
    boundaries: [
      {
        label: "Fiberglass Thermal Tape",
        value: "0.8–1.5 W/m·K",
        note: "Woven fiberglass resists tearing; 0.25 mm ≥3–5 kV breakdown with UL 94 V-0 & silicone-free option.",
      },
      {
        label: "200MP Metal Transfer Glue",
        value: "0.06 vs 0.13 mm",
        note: "3M 467MP fits smooth anodized plates; 3M 468MP fills brushed/embossed metal textures cleanly.",
      },
      {
        label: "Powder Coat & Bath Limit",
        value: "200–220°C / 204°C",
        note: "Green PET (0.06–0.10 mm) and 3M 8992L resist powder-coat ovens and acid/alkali anodizing tanks.",
      },
      {
        label: "Crepe Paint Booth Safety",
        value: "Silicone-Free",
        note: "Three crepe tiers (80°C / 120°C / 180°C) prevent paint fisheyes and flake-off under liquid spray.",
      },
    ],
    matrixHeading: "Lighting, Nameplate & Surface-Finishing Matrix",
    matrixLead:
      "Select thermal impedance, adhesive thickness, and masking chemistry by cure oven temperature and substrate roughness.",
    matrixColumns: [
      "Application / Process",
      "Key Technical Constraint",
      "Recommended Die-Cut Spec",
      "Process & Liner Note",
    ],
    matrixRows: [
      {
        position: "LED Light Bars & Aluminum Heatsinks",
        requirement: "Heat transfer + ≥3–5 kV dielectric isolation + non-fogging silicone-free",
        recommendedModel: "Thermal Double-Sided Tape",
        productId: "thermal-tape",
        backingOrForm: "5–25 mm LED slit rolls or kiss-cut dual-PET sheets with tabs",
      },
      {
        position: "Smooth Anodized Metal Nameplates",
        requirement: "204°C short / 149°C long, crisp edge die-cut without ooze",
        recommendedModel: "3M 467MP",
        productId: "3m-467mp",
        backingOrForm: "0.06 mm 200MP transfer tape on 58# polycoated kraft liner",
      },
      {
        position: "Brushed, Embossed & Textured Metal Plates",
        requirement: "Double-thickness glue fills texture voids & doubles dielectric (4,500 V)",
        recommendedModel: "3M 468MP",
        productId: "3m-468mp",
        backingOrForm: "0.13 mm 200MP transfer tape laminated prior to panel punching",
      },
      {
        position: "General Badges, Membrane Switches & Price Tiers",
        requirement: "High initial tack, fast wet-out & tissue dimensional stability",
        recommendedModel: "3M 9448A",
        productId: "3m-9448a",
        backingOrForm: "0.15 mm nonwoven tissue laminated in sheets or rolls",
      },
      {
        position: "Commercial Powder Coating & Anodizing Dots",
        requirement: "200–220°C cure + acid/alkali bath resistance + visual green contrast",
        recommendedModel: "Green PET High-Temp Tape",
        productId: "pet-green-high-temp-tape",
        backingOrForm: "0.08–0.10 mm on fluorosilicone liner with folded non-tack tabs",
      },
      {
        position: "Heavy Epoxy Powder Coating & OEM Anodizing",
        requirement: "99.8 N/cm (249.5 N/25mm) tensile slices through thick cured epoxy without snapping",
        recommendedModel: "3M 8992 / 8992L",
        productId: "3m-8992",
        backingOrForm: "0.082 mm factory-lined 8992L precision die-cuts",
      },
      {
        position: "Multi-Coat Liquid Spray Booths (≤180°C)",
        requirement: "Helps prevent silicone fisheyes & anchors liquid paint on curves",
        recommendedModel: "Crepe Masking Tape Dots",
        productId: "masking-tape",
        backingOrForm: "Ø3–Ø100 mm multi-lane auto-dispenser rolls (80/120/180°C)",
      },
      {
        position: "Textured LSE Plastic / Powder-Coat Graphic Overlays",
        requirement: "300LSE 0.132 mm transfer adhesive wets out textured polypropylene",
        recommendedModel: "3M 9472LE",
        productId: "3m-9472le",
        backingOrForm: "0.132 mm carrierless 300LSE transfer tape",
      },
    ],
    pitfallsHeading: "3 Thermal, Nameplate & Coating Masking Pitfalls to Avoid",
    pitfalls: [
      {
        title: "Trusting Inflated 2.5+ W/m·K Cheap Thermal Tapes or Hanging >100 g Vertical Sinks",
        detail:
          "Over-filled cheap tapes become dry, trapping insulating air pockets. Judge by ASTM D5470 thermal impedance and always use mechanical clips for vertical heatsinks >50–100 g.",
      },
      {
        title: "Putting Silicone High-Temp Tape on Standard Silicone Liners (or Crepe in Baths)",
        detail:
          "Green PET and 3M 8992 must be die-cut onto fluorosilicone PET liners or they lock permanently onto the liner. Conversely, never immerse paper crepe masking in plating or anodizing tanks.",
      },
      {
        title: "Peeling Powder-Coat Masking Cold (>Hard Cure) or Too Hot (>150°C)",
        detail:
          "Warm-peel Green PET at 50–80°C post-oven for a razor-clean paint line. Peeling stone-cold thick epoxy risks chipping; peeling >150°C increases residue risk.",
      },
    ],
    faqsHeading: "LED Thermal, Nameplate & Masking Die-Cut FAQ",
    faqs: [
      {
        question:
          "When should I pick industrial Green PET Masking Tape instead of 3M 8992?",
        answer:
          "Use our 0.08–0.10 mm Green PET tape for most standard commercial powder-coating and anodizing jobs at substantially lower unit material cost. Specify 3M 8992L when OEM specs mandate it or thick cured epoxy snaps regular film.",
      },
      {
        question:
          "Can you slit LED thermal tape into 5–25 mm rolls or die-cut sheets with pull tabs?",
        answer:
          "Yes. We precision-slit fiberglass thermal rolls for linear LED bars and convert dual-PET-liner kiss-cut sheets with 3–5 mm easy-peel pull tabs using hardened dies.",
      },
      {
        question:
          "Do I need 3M 467MP or 468MP if my metal nameplate mounts onto textured powder-coated PP?",
        answer:
          "Neither 200MP tape maximizes bond on polypropylene—switch to 0.132 mm 3M 9472LE (300LSE) or PET-carrier 3M 9495LE for textured low-surface-energy plastics.",
      },
    ],
    ctaHeading: "Request Thermal, Nameplate & Masking Die-Cut Samples",
    ctaSubtitle:
      "Share your LED bar width, metal/plastic substrate, or oven cure temperature for free matched samples in 3–5 days.",
  },
};
