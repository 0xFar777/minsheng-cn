import type { MultiColumnTable, ProductDetail } from "@/types/product";

const buildHighTempCompareTable = (currentId: string): MultiColumnTable => ({
  caption:
    "Four High-Temp & Masking Tapes Comparison (By Bake Temp & Chemical Bath Exposure)",
  source:
    "Industrial PET / Crepe Masking Standards + 3M 8992/8992L TDS",
  columns: [
    "Product",
    "Backing / Adhesive",
    "Standard Thickness",
    "Temp Range",
    "Key Strengths & Pitfalls",
  ],
  rows: [
    {
      productId: "pet-amber-high-temp-tape",
      highlight: currentId === "pet-amber-high-temp-tape",
      cells: [
        currentId === "pet-amber-high-temp-tape"
          ? "Amber PET High-Temp Tape (Current)"
          : "Amber PET High-Temp Tape",
        "Amber PET + Silicone PSA",
        "0.05–0.08 mm",
        "Continuous 150–180°C / Short 200–220°C",
        "Economical ≤200°C bake, battery cells & coils (NOT PI—never run 260°C solder)",
      ],
    },
    {
      productId: "pet-green-high-temp-tape",
      highlight: currentId === "pet-green-high-temp-tape",
      cells: [
        currentId === "pet-green-high-temp-tape"
          ? "Green PET High-Temp Tape (Current)"
          : "Green PET High-Temp Tape",
        "Green PET + Silicone PSA",
        "0.06–0.10 mm",
        "Continuous 180°C / Short 200–220°C",
        "Powder coat, anodizing & PCB plating workhorse (0.10 mm stops rough-surface bleed)",
      ],
    },
    {
      productId: "3m-8992",
      highlight: currentId === "3m-8992",
      cells: [
        currentId === "3m-8992" ? "3M 8992 (Current)" : "3M 8992",
        "Dark Green PET + Silicone PSA",
        "0.082 mm (8992L lined)",
        "-50 to 204°C",
        "99.8 N/cm tensile pulls cleanly through thick cured powder; aerospace/OEM anodizing benchmark",
      ],
    },
    {
      productId: "masking-tape",
      highlight: currentId === "masking-tape",
      cells: [
        currentId === "masking-tape"
          ? "Crepe Masking Tape Dots (Current)"
          : "Crepe Masking Tape Dots",
        "Crepe Paper + Natural Rubber",
        "0.13–0.16 mm",
        "80°C / 120°C / 180°C Tiers",
        "Zero silicone (no fisheyes), anchors multi-coat liquid paint (never immerse in plating baths)",
      ],
    },
  ],
});

