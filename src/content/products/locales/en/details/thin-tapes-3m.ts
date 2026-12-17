import type { ProductDetail } from "@/types/product";

export const THIN_TAPES_3M_DETAILS_EN: Record<string, ProductDetail> = {
  // -------------------------------------------------------------------------
  // #01 3M 9448A
  // -------------------------------------------------------------------------
  "3m-9448a": {
    officialName: "3M™ Double Coated Tissue Tape 9448A / 9448AB",
    title: "3M 9448A Double Coated Tissue Tape",
    lead: "150 μm general-purpose nonwoven tissue acrylic double-sided tape balancing initial tack, conformability, and dimensional stability for die-cutting (black light-blocking version available as 9448AB).",
    badges: [
      "150 μm Tissue Carrier",
      "Medium-Firm Acrylic",
      "150°C Short-Term",
      "Black Version 9448AB",
    ],
    quickSpecs: [
      {
        label: "Model & Appearance",
        value: "3M 9448A (Translucent White)",
        sub: "Light-blocking black version: 3M 9448AB",
      },
      {
        label: "Total Thickness (excl. liner)",
        value: "0.150 mm (150 μm)",
        sub: "Symmetric 0.075 / 0.075 mm (incl. saturated tissue)",
      },
      {
        label: "Temperature Resistance",
        value: "150°C Short-Term / 70°C Long-Term",
        sub: "Rated 70°C continuous (90°C under select EU standards)",
      },
      {
        label: "Release Liner",
        value: "White 120 g PCK Polycoated Kraft",
        sub: "0.140 mm thick, printed blue '3M 9448A' logo",
      },
      {
        label: "SUS 72h Peel Adhesion",
        value: "140 N/100mm (14.0 N/cm, ASTM D3330)",
        sub: "Room-temp static shear 5,000–6,000 min",
      },
      {
        label: "Converting & Delivery Forms",
        value:
          "Master roll lamination & slitting / kiss-cut rolls / sheeted die-cuts / extended fingerlift tabs",
      },
    ],
    highlightsHeading:
      "Why Nameplate, Foam & General Lamination Lines Standardize on 3M 9448A",
    highlights: [
      {
        title: "150 μm Tissue Core Prevents Stretch & Ensures Clean Weeding",
        body: "The nonwoven tissue carrier stabilizes dimensions during roll-to-roll foam lamination and flatbed/rotary die-cutting, preventing open-cell sponge strike-through and stringy matrix weeding.",
      },
      {
        title: "Fast 15–30 Minute Tack Build on High-Surface-Energy Substrates",
        body: "Delivers reliable initial tack and 72-hour ultimate adhesion on stainless steel, ABS, PC, and anodized aluminum—ideal for nameplates, bezels, fishpaper insulators, and cushioning pads.",
      },
      {
        title: "White & Black Stock Options with Versatile Converting",
        body: "Specify translucent white 9448A for standard assembly or switch directly to black 9448AB for backlight/camera light-blocking, with optional extended fingerlift tabs and clear PET liner overlamination.",
      },
    ],
    pitfallsHeading: "3M 9448A Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "High-Temp Shear",
        question:
          "Will 9448A slip under continuous shear load above 70°C?",
        answer:
          "Yes. Despite a 150°C short-term rating, its 70°C static shear is only 1,284 min. For heat-generating power supplies, HVAC ducts, or sustained automotive interior loads, upgrade to 3M 9080A (10,000+ min @ 70°C) or the 200MP family (467MP / 9495MP).",
        keyPoint:
          "Sustained high-temp shear → Upgrade to 3M 9080A or 3M 9495MP",
        relatedProductId: "3m-9080a",
        relatedProductLabel: "View 3M 9080A Specs",
      },
      {
        tag: "LSE Plastics",
        question:
          "Why do edges lift when bonding PP/PE housings or PE foams?",
        answer:
          "Untreated PP/PE has a surface energy of only 29–31 mN/m, where 9448A rates low (5/10). Initial tack may appear adequate, but edges lift after aging or thermal cycling. Switch to 300LSE adhesives such as 3M 9495LE or 9472LE.",
        keyPoint: "PP/PE/powder-coated housings → Switch to 3M 9495LE / 9472LE",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "View 3M 9495LE Specs",
      },
      {
        tag: "Light Blocking",
        question:
          "How do I avoid visible white bond lines on black panels or displays?",
        answer:
          "3M offers an identical black-carrier version, 3M 9448AB (same thickness, temperature rating, and adhesive system), to hide white edges and block stray light.",
        keyPoint: "Light-blocking / dark bezels → Specify black 3M 9448AB",
      },
    ],
    dieCutForms: [
      "Master roll lamination & slitting",
      "Kiss-cut weeded rolls",
      "Sheeted die-cut parts",
      "Extended easy-peel fingerlift tabs",
      "Clear PET liner overlamination",
      "White / Black direct swap (9448A / 9448AB)",
    ],
    ctaHeading: "Request 3M 9448A Samples for Substrate Bonding Verification",
    ctaSubtitle:
      "Send your drawings, thickness requirements, or target substrates to receive free 9448A test samples (alongside 9080A or 9495LE for side-by-side comparison).",
  },

  // -------------------------------------------------------------------------
  // #02 3M 9080A
  // -------------------------------------------------------------------------
  "3m-9080a": {
    officialName: "3M™ Double Coated Tissue Tape 9080A",
    title: "3M 9080A High-Temp Holding Power Tissue Tape",
    lead: "Same 0.15 mm tissue profile as 9448A, upgraded with 10,000+ min static shear at 70°C and a 4°C minimum application temperature for anti-slip thermal performance and cold-shop assembly.",
    badges: [
      "150 μm Translucent Tissue",
      "70°C Shear 10,000+ min",
      "150°C Short / 80°C Long",
      "Min Apply 4°C",
    ],
    quickSpecs: [
      {
        label: "Total Thickness (excl. liner)",
        value: "0.15 mm (150 μm / ~5.9 mil)",
      },
      {
        label: "Appearance & Carrier",
        value: "Translucent/Clear tissue + high-tack acrylic",
      },
      {
        label: "Release Liner",
        value: "White 76# PCK polycoated kraft",
        sub: "0.14 mm thick, printed gray '3M' logo",
      },
      {
        label: "Short / Long-Term Temp",
        value: "150°C Short-Term / 80°C Long-Term",
        sub: "10°C higher continuous rating than 9448A",
      },
      {
        label: "Static Shear",
        value: "10,000+ min at both RT & 70°C",
        sub: "Far exceeds 9448A at 70°C (1,284 min)",
      },
      {
        label: "Application Temp Window",
        value: "Ideal 16–38°C, minimum down to 4°C",
        sub: "Reliable bonding in unheated winter workshops",
      },
    ],
    highlightsHeading: "When to Upgrade from 9448A to 3M 9080A",
    highlights: [
      {
        title: "10,000+ Min Static Shear at 70°C Eliminates Thermal Slip",
        body: "At the exact same 0.15 mm thickness, 9080A outperforms 9448A (1,284 min @ 70°C) by an order of magnitude—ideal for warm appliance cavities, power supplies, and automotive trim.",
      },
      {
        title: "4°C Minimum Application Temperature for Cold-Shop Assembly",
        body: "Whereas standard acrylic tapes require ≥10°C during bonding, 9080A applies reliably down to 4°C for refrigeration evaporators, cold-chain hardware, and unheated factories.",
      },
      {
        title: "High Tack with Broader LSE & Foam Compatibility",
        body: "Its modified high-tack acrylic bonds better to select LSE plastics than 9448A and delivers clean weeding when laminated to EVA, PU, and corona-treated PE foams.",
      },
    ],
    pitfallsHeading: "3M 9080A Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "SKU Mix-Up",
        question: "Are 3M 9080A and 3M 9080HL interchangeable?",
        answer:
          "No. 9080A is 0.15 mm thick, rated to 150°C short-term with a 24-month shelf life. The European splicing grade 9080HL is 0.160 mm thick, limited to 120°C short-term, and has only a 12-month shelf life. Always verify 9080A on incoming inspection.",
        keyPoint: "Specify 9080A; do not substitute 120°C-rated 9080HL",
      },
      {
        tag: "PE Foam Bonding",
        question:
          "Is 9080A reliable on untreated PE foams without corona treatment?",
        answer:
          "While 9080A handles moderate LSE better than 9448A, untreated rough XPE/PE foams still require 72-hour peel validation. For guaranteed primerless bonding to PP/PE, choose 300LSE-based 3M 9495LE.",
        keyPoint: "Demanding PE/PP LSE substrates → Choose 3M 9495LE",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "View 3M 9495LE",
      },
      {
        tag: "EPDM Oil Boundary",
        question: "Can 9080A be laminated to oil-extended EPDM weatherstrips?",
        answer:
          "Not recommended. Its tissue carrier lacks a solid film barrier against process-oil migration. For EPDM seals, switch to PET-carrier tesa 4965 or 3M 9495LE.",
        keyPoint: "EPDM foam → Switch to tesa 4965 or 3M 9495LE",
        relatedProductId: "tesa-4965",
        relatedProductLabel: "View tesa 4965",
      },
    ],
    dieCutForms: [
      "Precision master roll slitting",
      "Single/double-sided foam lamination",
      "Kiss-cut weeded rolls & sheets",
      "Extended easy-peel fingerlift tabs",
    ],
  },

  // -------------------------------------------------------------------------
  // #03 3M 55236
  // -------------------------------------------------------------------------
  "3m-55236": {
    officialName: "3M™ Double Coated Tissue Tape 55236",
    title: "3M 55236 Thin Double Coated Tissue Tape (120 μm)",
    lead: "Slimmer 0.12 mm high-tack tissue tape achieving 100 N/100mm 30-minute peel on PP and 10,000 min room-temperature static shear, balancing tight stack-up clearances with strong plastic/foam adhesion.",
    badges: [
      "120 μm Thin Tissue",
      "PP 30m 100 N/100mm",
      "150°C Short / 70°C Long",
      "RT Shear 10,000 min",
    ],
    quickSpecs: [
      {
        label: "Total Thickness (excl. liner)",
        value: "0.12 mm (120 μm / 4.8 mil)",
        sub: "30 μm thinner than 9448A / 9080A",
      },
      {
        label: "Coating Structure",
        value: "Symmetric 0.06 / 0.06 mm (incl. saturated tissue)",
      },
      {
        label: "Release Liner",
        value: "White 120 g PCK paper (0.14 mm)",
        sub: "Printed red '3M' logo (gray in earlier revisions)",
      },
      {
        label: "Short / Long-Term Temp",
        value: "150°C Short-Term / 70°C Long-Term",
      },
      {
        label: "30 min 180° Peel",
        value: "SUS 115 / PC 115 / PP 100 N/100mm",
      },
      {
        label: "RT Static Shear",
        value: "10,000 min (1,000 g, 1 in²)",
        sub: "Note: Solvent resistance rated Medium-Low",
      },
    ],
    highlightsHeading:
      "Why Compact Electronics & Plastic Assemblies Specify 3M 55236",
    highlights: [
      {
        title: "20% Thinner Than Standard Tissue Tapes Without Losing Tack",
        body: "At 0.12 mm total thickness, 55236 saves valuable Z-height compared to 0.15 mm 9448A/9080A while delivering 100 N/100mm on PP and 115 N/100mm on SUS/PC within 30 minutes.",
      },
      {
        title: "10,000 Min Room-Temp Static Shear Resists Creep",
        body: "Holds compact cushioning gaskets, small Mylar insulators, and plastic badges securely in place without slow post-assembly edge lift.",
      },
      {
        title: "Die-Cut Friendly Tissue Core for Light-to-Medium Foams",
        body: "Symmetric 0.06 mm adhesive layers wet out fine-cell foam skins while the tissue core stabilizes tolerances across small- to high-volume weeding.",
      },
    ],
    pitfallsHeading: "3M 55236 Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "Low Solvent Resistance",
        question:
          "Can 55236 withstand machine oils, cleaning solvents, or oil-rich EPDM?",
        answer:
          "No. OEM TDS rates solvent resistance as Medium-Low; exposure to oils, solvents, or high-oil EPDM swells and softens the adhesive. Switch to 3M 9495LE or tesa 4965.",
        keyPoint: "Oil/solvent environments → Switch to 3M 9495LE or tesa 4965",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "View 3M 9495LE",
      },
      {
        tag: "Anti-Stretch & High Temp",
        question:
          "0.12 mm tissue stretches on narrow die-cuts—how do I get PET dimensional stability and higher heat resistance?",
        answer:
          "Switch to PET-carrier 3M 9495MP (0.14 mm, 200MP acrylic, 121°C continuous / 149°C short-term), or choose 48 μm ultra-thin PET-carrier tesa 4972 (200°C short-term / 100°C long-term), while avoiding untreated PP/PE low-surface-energy plastics.",
        keyPoint: "Anti-stretch PET + higher heat → Switch to 3M 9495MP or tesa 4972",
        relatedProductId: "3m-9495mp",
        relatedProductLabel: "View 3M 9495MP",
      },
    ],
    dieCutForms: [
      "Precision thin-sheet die-cuts",
      "Single/double-sided foam lamination",
      "Kiss-cut weeded rolls",
      "Sheeted die-cut parts",
    ],
  },

  // -------------------------------------------------------------------------
  // #05 3M 467MP
  // -------------------------------------------------------------------------
  "3m-467mp": {
    officialName: "3M™ Adhesive Transfer Tape 467MP",
    title: "3M 467MP Unsupported 200MP Transfer Tape (2 mil)",
    lead: "The industry benchmark for metal nameplates and membrane switches: 0.06 mm pure 200MP acrylic transfer tape rated to 149°C continuous / 204°C short-term, 2,200 V breakdown, UL 969/746C listed, and halogen-free.",
    badges: [
      "2 mil Unsupported 200MP",
      "204°C Short / 149°C Long",
      "2,200 V Breakdown",
      "UL 969 / 746C / Halogen-Free",
    ],
    quickSpecs: [
      {
        label: "Total Thickness (excl. liner)",
        value: "0.06 mm (2.3 mil / nominal 2 mil)",
        sub: "Unsupported pure 200MP acrylic transfer adhesive",
      },
      {
        label: "Release Liner",
        value: "Tan 58# PCK moisture-resistant kraft",
        sub: "0.11 mm thick, printed green '3M 467MP 200MP'",
      },
      {
        label: "Short / Long-Term Temp",
        value: "204°C Short-Term / 149°C Long-Term",
        sub: "Min service -40°C (Tg = -35°C)",
      },
      {
        label: "Peel & Holding Power",
        value: "90° SUS 72h 10.0 N/cm",
        sub: "10,000 min static shear at 149°C / 500 g",
      },
      {
        label: "Electrical Insulation",
        value: "Breakdown 2,200 V · Thermal k 0.158 W/m·K",
        sub: "Insulation resistance >1.72×10¹³ Ω",
      },
      {
        label: "Compliance & Certifications",
        value:
          "UL 969 (MH26206) · UL 746C · Halogen-Free IEC 61249-2-21",
      },
    ],
    highlightsHeading:
      "Why Membrane Switches, Metal Nameplates & High-Temp Insulators Specify 3M 467MP",
    highlights: [
      {
        title: "149°C Continuous / 204°C Short-Term with Zero Thermal Weakness",
        body: "Holds 500 g for 10,000 minutes at 149°C with 10/10 UV, 10/10 humidity, and 9/10 chemical resistance for harsh outdoor and industrial equipment.",
      },
      {
        title: "Short-Term Repositionability on Plastics Cuts Assembly Scrap",
        body: "Allows minor alignment adjustments when initially placing PC/PET graphic overlays before full wet-out, while the 58# PCK liner resists curling in humid shops.",
      },
      {
        title: "2,200 V Dielectric Breakdown + UL 969/746C & Halogen-Free Compliance",
        body: "Combines high insulation resistance with full North American and EU export approvals for inverters, industrial instruments, medical devices, and fishpaper/Mylar bonding.",
      },
    ],
    pitfallsHeading: "3M 467MP Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "Surface Texture",
        question:
          "Why does 467MP underperform on brushed aluminum, sandblasted metal, or textured overlays?",
        answer:
          "A 0.06 mm (2 mil) transfer film only wets out smooth, flat surfaces. On brushed, blasted, die-cast metals or matte Mylar, upgrade to the 5 mil version, 3M 468MP.",
        keyPoint: "Textured / brushed HSE surfaces → Upgrade to 3M 468MP (0.13 mm)",
        relatedProductId: "3m-468mp",
        relatedProductLabel: "View 3M 468MP",
      },
      {
        tag: "Large-Area Ooze",
        question:
          "How do I avoid adhesive ooze and stringing when die-cutting large graphic panels?",
        answer:
          "Unsupported transfer tapes require strict press pressure control during stacking. For maximum dimensional stability, clean large-area weeding, and higher dielectric breakdown (7,800 V), select PET-carrier 3M 9495MP.",
        keyPoint:
          "Large-area anti-ooze / high voltage → Choose PET-carrier 3M 9495MP",
        relatedProductId: "3m-9495mp",
        relatedProductLabel: "View 3M 9495MP",
      },
      {
        tag: "LSE Plastics",
        question:
          "Why does 467MP peel right off PP/PE or powder-coated enclosures?",
        answer:
          "200MP is engineered exclusively for high-surface-energy substrates (1/10 rating on LSE). For PP, PE, powder coat, or lightly oiled metals, switch to the 300LSE family (9471LE / 9472LE / 9495LE).",
        keyPoint: "PP/PE/powder coat → Switch to 300LSE family",
        relatedProductId: "3m-9471le",
        relatedProductLabel: "View 3M 9471LE",
      },
    ],
    dieCutForms: [
      "Unsupported precision die-cuts",
      "Metal nameplate back-lamination",
      "Membrane switch spacer & graphic backing",
      "Double-liner transfer converting",
    ],
  },

  // -------------------------------------------------------------------------
  // #06 3M 468MP
  // -------------------------------------------------------------------------
  "3m-468mp": {
    officialName: "3M™ Adhesive Transfer Tape 468MP",
    title: "3M 468MP Heavy-Duty Unsupported 200MP Transfer Tape (5 mil)",
    lead: "0.13 mm (5 mil) thick pure 200MP acrylic transfer tape delivering 15.1 N/cm 180° SUS 72h peel and 4,500 V breakdown—purpose-built for textured aluminum, die-cast metals, matte panels, and high-voltage insulation.",
    badges: [
      "5 mil Thick 200MP",
      "4,500 V Breakdown",
      "204°C Short / 149°C Long",
      "18-Month Shelf Life",
    ],
    quickSpecs: [
      {
        label: "Total Thickness (excl. liner)",
        value: "0.13 mm (5.2 mil / nominal 5 mil)",
        sub: "Thick unsupported pure 200MP transfer film",
      },
      {
        label: "Release Liner",
        value: "Tan 58# PCK polycoated kraft",
        sub: "0.11 mm thick, printed green '3M 468MP 200MP'",
      },
      {
        label: "Short / Long-Term Temp",
        value: "204°C Short-Term / 149°C Long-Term",
        sub: "Min service -40°C (Tg = -35°C)",
      },
      {
        label: "72h Peel Adhesion",
        value: "180° SUS 15.1 N/cm · 90° 11.8 N/cm",
        sub: "90° SUS at 70°C rises to 20.0 N/cm",
      },
      {
        label: "Electrical & Thermal",
        value: "Breakdown 4,500 V · Thermal k 0.19 W/m·K",
        sub: "Insulation resistance >1.3×10¹⁵ Ω",
      },
      {
        label: "Certifications & Shelf Life",
        value: "UL 969 / 746C / Halogen-Free · 18-Month Shelf Life",
        sub: "Standard 3M storage: 21°C / 50% RH",
      },
    ],
    highlightsHeading:
      "Why Textured Metals, High-Voltage Insulation & Heavy Nameplates Use 3M 468MP",
    highlights: [
      {
        title: "5 mil Heavy Coat Fills Brushed & Die-Cast Micro-Textures",
        body: "0.13 mm of pure 200MP flows into brushed stainless, bead-blasted aluminum, die-cast housings, and fibrous fishpaper, achieving 15.1 N/cm 180° peel without starved spots.",
      },
      {
        title: "4,500 V Breakdown + 204°C Short-Term Thermal Endurance",
        body: "Delivers over twice the dielectric strength of 467MP alongside >1.3×10¹⁵ Ω insulation resistance and UL 969/746C/Halogen-Free listings for power supplies and industrial drives.",
      },
      {
        title: "Full-Score Outdoor UV & Humidity Durability",
        body: "Rated 10/10 UV, 10/10 humidity, and 9/10 chemical resistance—keeping outdoor metal rating plates bonded through years of harsh exposure.",
      },
    ],
    pitfallsHeading: "3M 468MP Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "Storage & Ooze",
        question:
          "What handling precautions are needed for 5 mil unsupported die-cuts?",
        answer:
          "Thick 5 mil transfer adhesive is soft and prone to edge ooze under excessive die pressure, heavy stacking, or warm storage. Control cutting pressure, pack flat with release interleaves, and follow the 18-month FIFO shelf life.",
        keyPoint: "Controlled die pressure + interleaved flat packs + 18-month FIFO",
      },
      {
        tag: "Thick LSE Tape",
        question:
          "What if I need a 5 mil unsupported transfer tape for textured PP/PE or powder coat?",
        answer:
          "468MP uses 200MP adhesive, which has virtually no bond to PP/PE or powder coats. Switch to the 5 mil 300LSE equivalent, 3M 9472LE.",
        keyPoint: "5 mil thick tape for textured PP/PE/powder coat → Switch to 3M 9472LE",
        relatedProductId: "3m-9472le",
        relatedProductLabel: "View 3M 9472LE",
      },
    ],
    dieCutForms: [
      "Heavy-duty nameplate die-cuts",
      "Textured metal badge transfer patches",
      "High-voltage insulator lamination",
      "Single-sheet release-interleaved packing",
    ],
  },

  // -------------------------------------------------------------------------
  // #07 3M 9471LE
  // -------------------------------------------------------------------------
  "3m-9471le": {
    officialName:
      "3M™ Adhesive Transfer Tape 9471LE (Distinct from non-LE 300-adhesive 9471)",
    title: "3M 9471LE Ultra-Thin Unsupported 300LSE Transfer Tape (2 mil)",
    lead: "0.058 mm pure 300LSE low-surface-energy modified acrylic transfer tape achieving high 15-minute tack on smooth PP, PE, powder-coated metals, and lightly oiled surfaces with virtually zero stack-up height.",
    badges: [
      "2 mil Unsupported 300LSE",
      "LSE Rating 10/10",
      "149°C Short / 93°C Long",
      "UL 969 (MH26206)",
    ],
    quickSpecs: [
      {
        label: "Total Thickness (excl. liner)",
        value: "0.058 mm (2.3 mil / nominal 2 mil)",
        sub: "Unsupported pure 300LSE transfer adhesive",
      },
      {
        label: "Release Liner",
        value: "Tan 58# PCK paper (0.102 mm)",
        sub: "Printed green '3M 300LSE' (shared with 9472LE/9495LE)",
      },
      {
        label: "Short / Long-Term Temp",
        value: "149°C Short-Term / 93°C Long-Term",
        sub: "Min service -40°C; min apply ≥10°C",
      },
      {
        label: "90° Peel (72h)",
        value: "ABS 8.6 / PP 8.1 / SUS 8.2 N/cm",
        sub: "Reaches 7.5 N/cm on PP within 15 min",
      },
      {
        label: "Static Shear",
        value: "RT 9,258 min / 70°C 10,000+ min",
      },
      {
        label: "Compliance & Environment",
        value: "UL 969 · RoHS · REACH · FDA 175.105",
        sub: "Tolerates light machining oils & 100 h water immersion",
      },
    ],
    highlightsHeading:
      "Why Ultra-Thin PP/PE Parts & FPC Overlays Choose 3M 9471LE",
    highlights: [
      {
        title: "58 μm Minimal Stack-Up with Fast 15-Minute Handling Strength",
        body: "Delivers 7.5 N/cm peel on PP in just 15 minutes without adding noticeable thickness—ideal for slim graphic overlays, membrane switches, and 0.15–0.5 mm smooth IXPE.",
      },
      {
        title: "Primerless Bonding to LSE Plastics & Lightly Oiled Metals",
        body: "Scores 10/10 on low-surface-energy materials and tolerates trace stamping or plating oils, eliminating messy chemical primer steps.",
      },
      {
        title: "10,000+ Min 70°C Holding Power + UL 969 Certification",
        body: "Strong humidity resistance (9/10) and 100-hour water immersion stability support consumer electronics, EV battery packs, and export rating labels.",
      },
    ],
    pitfallsHeading: "3M 9471LE Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "Textured Surfaces",
        question:
          "Why does 9471LE fail on mold-textured PP housings?",
        answer:
          "0.058 mm of adhesive cannot fill grain valleys, drastically cutting real contact area. Upgrade to 5 mil 3M 9472LE or PET-carrier 3M 9495LE for textured PP or matte powder coat.",
        keyPoint: "Textured / matte LSE surfaces → Upgrade to 3M 9472LE (5 mil)",
        relatedProductId: "3m-9472le",
        relatedProductLabel: "View 3M 9472LE",
      },
      {
        tag: "SKU Confusion",
        question: "Can 3M 9471 substitute for 3M 9471LE?",
        answer:
          "No. 9471 uses 300 adhesive, whereas 9471LE uses 300LSE low-surface-energy acrylic. Their liner prints and PP/PE peel performance differ significantly—always specify 9471LE in full.",
        keyPoint: "Always verify '9471LE' and green '3M 300LSE' liner print",
      },
    ],
    dieCutForms: [
      "Ultra-thin nameplate / FPC backing",
      "Smooth IXPE ultra-thin lamination",
      "Small-part precision kiss-cut weeding",
    ],
  },

  // -------------------------------------------------------------------------
  // #08 3M 9495LE
  // -------------------------------------------------------------------------
  "3m-9495le": {
    officialName: "3M™ Double Coated Tape 9495LE",
    title: "3M 9495LE PET-Carrier 300LSE Double-Sided Tape",
    lead: "The most versatile high-strength tape in die-cutting: 0.17 mm asymmetric 300LSE acrylic on a 0.5 mil PET carrier combining anti-stretch stability, 7,100 V dielectric breakdown, and halogen-free compliance for PP/PE, powder coat, NdFeB magnets, and foam lamination.",
    badges: [
      "170 μm PET + 300LSE",
      "PP 72h 13.7 N/cm",
      "7,100 V Breakdown",
      "UL 969 / Halogen-Free",
    ],
    quickSpecs: [
      {
        label: "Total Thickness (excl. liner)",
        value: "0.17 mm (170 μm / 6.7 mil)",
        sub: "0.5 mil PET + asymmetric 2.8 / 3.4 mil adhesive",
      },
      {
        label: "Release Liner",
        value: "Tan 58# PCK paper (0.11 mm)",
        sub: "Printed green '3M 300LSE'",
      },
      {
        label: "Short / Long-Term Temp",
        value: "149°C Short-Term / 93°C Long-Term",
        sub: "Min service -40°C; min apply ≥10°C",
      },
      {
        label: "180° Peel (72h)",
        value: "PC 14.2 / PP 13.7 / ABS 12.0 N/cm",
        sub: "Glass 10.4 / SUS 9.9 N/cm",
      },
      {
        label: "Shear & Dielectric",
        value: "23°C & 70°C >10,000 min · Breakdown 7,100 V",
      },
      {
        label: "Compliance & Certifications",
        value:
          "UL Recognized / UL 969 · RoHS · Halogen-Free IEC 61249-2-21",
      },
    ],
    highlightsHeading:
      "Why Foam Lamination, NdFeB Magnets & LSE Housings Default to 3M 9495LE",
    highlights: [
      {
        title: "Asymmetric 2.8 / 3.4 mil Coating + Anti-Stretch PET Core",
        body: "Bond the thicker 3.4 mil liner side to foams or rough surfaces and the 2.8 mil side to smooth housings; the PET film prevents foam stretch-back and open-cell adhesive bleed.",
      },
      {
        title: "Go-To Adhesive for Plated NdFeB Magnets with Clean Weeding",
        body: "300LSE cuts through residual plating oils on nickel-plated magnets, while the PET carrier lets tiny discs and squares weed cleanly at high speed without blocking in stacks.",
      },
      {
        title: "7,100 V Dielectric Breakdown + Halogen-Free for EV & Outdoor Use",
        body: "Combines electrical isolation with proven 65°C/90%RH cyclic stability for battery pack fishpaper, automotive PP trim, and powder-coated industrial cabinets.",
      },
    ],
    pitfallsHeading: "3M 9495LE Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "9495LE vs. 9495MP",
        question:
          "9495LE and 9495MP differ by only two letters—are they interchangeable?",
        answer:
          "Never mix them up. 9495LE uses 300LSE low-surface-energy adhesive (PP/PE/powder coat/foams, 93°C long-term); 9495MP uses 200MP high-surface-energy adhesive (metals/glass, 121°C long-term, not recommended for PP/PE).",
        keyPoint:
          "PP/PE/foams → 9495LE; Metals & 121°C long-term → 9495MP",
        relatedProductId: "3m-9495mp",
        relatedProductLabel: "Compare 3M 9495MP",
      },
      {
        tag: "EPDM Aging Test",
        question:
          "Does EPDM foam require validation when laminated with 9495LE?",
        answer:
          "Yes. While 3M's 300LSE guide lists EPDM compatibility, process-oil levels vary widely by compound. Low-oil or peroxide-cured EPDM bonds well, but oil-rich grades require 70–85°C heat-aging trials or comparison with tesa 4965.",
        keyPoint:
          "Run 70–85°C aging tests on EPDM or compare with tesa 4965",
        relatedProductId: "tesa-4965",
        relatedProductLabel: "Compare tesa 4965",
      },
    ],
    dieCutForms: [
      "NdFeB magnet disc & square backings",
      "Anti-stretch foam & insulator lamination",
      "Kiss-cut weeded rolls & sheets",
      "Double-liner transfer converting",
    ],
  },

  // -------------------------------------------------------------------------
  // #09 3M 9495MP
  // -------------------------------------------------------------------------
  "3m-9495mp": {
    officialName:
      "3M™ Double Coated Tape 9495MP (Black 9495B / PET Liner 9495MPF)",
    title: "3M 9495MP PET-Carrier 200MP Double-Sided Tape",
    lead: "0.14 mm dimensionally stable 200MP film tape delivering 121°C continuous temperature resistance, 7,800 V breakdown voltage (highest among our 9 3M thin tapes), and top-tier UV/humidity resistance for metals, display lenses, and high-voltage insulation.",
    badges: [
      "140 μm PET + 200MP",
      "7,800 V Breakdown (Highest)",
      "121°C Long / 149°C Short",
      "UL / Halogen-Free",
    ],
    quickSpecs: [
      {
        label: "Total Thickness (excl. liner)",
        value: "0.14 mm (5.7 mil / 140–145 μm)",
        sub: "0.5 mil PET + asymmetric 2.9 / 2.3 mil adhesive",
      },
      {
        label: "Release Liner",
        value: "Tan 58# PCK moisture-resistant paper (0.10–0.11 mm)",
        sub: "Printed green '3M 200MP'",
      },
      {
        label: "Short / Long-Term Temp",
        value: "149°C Short-Term / 121°C Long-Term",
        sub: "Min -40°C; 28°C higher continuous rating than 9495LE",
      },
      {
        label: "Peel & Static Shear",
        value: "180° SUS 72h 10.9 N/cm",
        sub: "22°C & 70°C static shear >10,000 min",
      },
      {
        label: "Electrical Insulation",
        value: "Breakdown 7,800 V · Dielectric 1,373 V/mil",
        sub: "Highest voltage rating among all 9 3M thin tapes",
      },
      {
        label: "Compliance & Weathering",
        value:
          "UL Recognized · RoHS · Halogen-Free · UV & Humidity 10/10",
      },
    ],
    highlightsHeading:
      "Why High-Voltage Insulation, Display Bezels & Metal Structures Choose 3M 9495MP",
    highlights: [
      {
        title: "7,800 V Dielectric Breakdown + 121°C Continuous Thermal Rating",
        body: "The PET carrier paired with pure 200MP acrylic delivers our highest dielectric protection for switching power supplies, inverters, and large fishpaper/Mylar barriers.",
      },
      {
        title: "Cleaner Large-Area Weeding & Less Ooze Than Unsupported 468MP",
        body: "The 0.5 mil PET core locks outline tolerances on large window gaskets and eliminates edge blocking during stacked shipment.",
      },
      {
        title: "10/10 UV & Humidity Ratings for Long-Term Outdoor Reliability",
        body: "90° SUS peel climbs to 9.9 N/cm at 70°C—bonding stronger under heat without yellowing or delaminating outdoors.",
      },
    ],
    pitfallsHeading: "3M 9495MP Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "Short-Term Temp Cap",
        question:
          "Can 9495MP withstand short-term 180–200°C bake cycles?",
        answer:
          "Limited by its 0.5 mil PET carrier, 9495MP caps at 149°C short-term (unlike unsupported 200MP at 204°C). For 180–204°C short-term spikes, use unsupported 3M 467MP or 468MP.",
        keyPoint: "Short-term spikes >149°C → Use unsupported 3M 467MP / 468MP",
        relatedProductId: "3m-468mp",
        relatedProductLabel: "View 3M 468MP",
      },
      {
        tag: "PP/PE Misapplication",
        question: "Can 9495MP bond PP enclosures or foams?",
        answer:
          "No. 9495MP rates 1/10 on LSE plastics and 2/10 on foams. Switch to the matching PET-carrier 300LSE tape, 3M 9495LE.",
        keyPoint: "PP/PE/foams → Must switch to 3M 9495LE",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "View 3M 9495LE",
      },
    ],
    dieCutForms: [
      "Large-area display bezel frame gaskets",
      "LED lens & bracket precision die-cuts",
      "High-voltage fishpaper/Mylar lamination",
    ],
  },

  // -------------------------------------------------------------------------
  // #10 3M 9472LE
  // -------------------------------------------------------------------------
  "3m-9472le": {
    officialName:
      "3M™ Adhesive Transfer Tape 9472LE (Distinct from non-LE 300-adhesive 9472)",
    title: "3M 9472LE Heavy-Duty Unsupported 300LSE Transfer Tape (5 mil)",
    lead: "0.132 mm (5 mil) thick pure 300LSE transfer adhesive achieving 14.9 N/cm 72h peel on PP and 15.3 N/cm on stainless steel—engineered for textured PP/PE, rough powder coat, lightly oiled machined metals, and cushioned NdFeB magnet mounting.",
    badges: [
      "5 mil Thick 300LSE",
      "PP 72h 14.9 N/cm",
      "Automotive GMW14892 Tested",
      "UL 969 / Halogen-Free",
    ],
    quickSpecs: [
      {
        label: "Total Thickness (excl. liner)",
        value: "0.132 mm (5.2 mil / nominal 5 mil)",
        sub: "Thick unsupported pure 300LSE transfer adhesive",
      },
      {
        label: "Release Liner",
        value: "Tan 58# PCK paper (0.107 mm)",
        sub: "Printed green '3M 300LSE' (shared with 9471LE/9495LE)",
      },
      {
        label: "Short / Long-Term Temp",
        value: "149°C Short-Term / 93°C Long-Term",
        sub: "Min service -40°C; min apply ≥10°C",
      },
      {
        label: "90° Peel (72h)",
        value: "PP 14.9 / SUS 15.3 / ABS 14.0 N/cm",
        sub: "Nearly double the peel strength of 2 mil 9471LE",
      },
      {
        label: "Automotive GMW14892",
        value: "180° PP 15.11 N/cm · Lap Shear 340 kPa",
        sub: "Retains 14.17 N/cm on PP after 144 h humidity-fog aging",
      },
      {
        label: "Compliance & Certifications",
        value:
          "UL 969 (MH26206) · Halogen-Free IEC 61249-2-21 · FDA 175.105 · IMDS",
      },
    ],
    highlightsHeading:
      "Why Textured PP, Powder-Coated Enclosures & NdFeB Magnets Choose 3M 9472LE",
    highlights: [
      {
        title: "5 mil Heavy Coat Boosts PP Peel to 14.9 N/cm",
        body: "132 μm of pure 300LSE flows like a viscoelastic cushion into mold-textured PP, coarse powder coats, and micro-irregularities—nearly doubling 2 mil 9471LE peel.",
      },
      {
        title: "Impact-Cushioning Magnet Backing Resistant to Plating Oils",
        body: "Plated NdFeB magnets carry trace surface oils and experience sharp snap-impact forces; the 5 mil adhesive absorbs shock while locking onto metal or plastic substrates.",
      },
      {
        title: "GMW14892 Automotive Fog-Aging Validated + IMDS Ready",
        body: "Retains 14.17 N/cm 180° PP peel after 144 hours of humidity-fog aging, backed by UL 969, IEC halogen-free compliance, and automotive IMDS 1546909.",
      },
    ],
    pitfallsHeading: "3M 9472LE Selection Pitfalls & Alternatives",
    pitfalls: [
      {
        tag: "9472LE vs. 9495LE",
        question:
          "When should I pick unsupported 9472LE vs. PET-carrier 9495LE?",
        answer:
          "Pick 9472LE for maximum conformability into deep textures or magnet snap-cushioning. Pick PET-carrier 3M 9495LE for long soft foam strips that stretch, open-cell PU sponges, or large-area high-speed weeding where edge ooze must be prevented.",
        keyPoint:
          "Deep texture / cushioning → 9472LE; Anti-stretch / open-cell foam / large weeding → 9495LE",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "Compare 3M 9495LE",
      },
      {
        tag: "Edge-Ooze Control",
        question:
          "How do you prevent 5 mil unsupported die-cuts from sticking together in transit?",
        answer:
          "Like 468MP, 9472LE is a soft 5 mil transfer film. We use controlled blade pressure, cool tooling, and flat release-interleaved sheet packaging to prevent edge ooze.",
        keyPoint:
          "Controlled die pressure + release-interleaved flat packing; avoid warm heavy stacking",
      },
    ],
    dieCutForms: [
      "Textured housing transfer patches",
      "NdFeB magnet cushioned discs & squares",
      "Rough-surface nameplate transfer die-cuts",
      "Single-sheet release-interleaved packing",
    ],
  },
};
