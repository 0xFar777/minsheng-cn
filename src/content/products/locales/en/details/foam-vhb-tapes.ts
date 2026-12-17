import type { MultiColumnTable, ProductDetail } from "@/types/product";

const COMPARE_VHB_CLEAR: MultiColumnTable = {
  caption:
    "3M VHB Clear Series Thickness & Model Comparison (4905 vs. 4910 · Solid Clear Acrylic)",
  source:
    "3M VHB Specialty Master TDS (2020) & 4910 US TDS (Oct 2025 2366536O)",
  columns: [
    "Model",
    "Total Thickness",
    "90° SUS Peel / Tensile / Shear",
    "Release Liner",
    "Temp / Certifications",
    "Recommended Gap & Positioning",
  ],
  rows: [
    {
      cells: [
        "3M VHB 4905",
        "0.5 mm (20 mil)",
        "21 N/cm / 690 kPa / 480 kPa",
        "0.13 mm red PE film (white print)",
        "149°C Short / 93°C Long · UL 746C",
        "Ultra-thin transparent bezels, small optics & display cover glass",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 4910 (Flagship)",
        "1.0 mm (40 mil)",
        "26 N/cm / 690 kPa / 480 kPa",
        "0.13 mm red PE film (white print)",
        "149°C Short / 93°C Long · UL 746C",
        "Architectural glass, PMMA displays & structural lightbox bonding",
      ],
    },
  ],
};

const COMPARE_VHB_WHITE: MultiColumnTable = {
  caption:
    "3M VHB White Firm Series Comparison (4920 / 4930 / 4950 · 800 kg/m³)",
  source: "3M VHB Specialty Master TDS (2020) & 4930 / 4950 TDS (2024)",
  columns: [
    "Model",
    "Total Thickness",
    "90° SUS Peel / Tensile / Shear",
    "Release Liner",
    "Temp / Certifications",
    "Recommended Gap & Positioning",
  ],
  rows: [
    {
      cells: [
        "3M VHB 4920",
        "0.4 mm (15 mil)",
        "26 N/cm / 1,100 kPa / —",
        "0.08 mm white DK paper",
        "149°C Short / 93°C Long · UL 746C",
        "Ultra-tight metal nameplates & precision low-profile structural gaps",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 4930 (High-Tensile Thin)",
        "0.6 mm (25 mil)",
        "35 N/cm / 1,100 kPa / 690 kPa",
        "DK paper / F red film",
        "149°C Short / 93°C Long · NASA low outgassing",
        "Rigid narrow bezels & sealed optical housings (NOT 0.4 mm)",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 4950 (Flagship)",
        "1.1 mm (45 mil)",
        "44 N/cm / 970 kPa / 550 kPa",
        "0.08 mm white DK paper",
        "149°C Short / 93°C Long · WVTR 14",
        "Heavy metal stiffeners, rivet replacement & outdoor waterproof signs",
      ],
    },
  ],
};

const COMPARE_VHB_GRAY: MultiColumnTable = {
  caption:
    "3M VHB Gray Conformable Plasticizer-Resistant Series (4926 / 4936 / 4941 / 4956 · 720 kg/m³)",
  source:
    "3M 4941 Family US TDS (Sep 2024 2366460O & 4941F Oct 2022 2369598O)",
  columns: [
    "Model",
    "Total Thickness",
    "90° SUS Peel / Tensile / Shear",
    "Release Liner",
    "Temp / Certifications",
    "Recommended Gap & Positioning",
  ],
  rows: [
    {
      cells: [
        "3M VHB 4926",
        "0.4 mm (15 mil)",
        "25 N/cm / 660 kPa / 480 kPa",
        "DK paper / F red film",
        "149°C Short / 93°C Long · Apply ≥15°C",
        "Thin flexible PVC trim & tight-clearance architectural extrusions",
      ],
    },
    {
      cells: [
        "3M VHB 4936",
        "0.6 mm (25 mil)",
        "30 N/cm / 620 kPa / 480 kPa",
        "DK paper / F red film",
        "149°C Short / 93°C Long · Apply ≥15°C",
        "Medium-thin gap aluminum profiles, painted trim & soft PVC seals",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 4941 (Flagship)",
        "1.1 mm (45 mil)",
        "39 N/cm / 590 kPa / 480 kPa",
        "DK paper / 4941F red film",
        "UL 746C/879 · EN 45545 · GREENGUARD",
        "Core plasticizer-resistant tape for fenestration, rail & soft PVC",
      ],
    },
    {
      cells: [
        "3M VHB 4956",
        "1.6 mm (62 mil)",
        "39 N/cm / 585 kPa / 480 kPa",
        "DK paper / F red film",
        "149°C Short / 93°C Long · Apply ≥15°C",
        "Deep-channel soft PVC gaskets & uneven multi-material tolerances",
      ],
    },
  ],
};