export const FUNCTIONAL_AND_FELT_DETAILS_EN: Record<string, ProductDetail> = {
  // -------------------------------------------------------------------------
  // #36 Thermally Conductive Double-Sided Tape
  // -------------------------------------------------------------------------
  "thermal-tape": {
    officialName:
      "Industrial Fiberglass-Reinforced Ceramic Thermal Double-Sided Tape (0.8–1.5 W/m·K / Optional UL 94 V-0)",
    title: "Industrial Fiberglass Thermally Conductive Tape (0.8–1.5 W/m·K)",
    lead: "0.15–0.50 mm woven-fiberglass ceramic thermal tape delivering mechanical mounting plus electrically insulating heat transfer—replacing screws and messy grease at 25–45% the cost of imported unsupported tapes for LED strips, heatsinks, and M.2 SSDs.",
    badges: [
      "0.15–0.50 mm Fiberglass Mesh",
      "0.8–1.5 W/m·K (ASTM D5470)",
      "0.25 mm Breakdown ≥3–5 kV",
      "Optional UL 94 V-0 Halogen-Free",
    ],
    quickSpecs: [
      {
        label: "Standard Thicknesses",
        value: "0.15 / 0.20 / 0.25 / 0.30 / 0.50 mm (±10%)",
      },
      {
        label: "Thermal Conductivity (ASTM D5470)",
        value: "Standard 0.8–1.0 / High-k 1.0–1.5 W/m·K",
        sub: "Evaluate ASTM D5470 thermal impedance and interface wet-out when selecting",
      },
      {
        label: "Thermal Impedance (0.25 mm)",
        value: "0.65–1.06 °C·in²/W (grade-dependent)",
      },
      {
        label: "Electrical Insulation",
        value: "0.25 mm breakdown ≥3–5 kV · Vol. Res. ≥10¹² Ω·cm",
      },
      {
        label: "180° Peel & Temp Range",
        value: "10–18 N/25mm (Al/SUS) · Continuous -20 to 120°C",
        sub: "Short-term peak 180°C (15–30 min)",
      },
      {
        label: "Flame & Environmental",
        value: "Optional UL 94 V-0 · Halogen-Free IEC 61249-2-21 · Silicone-Free",
      },
    ],
    highlightsHeading:
      "Why LED Bars, M.2 SSDs & Aluminum Heatsinks Standardize on Fiberglass Thermal Tape",
    highlights: [
      {
        title: "Woven Fiberglass Core Resists Tearing & Simplifies Rework",
        body: "Far more dimensionally stable than unsupported thermal transfer films—ideal for 5–25 mm LED strip rolls and blue/clear PET kiss-cut sheets.",
      },
      {
        title: "UL 94 V-0, Halogen-Free & Silicone-Free Option",
        body: "Meets strict UL 94 V-0 flame-retardant compliance for power and lighting assemblies while preventing siloxane outgassing that fogs LED optics or fouls relay contacts.",
      },
      {
        title: "25–45% the Cost of Imported Unsupported Tapes with ASTM D5470 Thermal Impedance",
        body: "Balanced ceramic loading preserves strong acrylic wet-out; pressing at ≥10–15 psi for 5–10 s expels air pockets for low interface resistance.",
      },
    ],
    pitfallsHeading: "Thermal Double-Sided Tape Selection Pitfalls",
    pitfalls: [
      {
        tag: "Inflated k-Value Claims",
        question:
          "Why avoid cheap thermal tapes claiming 2.5–3.0 W/m·K?",
        answer:
          "Over-loading acrylic PSA with ceramic powder leaves a dry, non-wetting surface that traps microscopic air gaps (air k = 0.026 W/m·K), resulting in WORSE actual device temperatures. Always evaluate ASTM D5470 thermal impedance and verify on hardware.",
        keyPoint:
          "Reliable fiberglass thermal tapes sit at 0.8–1.5 W/m·K; judge by real thermal impedance",
      },
      {
        tag: "Heavy Vertical Heatsinks",
        question:
          "Can thermal tape alone hold a heavy vertical heatsink (>100 g)?",
        answer:
          "Not recommended. Sustained shear at 80–120°C induces creep in any acrylic thermal PSA. Vertical heatsinks above 50–100 g must include mechanical clips or screws for safety retention.",
        keyPoint:
          "Heavy vertical heatsinks (>50–100 g) require mechanical clips or screws",
      },
    ],
    dieCutForms: [
      "5–25 mm LED bar precision-slit rolls",
      "Dual PET liner (blue + clear) kiss-cut sheets",
      "3–5 mm extended easy-peel pull tabs",
      "Hardened etched dies (clean glass-fiber cut)",
    ],
    siblingIds: [
      "pet-amber-high-temp-tape",
      "pet-green-high-temp-tape",
      "masking-tape",
      "pet-protective-film",
    ],
  },

  // -------------------------------------------------------------------------
  // #37 Amber PET High-Temp Tape
  // -------------------------------------------------------------------------
  "pet-amber-high-temp-tape": {
    officialName:
      "Amber PET Silicone High-Temperature Tape (200°C Grade — Distinct from PI Kapton)",
    title: "Amber PET High-Temp Silicone Tape (Bake, Cell Wrapping & Coils)",
    lead: "0.05–0.08 mm amber BOPET film with silicone PSA removing cleanly after 200°C × 30 min bakes with 5–8 kV breakdown—an economical solution for ≤200°C paint masking, lithium cell fixing, and coil insulation at 25–35% the cost of PI Kapton.",
    badges: [
      "0.05 / 0.06 / 0.08 mm",
      "150–180°C Cont. / 200–220°C Short",
      "Breakdown ≥5–8 kV",
      "Fluorosilicone Liner Required",
    ],
    quickSpecs: [
      {
        label: "Standard Thicknesses",
        value: "0.05 / 0.06 (Core) / 0.08 mm (±0.005)",
        sub: "Optional ESD amber PET (10⁶–10⁹ Ω/sq)",
      },
      {
        label: "Backing & Adhesive",
        value: "Translucent amber BOPET film + silicone PSA",
      },
      {
        label: "Temp Ceiling (Critical)",
        value: "Continuous 150–180°C · Short 200–220°C",
        sub: "BOPET melts at ~250–260°C—NOT 260°C PI Kapton",
      },
      {
        label: "180° Peel Adhesion",
        value: "5.0–8.5 N/25mm (SUS, gauge-dependent)",
      },
      {
        label: "Breakdown Voltage",
        value: "≥4.5–8.0 kV (0.06 mm grade ≥5–6 kV)",
      },
      {
        label: "Die-Cut Liner Rule",
        value: "Must use 50–75 μm fluorosilicone PET liner",
        sub: "Standard silicone-coated liners lock permanently to silicone PSA",
      },
    ],
    comparisonTable: buildHighTempCompareTable("pet-amber-high-temp-tape"),
    highlightsHeading:
      "Why Lithium Cells, Transformer Coils & 200°C Bake Lines Choose Amber PET",
    highlights: [
      {
        title: "Cuts Cost 65–75% vs. PI Kapton Below 200°C",
        body: "Avoids paying polyimide premiums for 150–200°C paint bakes, cell tab fixing, and coil wrapping while keeping ≥5–8 kV breakdown and clean removal.",
      },
      {
        title: "Translucent Amber Aids Alignment + Optional ESD Grade",
        body: "Allows visual inspection of weld tabs and masked holes through the tape; ESD version (10⁶–10⁹ Ω/sq) protects sensitive assemblies.",
      },
      {
        title: "Fluorosilicone-Liner Die-Cutting with Folded Non-Tack Tabs",
        body: "Converted exclusively onto 50–75 μm fluorosilicone PET liners so dots and shapes dispense smoothly with zero liner lock-up.",
      },
    ],
    pitfallsHeading: "Amber PET High-Temp Tape Pitfalls",
    pitfalls: [
      {
        tag: "Liner Lock-Up Trap",
        question:
          "Why does silicone high-temp tape seize permanently onto standard clear PET liners?",
        answer:
          "Standard release liners are silicone-coated—chemically identical to silicone PSA—causing irreversible cross-bonding within days. All silicone tapes (Amber PET, Green PET, 3M 8992) require dedicated fluorosilicone release liners.",
        keyPoint: "Always convert silicone PSAs onto fluorosilicone PET liners",
      },
    ],
    dieCutForms: [
      "Fluorosilicone-liner dots & custom die-cuts",
      "Folded non-tack easy-peel pull tabs",
      "33 m / 66 m clean plastic-core slit rolls",
    ],
    siblingIds: ["pet-green-high-temp-tape", "3m-8992", "masking-tape"],
  },

  // -------------------------------------------------------------------------
  // #38 Green PET High-Temp Tape
  // -------------------------------------------------------------------------
  "pet-green-high-temp-tape": {
    officialName:
      "Green BOPET Silicone High-Temp Masking Tape (Powder Coat / Anodizing / PCB Plating)",
    title: "Green PET High-Temp Masking Tape (Powder Coat & Anodizing)",
    lead: "0.06–0.10 mm high-contrast green polyester silicone tape resisting 200–220°C powder-coat ovens and aggressive acid/alkali anodizing and PCB plating baths with crisp, residue-free removal—our core workhorse for screw-hole dots and custom masking die-cuts.",
    badges: [
      "0.06 / 0.08 / 0.10 mm",
      "180°C Cont. / 200–220°C Short",
      "Acid/Alkali Plating & Anodizing",
      "High-Contrast Green Anti-Miss",
    ],
    quickSpecs: [
      {
        label: "Three Gauge Options",
        value: "0.06 (Thin) / 0.08 (Core) / 0.10 mm (Rough)",
        sub: "Choose 0.10 mm heavy adhesive to stop bleed on blasted cast aluminum",
      },
      {
        label: "Temperature Range",
        value: "Continuous 180°C · Short 200–220°C (30 min clean)",
      },
      {
        label: "180° Peel & Tensile",
        value: "Peel 6.5–9.0 · Tensile ≥150–200 N/25mm (0.08 mm)",
      },
      {
        label: "Chemical Bath Resistance",
        value: "10% H₂SO₄, 10% NaOH, MEK/IPA, anodizing & ENIG gold baths",
      },
      {
        label: "Visual Inspection",
        value: "High-contrast dark green for instant AOI & manual removal checks",
      },
      {
        label: "Optimal Peel Temp",
        value: "Warm-peel at 50–80°C post-oven for razor-sharp paint lines",
      },
    ],
    comparisonTable: buildHighTempCompareTable("pet-green-high-temp-tape"),
    highlightsHeading:
      "Why Powder Coaters, Anodizers & PCB Shops Order Custom Green PET Die-Cuts",
    highlights: [
      {
        title: "20–35% the Cost of 3M 8992—Covering 90% of Industrial Powder Coating",
        body: "Core 0.08 mm grade pairs a tough 50 μm PET film with silicone PSA to slice cleanly through cured powder coats without shredding.",
      },
      {
        title: "Ø3–Ø150 mm Pre-Cut Dots + Non-Tack Folded Tabs for 1-Second Glove Peel",
        body: "Eliminates manual razor trimming and prevents workers from scratching fresh coatings with fingernails.",
      },
      {
        title: "0.10 mm Heavy Adhesive Grade Stops Bleed on Sandblasted Cast Aluminum",
        body: "Roll-pressed edges seal out acid/alkali anodizing tanks, ENIG gold plating baths, and coarse powder seepage.",
      },
    ],
    pitfallsHeading: "Green PET Masking Selection Pitfalls",
    pitfalls: [
      {
        tag: "Peel Timing",
        question:
          "When is the best time to peel green tape after powder-coat curing?",
        answer:
          "Peel warm at 50–80°C as parts exit the oven—the coating is still slightly ductile for a crisp paint line and the adhesive releases cleanly. Peeling >150°C risks residue; peeling stone-cold on thick epoxy powder can chip jagged edges.",
        keyPoint: "Warm-peel at 50–80°C yields the cleanest paint line",
      },
      {
        tag: "When to Upgrade to 3M 8992",
        question:
          "When is 3M 8992 / 8992L worth the premium over industrial green PET?",
        answer:
          "Upgrade to 3M 8992 for aerospace/OEM-qualified anodizing tanks, ultra-thick cured epoxy coats that snap standard film (8992 tensile hits 249.5 N/25mm, peel 12 N/25mm), or autoclave composite flashbreaking.",
        keyPoint:
          "Aerospace OEM anodizing / ultra-thick powder / composites → Upgrade to 3M 8992",
        relatedProductId: "3m-8992",
        relatedProductLabel: "Compare 3M 8992 / 8992L",
      },
    ],
    dieCutForms: [
      "Ø3–Ø150 mm screw-hole masking dot rolls",
      "Custom shapes with folded non-tack pull tabs",
      "50–75 μm fluorosilicone PET-liner sheets & rolls",
    ],
    siblingIds: ["3m-8992", "pet-amber-high-temp-tape", "masking-tape"],
  },

  // -------------------------------------------------------------------------
  // #39 3M 8992
  // -------------------------------------------------------------------------
  "3m-8992": {
    officialName:
      "3M™ Polyester Tape 8992 (Self-Wound) / 8992L (3.0 mil PET Liner Die-Cut Version)",
    title: "3M 8992 / 8992L Dark Green High-Temp PET Silicone Masking Tape",
    lead: "3M's aerospace and industrial high-temp masking benchmark: 0.082 mm dark green PET (99.8 N/cm tensile, 148% elongation) with silicone PSA rated -50 to +204°C—engineered for heavy powder coating, OEM anodizing, and composite flashbreaking.",
    badges: [
      "0.082 mm Dark Green PET Silicone",
      "-50 to +204°C Service",
      "99.8 N/cm Tensile / 148% Elong.",
      "8992L Factory-Lined for Die-Cut",
    ],
    quickSpecs: [
      {
        label: "Structure & Thickness",
        value: "Total 0.082 mm (3.2 mil)",
        sub: "0.052 mm dark green PET + silicone PSA",
      },
      {
        label: "8992 vs. 8992L",
        value: "8992 self-wound / 8992L with 3 mil PET liner",
        sub: "Specify factory-lined 8992L for precision die-cutting",
      },
      {
        label: "Service Temperature",
        value: "-50°C to +204°C (-60°F to 400°F)",
        sub: "Continuous and bake rating up to 204°C",
      },
      {
        label: "180° Steel Peel",
        value: "4.8 N/cm (12.0 N/25mm / 44 oz/in)",
        sub: "Higher tack than standard industrial green PET (6.5–9.0 N/25mm)",
      },
      {
        label: "Extreme Tensile & Elongation",
        value: "Tensile 99.8 N/cm (249.5 N/25mm) · Elong. 148%",
        sub: "Pulls cleanly through heavy cured epoxy powder without snapping",
      },
      {
        label: "OEM Anodizing Approvals",
        value:
          "3M primary recommendation for Boric-Sulfuric, Phosphoric, Sulfuric & Tartaric-Sulfuric anodizing",
      },
    ],
    comparisonTable: buildHighTempCompareTable("3m-8992"),
    highlightsHeading:
      "Why Aerospace Anodizing, Composite Tooling & Heavy Powder Coat Specify 3M 8992",
    highlights: [
      {
        title: "249.5 N/25mm Tensile + 148% Elongation Pulls Through Thick Epoxy Powder",
        body: "Strips off cured heavy powder coats and composite resin flash in one continuous pull without slivering or leaving scrap behind.",
      },
      {
        title: "Factory-Lined 8992L Delivers Crisp Die-Cuts with Zero Liner Seizure",
        body: "Eliminates secondary relinering for high-precision anodizing and powder-coat masking shapes.",
      },
      {
        title: "Qualified Across Four OEM Anodizing Baths & Silicone Liner Splicing",
        body: "Seals out harsh aerospace chemical milling/anodizing solutions and doubles as a high-temp web splicing tape on siliconized release liners.",
      },
    ],
    pitfallsHeading: "3M 8992 / 8992L Selection Pitfalls",
    pitfalls: [
      {
        tag: "Cost Optimization",
        question:
          "Is there a lower-cost alternative for standard commercial hardware powder coating?",
        answer:
          "Where aerospace/OEM brand specs are not mandated, our 0.08 mm or 0.10 mm industrial Green PET High-Temp Tape handles 90% of powder-coating and plating jobs at 20–35% of the cost.",
        keyPoint:
          "Commercial powder-coat savings → Industrial 0.08/0.10 mm Green PET Tape",
        relatedProductId: "pet-green-high-temp-tape",
        relatedProductLabel: "Compare Green PET High-Temp Tape",
      },
    ],
    dieCutForms: [
      "Precision die-cut dots & shapes from 8992L",
      "Anodizing & powder-coat pull-tab patches",
      "66 m slit rolls",
    ],
    siblingIds: ["pet-green-high-temp-tape", "pet-amber-high-temp-tape", "masking-tape"],
  },

  // -------------------------------------------------------------------------
  // #40 Crepe Masking Tape Die-Cuts
  // -------------------------------------------------------------------------
  "masking-tape": {
    officialName:
      "Industrial Crepe Paper Paint Masking Die-Cut Dots & Shapes (80°C / 120°C / 180°C Tiers)",
    title: "Crepe Masking Tape Die-Cuts (80°C / 120°C / 180°C Paint Masking)",
    lead: "Three temperature tiers engineered for liquid spray painting and bake booths—textured crepe anchors multi-coat paint without flaking, conforms tightly to curves, and is 100% silicone-free to prevent paint fisheyes.",
    badges: [
      "80°C / 120°C / 180°C Tiers",
      "100% Silicone-Free (No Fisheyes)",
      "Paint-Anchoring Crepe Backing",
      "6–10% Conformable Elongation",
    ],
    quickSpecs: [
      {
        label: "Three Temp Tiers (Do Not Exceed)",
        value: "Ambient 60–80°C · Medium 120°C · High 150–180°C",
        sub: "Benchmarks: Med = 3M 232 / tesa 4309; High = 3M 501+",
      },
      {
        label: "Backing & Adhesive",
        value: "Resin-saturated crepe paper + crosslinked natural rubber (silicone-free)",
      },
      {
        label: "Total Thickness",
        value: "0.13–0.16 mm",
      },
      {
        label: "180° Peel & Elongation",
        value: "4.0–8.5 N/25mm · 6–10% elongation (curved conformability)",
      },
      {
        label: "Anti-Bleed & Clean Booths",
        value: "Resists thinners/xylene · Locks multi-coat liquid paint without flaking",
      },
      {
        label: "Outdoor UV Dwell Caution",
        value: "Natural rubber degrades under direct UV >24–72 h—use UV acrylic outdoors",
      },
    ],
    comparisonTable: buildHighTempCompareTable("masking-tape"),
    highlightsHeading:
      "Why Automotive, 3C Spray Lines & Metal Paint Booths Choose Crepe Masking Die-Cuts",
    highlights: [
      {
        title: "Textured Crepe Locks Multi-Coat Liquid Paint Without Flaking",
        body: "Unlike slick PET films that shed dried paint chips across the booth, crepe micro-texture anchors liquid coatings for razor-clean edges.",
      },
      {
        title: "100% Silicone-Free Chemistry Eliminates Paint Fisheyes",
        body: "Zero siloxane contamination protects clean paint booths against surface craters and costly refinishing.",
      },
      {
        title: "Multi-Lane Roll Dots with Dust-Removed Liners for Auto-Dispensers",
        body: "Ø3–Ø100 mm dots and custom window masks converted on 60–80 g glassine or 50 μm PET liners feed directly into automatic label dispensers.",
      },
    ],
    pitfallsHeading: "Crepe Masking Tape Selection Pitfalls",
    pitfalls: [
      {
        tag: "Crepe vs. Green PET",
        question:
          "When should I use crepe masking tape vs. Green PET silicone tape?",
        answer:
          "Use crepe masking for multi-coat liquid spray painting and curves at ≤180°C. Switch to Green PET silicone tape for >180°C powder coating (200°C), repeated bake cycles, or immersion in acid/alkali anodizing and plating baths (paper chars and absorbs liquids).",
        keyPoint:
          "≤180°C liquid spray → Crepe masking; >180°C powder coat / chemical baths → Green PET",
        relatedProductId: "pet-green-high-temp-tape",
        relatedProductLabel: "Compare Green PET High-Temp Tape",
      },
      {
        tag: "No Wave-Solder Immersion",
        question:
          "Can 180°C high-temp crepe tape dip directly into a 260°C PCB wave-solder pot?",
        answer:
          "No. High-temp crepe is restricted to non-immersed top-side PCB masking or ≤180°C bakes; direct 260°C molten solder chars paper and bakes adhesive permanently onto the board.",
        keyPoint: "Never immerse crepe masking tape in 260°C molten wave solder",
      },
    ],
    dieCutForms: [
      "Ø3–Ø100 mm multi-lane auto-dispenser dot rolls",
      "Custom paint-window masking die-cuts",
      "Folded non-tack easy-peel pull tabs",
      "Dust-free glassine / PET liner weeded sheets",
    ],
    siblingIds: ["pet-green-high-temp-tape", "pet-amber-high-temp-tape", "3m-8992"],
  },

  // -------------------------------------------------------------------------
  // #41 PET Protective Film
  // -------------------------------------------------------------------------
  "pet-protective-film": {
    officialName:
      "Industrial & Optical PET Surface Protective Film Die-Cuts (1/2/3-Layer · Silicone/Acrylic/PU · Dual-ESD)",
    title: "PET Surface Protective Film Die-Cuts (1–150 g Tack · Dual-Side ESD)",
    lead: "Full spectrum across silicone, acrylic, and PU adhesives in 1/2/3-layer constructions with four exact tack tiers (1–150 g/25mm)—cleanroom die-cut with ionizers, integral pull tabs, or 1/2 step labels for scratch-free, zero-residue display, glass, and metal protection.",
    badges: [
      "1 / 2 / 3-Layer PET",
      "1–150 g/25mm 4 Tack Tiers",
      "Silicone / Acrylic / PU",
      "Optional Dual-ESD <500 V",
    ],
    quickSpecs: [
      {
        label: "Layer Constructions",
        value: "1-Layer self-wound / 2-Layer die-cut core / 3-Layer optical shipping",
      },
      {
        label: "Three Adhesive Systems",
        value: "Silicone (180°C, fast wet-out) · Acrylic (silicone-free) · PU (zero ghosting)",
        sub: "Low-tack PU is first choice for AF-coated / OLED cover glass",
      },
      {
        label: "Full Tack Spectrum (g/25mm)",
        value: "Ultra-Low 1–5 · Low 5–15 · Medium 15–50 · High 50–150+",
      },
      {
        label: "Optics & Base Gauge",
        value: "Base 0.05–0.125 mm · Transmittance ≥90–92% · Haze <1–2%",
      },
      {
        label: "Dual-Side Anti-Static ESD",
        value: "Adhesive 10⁸–10¹⁰ · Backside 10⁶–10¹¹ Ω/sq",
        sub: "Peel static <100–500 V (standard films spike 5–15 kV)",
      },
      {
        label: "85°C / 85%RH Aging",
        value: "72–168 h zero residue & zero fog/ghosting",
      },
    ],
    highlightsHeading:
      "Why Cover Glass, Displays & CNC Parts Standardize on Cleanroom PET Protective Films",
    highlights: [
      {
        title: "Silicone / Acrylic / PU Matched to Surface Chemistry—Zero Ghosting",
        body: "Pick silicone for instant self-wetting & 180°C bakes, acrylic for 100% silicone-free lines, and low-tack PU for AF/AR-coated glass without fog marks.",
      },
      {
        title: "Four Precision Tack Tiers (1–150 g/25mm) Stop Glass Cracking & Edge Lift",
        body: "Matches peel force to substrate fragility: 1–15 g for ultra-thin glass/polarizers, 15–50 g for matte housings, and 50–150+ g for CNC coolant protection.",
      },
      {
        title: "ISO Cleanroom Die-Cutting with Integral Pull Tabs & 1/2 Step Labels",
        body: "Converted in ISO Class 6/7 cleanrooms with ionizer bars, optional 1/2 step peel tabs, fixture alignment holes, and ESD vacuum-sealed bags.",
      },
    ],
    pitfallsHeading: "PET Protective Film Selection Pitfalls",
    pitfalls: [
      {
        tag: "3-Layer vs. 2-Layer",
        question:
          "When is a 3-layer protective film worth the extra cost over 2-layer?",
        answer:
          "Use 2-layer (base + adhesive + bottom liner) for internal WIP scratch protection. Use 3-layer (adds top sacrificial mask) when the film ships on the finished screen to end consumers so the cosmetic top face stays scratch-free through die-cutting and assembly.",
        keyPoint:
          "WIP process protection → 2-layer; Finished consumer display shipping → 3-layer (1/2 labels)",
      },
    ],
    dieCutForms: [
      "ISO cleanroom ionized die-cuts",
      "Integral non-tack pull tabs",
      "3-layer printed 1/2 step peel labels",
      "Fixture-indexed alignment-hole sheets",
      "ESD vacuum-sealed cleanroom bags",
    ],
    siblingIds: ["pet-green-high-temp-tape", "pet-amber-high-temp-tape", "masking-tape"],
  },

  // -------------------------------------------------------------------------
  // #42 Oil-Absorbing Felt
  // -------------------------------------------------------------------------
  "oil-absorbing-felt": {
    officialName:
      "Industrial Die-Cut Oil-Absorbing Felt / Motor Oil-Storage Rings / Oil-Mist Filters (Meltblown PP / Needle-Punched PET & PP)",
    title: "Industrial Die-Cut Oil-Absorbing Felt & Motor Oil-Storage Rings",
    lead: "150–600 g/m², 1–5 mm custom die-cut felts spanning 12–20× hydrophobic meltblown PP oil pads and 150°C lint-free needle-punched PET motor oil rings—with ultrasonic edge sealing, UL 94 V-0 options, and oil-barrier adhesive backing.",
    badges: [
      "Meltblown PP / Needle PET Routes",
      "8–20× Oil Capacity (ASTM F726)",
      "Needle PET Rated 120–150°C",
      "Ultrasonic Seal & Oil-Barrier PSA",
    ],
    quickSpecs: [
      {
        label: "Two Core Materials",
        value: "Meltblown PP (Hydrophobic High-Capacity) / Needle PET (Motor Oil Storage)",
        sub: "NEVER use bare meltblown PP inside rotating motors—use singed needle-punched PET",
      },
      {
        label: "Basis Weight & Thickness",
        value: "150–600 g/m² (dense rings to 1,000+) · 1.0–5.0 mm",
      },
      {
        label: "Oil Absorption (5W-30)",
        value: "Meltblown PP 12–20× · Needle PET 8–14× · Needle PP 10–15×",
        sub: "Light diesel / cutting oil retention is ~35–50% lower",
      },
      {
        label: "Continuous Service Temp",
        value: "Needle PET 120–150°C · Meltblown PP 80–100°C",
      },
      {
        label: "Linting Control",
        value: "Singed/calendered needle PET ultra-low lint · SMS-wrapped PP",
      },
      {
        label: "Adhesive Barrier Rule",
        value: "Adhesive-backed felts MUST include a bottom PET/PE/foil oil-barrier film",
      },
    ],
    highlightsHeading:
      "Why Micro-Motor Oil Rings, Compressors & Drip Trays Customize Precision Oil Felts",
    highlights: [
      {
        title: "Singed Needle-Punched PET Oil Rings: 150°C Stable & Zero Bearing Lint",
        body: "15–25 μm mechanically interlocked fibers hold oil under compression without collapsing or shedding into sintered bearings; hydraulic-punched concentric to ±0.2–0.5 mm.",
      },
      {
        title: "12–20× Hydrophobic Meltblown PP with SMS Wrap & Ultrasonic Edge Seal",
        body: "Repels water (<2–5% uptake) while locking in heavy oils; ultrasonic sealing eliminates loose perimeter fibers on range-hood and drip-tray pads.",
      },
      {
        title: "CNC Oscillating-Knife Loft Preservation & Barrier-Film Adhesive Backing",
        body: "Thick meltblown pads cut on CNC oscillating knives and ship flat (never vacuum-crushed), with optional impervious PET/foil barrier films under PSA.",
      },
    ],
    pitfallsHeading: "Oil-Absorbing Felt Selection Pitfalls",
    pitfalls: [
      {
        tag: "Oil Viscosity Effect",
        question:
          "Why does a 20×-rated oil felt hold noticeably less diesel or light cutting oil?",
        answer:
          "ASTM F726 12–20× figures are measured using viscous 5W-30 or hydraulic oil. Low-viscosity diesel or light cutting fluids typically drop retention by 35–50% on the exact same felt—always specify oil viscosity (e.g., ISO VG 32/46 or cooking oil) and operating temperature when requesting samples.",
        keyPoint: "Specify target oil viscosity & temperature for accurate gsm/gauge matching",
      },
    ],
    dieCutForms: [
      "Hydraulic-punched concentric motor oil-storage rings",
      "CNC oscillating-knife loft-preserving thick pads",
      "Ultrasonic edge-sealed lint-free pads",
      "Impervious barrier-film + PSA rolls & sheets",
      "Flat crush-free carton packing",
    ],
    siblingIds: ["pu-foam", "eva-foam"],
  },
};
