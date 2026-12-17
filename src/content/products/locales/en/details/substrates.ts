import type { ProductDetail } from "@/types/product";

export const SUBSTRATES_DETAILS_EN: Record<string, ProductDetail> = {
  // -------------------------------------------------------------------------
  // #23 EVA Foam
  // -------------------------------------------------------------------------
  "eva-foam": {
    officialName:
      "Closed-Cell Chemically Crosslinked EVA Foam Die-Cut Parts (38°–70° / FR / ESD / Conductive)",
    title: "EVA Foam Die-Cut Gaskets & Cushioning Pads",
    lead: "Supplied plain (non-adhesive), single-sided adhesive, or double-sided adhesive in custom thicknesses and durometers for electronics shock absorption, appliance feet, battery pack isolation, and industrial liners.",
    badges: [
      "38° / 45° / 60° / 70° Shore C",
      "Closed-Cell >95%",
      "Optional UL 94 HF-1 / V-0",
      "Optional ESD / Conductive",
    ],
    supplyModes: [
      "Plain (Non-Adhesive)",
      "Single-Sided Adhesive",
      "Double-Sided Adhesive",
    ],
    quickSpecs: [
      {
        label: "Supply Modes",
        value: "Plain / Single-Sided / Double-Sided Adhesive",
        sub: "Full-face, selective zone backing, and intricate cutouts",
      },
      {
        label: "Standard Durometers",
        value: "38° / 45° / 60° / 70° Shore C",
        sub: "Plus 25°–40° high-rebound low-compression-set (<10%) grades",
      },
      {
        label: "Thickness & Colors",
        value: "0.5–10 mm (skived rolls)",
        sub: "Black / White stocked; custom colors by batch; ≤3 mm tol ±0.15–0.3 mm",
      },
      {
        label: "Continuous Service Temp",
        value: "-40 to +70°C (Short-term +80°C)",
        sub: "Softens/shrinks above 80°C—upgrade to EPDM or silicone for high heat",
      },
      {
        label: "Flame & ESD Options",
        value: "Standard HBF / Optional UL 94 HF-1, V-0",
        sub: "Permanent ESD 10⁶–10⁹ Ω / Carbon-black conductive 10³–10⁵ Ω",
      },
      {
        label: "Delivery Forms",
        value:
          "Discs, squares, strips, rings, custom cutouts; kiss-cut sheets / rolls / loose parts",
      },
    ],
    highlightsHeading:
      "Why Electronics, Appliance & Battery Lines Customize EVA Die-Cut Parts",
    highlights: [
      {
        title: "Full Durometer & Density Range Tuned to Cushioning Force",
        body: "Spans soft 38° shock-absorbing pads to rigid 70° load-bearing feet, with high-rebound grades holding compression set under 10% for long-term recovery.",
      },
      {
        title: "Plain, Single-Sided & Double-Sided Adhesive Formats",
        body: "Specify plain parts for tray inserts and slotted spacers, single-sided for anti-slip feet/bumpers, or double-sided for vibration-damping structural mounting.",
      },
      {
        title: "Controlled Skive-Recovery & Concave-Free Thick Die-Cutting",
        body: "Skived rolls rest 12–24 hours before lamination to eliminate shrinkage; thick gaskets use long-bevel thin blades or CNC oscillating knives for vertical, clean walls.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title: "Surface Energy (~34–38 mN/m) & Skived-Face Lamination Priority",
        body: "Molded bun skins have lower wet-out (~32–35 mN/m) due to PE enrichment and mold release. Always laminate onto skived faces using ≥0.10–0.16 mm tissue- or PET-carrier modified acrylic tapes.",
      },
      {
        title: "Migratory Anti-Static EVA Adhesive Failure Warning",
        body: "Never apply standard acrylic PSA to migratory amine-type pink anti-static EVA—blooming surfactants destroy the bond within weeks. Always specify permanent polymer-type ESD EVA for adhesive-backed parts.",
      },
      {
        title: "Thick-Part Concave-Wall & Shrinkage Control",
        body: "Allow 12–24 h relaxation after skiving prior to lamination. Parts >5 mm punch concave with standard steel-rule dies; use 30°–35° long-bevel blades with firm ejection rubber, or CNC oscillating-knife cutting for 8–10 mm pads.",
      },
    ],
    pitfallsHeading: "EVA Foam Selection Pitfalls & Engineering Q&A",
    pitfalls: [
      {
        tag: "Temperature Ceiling",
        question:
          "Can EVA foam be used for outdoor UV exposure or >90°C enclosure sealing?",
        answer:
          "Not recommended. Standard EVA tops out around 70°C continuous (80°C short-term), softening and shrinking above 80°C with limited ozone/UV durability. Switch to EPDM foam for outdoor/80–120°C sealing, or silicone for even higher temperatures.",
        keyPoint: "Outdoor weathering / high-temp sealing → Switch to EPDM or Silicone",
        relatedProductId: "epdm-foam",
        relatedProductLabel: "View EPDM Foam",
      },
      {
        tag: "Ultra-Thin Waterproofing",
        question:
          "Can EVA be skived down to 0.2–0.5 mm for ultra-thin waterproof gaskets?",
        answer:
          "Standard EVA skiving bottoms out around 0.5–1.0 mm with coarse cells and low tear strength. For 0.15–0.5 mm IP67/IP68 consumer electronics gaskets, specify electron-beam crosslinked IXPE (PE foam).",
        keyPoint: "0.15–0.5 mm ultra-thin waterproofing → Switch to PE Foam (IXPE)",
        relatedProductId: "pe-foam",
        relatedProductLabel: "View PE Foam",
      },
      {
        tag: "Adhesive Pairing",
        question:
          "Should EVA be backed with a tissue tape or a PET-carrier tape?",
        answer:
          "For standard HSE metal/ABS housings, 3M 9448A or Crown DS511/DS613 offer ideal value. For PP/PE/powder-coated housings or long strips prone to stretching during application, specify PET-carrier 3M 9495LE or tesa 4965.",
        keyPoint:
          "Standard HSE → 9448A / Crown; LSE or anti-stretch → 9495LE / 4965",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "View 3M 9495LE",
      },
    ],
    dieCutForms: [
      "Plain non-adhesive die-cut pads",
      "Single / double-sided adhesive kiss-cut sheets",
      "Discs, squares & custom shock pads",
      "Punched sealing frames & rolled strips",
      "Thick-part CNC oscillating-knife cuts",
      "Extended easy-peel liner tabs",
    ],
    ctaHeading: "Request Free EVA Durometer Swatches & Adhesive-Backed Samples",
    ctaSubtitle:
      "Tell us your target durometer (38°–70°), thickness, FR/ESD requirement, and adhesive format (plain / single / double) for tailored tape matching and free prototyping.",
  },

  // -------------------------------------------------------------------------
  // #24 PE Foam (XPE / IXPE)
  // -------------------------------------------------------------------------
  "pe-foam": {
    officialName:
      "Crosslinked Closed-Cell Polyethylene Foam Die-Cut Parts (IXPE Irradiated / XPE Chemical)",
    title: "PE Foam (IXPE / XPE Crosslinked Closed-Cell Waterproof Foam)",
    lead: "Available plain, single-sided, or double-sided adhesive with ultra-low water absorption (<0.01 g/cm²)—spanning 0.15 mm ultra-thin IP67/IP68 electronics gaskets to 10 mm HVAC and automotive thermal insulation pads.",
    badges: [
      "IXPE 0.15–10 mm / XPE 2–10 mm",
      "5×–30× Expansion (25–200 kg/m³)",
      "Water Absorption <0.01 g/cm²",
      "Optional UL 94 HF-1 / ESD",
    ],
    supplyModes: [
      "Plain (Non-Adhesive)",
      "Single-Sided Adhesive",
      "Double-Sided Adhesive",
    ],
    quickSpecs: [
      { label: "Supply Modes", value: "Plain / Single-Sided / Double-Sided Adhesive" },
      {
        label: "Two Process Tiers",
        value: "IXPE (E-Beam Ultra-Fine Cell) / XPE (Chemical)",
        sub: "IXPE down to 0.15 mm waterproof; XPE 2–10 mm economical insulation",
      },
      {
        label: "Expansion Ratios",
        value: "5× / 10× / 15× / 20× / 30×",
        sub: "Density 25–230 kg/m³, Shore C 15°–70°",
      },
      {
        label: "Waterproofing & Temp",
        value: "24h Water Absorption <0.002–0.01 g/cm²",
        sub: "Continuous -40 to +80/100°C (IXPE higher)",
      },
      {
        label: "Surface Energy Profile",
        value: "Classic Low Surface Energy (~31 mN/m)",
        sub: "Requires LSE modified acrylic PSA or inline corona treatment",
      },
      {
        label: "Flame & ESD Options",
        value: "UL 94 HBF / Optional UL 94 HF-1, FMVSS 302, ESD",
      },
    ],
    highlightsHeading:
      "Why Waterproof Electronics Gaskets & Automotive HVAC Choose PE (IXPE / XPE) Foam",
    highlights: [
      {
        title: "Electron-Beam IXPE Down to 0.15 mm for IP67/IP68 Sealing",
        body: "Ultra-fine 0.05–0.20 mm closed cells with zero chemical odor; 5× high-density grades hold 24h water absorption under 0.002 g/cm² for smartphones, wearables, and sensors.",
      },
      {
        title: "Economical XPE Thermal Insulation (2–10 mm)",
        body: "Thermal conductivity as low as 0.035–0.065 W/(m·K) serves automotive HVAC ducts, thermal barriers, and industrial enclosure cushioning.",
      },
      {
        title: "Low-Tension Lamination + PET Carrier Prevents Oval Hole Distortion",
        body: "Unwinding IXPE under micro-tension onto PET-carrier LSE tapes and resting 24 hours before precision punching locks narrow bezel tolerances.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title: "Classic Low-Surface-Energy Polyolefin (~31 mN/m)",
        body: "Untreated PE foam is non-polar; standard pure acrylics (such as 3M 467MP / 9448A) wet out poorly and delaminate during liner removal or aging.",
      },
      {
        title: "Two Proven Adhesive-Backing Routes",
        body: "1) Directly laminate LSE modified acrylic tapes (3M 9495LE / 9472LE / 9471LE, tesa 4965, Crown DS613); 2) Apply inline corona treatment (≥38–42 mN/m) or flame treatment and laminate within 24–72 hours.",
      },
      {
        title: "Primary Die-Cutting Risk: Stretch-Back Distortion",
        body: "High web tension elongates IXPE in MD, causing 1–3% shrink-back after punching (turning round holes oval). Always laminate under micro-tension with PET-carrier tape, rest 24 h, and rotary kiss-cut 0.15–0.5 mm frames onto 50–75 μm PET liners.",
      },
    ],
    pitfallsHeading: "PE Foam Selection Pitfalls & Engineering Q&A",
    pitfalls: [
      {
        tag: "Finished Tape vs. Custom Lamination",
        question:
          "When should I buy finished PE foam tape (3M 1600T / tesa 4952) vs. custom-laminated PE foam?",
        answer:
          "For standard 0.8–1.15 mm double-sided mounting of trim or mirrors, finished 3M 1600T or tesa 4952 is fastest. For 0.15–0.5 mm waterproof bezels, 3–10 mm thermal pads, plain/single-sided parts, or specific expansion ratios, specify custom-converted PE foam.",
        keyPoint:
          "Standard mounting → Finished 1600T / 4952; Custom thickness / single-sided → Die-cut PE foam",
        relatedProductId: "3m-1600t",
        relatedProductLabel: "Compare 3M 1600T",
      },
      {
        tag: "Ultra-Thin Waterproof Adhesive",
        question:
          "Which tape adds minimal thickness to a 0.2 mm IXPE waterproof bezel?",
        answer:
          "When Z-height is extreme on smooth IXPE, 58 μm unsupported 3M 9471LE minimizes build. However, for narrow frames that stretch during installation, PET-carrier 3M 9495LE (170 μm) is far more reliable.",
        keyPoint:
          "Minimum Z-height → 9471LE; Narrow-frame anti-stretch → 9495LE",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "View 3M 9495LE",
      },
    ],
    dieCutForms: [
      "0.15–0.5 mm ultra-thin IP67 waterproof frames",
      "Plain / single / double-sided weeded sheets",
      "Low-tension anti-shrink laminated rolls",
      "Automotive HVAC custom thermal pads",
      "50–75 μm PET carrier release liner",
    ],
  },

  // -------------------------------------------------------------------------
  // #25 PU Foam (Non-PORON)
  // -------------------------------------------------------------------------
  "pu-foam": {
    officialName:
      "Industrial Open-Cell / Reticulated Filter / High-Density Polyurethane Sponge Die-Cuts (Non-PORON)",
    title: "PU Foam / Industrial Sponge Die-Cuts (Dust, Acoustic & Filtration)",
    lead: "Available plain, single-sided, or double-sided adhesive across polyether/polyester open-cell sponges, 10–80 PPI reticulated filter foams, and 45–80 kg/m³ high-density sponges with optional UL 94 HF-1 and ESD/conductive grades (explicitly Non-PORON).",
    badges: [
      "Density 18–80 kg/m³",
      "Reticulated Filter 10–80 PPI",
      "Acoustic NRC 0.40–0.85",
      "Carrier-Tape Only (Anti-Strike-Through)",
    ],
    supplyModes: [
      "Plain (Non-Adhesive)",
      "Single-Sided Adhesive",
      "Double-Sided Adhesive",
    ],
    quickSpecs: [
      { label: "Supply Modes", value: "Plain / Single-Sided / Double-Sided Adhesive" },
      {
        label: "Chemistry Options",
        value: "Polyether (Hydrolysis-Resistant) / Polyester (Fine-Cell, Oil-Resistant)",
        sub: "Explicitly Non-PORON microcellular urethane",
      },
      {
        label: "Porosity & Airflow",
        value: "Reticulated filter 10 / 20 / 30 / 45 / 60 / 80 PPI",
        sub: "Airflow 25.5 (10 PPI) down to 6.5 (80 PPI) cfm",
      },
      {
        label: "Acoustics & Temp",
        value: "NRC 0.40–0.85 · Continuous -40 to +90/100°C",
      },
      {
        label: "Flammability Options",
        value: "UL 94 HF-1 / UL 900 / FMVSS 302 available",
      },
      {
        label: "Adhesive Red Line",
        value: "Strictly paired with 9 carrier-supported tapes (Tissue/PET)",
        sub: "NEVER use unsupported transfer tapes (467MP / 9471LE / 9472LE)",
      },
    ],
    highlightsHeading:
      "Why Dust Filtration, Acoustics & Enclosure Cushioning Use Custom PU Sponge Die-Cuts",
    highlights: [
      {
        title: "10–80 PPI Reticulated Filter Foam with 97% Open Porosity",
        body: "Thermal or chemical reticulation removes cell membranes to deliver exact PPI pore control and high airflow for server fans, projectors, and appliance intakes.",
      },
      {
        title: "Carrier-Supported Anti-Strike-Through Lamination Under Light Nip",
        body: "Matched with 9 carrier-supported tapes including DIC 8800CH, tesa 4965, and 3M 9448A/9495LE at 10–15% nip compression to avoid crushing cells.",
      },
      {
        title: "Low-Bevel Razor Dies & CNC Oscillating Knives Prevent Crushing",
        body: "1–5 mm pads use 20°–30° razor-bevel blades with firm ejection pads; 5–10 mm pads run on CNC oscillating knives with vacuum/de-ionizers to keep debris off adhesive.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title: "Open-Cell Strike-Through Mechanism",
        body: "Although PU polymer has ~38–43 mN/m surface energy, open pores cut real contact area to 5%–25%. Unsupported transfer tapes (467MP / 468MP / 9471LE / 9472LE) sink into cells and starve or bleed through.",
      },
      {
        title: "Carrier Barrier + Light-Nip Contact Lamination",
        body: "Use thicker high-tack double-sided tapes with tissue, nonwoven, or PET carriers to form a physical barrier and stop stretching; set laminating nip to light contact (10–15% compression).",
      },
      {
        title: "Filter Foam RFQ Checklist",
        body: "When quoting filter sponges, specify PPI rating, target airflow (cfm), polyether vs. polyester chemistry, UL 94 HF-1 requirement, and whether perimeter-only adhesive is needed to keep vents open.",
      },
    ],
    pitfallsHeading: "PU Foam Selection Pitfalls & Engineering Q&A",
    pitfalls: [
      {
        tag: "Hydrolysis Crumbling",
        question:
          "Why did a PU sponge turn sticky and crumble into powder after two years?",
        answer:
          "That is classic ester hydrolysis from using polyester PU in a humid or condensing environment. Always specify hydrolysis-resistant polyether PU for damp conditions, or upgrade to closed-cell EVA/EPDM foam.",
        keyPoint: "Humid / condensing service → Specify polyether PU or closed-cell foam",
      },
      {
        tag: "Best Adhesive Match",
        question:
          "Which tape gives the most reliable bond on PU sponge with clean rework?",
        answer:
          "For residue-free one-piece teardown and servicing, choose UL 969 reworkable DIC 8800CH. For automotive Low VOC & high shear choose tesa 4965; for PP/powder-coated enclosures choose PET-carrier 3M 9495LE.",
        keyPoint:
          "Reworkable: DIC 8800CH · Low VOC: tesa 4965 · LSE housing: 3M 9495LE",
        relatedProductId: "dic-8800ch",
        relatedProductLabel: "View DIC 8800CH",
      },
    ],
    dieCutForms: [
      "Speaker / microphone dust sponges",
      "10–80 PPI cooling fan filter pads",
      "Acoustic absorption pads (single/double adhesive)",
      "Thick-part CNC oscillating-knife cuts",
      "Perimeter-only adhesive (keeps airflow zone open)",
    ],
  },

  // -------------------------------------------------------------------------
  // #26 EPDM Foam
  // -------------------------------------------------------------------------
  "epdm-foam": {
    officialName:
      "Closed-Cell / Semi-Closed-Cell EPDM Rubber Foam Gaskets (ASTM D1056 2A1–2A5)",
    title: "EPDM Rubber Foam Weatherproof Sealing Gaskets",
    lead: "Available plain, single-sided, or double-sided adhesive with -40 to +120°C service range and >10-year outdoor ozone/UV durability without cracking—built for EV battery packs, outdoor ESS/telecom cabinets, automotive doors, and industrial enclosures.",
    badges: [
      "ASTM D1056 2A1–2A5",
      "Continuous -40 to +120°C",
      "Outdoor UV / Ozone >10 Years",
      "PET Film Oil-Barrier Tape Only",
    ],
    supplyModes: [
      "Plain (Non-Adhesive)",
      "Single-Sided Adhesive",
      "Double-Sided Adhesive",
    ],
    quickSpecs: [
      { label: "Supply Modes", value: "Plain / Single-Sided / Double-Sided Adhesive" },
      {
        label: "Compression Grades",
        value: "ASTM D1056 2A1 (Soft) to 2A5 (Firm)",
        sub: "25% CFD 14–172 kPa, density 65–350 kg/m³",
      },
      {
        label: "Thickness Range",
        value: "1.0–10 mm (skived rolls)",
      },
      {
        label: "Thermal & Outdoor Life",
        value: "-40 to +120°C (Short-term 130–150°C)",
        sub: "ASTM D1171 72h ozone zero cracking; >10 years outdoor life",
      },
      {
        label: "Waterproofing & Flame",
        value: "Closed-cell vacuum water absorption ≤5% (typ. 1–3%)",
        sub: "Optional EPDM/CR blend for UL 94 HF-1 / V-0",
      },
      {
        label: "Chemical Boundary",
        value: "Resists water, steam, acids/alkalis; NOT resistant to mineral oils or fuels",
      },
    ],
    highlightsHeading:
      "Why Outdoor ESS Cabinets, EV Battery Packs & Automotive Seals Standardize on EPDM",
    highlights: [
      {
        title: "True Outdoor Workhorse: >10 Years UV & Ozone Life Without Cracking",
        body: "Saturated EPDM polymer backbones shrug off direct sun, acid rain, ozone, and -40 to +120°C cycling where EVA and standard sponges degrade.",
      },
      {
        title: "Closed-Cell 2A1–2A5 & Semi-Closed Low-Closure-Force Grades",
        body: "Pick closed-cell 2A2/2A3 for IP65–IP67 cabinet seals, or semi-closed EPDM when low door-closing force is needed (seals watertight at 50–70% compression).",
      },
      {
        title: "Skived Faces + Zero-Tension PET-Barrier Lamination Prevent Shrink-Back",
        body: "Talc and bloom are stripped before zero-tension lamination with tesa 4965, followed by 24 h relaxation prior to punching to hold long gasket frame tolerances.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title: "Ultra-Low Surface Energy (~22–30 mN/m) + Oil Migration",
        body: "Paraffinic process oils and waxes migrate at 60–85°C, turning barrier-free tissue tapes and 200MP adhesives mushy and causing delayed field detachment.",
      },
      {
        title: "Ironclad Adhesive-Backing Rule",
        body: "Always use a solid PET film-barrier tape with plasticizer or LSE resistance: primary choice is tesa 4965 for EPDM; low-oil or peroxide-cured EPDM can also use 3M 9495LE / 9472LE (verify via 70–85°C×168h aging).",
      },
      {
        title: "De-Blooming & Vertical Thick-Wall Cutting",
        body: "Confirm double-side skiving or bloom removal before lamination; parts >8 mm should be cut by CNC oscillating knife or waterjet to avoid beveled edges.",
      },
    ],
    pitfallsHeading: "EPDM Foam Selection Pitfalls & Engineering Q&A",
    pitfalls: [
      {
        tag: "Oil & Fuel Contact",
        question:
          "Can EPDM gaskets seal against motor oil, diesel fuel, or grease?",
        answer:
          "Strictly no. While EPDM excels against water, steam, and dilute acids/alkalis, it swells rapidly in mineral oils, fuels, and aromatic solvents. Switch to silicone, FKM, or NBR for oil-contact sealing.",
        keyPoint: "EPDM is incompatible with mineral oils & fuels",
      },
      {
        tag: "Heat-Aging Detachment",
        question:
          "Why did an EPDM gasket hold tightly at room temperature but fall off inside a hot vehicle?",
        answer:
          "Classic process-oil migration. Tissue tapes grip initially at 23°C, then soften within days at 60–85°C. Always specify PET-barrier tesa 4965 and validate with 70–85°C heat aging.",
        keyPoint: "Primary EPDM adhesive → tesa 4965 (Red-liner PET oil barrier)",
        relatedProductId: "tesa-4965",
        relatedProductLabel: "View tesa 4965",
      },
    ],
    dieCutForms: [
      "ESS / telecom cabinet IP65–IP67 gasket frames",
      "EV battery pack flame-retardant seals",
      "Automotive door & lamp weatherstrips",
      "Single / double-sided oil-barrier adhesive sheets",
      "Thick-part CNC oscillating-knife / waterjet cuts",
    ],
  },

  // -------------------------------------------------------------------------
  // #27 Silicone Pad
  // -------------------------------------------------------------------------
  "silicone-pad": {
    officialName:
      "Solid Vulcanized Silicone Rubber Sheets & Feet (VMQ Peroxide / Platinum-Cured / UL 94 V-0)",
    title: "Silicone Pads / Anti-Slip Feet & High-Temp Sealing Gaskets",
    lead: "Supplied plain or single/double-sided adhesive via dedicated organosilane silicone primer preprocessing (optional primerless silicone/acrylic AB tape on request), Shore A 30°–70°, -60 to +200°C, with FDA/LFGB food-grade and UL 94 V-0 options.",
    badges: [
      "Shore A 30°–70° (Core 40°/50°/60°)",
      "-60 to +200°C Service",
      "Optional FDA / LFGB Food-Grade",
      "Optional UL 94 V-0",
    ],
    supplyModes: [
      "Plain (Non-Adhesive)",
      "Silicone-Primer Preprocessed + Single-Sided Adhesive",
      "Silicone-Primer Preprocessed + Double-Sided Adhesive",
    ],
    quickSpecs: [
      {
        label: "Supply Modes",
        value: "Plain / Silicone-Primed Adhesive / Custom AB Tape",
      },
      {
        label: "Standard Durometer",
        value: "Shore A 30°–70° (Stocked: 40° / 50° / 60°)",
      },
      {
        label: "Thickness & Tolerance",
        value: "0.3–10.0 mm (calendered roll ±0.05–0.15 mm)",
      },
      {
        label: "Extreme Temp Range",
        value: "-60 to +200°C (Intermittent +230–250°C)",
      },
      {
        label: "Electrical Insulation",
        value: "Dielectric 18–25 kV/mm · Volume Res. 10¹⁴–10¹⁵ Ω·cm",
      },
      {
        label: "Surface Energy Red Line",
        value: "20–24 mN/m · NO acrylic PSA can bond directly",
        sub: "Requires silicone-specific primer or custom silicone AB tape",
      },
    ],
    highlightsHeading:
      "Why Anti-Slip Feet, High-Temp Seals & Food-Grade Gaskets Choose Vulcanized Silicone",
    highlights: [
      {
        title: "-60 to +200°C Thermal Span & 18–25 kV/mm Dielectric Strength",
        body: "Stays flexible in extreme cold and holds compression set to 9–18% at 150–175°C for heated appliances, EV batteries, and high-voltage power supplies.",
      },
      {
        title: "Post-Cured Peroxide Industrial & Platinum-Cured FDA/LFGB Grades",
        body: "Industrial sheets undergo 200°C × 2–4 h post-cure for low odor and stability; food/medical parts use low-extractable platinum-cured silicone (FDA 21 CFR 177.2600 / LFGB).",
      },
      {
        title: "Proven Anti-Delamination Backing + Anti-Static Protective Masking",
        body: "Choose economical 'organosilane primer + 7 core acrylic tapes' or premium primerless silicone AB tape; cosmetic faces are masked with ESD film before punching to stop dust pickup.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title: "Route 1: Silicone-Specific Primer + Acrylic PSA (Volume Foot-Pad Standard)",
        body: "IPA/heptane degrease → coat organosilane/silicone-resin primer and flash 3–10 min → laminate 3M 9495LE / 9448A / tesa 4965 / Crown DS613 via 50–60°C heated nip → dwell 24–72 h. Achieves silicone-tearing cohesive bond.",
      },
      {
        title: "Route 2: Custom Primerless Silicone/Acrylic AB Double-Sided Tape",
        body: "For zero-VOC, primer-free consistency, or >150°C continuous heat, we source and laminate specialty silicone/acrylic AB tapes (paired with fluorosilicone release liners).",
      },
      {
        title: "Anti-Dust Masking & Straight-Edge Cutting",
        body: "Silicone attracts static dust—apply ESD protective film on cosmetic surfaces before die-cutting; ≥2.0 mm solid silicone uses hardened etched/engraved dies to minimize edge bevel, and sheets must be post-cured.",
      },
    ],
    pitfallsHeading: "Silicone Pad Bonding & Selection Pitfalls",
    pitfalls: [
      {
        tag: "Wrong Primer",
        question:
          "Can I brush 3M Primer 94 or K520 onto silicone pads before applying double-sided tape?",
        answer:
          "Completely ineffective! 3M Primer 94 and K520 target polyolefins (PP/PE) and EPDM—they cannot chemically crosslink with siloxane backbones. Always use a dedicated organosilane/silicone-resin silicone primer.",
        keyPoint:
          "Primer 94 / K520 do NOT work on silicone—use dedicated silicone primer only",
      },
      {
        tag: "Adhesive Temp Cap",
        question:
          "Silicone itself withstands 200°C—can an adhesive-backed silicone pad also run at 200°C?",
        answer:
          "No! The assembly's temperature limit is dictated by the PSA (e.g., 9448A 70°C, 9495LE 93°C, tesa 4965 100°C, 467MP/468MP 149°C). Above 150°C continuous, use mechanical retention or full-silicone AB tape.",
        keyPoint:
          "Adhesive sets the temp ceiling; up to 149°C use silicone primer + 3M 467MP / 468MP",
        relatedProductId: "3m-468mp",
        relatedProductLabel: "View 3M 468MP (149°C Continuous)",
      },
    ],
    dieCutForms: [
      "Anti-slip silicone feet (discs, squares, molded bumpers)",
      "Primer-preprocessed single/double adhesive weeded sheets",
      "ESD-masked cosmetic gaskets",
      "UL 94 V-0 battery & power-supply seals",
      "FDA platinum-cured food-grade rings",
    ],
  },

  // -------------------------------------------------------------------------
  // #28 Fishpaper (Vulcanized Fiber)
  // -------------------------------------------------------------------------
  "fish-paper": {
    officialName:
      "Electrical-Grade Vulcanized Fiber / Fishpaper (IEC 60667 / ASTM D710)",
    title: "Fishpaper Insulators (EV Cell Terminal Rings & Battery Pack Barriers)",
    lead: "Available plain, single-sided, or double-sided adhesive in 0.13–0.50 mm stocked gauges—UL Class A 105°C, 4–6 kV breakdown at 0.25 mm, optional UL 94 V-0 and low-chloride battery grade resisting weld-burr puncture.",
    badges: [
      "0.13–0.50 mm Stocked Gauges",
      "0.25 mm Breakdown 4–6 kV",
      "UL Class A 105°C",
      "Optional UL 94 V-0 & Auto-Feed Rolls",
    ],
    supplyModes: [
      "Plain (Non-Adhesive)",
      "Single-Sided Adhesive",
      "Double-Sided Adhesive",
    ],
    quickSpecs: [
      {
        label: "Supply Modes",
        value: "Plain / Single-Sided / Double-Sided Adhesive",
        sub: "Auto-dispensing rolls for 18650 / 21700 cell-ring machines",
      },
      {
        label: "Stocked Thicknesses",
        value: "0.13 / 0.18 / 0.20 / 0.25 / 0.30 / 0.35 / 0.50 mm",
        sub: "≤0.30 mm tolerance ±0.03–0.05 mm",
      },
      {
        label: "Colors & Flammability",
        value: "Blue-Green (core) / Dark Gray / White / Black",
        sub: "Standard UL 94 HB; optional UL 94 V-0 (≥0.20 mm)",
      },
      {
        label: "Breakdown Voltage (Dry)",
        value: "0.20 mm: 3–5 kV · 0.25 mm: 4–6 kV",
        sub: "Arc resistance 75–125 s · CTI 400–599 V (PLC 1)",
      },
      {
        label: "Thermal Class",
        value: "UL Class A (105°C) · Short-term 120°C",
      },
      {
        label: "Chloride Control",
        value: "≤500 mg/kg low-chloride battery grade (prevents nickel/copper corrosion)",
      },
    ],
    highlightsHeading:
      "Why EV Battery Packs & Power Supplies Standardize on Fishpaper",
    highlights: [
      {
        title: "Dense Horn-Like Cellulose Resists Spot-Weld Burrs & Puncture",
        body: "Unlike thin plastic films easily pierced by sharp weld spatter, vulcanized fiber combines high mechanical toughness with 75–125 s arc resistance—ideal for 18650/21700 positive terminal rings.",
      },
      {
        title: "High Surface Energy (>45 mN/m) Compatible with All 16 Thin Tapes",
        body: "Bonds effortlessly to economical auto-feed roll adhesives as well as high-voltage 3M 9495MP (7.8 kV) or LSE 3M 9495LE (7.1 kV for PP battery holders).",
      },
      {
        title: "Hardened Rotary / Progressive Dies + Break-Free Glassine Liners",
        body: "High-volume 18650/21700 ring rolls run on ≥80 g glassine or PET liners engineered for high-speed automated cell-sticking machines.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title: "Easy to Bond (>45–50 mN/m) — All 16 Thin Tapes Compatible",
        body: "Polar cellulose bonds reliably to all 16 acrylic PSAs in our catalog (for ultra-thin 48 μm UL 969 mounting use tesa 4972). Pair UL V-0 packs with halogen-free UL-listed tapes.",
      },
      {
        title: "Humidity Storage Red Line (40–60% RH)",
        body: "Above 70% RH parts swell/curl and resistivity drops 2–3 orders of magnitude; below 25% RH parts turn brittle when folded. Store sealed at 15–30°C and 40–60% RH.",
      },
      {
        title: "Wear-Resistant Tooling & Grain-Aligned Folding",
        body: "Abrasive dense fiber dulls soft dies rapidly—volume runs use hardened rotary or metal progressive dies. Align 90° score lines parallel to MD grain to prevent cracking.",
      },
    ],
    pitfallsHeading: "Fishpaper Selection Pitfalls & Engineering Q&A",
    pitfalls: [
      {
        tag: "Damp-Heat vs. Mylar",
        question:
          "Should I choose fishpaper or Mylar (BOPET) for high-humidity or >10 kV insulation?",
        answer:
          "Choose Mylar (BOPET). Fishpaper absorbs moisture and caps at 105°C; Mylar absorbs <0.6% water, carries Class B 130°C rating, and breaks down at ~13 kV at just 0.125 mm.",
        keyPoint: "High humidity / >10 kV / 130°C → Upgrade to Mylar (BOPET)",
        relatedProductId: "mylar-pet-film",
        relatedProductLabel: "Compare Mylar (BOPET)",
      },
      {
        tag: "Bonding to PP Battery Holders",
        question:
          "Why does adhesive-backed fishpaper lift off PP plastic cell holders?",
        answer:
          "The fishpaper side is easy to bond, but the mating PP holder is low surface energy! Specify 3M 9495LE (with 7.1 kV breakdown), 3M 9472LE, or 120°C-rated Crown DS613.",
        keyPoint:
          "Fishpaper to PP holder → Use 3M 9495LE / 9472LE / Crown DS613",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "View 3M 9495LE",
      },
    ],
    dieCutForms: [
      "18650 / 21700 automated cell-ring rolls",
      "Pouch & prismatic battery pack isolation sheets",
      "Single / double-sided adhesive kiss-cut sheets",
      "Grain-aligned scored & folded baffles",
      "UL 94 V-0 custom flame-retardant die-cuts",
    ],
  },

  // -------------------------------------------------------------------------
  // #29 Mylar (BOPET Film)
  // -------------------------------------------------------------------------
  "mylar-pet-film": {
    officialName:
      "BOPET Biaxially Oriented Polyester Insulating Film (Clear / Milky White / Matte Black / FR-PET VTM-0)",
    title: "Mylar Film (BOPET Clear / White / Black / UL 94 VTM-0 Insulators)",
    lead: "Available plain, single/double-sided adhesive, and 3D creased & folded insulating shields in 0.05–0.35 mm stocked gauges—IEC Class B 130°C, ~13 kV breakdown at 0.125 mm, virtually moisture-proof, compatible with all 16 thin tapes.",
    badges: [
      "0.05–0.35 mm Full Gauge Range",
      "0.125 mm Breakdown ~13 kV",
      "IEC Class B 130°C",
      "Optional Halogen-Free FR-PET VTM-0",
    ],
    supplyModes: [
      "Plain (Non-Adhesive)",
      "Single-Sided Adhesive",
      "Double-Sided Adhesive",
    ],
    quickSpecs: [
      {
        label: "Supply Modes",
        value: "Plain / Single / Double Adhesive / 3D Folded Shields",
      },
      {
        label: "Four Standard Grades",
        value: "Clear · Milky/Matte White · Matte Black Electrical · Halogen-Free FR-PET",
        sub: "FR-PET meets UL 94 VTM-0 (0.05–0.20 mm) / V-0 (≥0.25 mm)",
      },
      {
        label: "Stocked Gauges",
        value: "0.050 / 0.075 / 0.100 / 0.125 / 0.188 / 0.250 / 0.350 mm",
      },
      {
        label: "AC Breakdown Voltage",
        value: "0.05 mm: 7–8 kV · 0.125 mm: 13 kV · 0.25 mm: 19 kV",
      },
      {
        label: "Thermal & Moisture",
        value: "Class B 130°C (-40 to 130/150°C) · Water Abs. <0.6%",
      },
      {
        label: "Adhesive Compatibility",
        value: "High Surface Energy (42–44 mN/m) · All 16 Thin Tapes Compatible",
        sub: "Tape selection is driven strictly by the mating housing & temperature",
      },
    ],
    highlightsHeading:
      "Why Switching Power Supplies, Chargers & Motors Standardize on Mylar Insulators",
    highlights: [
      {
        title: "13 kV Breakdown at 0.125 mm with Moisture-Proof Reliability",
        body: "With <0.6% water absorption and 10¹⁶–10¹⁸ Ω·cm volume resistivity, BOPET passes stringent hi-pot and damp-heat safety tests without drifting.",
      },
      {
        title: "Radius Creasing Tooling for 3D L/U-Shaped Power Shields",
        body: "0.7–1.0 mm rounded creasing rules form crisp 90°–180° folded insulators without cracking the dielectric barrier, backed by first-article fold-line hi-pot checks.",
      },
      {
        title: "Compatible with All 16 Thin Tapes for Selective or Full Backing",
        body: "Polar 42–44 mN/m polyester bonds cleanly across metals, PP housings, and curved zones—matching the exact tape to your mating enclosure.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title: "Universal High-Energy Base (42–44 mN/m) — All 16 Thin Tapes Fit",
        body: "Select adhesive by mating substrate: metals/high-temp → 3M 467MP / 9495MP; PP/powder coat → 3M 9495LE / 9472LE; 48 μm ultra-thin PET → tesa 4972; 260°C reflow → tesa 8853; folded anti-lift → 3M 9495LE / tesa 4965. On matte faces, use ≥50 μm adhesive for full wet-out.",
      },
      {
        title: "Hi-Pot Safe 3D Folding Craft",
        body: "Never score thick 0.188–0.35 mm Mylar with sharp cutting rules (nicked film fails hi-pot). Use 0.7–1.0 mm radius creasing rules and verify fold-line breakdown.",
      },
      {
        title: "Hardened Tooling & De-Ionized Handling",
        body: "TiO₂ milky white and FR-PET grades abrade soft steel-rule dies—runs >50k pcs use engraved/etched dies or progressive metal tooling with ionizer bars to eliminate static dust.",
      },
    ],
    pitfallsHeading: "Mylar Film Selection & Adhesive Pitfalls",
    pitfalls: [
      {
        tag: "Folded Edge Pop-Up",
        question:
          "Why do L- or U-folded Mylar shields pop up at the corners a few days after bonding?",
        answer:
          "Creased PET exerts continuous spring-back force that defeats ordinary high-tack tissue tapes. Specify high-shear PET-carrier 3M 9495LE or tesa 4965 to resist edge lifting on bent or curved Mylar.",
        keyPoint:
          "Prevent folded spring-back → 3M 9495LE or tesa 4965",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "View 3M 9495LE",
      },
      {
        tag: "0.10 mm Precision Electronics",
        question:
          "What clear PET double-sided tape gives high peel and anti-stretch precision for Mylar inside phones or adapters?",
        answer:
          "Without 260°C reflow, pick 48 μm ultra-thin transparent PET tesa 4972 (200°C short / 100°C long, UL 969) for crisp dimensionally stable Mylar die-cuts. For 260°C solder reflow, use tesa 8853 (50 μm).",
        keyPoint:
          "48 μm non-reflow PET → tesa 4972; 260°C reflow → tesa 8853",
        relatedProductId: "tesa-4972",
        relatedProductLabel: "View tesa 4972",
      },
    ],
    dieCutForms: [
      "Switching power supply 3D creased & folded shields",
      "Adapter / PCB selective-adhesive insulating liners",
      "UL 94 VTM-0 halogen-free flame-retardant die-cuts",
      "Optical matte-black light-blocking Mylar",
      "High-volume progressive-die multi-hole insulators",
    ],
  },
};