const COMPARE_VHB_BLACK: MultiColumnTable = {
  caption:
    "3M VHB Black Very-Conformable Powder-Coat Series (5915 / 5925 / 5952 / 5962 · 590 kg/m³)",
  source:
    "3M 5952 Family US TDS (Sep 2024 2366487O / Oct 2022 2369604O)",
  columns: [
    "Model",
    "Total Thickness",
    "90° SUS Peel / Tensile / Shear",
    "Release Liner",
    "Temp / Certifications",
    "Recommended Gap & Positioning",
  ],
  rows: [
    {
      cells: [
        "3M VHB 5915",
        "0.4 mm (16 mil)",
        "25 N/cm / 620 kPa / 620 kPa",
        "Red PE film / 5915P paper",
        "149°C Short / 93°C Long · Apply ≥10°C",
        "Tight-gap powder-coated covers, camera/display dark bezels",
      ],
    },
    {
      cells: [
        "3M VHB 5925",
        "0.6 mm (25 mil)",
        "30 N/cm / 620 kPa / 620 kPa",
        "Red PE film / 5925P paper",
        "149°C Short / 93°C Long · Apply ≥10°C",
        "Medium-thin powder-coat nameplates, black trim & MSE/LSE plastics",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 5952 (Flagship)",
        "1.1 mm (45 mil)",
        "39 N/cm / 480 kPa / 550 kPa",
        "Red PE film / 5952P white PCK",
        "UL 746C/879 · EN 45545 · 93°C Long",
        "Powder-coated enclosures, ADAS brackets & concealed black seams",
      ],
    },
    {
      cells: [
        "3M VHB 5962",
        "1.6 mm (62 mil)",
        "39 N/cm / 480 kPa / 550 kPa",
        "Red PE film / 5962P paper",
        "149°C Short / 93°C Long · Apply ≥10°C",
        "Coarse textured powder coats, weld steps & large tolerance gaps",
      ],
    },
  ],
};

const buildFoamTapesCompareTable = (currentId: string): MultiColumnTable => ({
  caption: "Three Finished Double-Sided Foam Tapes Comparison",
  source: "tesa 4952 / 3M 1600T / 3M 4026 TDS",
  columns: [
    "Model",
    "Foam Core Type",
    "Total Thickness",
    "Short / Long-Term Temp",
    "Environment",
    "Primary Positioning",
  ],
  rows: [
    {
      productId: "tesa-4952",
      highlight: currentId === "tesa-4952",
      cells: [
        currentId === "tesa-4952" ? "tesa 4952 (Current)" : "tesa 4952",
        "Closed-cell PE foam (White)",
        "1.15 mm",
        "80°C / 80°C",
        "Full outdoor water / UV",
        "LGA mirror mounting, outdoor building trim",
      ],
    },
    {
      productId: "3m-1600t",
      highlight: currentId === "3m-1600t",
      cells: [
        currentId === "3m-1600t" ? "3M 1600T (Current)" : "3M 1600T",
        "Closed-cell PE foam (White/Gray)",
        "1.1 mm / 0.8 mm",
        "82°C / 70°C",
        "General indoor / outdoor",
        "Cost-effective hooks, nameplates & damping",
      ],
    },
    {
      productId: "3m-4026",
      highlight: currentId === "3m-4026",
      cells: [
        currentId === "3m-4026" ? "3M 4026 (Current)" : "3M 4026",
        "Open-cell PU foam (Natural)",
        "1.6 mm",
        "193°C / 104°C",
        "Indoor or sheltered only",
        "High-temp, high-shear vertical heavy mounting",
      ],
    },
  ],
});

const VHB_PROCESS_NOTES = [
  {
    title: "Surface Prep & Roll-Down Pressure (3M VHB Design Guide)",
    body: "Clean substrates with 50:50 (or 70:30) IPA/water; apply ≥15 psi (100 kPa) firm roll-down pressure immediately after placement to ensure complete wet-out.",
  },
  {
    title: "Bond-Strength Build Curve at Room Temperature",
    body: "~50% strength after 20 min → ~74% after 1 h (~100% if baked 1 h at ≥66°C) → ~90% after 24 h → 100% after 72 h.",
  },
  {
    title: "Static Design Guideline & Thermal Expansion Absorption",
    body: "Rule-of-thumb static load: ~57 cm²/kg (4 in²/lb); dynamic reference 85 kPa; absorbs differential thermal expansion up to 3× tape thickness in shear.",
  },
] as const;

