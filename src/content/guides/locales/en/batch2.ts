import type { GuideDetail } from "@/types/guide";

export const GUIDES_BATCH2_EN: Record<string, GuideDetail> = {
  "3m-9471le-vs-9472le": {
    seoTitle: "3M 9471LE vs 9472LE: 2 mil vs 5 mil 300LSE | Minsheng",
    seoDescription:
      "Compare 3M 9471LE (0.058 mm) vs 9472LE (0.132 mm) 300LSE transfer tapes for PP/PE, powder coat & metals: peel, GMW14892 shear & die-cut tips.",
    title: "3M 9471LE vs 9472LE: Choosing 2 mil vs 5 mil 300LSE Transfer Tape",
    lead: "3M 9471LE (0.058 mm) and 3M 9472LE (0.132 mm) share the exact same 300LSE low-surface-energy modified acrylic adhesive (149°C short / 93°C long) and even the same green-printed 3M 300LSE liner—yet doubling coat weight from 2 mil to 5 mil nearly doubles 72-hour peel strength on PP and rough powder coats.",
    readingMinutes: 4,
    badges: [
      "300LSE Modified Acrylic",
      "0.058 mm vs 0.132 mm",
      "PP / PE / Powder Coat",
      "UL 969 · FDA 175.105",
    ],
    verdictHeading: "30-Second Engineering Verdict",
    verdictItems: [
      {
        scenario: "Smooth PP/ABS housings, thin nameplates & tight stack-up gaps",
        recommendation: "Choose 3M 9471LE (2 mil / 0.058 mm)",
        reason:
          "Delivers 7.5 N/cm on PP in 15 minutes (8.1 N/cm at 72 h) and 8.6 N/cm on ABS with virtually zero gap height and clean fine-feature weeding.",
        productId: "3m-9471le",
      },
      {
        scenario: "Textured PP/PE, rough powder coat, oiled metals & foam backing",
        recommendation: "Choose 3M 9472LE (5 mil / 0.132 mm)",
        reason:
          "Over 2.2× adhesive mass wets out embossed grains to hit 14.9 N/cm on PP and 15.3 N/cm on SUS (72 h) plus GMW14892 humidity-fog retention.",
        productId: "3m-9472le",
      },
      {
        scenario: "Large thin frames needing anti-stretch stability or 7.1 kV barrier",
        recommendation: "Step up to 3M 9495LE (PET-carrier 300LSE)",
        reason:
          "Adds a 0.5 mil PET film core inside 0.17 mm total thickness so wide bezels assemble without stretching while achieving 7,100 V dielectric breakdown.",
        productId: "3m-9495le",
      },
      {
        scenario: "High-surface-energy metals above 93°C continuous (up to 149–204°C)",
        recommendation: "Switch to 200MP 3M 468MP",
        reason:
          "300LSE softens above 93°C continuous / 149°C peak. For anodized aluminum or stainless steel near 149°C, 200MP 468MP gives higher heat resistance.",
        productId: "3m-468mp",
      },
    ],
    comparisonTable: {
      caption: "3M 9471LE vs 9472LE vs 9495LE Datasheet Comparison",
      source:
        "Compiled from 3M 300LSE Technical Data Sheets (72h dwell, GMW14892 / UL 969)",
      columns: [
        "Model",
        "Thickness & Carrier",
        "Temp (Short / Long)",
        "PP 72h Peel",
        "SUS 72h Peel",
        "Key Advantage",
      ],
      rows: [
        {
          productId: "3m-9471le",
          cells: [
            "3M 9471LE",
            "0.058 mm (2.3 mil) unsupported",
            "149°C / 93°C",
            "8.1 N/cm (90°)",
            "8.2 N/cm (90°)",
            "Minimal height, 7.5 N/cm PP in 15 min, fine dies",
          ],
        },
        {
          productId: "3m-9472le",
          cells: [
            "3M 9472LE",
            "0.132 mm (5.2 mil) unsupported",
            "149°C / 93°C",
            "14.9 N/cm (90°)",
            "15.3 N/cm (90°)",
            "Textured LSE & powder coat, GMW14892, Halogen-Free",
          ],
        },
        {
          productId: "3m-9495le",
          cells: [
            "3M 9495LE",
            "0.17 mm (0.5 mil PET carrier)",
            "149°C / 93°C",
            "13.7 N/cm (180°)",
            "9.9 N/cm (180°)",
            "Zero stretching on thin frames, 7,100 V breakdown",
          ],
        },
      ],
    },
    sections: [
      {
        id: "peel-gap",
        heading: "1. Why 5 mil Nearly Doubles 72h Peel on PP & Powder Coat",
        paragraphs: [
          "Low-surface-energy (LSE) plastics like polypropylene, HDPE, and matte powder-coated steel resist adhesive wet-out—and injection-molded housings rarely stay mirror-flat. When a 0.058 mm adhesive film (9471LE) bridges microscopic mold texture or sink marks, real contact area drops.",
          "With 0.132 mm of viscoelastic 300LSE mass, 3M 9472LE flows into coarse textures and light machining oils, jumping 90° 72h peel from 8.1 N/cm (9471LE) to 14.9 N/cm on PP and from 8.2 N/cm to 15.3 N/cm on stainless steel. In automotive GMW14892 testing, 9472LE reaches 15.11 N/cm 180° PP peel and holds 14.17 N/cm after 144 hours of humidity-fog aging.",
        ],
      },
      {
        id: "liner-trap",
        heading: "2. Three Sourcing & Die-Cutting Traps to Avoid",
        paragraphs: [
          "First, 3M 9471LE and 9472LE share nearly identical tan 58# PCK release liners (0.102 mm vs 0.107 mm) printed with the exact same green '3M 300LSE' pattern. Never sort mixed rolls or die-cut sheets by liner color—always verify micrometer thickness and lot labels.",
          "Second, 9471LE/9472LE (300LSE acrylic) are completely different products from non-LE 3M 9471/9472 (standard 300 acrylic) and carry lower LSE risk on untreated PP/PE. Third, avoid laminating unsupported 9471LE or 9472LE directly onto open-cell PU foam, which absorbs pure adhesive over time—switch to PET-carrier 3M 9495LE for PU sponge laminations.",
        ],
        bullets: [
          "Minimum application temperature for all 300LSE tapes is ≥10°C; rated service spans -40°C to +93°C continuous (149°C peak).",
          "Use 3M 9472LE when mounting NdFeB speaker magnets or thick closed-cell EPDM/PE foam onto textured ABS/PP housings.",
        ],
      },
      {
        id: "when-9495le",
        heading: "3. When Unsupported Transfer Tape Needs a PET Carrier (9495LE)",
        paragraphs: [
          "Long narrow bezels or multi-hole speaker mesh frames die-cut from pure unsupported 9472LE can distort when operators peel them off the liner. Stepping up to 0.17 mm 3M 9495LE embeds a 0.5 mil PET carrier between asymmetric 2.8/3.4 mil 300LSE layers, eliminating stretch while adding 7,100 V dielectric protection.",
        ],
      },
    ],
    faqs: [
      {
        question: "How can my QC team tell 9471LE from 9472LE if both liners look identical?",
        answer:
          "Measure adhesive thickness alone (excluding the ~0.105 mm tan PCK liner): 9471LE measures ~0.058 mm, whereas 9472LE measures ~0.132 mm—more than twice as thick under a dial gauge.",
      },
      {
        question: "Can 9471LE or 9472LE handle light mold-release oil on metal or PP?",
        answer:
          "Yes—300LSE adhesive resists lightly oiled surfaces and 100-hour water immersion per 3M's datasheet, though wiping heavy grease with IPA still gives maximum shear margin.",
      },
      {
        question: "When should I avoid 9471LE/9472LE and pick 200MP (467MP/468MP) instead?",
        answer:
          "Whenever mating substrates are smooth high-surface-energy metals/glass operating continuously between 95°C and 149°C (204°C short-term), choose 200MP 467MP/468MP rather than 300LSE.",
      },
    ],
    ctaHeading: "Test 3M 9471LE, 9472LE & 9495LE Side by Side on Your Plastic",
    ctaSubtitle:
      "Send your PP/PE or powder-coated test part or CAD outline—our Shenzhen die-cutting shop ships free matched swatches in 3–5 days.",
  },

  "high-temp-masking-tapes-guide": {
    seoTitle: "High-Temp Masking Tapes: PET Silicone vs Crepe | Minsheng",
    seoDescription:
      "Compare Amber & Green PET silicone tapes, 3M 8992/8992L & crepe masking tape across 80–220°C powder coat, anodizing & bake cycles.",
    title: "High-Temp Masking Tapes: Amber PET, Green PET, 3M 8992 vs Crepe",
    lead: "Powder coating (180–220°C), wet spray baking (80–180°C), and acid/alkali anodizing demand completely different backing and adhesive chemistries. Selecting a crepe tape above 180°C chars adhesive onto metal—while putting silicone PET tape in a wet-paint booth causes coating fisheyes.",
    readingMinutes: 5,
    badges: [
      "80–220°C Bake Tiers",
      "Powder Coat & Anodizing",
      "Silicone PSA vs Silicone-Free",
      "Custom Die-Cut Dots",
    ],
    verdictHeading: "30-Second Engineering Verdict",
    verdictItems: [
      {
        scenario: "Powder coating (180–220°C × 30 min) & acid/alkali plating masks",
        recommendation: "Choose Green PET High-Temp Tape (0.06–0.10 mm)",
        reason:
          "High-contrast green BOPET silicone tape resists 10% H₂SO₄ / NaOH baths and 200–220°C ovens; choose 0.10 mm on rough cast aluminum to stop powder bleed.",
        productId: "pet-green-high-temp-tape",
      },
      {
        scenario: "OEM anodizing, composite flashbreaking & heavy cured-powder pulls",
        recommendation: "Choose 3M 8992 / Factory-Lined 8992L (0.082 mm)",
        reason:
          "Rated -50°C to +204°C with 99.8 N/cm tensile and 148% elongation—pulls cleanly through thick cured epoxy powder without snapping; specify 8992L for die-cuts.",
        productId: "3m-8992",
      },
      {
        scenario: "≤200°C motor coils, cell wrapping & economical electrical insulation",
        recommendation: "Choose Amber PET High-Temp Tape (5–8 kV)",
        reason:
          "Delivers 5.0–8.5 N/25mm peel and ≥4.5–8.0 kV breakdown at 25–35% the cost of PI Kapton (note: BOPET melts ~250–260°C; not for 260°C reflow).",
        productId: "pet-amber-high-temp-tape",
      },
      {
        scenario: "Liquid spray paint & 80–180°C wet-booth masking (anti-fisheye)",
        recommendation: "Choose Silicone-Free Crepe Masking Tape",
        reason:
          "Resin-saturated crepe paper with crosslinked natural rubber bends 6–10% around curves, locks multi-coat wet paint without flaking, and is formulated silicone-free.",
        productId: "masking-tape",
      },
    ],
    comparisonTable: {
      caption: "High-Temperature Masking & Insulation Tapes Comparison",
      source:
        "Compiled from industrial PET silicone specs, 3M 8992 TDS, and crepe masking grade ratings",
      columns: [
        "Product",
        "Backing / Adhesive",
        "Thickness",
        "Temp Ceiling",
        "Chemical / Tensile Key",
        "Primary Use",
      ],
      rows: [
        {
          productId: "pet-green-high-temp-tape",
          cells: [
            "Green PET High-Temp",
            "Green BOPET + Silicone PSA",
            "0.06 / 0.08 / 0.10 mm",
            "180°C cont. / 200–220°C",
            "10% H₂SO₄ / NaOH; ≥150–200 N/25mm",
            "Powder coat dots, anodizing, ENIG gold baths",
          ],
        },
        {
          productId: "3m-8992",
          cells: [
            "3M 8992 / 8992L",
            "Dark Green PET + Silicone PSA",
            "0.082 mm (3.2 mil)",
            "-50°C to +204°C",
            "99.8 N/cm tensile; 148% elong.",
            "Heavy epoxy powder, OEM anodizing, composite tooling",
          ],
        },
        {
          productId: "pet-amber-high-temp-tape",
          cells: [
            "Amber PET High-Temp",
            "Amber BOPET + Silicone PSA",
            "0.05 / 0.06 / 0.08 mm",
            "150–180°C / 200–220°C",
            "≥4.5–8.0 kV breakdown voltage",
            "Coil/cell insulation & ≤200°C bake (NOT 260°C)",
          ],
        },
        {
          productId: "masking-tape",
          cells: [
            "Crepe Masking Tape",
            "Crepe Paper + Natural Rubber",
            "0.13–0.16 mm",
            "80°C / 120°C / 180°C tiers",
            "Silicone-free; 6–10% elong.",
            "Curved liquid spray booths, no-fisheye masking",
          ],
        },
      ],
    },
    sections: [
      {
        id: "bopet-limit",
        heading: "1. Critical Thermal Boundary: BOPET (≤220°C) Is Not PI Kapton (260°C)",
        paragraphs: [
          "Amber PET high-temp tape looks nearly identical to translucent amber polyimide (PI Kapton) at first glance, so buyers sometimes mix them up before PCB wave solder or 260°C SMT reflow. While amber and green BOPET tapes strip cleanly after 200–220°C × 30 min powder-coat bakes and deliver ≥4.5–8.0 kV insulation at 25–35% of Kapton cost, BOPET film softens and melts around 250–260°C.",
          "For continuous 204°C industrial baking and tough anodizing baths where thick cured powder tries to snap thin films, 3M 8992 / 8992L provides 99.8 N/cm tensile strength and 148% elongation—pulling through cured coatings in one piece.",
        ],
      },
      {
        id: "silicone-vs-paint",
        heading: "2. Wet Spray Paint vs Powder Coating: The Silicone Fisheye Rule",
        paragraphs: [
          "Never use silicone-PSA PET tapes inside a liquid automotive or electronics spray-paint booth unless your coating line is explicitly qualified for silicone tolerance. Trace silicone migration creates craters ('fisheyes') in wet lacquer and polyurethane coats.",
          "Instead, specify silicone-free resin-saturated crepe masking tape matched to your booth temperature tier (60–80°C ambient, 120°C medium, or 150–180°C high-bake). Its crepe texture anchors stacked liquid coats without paint flaking, conforms 6–10% around curves, and removes cleanly within rated bake limits—just keep natural-rubber crepe out of direct outdoor UV beyond 24–72 hours.",
        ],
        bullets: [
          "For green/amber PET in powder coat ovens, warm-peel at 50–80°C right after baking for crisp paint lines.",
          "On sandblasted die-cast housings, step up to 0.10 mm heavy-coat green PET so powder does not wick under the edge.",
        ],
      },
      {
        id: "diecut-liners",
        heading: "3. Custom Die-Cutting Silicone Tapes Requires Fluorosilicone Liners",
        paragraphs: [
          "Standard release paper and standard PET liners are coated with silicone—meaning silicone-PSA masking tapes lock permanently onto regular liners within hours. In our workshop, self-wound Amber PET and Green PET rolls are laminated onto 50–75 μm fluorosilicone PET liners before rotary or flatbed die-cutting, while for 3M we source factory-lined 3M 8992L (3.0 mil PET liner) with optional kiss-cut fingerlift tabs.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can Amber PET high-temp tape survive a 260°C lead-free solder reflow oven?",
        answer:
          "No. BOPET film melts around 250–260°C. Amber PET is strictly rated up to 150–180°C continuous / 200–220°C short-term (30 min). Contact us for polyimide (PI) Kapton options if you run 260°C reflow or wave soldering.",
      },
      {
        question: "Why choose 3M 8992L instead of standard 3M 8992 for die-cut dots?",
        answer:
          "3M 8992 is supplied self-wound without a liner. 3M 8992L is the identical 0.082 mm dark green PET silicone tape supplied factory-laminated on a 3.0 mil PET liner specifically for clean precision die-cutting.",
      },
      {
        question: "What temperature tier should we choose for powder coating vs wet spray booths?",
        answer:
          "Most epoxy/polyester powder coats cure at 180–220°C—choose Green PET (0.06–0.10 mm) or 3M 8992L. Liquid spray booths baking between 60°C and 180°C should specify our 80°C, 120°C, or 180°C silicone-free crepe masking tier.",
      },
    ],
    ctaHeading: "Order Free Custom High-Temp Masking Dots & Shapes",
    ctaSubtitle:
      "Send your screw-hole diameters, bake curve, or anodizing process—we die-cut fluorosilicone-lined PET or crepe samples in 3–5 days.",
  },

  "foam-double-sided-tapes-comparison": {
    seoTitle: "3M 1600T vs tesa 4952 vs 3M 4026 Foam Tapes | Minsheng",
    seoDescription:
      "Compare 3M 1600T & tesa 4952 PE foam tapes vs 193°C 3M 4026 PU foam & VHB: indoor/outdoor sealing, LGA mirror approval, shear & waterproofing.",
    title: "3M 1600T vs tesa 4952 vs 3M 4026: Closed-Cell PE vs High-Temp PU Foam Tape",
    lead: "Pre-coated foam double-sided tapes look alike on a roll, but their cores divide sharply: 3M 1600T and tesa 4952 are waterproof closed-cell PE foam tapes capped at 70–80°C, whereas 3M 4026 uses an open-cell PU foam core with 3M Adhesive 100 that holds 750 g shear at 93°C (193°C short-term)—yet must never touch water outdoors.",
    readingMinutes: 4,
    badges: [
      "PE Foam vs PU Foam vs VHB",
      "70–80°C vs 104°C / 193°C",
      "LGA Mirror Certified (4952)",
      "Waterproof vs Indoor Only",
    ],
    verdictHeading: "30-Second Engineering Verdict",
    verdictItems: [
      {
        scenario: "Cost-effective indoor/outdoor nameplates, hooks & appliance trim (≤70°C)",
        recommendation: "Choose 3M 1600T / 1600TG / 1600T-08",
        reason:
          "Closed-cell waterproof PE foam (1.1 mm White/Gray or thin 0.8 mm -08), RoHS & no intentionally added PFAS, max static load ≤2 kg/in².",
        productId: "3m-1600t",
      },
      {
        scenario: "Bathroom mirrors, furniture glass & humid continuous 80°C trim",
        recommendation: "Choose tesa 4952 (1.15 mm White PE Foam)",
        reason:
          "Holds German LGA certification for humid mirror mounting plus ISO 10993-5/-10 skin contact, with 8.0 N/cm cohesive foam-splitting peel at 14 days.",
        productId: "tesa-4952",
      },
      {
        scenario: "Vertical heavy indoor signs or hot housings (93–104°C continuous, 193°C peak)",
        recommendation: "Choose 3M 4026 (1.6 mm Open-Cell PU Foam)",
        reason:
          "High-density 290 kg/m³ PU foam + Adhesive 100 withstands 2,000 g @ 23°C and 750 g @ 93°C static shear—strictly indoor/sheltered only.",
        productId: "3m-4026",
      },
      {
        scenario: "Permanent structural outdoor mounting above PE/PU tape limits",
        recommendation: "Upgrade to 3M VHB Structural Tape",
        reason:
          "Monolithic closed-cell viscoelastic acrylic core delivers true structural weatherability and higher load/thermal endurance than PE or PU foam carriers.",
        productId: "3m-vhb-white",
      },
    ],
    comparisonTable: {
      caption: "Pre-Coated Foam Tapes vs 3M VHB Technical Matrix",
      source:
        "Compiled from 3M 1600T, tesa 4952, 3M 4026, and 3M VHB Technical Data Sheets (values follow each OEM TDS test method and unit)",
      columns: [
        "Model",
        "Foam Core & Thickness",
        "Temp (Short / Long)",
        "Peel & Shear Reference",
        "Moisture & UV",
        "Standout Spec",
      ],
      rows: [
        {
          productId: "3m-1600t",
          cells: [
            "3M 1600T / TG / -08",
            "Closed-cell PE · 1.1 mm / 0.8 mm",
            "82°C / 70°C",
            "90° SUS 4–5 kg/in; static ≤2 kg/in²",
            "Waterproof closed-cell",
            "Highest-volume general mounting; white/gray",
          ],
        },
        {
          productId: "tesa-4952",
          cells: [
            "tesa 4952",
            "Closed-cell PE · 1.15 mm",
            "80°C / 80°C",
            "14d peel 8.0 N/cm (foam split)",
            "Very Good humidity; Good UV",
            "German LGA mirror cert + ISO 10993-5/-10",
          ],
        },
        {
          productId: "3m-4026",
          cells: [
            "3M 4026",
            "Open-cell PU · 1.6 mm (290 kg/m³)",
            "193°C / 104°C",
            "2,000 g @ 23°C / 750 g @ 93°C",
            "NOT waterproof (open-cell)",
            "Adhesive 100 high-temp indoor vertical shear",
          ],
        },
        {
          productId: "3m-vhb-white",
          cells: [
            "3M VHB (Clear/White/Gray/Black)",
            "Closed-cell acrylic · 0.4–1.6 mm",
            "149°C / 93°C",
            "High structural dynamic shear",
            "Closed-cell outdoor UV seal",
            "Structural glass, aluminum & signage replacement",
          ],
        },
      ],
    },
    sections: [
      {
        id: "pe-vs-pu",
        heading: "1. Closed-Cell PE (1600T / 4952) vs Open-Cell PU (3M 4026)",
        paragraphs: [
          "Closed-cell polyethylene (PE) foam in 3M 1600T and tesa 4952 seals out water and splashes, absorbs vibration on appliance trims, and conforms cleanly to slight panel mismatch. However, PE foam softens thermally above 70–80°C, limiting long-term load at elevated temperatures.",
          "3M 4026 solves high-temperature vertical sag by pairing a firm 290 kg/m³ polyurethane (PU) foam core with 3M Adhesive 100 acrylic—boosting service limits to 104°C continuous and 193°C short-term with 750 g static shear holding even at 93°C. Because its PU core is open-cell, 4026 must stay dry indoors: water wicks into open pores just like a sponge.",
        ],
      },
      {
        id: "1600t-vs-4952",
        heading: "2. 3M 1600T vs tesa 4952: Picking the Right PE Foam Tape",
        paragraphs: [
          "3M 1600T is our workhorse for price-sensitive indoor/outdoor trim, plastic cable clips, and nameplates—available in 1.1 mm white (1600T), 1.1 mm gray (1600TG), and thin 0.8 mm white (1600T-08). Observe 3M's static shear design guideline of ≤2 kg/in² (apply ≥10°C, wait 24–72 h before full weight).",
          "Choose tesa 4952 when specifications require continuous 80°C rating (vs 70°C on 1600T), Very Good steam/humidity endurance on bathroom mirror cabinets (German LGA approved), ISO 10993 skin-contact compliance, or dark-colored plastics where brown glassine liner + 8.0 N/cm foam-tearing bond provides consistent long-term creep resistance.",
        ],
      },
      {
        id: "when-vhb",
        heading: "3. When Foam Carrier Tape Isn't Enough: Step Up to 3M VHB",
        paragraphs: [
          "Any foam-carrier double-sided tape concentrates shear stress at two discrete adhesive skins glued onto a softer PE/PU foam middle. Under heavy outdoor wind loads, glass curtain mullions, or >80°C thermal cycling with moisture present, step up to monolithic closed-cell acrylic 3M VHB—where the entire viscoelastic cross-section dissipates stress as one bond.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I use 3M 4026 outdoors since it handles 193°C and resists UV yellowing?",
        answer:
          "No. 3M 4026 has an open-cell PU foam core that is NOT waterproof. Outdoor rain, condensation, or pressure washing will soak into the open cells and weaken the bond. Use tesa 4952, 3M 1600T (for light trim), or 3M VHB (for structural outdoor parts).",
      },
      {
        question: "What is the thickness and color difference between 1600T, 1600TG, and 1600T-08?",
        answer:
          "1600T (white) and 1600TG (gray, hides edge visibility between dark housings) are both 1.1 mm nominal; 1600T-08 is a thinner 0.8 mm white grade for tighter gaps.",
      },
      {
        question: "Are foam double-sided tapes easy to die-cut with clean edges?",
        answer:
          "Yes, though sharp stepped dies and calibrated kiss-cut depth matter: PE foam stretches slightly under dull blades, and 1.6 mm PU foam requires full through-cut or carefully controlled kiss-cut pressure to avoid tearing the DK kraft liner.",
      },
    ],
    ctaHeading: "Compare Free Die-Cut 1600T, tesa 4952, 4026 & VHB Samples",
    ctaSubtitle:
      "Tell us your load weight, indoor/outdoor humidity, and operating temperature—we will dispatch matched swatches in 3–5 days.",
  },

  "die-cut-cad-drawing-delivery-guide": {
    seoTitle: "Die-Cut CAD Drawing, Tolerances & Delivery Guide | Minsheng",
    seoDescription:
      "Prepare CAD/DXF files and select kiss-cut rolls, tabbed sheets, loose die-cuts or narrow slit rolls for 3–5 day free custom die-cut samples.",
    title: "Die-Cut CAD Drawing, Tolerance & Delivery Format Guide for Buyers",
    lead: "Clean converting starts before a blade hits raw jumbo stock. Sending closed 1:1 CAD profiles, knowing practical material-dependent tolerances, and matching kiss-cut rolls, tabbed sheets, loose parts, or slit rolls to your assembly line eliminates rework—helping us dispatch accurate free samples in 3–5 days.",
    readingMinutes: 5,
    badges: [
      "1:1 CAD / DXF / PDF",
      "4 Delivery Formats",
      "3–5 Day Free Samples",
      "EXW / FOB / SE Asia DDP",
    ],
    verdictHeading: "Quick Selection by Assembly Line Type",
    verdictItems: [
      {
        scenario: "Semi-auto label dispensers & SMT pick-and-place feeders",
        recommendation: "Kiss-Cut Rolls (Weeded on Liner)",
        reason:
          "Continuous release liner carries weeded parts at fixed pitch—specify unwind orientation, pitch, 76 mm (3 in) core ID, and max roll OD.",
        productId: "3m-467mp",
      },
      {
        scenario: "Manual 3C assembly & optical protective film application",
        recommendation: "Kiss-Cut Sheets with Pull Tabs / Back-Slit",
        reason:
          "Multi-up layout on rigid sheets with extended fingerlift pull tabs or split backing liners speeds up clean gloved peeling without curling.",
        productId: "pet-protective-film",
      },
      {
        scenario: "Thick EVA/PE/PU/EPDM pads (≤10 mm), silicone & 3D Mylar",
        recommendation: "Through-Cut Individual Loose Parts",
        reason:
          "Clean vertical edges on soft foams (up to 10 mm) and rigid insulators, supplied bare or pre-laminated with single/double-sided PSA.",
        productId: "eva-foam",
      },
      {
        scenario: "Narrow bezels, battery cell wrapping & continuous line masking",
        recommendation: "Custom Narrow-Width Slit Rolls",
        reason:
          "Precision-slit directly from factory jumbo rolls of 3M, tesa, DIC, Crown, or BOPET films with uniform flat roll faces.",
        productId: "mylar-pet-film",
      },
    ],
    comparisonTable: {
      caption: "4 Factory Delivery Formats & Spec Checklist",
      source:
        "Compiled from internal converting process notes (Bao'an factory)",
      columns: [
        "Delivery Format",
        "Best Assembly Fit",
        "CAD / Layout Details Needed",
        "Critical Converting Rule",
        "Sample & Bulk Lead Time",
      ],
      rows: [
        {
          productId: "3m-9448a",
          cells: [
            "Kiss-Cut Rolls (Weeded)",
            "Auto feeders, semi-auto peelers",
            "Part pitch, unwind direction, core ID (typically 76 mm), max OD",
            "Add ≥1.5–2 mm waste bridge so matrix strips cleanly without snapping",
            "3–5d samples · ≤7d bulk",
          ],
        },
        {
          productId: "pet-protective-film",
          cells: [
            "Tabbed / Back-Slit Sheets",
            "Manual assembly, LCD/lens films",
            "Sheet array count (e.g. 5×4), tab width (3–5 mm) & no-glue zone",
            "Use contrasting or PET pull tabs so operators never touch wet adhesive",
            "3–5d samples · ≤7d bulk",
          ],
        },
        {
          productId: "eva-foam",
          cells: [
            "Through-Cut Loose Parts",
            "Thick foam pads ≤10 mm, 3D insulators",
            "Thickness, single/double lamination, folding crease lines",
            "Long-bevel tall steel dies prevent concave waists on >5 mm foam",
            "3–5d samples · ≤7d bulk",
          ],
        },
        {
          productId: "mylar-pet-film",
          cells: [
            "Narrow Slit Rolls",
            "Coil/cell wrap, bezel strips",
            "Slit width, roll length (m), splice limits",
            "PET & silicone masking tapes require tight tension to avoid telescoping",
            "3–5d samples · ≤7d bulk",
          ],
        },
      ],
    },
    sections: [
      {
        id: "cad-prep",
        heading: "1. What to Include in Your CAD / PDF Drawing (Or Physical Sample)",
        paragraphs: [
          "Export drawings at true 1:1 millimeter scale in DWG or DXF using clean closed polylines—avoid open spline gaps, overlapping double lines, or embedded unscaled title-block scaling that shifts cut dimensions.",
          "Mark distinct colors or layers for: (a) full through-cut outer perimeters, (b) kiss-cut / half-cut lines leaving the liner intact, (c) back-slit or crease lines (essential for 3D-folded Mylar/fish paper barriers), and (d) any glue-free pull tabs or masking zones. Don't have CAD yet? A dimensioned PDF sketch or mailed physical sample works too.",
        ],
      },
      {
        id: "tolerances-substrates",
        heading: "2. Practical Die-Cut Tolerances & Material Compatibility Red Lines",
        paragraphs: [
          "Dimensional stability depends heavily on substrate compressibility: rigid BOPET Mylar, fish paper, and PET-carrier tapes hold tighter die tolerances than thick, compressible open-cell PU foam or 5–10 mm EVA sponges, which compress slightly under blade contact and relax afterward.",
          "Flag critical assembly holes or tight-fit mating edges directly on your drawing so we match tooling style accordingly—and respect three non-negotiable converting rules in our shop:",
        ],
        bullets: [
          "Silicone-PSA tapes (Amber PET, Green PET, 3M 8992) must transfer onto fluorosilicone PET liners—standard silicone liners lock up.",
          "Open-cell PU foam must be laminated with a carrier-supported tape (such as 3M 9448A or 9495LE), never unsupported transfer adhesive.",
          "Silicone rubber pads require silicone primer pretreatment before PSA lamination; untreated acrylic peels right off.",
        ],
      },
      {
        id: "sampling-terms",
        heading: "3. Free Sampling Policy, Confidentiality & Export Delivery",
        paragraphs: [
          "We dispatch free physical prototypes in 3–5 days from our Bao'an, Shenzhen facility (buyer covers international courier via DHL/FedEx/UPS account or prepaid PayPal, credited in full on bulk orders placed within 90 days).",
          "All CAD/PDF files and samples remain strictly confidential inside our workshop. Standard mass production ships within 7 days under EXW Shenzhen, FOB Shenzhen, or door-to-door Southeast Asia DDP, backed by Form E, Commercial Invoice, Packing List, and TDS/RoHS documentation upon request for standard materials.",
        ],
      },
    ],
    faqs: [
      {
        question: "What file formats do your engineers prefer for fast quoting?",
        answer:
          "1:1 scale DWG or DXF files with closed contours give the fastest tooling turnaround, followed by dimensioned PDF drawings or length × width × thickness notes plus mating-surface details.",
      },
      {
        question: "What are the maximum foam thicknesses you cleanly die-cut in-house?",
        answer:
          "We convert closed-cell EVA, PE (IXPE/XPE), EPDM, and open-cell PU foams up to 10 mm thick—using stepped long-bevel steel dies with firm ejection rubber above 5 mm to keep sidewalls straight.",
      },
      {
        question: "Can you supply kiss-cut sheets with glue-free pull tabs or multi-layer laminations?",
        answer:
          "Yes. Fingerlift tabs, back-slit release liners, edge-only frame adhesive ('picture-frame gaskets'), and custom multi-layer Mylar/foil/foam/tape stacks are all converted in-house.",
      },
    ],
    ctaHeading: "Send Your CAD Drawing or Sample Spec for a Free Prototype",
    ctaSubtitle:
      "Share DWG/DXF/PDF dimensions, preferred format (roll, sheet, or loose), and quantity—free test samples ship in 3–5 days.",
  },
};
