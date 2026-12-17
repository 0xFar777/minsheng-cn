import type { ProductCategoryEditorial, ProductGroupId } from "@/types/product";

export const CATEGORY_EDITORIAL_EN: Record<
  ProductGroupId,
  ProductCategoryEditorial
> = {
  "die-cut-materials": {
    seoTitle: "Custom EVA, PE, PU, EPDM & Silicone Die-Cut Parts | Minsheng",
    seoDescription:
      "Custom die-cut EVA, PE, PU & EPDM foams, silicone rubber feet, fish paper, Mylar & oil felt, bare or adhesive-backed. Free 3–5 day samples.",
    eyebrow: "CUSTOM DIE-CUT SUBSTRATES",
    headline: "Die-Cut Foams, Silicone Pads, Fish Paper & Felt Parts",
    intro:
      "Supplied bare or laminated with 3M, tesa, DIC, or Crown adhesive tapes in-house. Delivered as kiss-cut rolls, easy-peel sheets, or precision through-cut gaskets.",
    highlights: [
      "4 foam chemistries: EVA (cushioning), PE/IXPE (closed-cell moisture seal), PU (open-cell compression), EPDM (outdoor UV/ozone weather seal)",
      "Electrical insulation substrates: green Fish Paper & Mylar PET film punched to battery pack and power-supply profiles",
      "Anti-slip silicone rubber feet treated with silicone primer prior to acrylic PSA lamination for reliable peel strength",
    ],
    faqs: [
      {
        question: "Can foam and silicone parts be supplied with single- or double-sided adhesive?",
        answer:
          "Yes. We laminate 3M, tesa, DIC, or Crown tapes in-house via multi-shaft lamination before die-cutting. Silicone rubber requires pre-treatment with primer before acrylic PSA lamination, whereas EVA, PE, PU, EPDM, and Fish Paper bond directly with matching tissue, PET, or transfer tapes.",
      },
      {
        question: "What drawing formats and tolerances apply to custom foam and insulation die-cutting?",
        answer:
          "Send DXF, DWG, AI, Step, or dimensioned PDF drawings. Steel-rule and rotary/flatbed die-cutting typically holds ±0.15 mm on films/papers and ±0.25–0.3 mm on compressible foams depending on thickness.",
      },
      {
        question: "How fast can I get free die-cut samples before bulk ordering?",
        answer:
          "Standard prototyping takes 3–5 business days with free sample pieces (you only cover or share express shipping if needed), and bulk production typically ships within 7 days after approval.",
      },
    ],
  },
  "tissue-nonwoven-tapes": {
    seoTitle: "3M 9448A, tesa 8853, DIC & Crown Tissue Tapes | Minsheng",
    seoDescription:
      "Die-cut 3M 9448A, 9080A, 55236, tesa 8853/8854, DIC 8800CH & Crown DS511/DS613 tissue & non-woven tapes in slit rolls or kiss-cut parts. Free samples.",
    eyebrow: "TISSUE & NON-WOVEN TAPES",
    headline: "Tissue & Non-Woven Double-Sided Tapes for Lamination & FPC",
    intro:
      "8 OEM tissue and non-woven models from 0.05 mm to 0.16 mm thickness. Engineered for foam lamination, nameplate mounting, and high-temperature FPC lead-free reflow.",
    highlights: [
      "Foam lamination workhorses: 3M 9448A (150°C short-term), 3M 9080A (high tack + 70°C shear), and thinner 3M 55236 (0.12 mm)",
      "260°C FPC reflow models: tesa 8853 (50 μm) and tesa 8854 (75 μm) non-woven tapes built for SMT carrier & flex-circuit positioning",
      "Value-engineered industrial alternatives: DIC 8800CH, Crown DS511 (single-liner), and Crown DS613 (0.13 mm) for high-volume assembly",
    ],
    faqs: [
      {
        question: "When should I choose 3M 9448A vs 3M 9080A for EVA/PE foam backing?",
        answer:
          "Choose 3M 9448A for general ambient lamination and clean die-cut converting on EVA/PU foams and housings. Step up to 3M 9080A when higher initial tack or continuous 70°C shear resistance is required on warm housings or slightly rougher foams.",
      },
      {
        question: "Which tissue tape handles 260°C PCB/FPC lead-free reflow soldering?",
        answer:
          "tesa 8853 (0.05 mm) and tesa 8854 (0.075 mm) use heat-resistant non-woven carriers and acrylic systems engineered specifically for high-temperature FPC positioning and reflow resistance without excessive outgassing.",
      },
      {
        question: "Do you slit jumbo tissue tape rolls to custom widths?",
        answer:
          "Yes. In addition to kiss-cut sheets and roll labels, we precision-slit jumbo rolls from 3 mm width up to full master widths with clean, lint-free edges.",
      },
    ],
  },
  "transfer-tapes": {
    seoTitle: "3M 467MP, 468MP, 9471LE & 9472LE Transfer Tapes | Minsheng",
    seoDescription:
      "Custom die-cut 3M 200MP (467MP/468MP) and 300LSE (9471LE/9472LE) carrierless transfer tapes in 2 mil & 5 mil rolls or sheets. Free samples.",
    eyebrow: "CARRIERLESS TRANSFER TAPES",
    headline: "3M 200MP & 300LSE Adhesive Transfer Tapes",
    intro:
      "Pure carrierless acrylic adhesive films in 2 mil (0.06 mm) and 5 mil (0.13 mm) calipers. Ideal for graphic overlays, metal nameplates, membrane switches, and PP/PE plastics.",
    highlights: [
      "3M 200MP family (467MP 2 mil / 468MP 5 mil): 204°C short-term, 149°C continuous resistance for stainless steel, aluminum & high-energy plastics",
      "3M 300LSE family (9471LE 2 mil / 9472LE 5 mil): high-tack acrylic engineered for low-surface-energy PP, PE, powder coatings & lightly oiled metals",
      "Choose 2 mil for smooth parts and minimal stack height; choose 5 mil to wet out textured plastics, anodized metals, and micro-gaps",
    ],
    faqs: [
      {
        question: "How do I pick between 3M 467MP/468MP (200MP) and 3M 9471LE/9472LE (300LSE)?",
        answer:
          "Use 200MP (467MP/468MP) for bare/painted metals, glass, ABS, and PC overlays requiring up to 204°C heat resistance and chemical stability. Use 300LSE (9471LE/9472LE) whenever bonding PP, PE, TPO, or matte textured plastics that acrylic 200MP cannot wet out effectively.",
      },
      {
        question: "Why use 5 mil (468MP / 9472LE) instead of 2 mil (467MP / 9471LE)?",
        answer:
          "2 mil (0.058–0.06 mm) keeps thin membrane switches flat and prevents adhesive ooze on small kiss-cut holes, while 5 mil (0.13 mm) increases gap-filling contact area on grained plastic housings or brushed metals.",
      },
      {
        question: "Can carrierless transfer tapes be supplied as kiss-cut sheets with pull tabs?",
        answer:
          "Yes. Because carrierless transfer film lacks an internal PET layer, we tune blade pressure, liner tension, and waste-matrix angle in-house to supply clean kiss-cut sheets or rolls with custom release pull tabs.",
      },
    ],
  },
  "film-tapes": {
    seoTitle: "3M 9495LE, 9495MP & tesa 4965/4972 PET Film Tapes | Minsheng",
    seoDescription:
      "Die-cut PET carrier double-sided tapes: 3M 9495LE (300LSE), 3M 9495MP (200MP), tesa 4965 (205 μm) & tesa 4972 (48 μm). Free 3–5 day samples.",
    eyebrow: "PET CARRIER DOUBLE-SIDED TAPES",
    headline: "Dimensionally Stable PET Film Double-Sided Tapes",
    intro:
      "Double-sided polyester carrier tapes spanning 48 μm ultra-thin assembly up to 205 μm heavy-duty mounting. Built for high tensile strength and clean automated die-cut dispensing.",
    highlights: [
      "tesa 4972 (48 μm) vs tesa 4965 (205 μm): tackified acrylic with red MOPP liner across ultra-thin phone gaps or heavy structural fixtures",
      "3M 9495LE (0.17 mm, 300LSE): asymmetric adhesive/liner structure for reliable bonding to PP/PE/powder-coated enclosures and batteries",
      "3M 9495MP (0.145 mm, 200MP): transparent PET carrier combining 204°C temperature spikes with clean non-stretching die-cutting",
    ],
    faqs: [
      {
        question: "What advantage does a PET film carrier have over transfer or tissue tape during assembly?",
        answer:
          "A polyester (PET) core resists stretching during high-speed roll dispensing, keeps tiny narrow-bezel frames rigid without edge distortion, and allows cleaner peel-off rework than carrierless transfer film.",
      },
      {
        question: "Should I pick 3M 9495LE or tesa 4965 for plastic enclosures?",
        answer:
          "If the enclosure is PP, PE, or textured LSE plastic, 3M 9495LE (300LSE) delivers higher initial wet-out. For high-surface-energy ABS/PC/metal parts needing 200°C short-term stability and smooth MOPP liner stripping, tesa 4965 is the benchmark.",
      },
      {
        question: "Do you convert tesa 4965 and 3M 9495LE with extended finger-lift tabs?",
        answer:
          "Yes. We supply custom-punched frames, circles, and strips with extended MOPP or polycoated kraft release tabs to speed up manual or fixture-assisted assembly.",
      },
    ],
  },
  "foam-tapes": {
    seoTitle: "tesa 4952, 3M 1600T PE & 3M 4026 PU Foam Tapes | Minsheng",
    seoDescription:
      "Die-cut closed-cell PE foam (tesa 4952, 3M 1600T) and high-temp open-cell PU foam (3M 4026) double-sided tapes in rolls or gaskets. Free samples.",
    eyebrow: "FOAM DOUBLE-SIDED TAPES",
    headline: "PE & PU Foam Double-Sided Mounting Tapes",
    intro:
      "Factory-coated double-sided foam tapes combining conformable closed-cell PE or high-temperature open-cell PU cores with durable acrylic PSA for gap filling and damping.",
    highlights: [
      "tesa 4952 (1.1 mm white closed-cell PE): trusted for mirror mounting, furniture profiles, cable channels, and smooth indoor trims",
      "3M 1600T (0.8 / 1.0 / 1.5 mm black/white PE): general-purpose closed-cell mounting foam balancing vibration cushioning and gap filling",
      "3M 4026 (1.6 mm high-density open-cell PU): natural green-plaid liner tape rated up to 193°C short-term / 104°C continuous shear strength",
    ],
    faqs: [
      {
        question: "When is open-cell PU foam (3M 4026) better than closed-cell PE foam (1600T / tesa 4952)?",
        answer:
          "3M 4026 handles significantly higher temperatures (193°C short-term / 104°C long-term) and higher static shear loads for indoor industrial housings, while 3M 1600T and tesa 4952 use closed-cell PE cores suited for moisture-resistant cushioning and lower-cost gap filling.",
      },
      {
        question: "Can finished foam double-sided tapes be die-cut into ring gaskets or irregular strips?",
        answer:
          "Yes. We precision-slit custom roll widths and die-cut square pads, O-rings, or frame gaskets on easy-peel liners with crisp compression edges.",
      },
      {
        question: "How much compression allowance is needed when specifying 0.8–1.6 mm foam tape?",
        answer:
          "Foam tapes maintain full bond contact best when mated surfaces fall within ±15–25% thickness tolerance; oversized rigid gaps above 1.6 mm typically step up to multi-layer custom laminated foams or VHB.",
      },
    ],
  },
  "vhb-tapes": {
    seoTitle: "Die-Cut 3M VHB Tapes: Clear, White, Gray & Black | Minsheng",
    seoDescription:
      "Die-cut 3M VHB Clear (4905/4910), White (4920/4930/4950), Gray (4926-4956) & Black (5915-5962) structural acrylic foam tapes. Free samples.",
    eyebrow: "STRUCTURAL ACRYLIC FOAM TAPES",
    headline: "3M VHB Structural Double-Sided Tape Series",
    intro:
      "4 3M VHB color families spanning 0.4 mm to 1.6 mm calipers. Engineered to replace mechanical fasteners, rivets, and spot welds with viscoelastic stress-distributing seals.",
    highlights: [
      "VHB Clear (4905 / 4910): optically clear acrylic core for glass panels, backlit lenses, and transparent polycarbonate displays",
      "VHB White & Gray (4920/4930/4950 & 4926/4936/4941/4956): rigid high-strength metal/glass bonding and conformable painted metal sealing",
      "VHB Black 59xx (5915/5925/5952/5962): modified acrylic engineered to bond powder coatings and difficult LSE plastics without primer",
    ],
    faqs: [
      {
        question: "Which 3M VHB series bonds powder-coated panels or ABS/PC plastics cleanly?",
        answer:
          "The 3M VHB Black 59xx series (5915, 5925, 5952, 5962) is specifically formulated with modified acrylic adhesive to wet out medium-to-low surface energy paints, powder coats, and plastics cleanly.",
      },
      {
        question: "What clamping pressure and cure time does 3M VHB need on the production line?",
        answer:
          "Apply firm roll/press pressure (~100 kPa / 15 psi) to achieve immediate wet-out. VHB reaches roughly 50% strength in 20 minutes, 90% in 24 hours, and full structural bond after 72 hours at room temperature.",
      },
      {
        question: "Can VHB gaskets be die-cut with red PE film liner pull tabs?",
        answer:
          "Yes. Many VHB series carry tough red polyethylene film liners that are notoriously hard to pick by hand; we die-cut custom extended tabs or split backings for fast assembly.",
      },
    ],
  },
  "nano-gel-tapes": {
    seoTitle: "Clear Washable Nano Gel Double-Sided Tape Die-Cut | Minsheng",
    seoDescription:
      "Custom slit and die-cut 0.5–3.0 mm clear removable nano gel tapes for glass, tiles & smooth indoor fixtures without adhesive residue. Free samples.",
    eyebrow: "REMOVABLE GEL ADHESIVES",
    headline: "Clear Washable Removable Nano Gel Tapes",
    intro:
      "0.5 mm to 3.0 mm crystal-clear PU and acrylic gel tapes supplied in slit rolls or die-cut pads. Removes cleanly from glass, glazed tile, stainless steel, and finished wood.",
    highlights: [
      "Zero sticky residue removal on indoor non-porous surfaces (glass, ceramic, acrylic, stainless steel)",
      "Thick elastic gel core absorbs shock and conforms to micro-undulations under hooks, displays, and cable organizers",
      "Water-rinse washable adhesive surface restores grip once completely air-dried indoors",
    ],
    faqs: [
      {
        question: "Can nano gel tape replace structural acrylic VHB tape on outdoor or heavy overhead loads?",
        answer:
          "No. Nano gel tape is designed for removable, moderate-weight indoor mounting and display organization. Structural metal/glass joints or outdoor UV/heat loads require 3M VHB series instead.",
      },
      {
        question: "What shapes and thicknesses are stocked for die-cutting?",
        answer:
          "We stock 0.5 mm, 1.0 mm, 2.0 mm, and 3.0 mm calipers and supply custom slit rolls, round dots, strips, or rectangular pads with PET protective liners on both sides.",
      },
      {
        question: "Which wall or plastic surfaces are unsuitable for nano gel tape?",
        answer:
          "Avoid dusty lime walls, flaking paint, silicone rubber, and rough unpainted brickwork, where either particles coat the gel immediately or paint layers may peel upon removal.",
      },
    ],
  },
  "functional-tapes": {
    seoTitle: "Thermal, 200°C PET Masking & Protective Films | Minsheng",
    seoDescription:
      "Die-cut fiberglass thermal tapes, 200°C amber/green PET masking (incl. 3M 8992), 3-temp masking dots & PET protective films. Free samples.",
    eyebrow: "THERMAL, HIGH-TEMP & FILMS",
    headline: "Thermal Conductive, High-Temp Masking & Surface Protection Films",
    intro:
      "Six specialty converting lines covering LED/IC fiberglass thermal tapes, powder-coating & PCB masking dots (up to 200°C–220°C), and optical/surface protective films.",
    highlights: [
      "Fiberglass thermal double-sided tape: combines electrical isolation, thermal transfer between LED/ICs and heatsinks, and firm mechanical fixation",
      "High-temp silicone PET tapes: amber & green polyester films plus 3M 8992 cleanly stripped after 180°C–200°C+ powder-coat baking or wave soldering",
      "Die-cut paper masking & PET protective films: crisp paint-line shielding at 80°C–180°C and clean scratch-free transit shielding",
    ],
    faqs: [
      {
        question: "How do fiberglass thermal tapes compare to thermal silicone pads?",
        answer:
          "Thermal double-sided tape actively adheres aluminum LED bars or IC heatsinks directly without screws or clips while bridging micro-gaps; thicker soft silicone pads need mechanical clamping screws to stay compressed.",
      },
      {
        question: "What is the difference between amber/green PET high-temp tape and 3M 8992?",
        answer:
          "All use heat-resistant polyester backing with silicone adhesive for zero-residue stripping after high-temperature baking/powder coating, while 3M 8992 provides OEM-certified lot consistency for aerospace/electronics masking specs.",
      },
      {
        question: "Can masking dots and protective films be delivered on automated feeder rolls?",
        answer:
          "Yes. Masking circles, custom hole plugs, and lens/screen PET protective tabs can be supplied on 3-inch core rolls with pull tabs for rapid masking and peeling.",
      },
    ],
  },
};