export const FOAM_VHB_TAPES_DETAILS_EN: Record<string, ProductDetail> = {
  // -------------------------------------------------------------------------
  // #11 tesa 4952
  // -------------------------------------------------------------------------
  "tesa-4952": {
    officialName:
      "tesa® 4952 — 1150 µm / 45.3 mils double sided PE foam tape",
    title: "tesa 4952 1.15 mm White Closed-Cell PE Foam Mounting Tape",
    lead: "tesa's outdoor-grade closed-cell PE foam tape certified to LGA furniture mirror mounting and ISO 10993 skin-contact standards—achieving foam-splitting cohesive strength on metals, glass, ABS, and PC.",
    badges: [
      "1.15 mm Closed-Cell PE",
      "80°C Short & Long-Term",
      "LGA Mirror Certified",
      "Outdoor Water & UV Rated",
    ],
    quickSpecs: [
      {
        label: "Structure & Thickness",
        value: "1.15 mm (1,150 μm) white closed-cell PE foam",
        sub: "Shear-resistant tackified acrylic adhesive",
      },
      {
        label: "Release Liner",
        value: "Brown glassine paper (70 μm / 80 g/m²)",
      },
      {
        label: "Temperature Rating",
        value: "80°C Short-Term / 80°C Long-Term",
        sub: "Higher continuous rating than 3M 1600T (70°C)",
      },
      {
        label: "14-Day Peel (N/cm)",
        value: "SUS / Al / ABS / PC / PVC all 8.0",
        sub: "Cohesive foam splitting on steel, aluminum, ABS, PC, and PVC",
      },
      {
        label: "Mechanical & Weathering",
        value: "Tensile 10 N/cm · Elongation 200% · Humidity Very Good",
        sub: "Static shear 23°C & 40°C Good · UV Good",
      },
      {
        label: "Certifications",
        value: "LGA Furniture Mirror Mounting · ISO 10993-5/-10 Skin Contact",
      },
    ],
    comparisonTable: buildFoamTapesCompareTable("tesa-4952"),
    highlightsHeading:
      "Why Bathroom Mirrors, Architectural Trim & Outdoor Nameplates Use tesa 4952",
    highlights: [
      {
        title: "German LGA Certified for Humid Mirror Mounting",
        body: "Very Good humidity resistance with cohesive foam-splitting bonds across glass, stainless steel, aluminum, and rigid plastics.",
      },
      {
        title: "1.15 mm Conformable Closed-Cell PE Compensates for Thermal Mismatch",
        body: "200% elongation absorbs vibration and CTE differences between glass, metal, and plastic trim up to 80°C continuous.",
      },
      {
        title: "ISO 10993 Skin-Contact Approval Expands Furniture & Device Uses",
        body: "70 μm brown glassine liner converts cleanly into custom gaskets, mounting strips, and fingerlift die-cut patches.",
      },
    ],
    pitfallsHeading: "tesa 4952 Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "4952 vs. 3M 1600T",
        question:
          "Both tesa 4952 and 3M 1600T are ~1.1 mm white PE foam tapes—how do I choose?",
        answer:
          "Choose tesa 4952 for 80°C continuous service (vs. 70°C on 1600T) or when LGA mirror and ISO 10993 approvals are required. Choose 3M 1600T for lower unit cost, 0.8 mm thin gauge (1600T-08), or gray color (1600TG).",
        keyPoint:
          "LGA mirror cert / 80°C → tesa 4952; Cost / 0.8 mm / gray → 3M 1600T",
        relatedProductId: "3m-1600t",
        relatedProductLabel: "Compare 3M 1600T",
      },
      {
        tag: "Structural & PE Limits",
        question:
          "Can tesa 4952 handle >80°C structural loads or bond untreated PE housings?",
        answer:
          "No. Its temperature ceiling is 80°C and PE peel is only 2.7–2.8 N/cm. For heavy outdoor structural loads or >80°C service, upgrade to 3M VHB White (4950) or Black (5952).",
        keyPoint: "Structural load / >80°C → Upgrade to 3M VHB White / Black Series",
        relatedProductId: "3m-vhb-white",
        relatedProductLabel: "View 3M VHB White Series (4950)",
      },
    ],
    dieCutForms: [
      "Mirror mounting strips",
      "Custom cushioning & sealing pads",
      "Precision-slit rolls",
      "Fingerlift single die-cut patches",
    ],
    siblingIds: ["3m-1600t", "3m-4026"],
  },

  // -------------------------------------------------------------------------
  // #30 3M 1600T
  // -------------------------------------------------------------------------
  "3m-1600t": {
    officialName:
      "3M™ Double Coated Polyethylene Foam Tape 1600T / 1600TG (Gray) / 1600T-08",
    title: "3M 1600T Closed-Cell PE Foam Double-Sided Tape (White / Gray)",
    lead: "Our highest-volume general-purpose indoor/outdoor closed-cell PE foam tape in 1.1 mm nominal (plus thin 0.8 mm 1600T-08)—delivering waterproof gap filling and cost-effective mounting for nameplates, hooks, trim, and appliance damping.",
    badges: [
      "1.1 mm / 0.8 mm Closed-Cell PE",
      "White 1600T / Gray 1600TG",
      "82°C Short / 70°C Long",
      "RoHS / No Intentionally Added PFAS",
    ],
    quickSpecs: [
      {
        label: "Nominal Thickness & Color",
        value: "1.1 mm (White 1600T / Gray 1600TG)",
        sub: "Thin grade 1600T-08 is 0.8 mm (White)",
      },
      {
        label: "Foam Core & Density",
        value: "Closed-cell PE foam · 112 kg/m³",
        sub: "APAC revision 1600T-10 rated 128 kg/m³",
      },
      {
        label: "Release Liner",
        value: "0.07 mm white glassine paper",
        sub: "Light-blue '3M PE FOAM' print (green print on -08)",
      },
      {
        label: "Short / Long-Term Temp",
        value: "82°C Short-Term / 70°C Long-Term",
        sub: "Min apply 10°C (ideal 21–38°C)",
      },
      {
        label: "Peel & Tensile/Shear",
        value: "90° SUS 4–5 kg/in · Tensile 32 kg/in²",
        sub: "Dynamic shear 30 kg/in² · Max static design ≤2 kg/in²",
      },
      {
        label: "Compliance & Shelf Life",
        value: "EU RoHS 2 · No Intentionally Added PFAS · 12-Month Shelf Life",
      },
    ],
    comparisonTable: buildFoamTapesCompareTable("3m-1600t"),
    highlightsHeading:
      "Why Nameplates, Wall Hooks & Appliance Trim Standardize on 3M 1600T",
    highlights: [
      {
        title: "Waterproof Closed-Cell PE Core at a Fraction of VHB Cost",
        body: "Delivers conformable gap filling, vibration damping, and moisture sealing without the budget overhead of full-acrylic VHB.",
      },
      {
        title: "White / Gray Colors + 1.1 mm / 0.8 mm Dual Gauges Stocked",
        body: "Match white 1600T to light panels, gray 1600TG to dark enclosures, and 0.8 mm 1600T-08 to tighter clearances.",
      },
      {
        title: "1,200 mm Master Rolls for Fast Slitting & Die-Cutting",
        body: "Converts seamlessly from 5 mm narrow rolls to kiss-cut dots, squares, and custom fingerlift patches.",
      },
    ],
    pitfallsHeading: "3M 1600T Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "1600T vs. VHB",
        question:
          "Can 1600T replace rivets/screws on heavy outdoor metal structures?",
        answer:
          "No. 1600T has a PE foam core capped at 70°C continuous with only 200 g static shear at 70°C (max recommended static load ≤2 kg/in²). For heavy structural mounting, >80°C heat, or powder coat, upgrade to 3M VHB White (4950) or Black (5952).",
        keyPoint: "Heavy structural / >80°C → Upgrade to 3M VHB White / Black Series",
        relatedProductId: "3m-vhb-white",
        relatedProductLabel: "View 3M VHB White Series (4950)",
      },
      {
        tag: "12-Month Shelf Life",
        question: "Does 1600T carry a 24-month shelf life like 3M VHB?",
        answer:
          "No. Official 3M TDS lists 1600T shelf life as 12 months from date of receipt—manage inventory on a strict FIFO basis.",
        keyPoint: "12-month OEM shelf life—enforce FIFO stock rotation",
      },
    ],
    dieCutForms: [
      "Custom gaskets, dots & squares",
      "Custom-width slit rolls",
      "Kiss-cut weeded sheets",
      "Easy-peel fingerlift single patches",
    ],
    siblingIds: ["tesa-4952", "3m-4026"],
  },

  // -------------------------------------------------------------------------
  // #31 3M 4026
  // -------------------------------------------------------------------------
  "3m-4026": {
    officialName: "3M™ Double Coated Urethane Foam Tape 4026",
    title: "3M 4026 1.6 mm High-Temp High-Shear Open-Cell PU Foam Tape",
    lead: "Coated with 3M™ Adhesive 100 high-temp acrylic—rated to 193°C short-term / 104°C continuous with 2,000 g RT static shear and 750 g at 93°C for heavy indoor vertical mounting and metal signage.",
    badges: [
      "1.6 mm Open-Cell PU Foam",
      "193°C Short / 104°C Long",
      "93°C Shear 750 g",
      "Indoor / Sheltered Only",
    ],
    quickSpecs: [
      {
        label: "Structure & Thickness",
        value: "1.6 mm (1/16 in) open-cell PU foam",
        sub: "290 kg/m³ density · 3M™ Adhesive 100 high-temp acrylic",
      },
      {
        label: "Release Liner",
        value: "0.08 mm green-plaid printed DK kraft paper",
      },
      {
        label: "Short / Long-Term Temp",
        value: "193°C Short-Term / 104°C Long-Term",
        sub: "Cold flex -30°C no cracking; min apply ≥10°C",
      },
      {
        label: "High-Shear Endurance",
        value: "23°C 2,000 g · 66°C 1,000 g · 93°C 750 g",
        sub: "0.5 in² 100 h static shear; T-block tensile 275 kPa",
      },
      {
        label: "Electrical & Thermal",
        value: "Dielectric 8–12 V/μm · Thermal k 0.062 W/m·K",
      },
      {
        label: "Environment Red Line",
        value: "Open-cell (NOT waterproof) · No direct outdoor rain/UV",
        sub: "UV yellows foam slightly without degrading bond strength",
      },
    ],
    comparisonTable: buildFoamTapesCompareTable("3m-4026"),
    highlightsHeading:
      "Why High-Temp Indoor Vertical Mounting & Metal Signage Choose 3M 4026",
    highlights: [
      {
        title: "193°C Short-Term / 104°C Continuous—Far Beyond PE Foam Tapes",
        body: "Where PE foam tapes (1600T / 4952) stall at 70–82°C, 4026's 3M 100 adhesive handles near-200°C heat spikes and 104°C continuous operation.",
      },
      {
        title: "2,000 g Shear at 23°C / 750 g at 93°C Stops Vertical Creep",
        body: "High-density 290 kg/m³ urethane foam delivers rigid shear support for metal signs, acoustic panels, wiring clips, and wall-mounted dispensers.",
      },
      {
        title: "Green-Plaid DK Kraft Liner Converts Cleanly for Fast Installation",
        body: "Supplied as precision squares, strips, or extended-liner single mounting pads for tool-free installation.",
      },
    ],
    pitfallsHeading: "3M 4026 Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "Waterproofing Trap",
        question:
          "4026 feels thick and dense—can it seal outdoor luminaires or cabinets?",
        answer:
          "Strictly no. Its open-cell PU foam wicks water. Switch to closed-cell 3M VHB White 4950 (WVTR just 14 g/m²·24h) or Black 5952 for outdoor waterproof structural sealing.",
        keyPoint:
          "Outdoor waterproof structural → Switch to closed-cell 3M VHB White / Black Series",
        relatedProductId: "3m-vhb-white",
        relatedProductLabel: "View 3M VHB White Series (4950)",
      },
    ],
    dieCutForms: [
      "Standard squares & mounting strips",
      "Extended-liner single mounting patches",
      "Custom high-temp damping die-cuts",
    ],
    siblingIds: ["tesa-4952", "3m-1600t"],
  },

  // -------------------------------------------------------------------------
  // #32 3M VHB Clear Series (4905 / 4910)
  // -------------------------------------------------------------------------
  "3m-vhb-clear": {
    officialName:
      "3M™ VHB™ Clear Series — 4905 (0.5 mm) / 4910 (1.0 mm) Solid Clear Structural Acrylic Tape",
    title: "3M VHB Clear Series (4905 / 4910 · 0.5 / 1.0 mm Invisible Bonding Tape)",
    lead: "Crystal-clear void-free solid acrylic structural tape family available in 0.5 mm (4905) and 1.0 mm (4910), rated to 93°C continuous / 149°C short-term with UL 746C approval—engineered for invisible permanent bonding of glass, clear PMMA, PC lightboxes, and transparent displays.",
    badges: [
      "4905 (0.5 mm) / 4910 (1.0 mm)",
      "960 kg/m³ Void-Free Clarity",
      "690 kPa Tensile / 480 kPa Shear",
      "UL 746C / UV Resistant",
    ],
    quickSpecs: [
      {
        label: "Gauges & Models",
        value: "0.5 mm (4905) / 1.0 mm (4910) ±10%",
        sub: "0.5 mm for ultra-narrow bezels; 1.0 mm flagship for structural load",
      },
      {
        label: "Core & Density",
        value: "Solid clear acrylic (non-foamed)",
        sub: "960 kg/m³ density · optical-grade clarity",
      },
      {
        label: "Release Liner",
        value: "0.13 mm (5 mil) red printed PE film",
        sub: "White 3M VHB logo on red PE film; dust-free PET interleave on die-cuts",
      },
      {
        label: "Temp & Apply Limit",
        value: "149°C Short / 93°C Long · Min apply ≥10°C",
        sub: "Outdoor UV-stable without yellowing or chalking",
      },
      {
        label: "72h Mechanical Strength",
        value: "Tensile 690 kPa · Shear 480 kPa · Peel 21 / 26 N/cm",
        sub: "4905 peel 21 N/cm · 4910 peel 26 N/cm · RT static 1,000 g",
      },
      {
        label: "Electrical & Listing",
        value: "Dielectric 25 V/μm · Thermal k 0.16 W/m·K · UL 746C",
        sub: "Roll length 32.9 m · Shelf life 24 months",
      },
    ],
    comparisonTable: COMPARE_VHB_CLEAR,
    surfaceEnergyNotes: VHB_PROCESS_NOTES,
    highlightsHeading:
      "Why Architectural Glass, Clear Acrylic & Light Guides Choose VHB Clear Series",
    highlights: [
      {
        title: "960 kg/m³ Solid Clear Acrylic Eliminates White Bond Lines",
        body: "Replaces opaque foam cores with optical-grade clarity for glass partitions, PMMA displays, and LED lightguides with outdoor UV stability.",
      },
      {
        title: "0.5 mm (4905) & 1.0 mm (4910) Gauges Cover Tight & Standard Gaps",
        body: "Pick 0.5 mm 4905 for slim optical bezels and touch panels or 1.0 mm 4910 for heavy glass signage—both delivering 690 kPa tensile and UL 746C approval.",
      },
      {
        title: "25 V/μm Dielectric Strength & Clean Optical Converting",
        body: "Die-cuts into transparent bezel frames and custom shapes, packed with dust-free PET interleaves to protect optical faces far beyond removable nano-gel.",
      },
    ],
    pitfallsHeading: "3M VHB Clear Series Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "VHB Clear vs. Nano-Gel",
        question:
          "How does clear VHB 4905/4910 differ from clear washable nano-gel tape?",
        answer:
          "VHB Clear is an industrial permanent structural tape (93°C continuous, outdoor UV/waterproof, non-reusable); nano-gel is an indoor washable removable gel (60–80°C max, not for outdoor loads). Always use VHB 4905/4910 for permanent structures.",
        keyPoint:
          "Permanent outdoor structural → VHB Clear; Indoor reusable → Nano-Gel",
        relatedProductId: "nano-gel-tape",
        relatedProductLabel: "Compare Nano-Gel Tape",
      },
      {
        tag: "Bubble-Free Application",
        question:
          "How do I avoid trapped air bubbles when bonding clear glass or acrylic?",
        answer:
          "Degrease with 50:50 IPA/water, lay down from one edge using a firm rubber roller in a single direction, and apply ≥15 psi roll-down pressure to expel micro-bubbles.",
        keyPoint: "Unidirectional squeegee/roller laydown + ≥15 psi roll-down",
      },
    ],
    dieCutForms: [
      "4905/4910 clear bezel frame gaskets",
      "Acrylic / luminaire custom structural die-cuts",
      "Precision-slit rolls",
      "Dust-free clear PET interleaved packing",
    ],
    siblingIds: ["3m-vhb-white", "3m-vhb-gray", "3m-vhb-black"],
  },

  // -------------------------------------------------------------------------
  // #33 3M VHB White Series (4920 / 4930 / 4950)
  // -------------------------------------------------------------------------
  "3m-vhb-white": {
    officialName:
      "3M™ VHB™ White Series — 4920 (0.4 mm) / 4930 (0.6 mm) / 4950 (1.1 mm) White Firm Foam Tape",
    title:
      "3M VHB White Series (4920 / 4930 / 4950 · 0.4–1.1 mm Firm High-Strength Structural Tape)",
    lead: "800 kg/m³ closed-cell firm white acrylic foam family spanning 0.4 mm (4920), 0.6 mm (4930), and 1.1 mm (4950)—delivering up to 44 N/cm peel, 1,100 kPa tensile, and 14 g/m²·24h WVTR with NASA low outgassing and UL 746C / UL 879 approvals.",
    badges: [
      "4920 (0.4) / 4930 (0.6) / 4950 (1.1)",
      "800 kg/m³ Firm White Foam",
      "Up to 44 N/cm Peel / 1,100 kPa Tensile",
      "NASA Low Outgassing / UL 746C",
    ],
    quickSpecs: [
      {
        label: "Three Gauges & Models",
        value: "0.4 mm (4920) / 0.6 mm (4930) / 1.1 mm (4950)",
        sub: "Official 3M spec: 4930 is 0.6 mm (25 mil); 4920 is 0.4 mm",
      },
      {
        label: "Core & Density",
        value: "White firm closed-cell acrylic foam · 800 kg/m³",
        sub: "General-purpose HSE acrylic engineered for metals, glass & rigid plastics",
      },
      {
        label: "Release Liner",
        value: "0.08 mm white printed DK paper (F grades: 0.13 mm red PE film)",
        sub: "Densified kraft paper supports clean narrow-frame die-cutting",
      },
      {
        label: "Temp & Apply Limit",
        value: "149°C Short / 93°C Long · Min apply ≥10°C",
        sub: "UL 746C listed up to 120°C on glass, aluminum, and galvanized steel",
      },
      {
        label: "Peak 72h Mechanics",
        value: "Peel 26–44 N/cm · Tensile 970–1,100 kPa · Shear 550–690 kPa",
        sub: "4930 leads tensile (1,100 kPa); 4950 leads peel (44 N/cm) & static 1,500 g",
      },
      {
        label: "Outgassing & Barrier",
        value: "NASA %VCM 0.01% (4930) · WVTR 14 g/m²·24h (4950)",
        sub: "Shelf life 24 months",
      },
    ],
    comparisonTable: COMPARE_VHB_WHITE,
    surfaceEnergyNotes: VHB_PROCESS_NOTES,
    highlightsHeading:
      "Why Metal Stiffeners, Outdoor Signs, Display Bezels & Optics Choose VHB White Series",
    highlights: [
      {
        title: "0.4 / 0.6 / 1.1 mm Tiered Gauges Cover Ultra-Thin to Heavy Gap-Fill",
        body: "Select 4920/4930 (1,100 kPa tensile) for tight optical or display bezels, and 1.1 mm 4950 (44 N/cm peel) to replace rivets and spot welds on heavy metal stiffeners.",
      },
      {
        title: "14 g/m²·24h Low WVTR & NASA Aerospace Low Outgassing (%VCM 0.01%)",
        body: "4950 seals moisture out in a single structural bond, while 4930 passes NASA low-outgassing tests to prevent internal lens or instrument fogging.",
      },
      {
        title: "Rigid White DK Kraft Liner Excels at Narrow-Bezel Die-Cutting",
        body: "Crisp 0.08 mm kraft paper (with double-length 65.8 m rolls on 4930) converts cleanly into precision frame gaskets, strips, and fingerlift sheets.",
      },
    ],
    pitfallsHeading: "3M VHB White Series Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "Powder Coat & Surface Flatness",
        question:
          "Can white 4920/4930/4950 bond textured powder-coated parts or wavy sheet metal?",
        answer:
          "High risk of poor wet-out or starved spots. Firm 800 kg/m³ HSE acrylic is built for flat, high-energy bare metals and glass. Switch to very conformable Black 5952 Series for powder coats or uneven gaps.",
        keyPoint:
          "Powder coat or uneven gaps → Switch to 3M VHB Black Series (5952)",
        relatedProductId: "3m-vhb-black",
        relatedProductLabel: "Compare 3M VHB Black Series (5952)",
      },
      {
        tag: "Flexible PVC Warning",
        question: "Can white VHB bond flexible PVC trim or weatherstrips?",
        answer:
          "No. General-purpose acrylic softens under PVC plasticizer migration. Always switch to plasticizer-resistant Gray 3M VHB 4941 Series.",
        keyPoint: "Flexible PVC → Must switch to 3M VHB Gray Series (4941)",
        relatedProductId: "3m-vhb-gray",
        relatedProductLabel: "View 3M VHB Gray Series (4941)",
      },
    ],
    dieCutForms: [
      "4920/4930 narrow-bezel precision gaskets",
      "4950 precision-slit structural strips",
      "Waterproof sealing frame die-cuts",
      "Fingerlift kiss-cut weeded sheets",
    ],
    siblingIds: ["3m-vhb-clear", "3m-vhb-gray", "3m-vhb-black"],
  },

  // -------------------------------------------------------------------------
  // #34 3M VHB Gray Series (4926 / 4936 / 4941 / 4956)
  // -------------------------------------------------------------------------
  "3m-vhb-gray": {
    officialName:
      "3M™ VHB™ Gray Series — 4926 (0.4 mm) / 4936 (0.6 mm) / 4941 (1.1 mm) / 4956 (1.6 mm) Conformable Plasticizer-Resistant Tape",
    title:
      "3M VHB Gray Series (4926 / 4936 / 4941 / 4956 · 0.4–1.6 mm Soft-PVC Structural Tape)",
    lead: "The ONLY family among our four VHB color series explicitly formulated to resist flexible PVC plasticizer migration—720 kg/m³ conformable gray foam in 0.4, 0.6, 1.1, and 1.6 mm gauges with UL 746C, UL 879, UL GREENGUARD Gold, and EN 45545 rail reports.",
    badges: [
      "4926 / 4936 / 4941 / 4956 (0.4–1.6 mm)",
      "Resists Soft PVC Plasticizer",
      "Min Apply Temp 15°C",
      "GREENGUARD Gold / EN 45545",
    ],
    quickSpecs: [
      {
        label: "Four Gauges & Models",
        value: "0.4 (4926) / 0.6 (4936) / 1.1 (4941) / 1.6 mm (4956)",
        sub: "Same plasticizer-resistant acrylic across 4 gap thicknesses",
      },
      {
        label: "Core & Density",
        value: "720 kg/m³ gray conformable closed-cell foam",
        sub: "More forgiving than firm 800 kg/m³ white foam on minor mismatch",
      },
      {
        label: "Core Specialty",
        value: "Multi-purpose acrylic · Resists flexible PVC plasticizers",
        sub: "Only plasticizer-resistant series among our 4 VHB families",
      },
      {
        label: "Release Liner",
        value: "White DK paper (F variants: 0.13 mm red PE film)",
        sub: "Roll length 32.9 m · Shelf life 24 months",
      },
      {
        label: "Temp & Apply Red Line",
        value: "149°C Short / 93°C Long · Min apply 15°C",
        sub: "Note: 15°C min apply is higher than 10°C floor on Clear/White/Black",
      },
      {
        label: "72h Mechanics & Listings",
        value: "4941 Peel 39 N/cm · Tensile 590 kPa · Shear 480 kPa",
        sub: "UL 746C · UL 879 · GREENGUARD Gold · EN 45545 rail",
      },
    ],
    comparisonTable: COMPARE_VHB_GRAY,
    surfaceEnergyNotes: VHB_PROCESS_NOTES,
    highlightsHeading:
      "Why Flexible PVC Extrusions, Fenestration Profiles & Rail Programs Choose VHB Gray Series",
    highlights: [
      {
        title: "Resists Soft PVC Plasticizer Migration to Prevent Gooey Failure",
        body: "Standard VHBs (including White 4950 and Black 5952) soften and fail on plasticized PVC; the Gray 4926–4956 family is purpose-built for flexible PVC trim, edge profiles, and seals.",
      },
      {
        title: "0.4–1.6 mm Complete Gauge Ladder + 720 kg/m³ Conformable Core",
        body: "Cover slim trim with 0.4/0.6 mm (4926/4936), standard profiles with 1.1 mm (4941), and deep channels with 1.6 mm (4956) across mixed metals and plastics.",
      },
      {
        title: "UL GREENGUARD Gold Low-Emission & EN 45545 Rail Reports",
        body: "Meets strict indoor air-quality green-building standards, medical device guidelines, and rail transit fire/smoke interior compliance.",
      },
    ],
    pitfallsHeading: "3M VHB Gray Series Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "Gray vs. Black Series",
        question:
          "Can softer black VHB 5952 Series replace gray 4941 on flexible PVC profiles?",
        answer:
          "Strictly no. Black 5952 Series is not suitable for plasticized flexible PVC. Always specify Gray 4926/4936/4941/4956 for soft PVC; reserve Black 5915–5962 for powder coats and rigid MSE/LSE plastics.",
        keyPoint:
          "Flexible PVC → Must use Gray (4941); Powder coat / black seams → Black (5952)",
        relatedProductId: "3m-vhb-black",
        relatedProductLabel: "Compare 3M VHB Black Series (5952)",
      },
    ],
    dieCutForms: [
      "4926/4936/4941/4956 profile mounting strips",
      "Fenestration & rail structural sealing die-cuts",
      "Paper-liner weeded sheets",
      "Red-film F-series slit rolls",
    ],
    siblingIds: ["3m-vhb-clear", "3m-vhb-white", "3m-vhb-black"],
  },

  // -------------------------------------------------------------------------
  // #35 3M VHB Black Series (5915 / 5925 / 5952 / 5962)
  // -------------------------------------------------------------------------
  "3m-vhb-black": {
    officialName:
      "3M™ VHB™ Black Series — 5915 (0.4 mm) / 5925 (0.6 mm) / 5952 (1.1 mm) / 5962 (1.6 mm) Very-Conformable Powder-Coat Tape",
    title:
      "3M VHB Black Series (5915 / 5925 / 5952 / 5962 · 0.4–1.6 mm Powder-Coat Structural Tape)",
    lead: "Very conformable 590 kg/m³ modified acrylic VHB family in 0.4, 0.6, 1.1, and 1.6 mm black gauges—engineered to wet out powder-coated enclosures, textured MSE/LSE plastics (ABS/PC/nylon), and concealed dark joints without primer.",
    badges: [
      "5915 / 5925 / 5952 / 5962 (0.4–1.6 mm)",
      "Powder Coat & MSE/LSE First Choice",
      "93°C Long-Term Rated",
      "UL 746C / EN 45545",
    ],
    quickSpecs: [
      {
        label: "Four Gauges & Models",
        value: "0.4 (5915) / 0.6 (5925) / 1.1 (5952) / 1.6 mm (5962)",
        sub: "Match thickness to powder-coat roughness and sheet-metal tolerances",
      },
      {
        label: "Core & Density",
        value: "590 kg/m³ black very conformable modified foam",
        sub: "5915 is 690 kg/m³ · Softest VHB core for filling surface textures",
      },
      {
        label: "Core Specialty",
        value: "Powder-coated metals / paints / MSE & LSE plastics",
        sub: "Not compatible with plasticized flexible PVC",
      },
      {
        label: "Release Liner",
        value: "0.13 mm red PE film (P grades: white PCK paper liner)",
        sub: "5915P/5925P/5952P/5962P paper liners enable crisp kiss-cut weeding",
      },
      {
        label: "Temp & Apply Temp",
        value: "149°C Short / 93°C Long · Apply ≥10°C",
        sub: "Rated per latest 3M 5952 single-SKU spec",
      },
      {
        label: "72h Mechanics (5952)",
        value: "Peel 39 N/cm · Tensile 480 kPa · Shear 550 kPa",
        sub: "Static shear 23°C 1,000 g / 93°C 250 g · EN 45545 / UL 746C",
      },
    ],
    comparisonTable: COMPARE_VHB_BLACK,
    surfaceEnergyNotes: VHB_PROCESS_NOTES,
    highlightsHeading:
      "Why Powder-Coated Sheet Metal, Dark Bezels & MSE/LSE Plastics Choose VHB Black Series",
    highlights: [
      {
        title: "Primerless Wet-Out on Matte & Textured Powder-Coated Finishes",
        body: "Ultra-conformable 590 kg/m³ core and modified acrylic flow into coarse powder textures, ABS, PC, and nylon—eliminating costly primer labor.",
      },
      {
        title: "0.4–1.6 mm Full Gauge Range Covers Camera Bezels to Coarse Welds",
        body: "Use 0.4/0.6 mm (5915/5925) for slim dark bezels, 1.1 mm (5952) for standard cabinets, and 1.6 mm (5962) for heavy powder texture or wide weld gaps.",
      },
      {
        title: "Concealed Black Seam + P-Grade White PCK Paper Die-Cut Option",
        body: "Eliminates exposed white edges on dark housings with EN 45545 backing; switch to P-grade paper liners for clean kiss-cut gasket weeding.",
      },
    ],
    pitfallsHeading: "3M VHB Black Series Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "Post-Coat vs. Pre-Bake",
        question:
          "Can black 5952 Series bond bare metal parts BEFORE a 200°C powder-coat cure oven?",
        answer:
          "No. 5915–5962 are engineered to bond already-cured powder-coated surfaces (short-term cap 149°C), NOT to survive 200°C powder-bake ovens.",
        keyPoint: "Apply Black VHB AFTER powder-coat curing, not pre-oven",
      },
      {
        tag: "Soft PVC Exclusion",
        question:
          "Can black VHB 5952 Series bond black flexible PVC weatherstrips?",
        answer:
          "No. Black 5952 Series does not resist plasticized flexible PVC migration. Switch to plasticizer-resistant Gray 3M VHB 4941 Series.",
        keyPoint: "Flexible PVC → Must switch to 3M VHB Gray Series (4941)",
        relatedProductId: "3m-vhb-gray",
        relatedProductLabel: "View 3M VHB Gray Series (4941)",
      },
    ],
    dieCutForms: [
      "Black structural bezel gaskets (5915–5962)",
      "Automotive camera / radar bracket mounts",
      "Powder-coated sheet-metal mounting strips",
      "P-grade paper-liner sheeted die-cuts",
    ],
    siblingIds: ["3m-vhb-clear", "3m-vhb-white", "3m-vhb-gray"],
  },

  // -------------------------------------------------------------------------
  // #37 Nano-Gel Tape
  // -------------------------------------------------------------------------
  "nano-gel-tape": {
    officialName:
      "Clear Washable Residue-Free Gel Double-Sided Tape (Solid Acrylic / Soft PU / PET-Core)",
    title: "Clear Nano-Gel Die-Cut Pads (Washable Residue-Free Gel Tape)",
    lead: "0.5–3.0 mm crystal-clear removable gel pads with ≥90% light transmittance—rinse with water and air-dry to restore 75–95% tack for repeated reuse with zero residue on smooth indoor glass, acrylic, metal, and tile.",
    badges: [
      "0.5 / 1.0 / 2.0 / 3.0 mm",
      "Transmittance ≥90–92%",
      "Washable & Residue-Free",
      "Optional PET Anti-Stretch Core",
    ],
    quickSpecs: [
      {
        label: "Three Material Tiers",
        value: "Solid Acrylic (Core) / Soft PU Gel / PET-Core",
        sub: "Add 12–25 μm PET core to narrow strips/rings to prevent stretch",
      },
      {
        label: "Standard Thicknesses",
        value: "0.5 / 1.0 / 2.0 / 3.0 mm (±0.05–0.12)",
      },
      {
        label: "Optical Clarity",
        value: "Transmittance ≥90–92% · Haze ≤2.0–3.5% (1.0 mm)",
      },
      {
        label: "180° Peel Adhesion",
        value: "Acrylic 15–30 N/25mm · Soft PU 6–12 N/25mm",
      },
      {
        label: "Continuous Service Temp",
        value: "Acrylic -10 to +80°C · Soft PU -10 to +60°C",
        sub: "Prone to cold-flow creep under heat or outdoor loads",
      },
      {
        label: "Wash-Reuse Cycles",
        value: "Acrylic 3–10+ cycles · Soft PU 10–30+ cycles",
      },
    ],
    highlightsHeading:
      "Why Retail Displays, Anti-Slip Fixtures & Home Mounts Use Custom Nano-Gel Die-Cuts",
    highlights: [
      {
        title: "Differential PET Liners + Oversized Fingerlifts Eliminate Blocking",
        body: "Thick ≥1.0 mm gel easily sticks to itself—we pair 50 μm easy-release + 75–100 μm tight-release PET liners with 2–5 mm pull tabs for effortless dispensing.",
      },
      {
        title: "Optional 12–25 μm Clear PET Core Locks Narrow-Part Tolerances",
        body: "Prevents stretching and distortion when die-cutting slender frames or small rings while preserving glass-like clarity.",
      },
      {
        title: "High-Grab Acrylic & High-Cycle Soft PU Dual Routes",
        body: "Choose solid acrylic for heavier retail mounting or low-tack soft PU for phone dash pads and reusable optical fixtures.",
      },
    ],
    pitfallsHeading: "Nano-Gel Selection & Die-Cutting Pitfalls",
    pitfalls: [
      {
        tag: "Outdoor Exposure",
        question:
          "Can clear nano-gel mount outdoor signage or exterior vehicle trim?",
        answer:
          "No. UV, rain, and >60°C sun exposure cause nano-gel to cold-flow and drop. Switch to permanent structural 3M VHB Clear Series (4905 / 4910).",
        keyPoint: "Outdoor clear permanent bonding → Upgrade to 3M VHB Clear Series",
        relatedProductId: "3m-vhb-clear",
        relatedProductLabel: "View 3M VHB Clear Series",
      },
    ],
    dieCutForms: [
      "Differential-liner kiss-cut sheets",
      "Individual pieces with oversized pull tabs",
      "0.5–1.0 mm wide-pitch kiss-cut rolls",
      "Anti-stick interleaved dust-free packing",
    ],
    siblingIds: ["3m-vhb-clear", "3m-1600t"],
  },
};
