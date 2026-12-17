import type { ProductCatalogLocale } from "@/content/products/locales/zh/catalog";

export const CATALOG_LOCALE_EN: ProductCatalogLocale = {
  brands: {
    "3M": "3M",
    tesa: "tesa",
    DIC: "DIC",
    crown: "Crown",
    "die-cut": "Die-Cut Materials",
  },
  groups: {
    "tissue-nonwoven-tapes": {
      name: "Tissue / Non-Woven Tapes",
      shortName: "Tissue / Non-Woven",
      description:
        "8 OEM models from 3M, tesa, DIC & Crown — ideal for foam lamination, nameplates, and general die-cutting.",
    },
    "transfer-tapes": {
      name: "Adhesive Transfer Tapes",
      shortName: "Transfer Tapes",
      description:
        "3M 200MP (467MP/468MP) and 300LSE (9471LE/9472LE) carrierless transfer tapes for metal nameplates, membrane switches, and LSE plastics.",
    },
    "film-tapes": {
      name: "PET Film Tapes",
      shortName: "PET Film",
      description:
        "PET film double-sided tapes with high tensile strength and dimensional stability — 3M 9495LE/9495MP and tesa 4965/4972.",
    },
    "foam-tapes": {
      name: "Foam Double-Sided Tapes",
      shortName: "Foam Tapes",
      description:
        "Closed-cell PE foam (tesa 4952, 3M 1600T) and high-temperature open-cell PU foam (3M 4026) for gap filling, mirrors, and trims.",
    },
    "vhb-tapes": {
      name: "3M VHB Structural Tapes",
      shortName: "VHB Tapes",
      description:
        "4 3M VHB color series spanning 0.4–1.6 mm thicknesses: Clear (4905/4910), White (4920/4930/4950), Gray (4926–4956), and Black (5915–5962).",
    },
    "nano-gel-tapes": {
      name: "Removable Nano Gel Tape",
      shortName: "Nano Gel",
      description:
        "0.5–3.0 mm clear washable acrylic & PU gel tapes for residue-free indoor removable mounting.",
    },
    "functional-tapes": {
      name: "Thermal, High-Temp & Films",
      shortName: "Thermal & Masking",
      description:
        "Fiberglass thermal conductive tape, 200°C PET amber/green masking (incl. 3M 8992), 3-temp masking tape, and PET protective films.",
    },
    "die-cut-materials": {
      name: "Foams, Silicone & Felt Parts",
      shortName: "Die-Cut Parts",
      description:
        "EVA, PE, PU, EPDM foams, silicone pads, Fish Paper, Mylar PET films, and oil-absorbing felts — supplied bare or with backing tapes.",
    },
  },
  products: {
    "3m-9448a": {
      name: "3M 9448A",
      keySpec: "0.15 mm · White Tissue · 150°C/70°C",
      shortDesc: "General-purpose acrylic tissue tape for high-volume nameplate & EVA/PU foam lamination.",
    },
    "3m-9080a": {
      name: "3M 9080A",
      keySpec: "0.15 mm · High-Tack Tissue · 70°C Shear",
      shortDesc: "High-tack tissue double-sided tape with 10,000+ min 70°C shear resistance for warm housings & foams.",
    },
    "3m-55236": {
      name: "3M 55236",
      keySpec: "0.12 mm · Thin Tissue · 150°C/70°C",
      shortDesc: "120 μm high-peel tissue tape balancing compact thickness with strong foam & PP plastic adhesion.",
    },
    "3m-467mp": {
      name: "3M 467MP",
      keySpec: "0.06 mm (2 mil) · 200MP · 204°C/149°C",
      shortDesc: "Industry-standard 2 mil 200MP acrylic transfer tape for metal nameplates & membrane switches.",
    },
    "3m-468mp": {
      name: "3M 468MP",
      keySpec: "0.13 mm (5 mil) · 200MP · 204°C/149°C",
      shortDesc: "5 mil thick 200MP transfer tape for textured metals, matte finishes & high-voltage insulation.",
    },
    "3m-9471le": {
      name: "3M 9471LE",
      keySpec: "0.058 mm (2 mil) · 300LSE · 149°C/93°C",
      shortDesc: "2 mil 300LSE carrierless transfer tape engineered for smooth PP/PE LSE plastics & lightly oiled metals.",
    },
    "3m-9495le": {
      name: "3M 9495LE",
      keySpec: "0.17 mm · 300LSE + PET Carrier · UL 969",
      shortDesc: "Flagship 300LSE PET-carrier tape for PP/PE/EPDM bonding & clean precision die-cutting.",
    },
    "3m-9495mp": {
      name: "3M 9495MP",
      keySpec: "0.14 mm · 200MP + PET · 7.8 kV / 121°C",
      shortDesc: "PET-reinforced 200MP double-coated tape delivering 7.8 kV breakdown voltage & clean die-cut stability.",
    },
    "3m-9472le": {
      name: "3M 9472LE",
      keySpec: "0.132 mm (5 mil) · 300LSE · 149°C/93°C",
      shortDesc: "5 mil thick 300LSE transfer tape for textured PP/PE housings, powder coats & magnet mounting.",
    },
    "tesa-4952": {
      name: "tesa 4952",
      keySpec: "1.15 mm · Closed-Cell PE Foam · 80°C",
      shortDesc: "LGA mirror-mounting certified closed-cell PE foam tape with outdoor UV & moisture durability.",
    },
    "tesa-4965": {
      name: "tesa 4965",
      keySpec: "0.205 mm · Red MOPP Liner PET · 200°C/100°C",
      shortDesc: "Iconic red-liner PET double-sided tape with UL 969, VDA 278 low VOC, EN 45545 & EPDM bonding.",
    },
    "tesa-4972": {
      name: "tesa 4972",
      keySpec: "0.048 mm · Ultra-Thin PET · 200°C/100°C",
      shortDesc: "48 μm ultra-thin transparent PET film tape with UL 969 (MH18055) for LCD reflection foils, badges & precision die-cuts.",
    },
    "tesa-8853": {
      name: "tesa 8853",
      keySpec: "0.05 mm · Ultra-Thin Non-Woven · 260°C Reflow",
      shortDesc: "50 μm non-woven tape engineered for lead-free FPC reflow soldering up to 260°C peak.",
    },
    "tesa-8854": {
      name: "tesa 8854",
      keySpec: "0.10 mm · High-Temp Non-Woven · 260°C Reflow",
      shortDesc: "100 μm non-woven tape for FPC reinforcement, electronic foams & felt mounting through 260°C reflow.",
    },
    "dic-8800ch": {
      name: "DIC 8800CH",
      keySpec: "0.145 mm · Reworkable Non-Woven · UL 969",
      shortDesc: "Isotropic high-strength non-woven tape offering clean one-piece removal after 60°C humid aging.",
    },
    "crown-ds511": {
      name: "Crown DS511",
      keySpec: "0.12 mm · 80°C Thin Tissue · Cost-Effective",
      shortDesc: "120 μm thin double-sided tissue tape for membrane switches, nameplates, Mylar & thin EVA/PU foam lamination.",
    },
    "crown-ds613": {
      name: "Crown DS613",
      keySpec: "0.16 mm · 120°C Tissue · LSE Capable",
      shortDesc: "120°C high-temp tissue tape formulated for LSE substrates & demanding volume die-cutting.",
    },
    "eva-foam": {
      name: "EVA Foam",
      keySpec: "0.5–10 mm · 38°–70° Shore C · FR / ESD Opt.",
      shortDesc: "Closed-cell EVA shock-absorbing & anti-slip die-cut pads — bare or with backing tapes.",
    },
    "pe-foam": {
      name: "PE Foam (IXPE/XPE)",
      keySpec: "0.15–10 mm · IXPE/XPE · Waterproof",
      shortDesc: "Fine closed-cell IXPE/XPE waterproof sealing & thermal insulation gaskets (low surface energy).",
    },
    "pu-foam": {
      name: "PU Foam",
      keySpec: "1–10 mm · Open-Cell · 10–80 PPI (Non-PORON)",
      shortDesc: "Breathable open-cell polyurethane acoustic, dust-filter & soft cushioning pads (non-PORON).",
    },
    "epdm-foam": {
      name: "EPDM Foam",
      keySpec: "1–10 mm · -40~120°C · Ozone / UV Resistant",
      shortDesc: "Outdoor automotive & cabinet weather-sealing EPDM rubber foam gaskets (low surface energy).",
    },
    "silicone-pad": {
      name: "Silicone Rubber Pad",
      keySpec: "0.3–10 mm · -60~200°C · Primer-Req. Backing",
      shortDesc: "High-temp UL 94 V-0 silicone cushions — supplied bare, silicone-primer backed, or Silicone AB.",
    },
    "fish-paper": {
      name: "Fish Paper Insulation",
      keySpec: "0.13–0.50 mm · UL 94 V-0 Opt. · 105°C Class A",
      shortDesc: "Vulcanized fiber electrical insulation sheets & 18650/21700 battery spacers — bare or tape-backed.",
    },
    "mylar-pet-film": {
      name: "Mylar PET Film",
      keySpec: "0.05–0.35 mm · 130°C Class B · VTM-0 Opt.",
      shortDesc: "High-dielectric BOPET insulation films (clear/milky/matte black) for power supplies & 3D folded shields.",
    },
    "3m-1600t": {
      name: "3M 1600T",
      keySpec: "1.1 / 0.8 mm · Closed-Cell PE · 82°C/70°C",
      shortDesc: "High-volume white/gray closed-cell PE foam tape for hooks, trims, signs & general mounting.",
    },
    "3m-4026": {
      name: "3M 4026",
      keySpec: "1.6 mm · Open-Cell PU · 193°C/104°C",
      shortDesc: "High-temperature, high-shear indoor urethane foam tape with 3M 100 adhesive (750 g @ 93°C).",
    },
    "3m-vhb-clear": {
      name: "3M VHB Clear",
      keySpec: "0.5–1.0 mm · 4905 / 4910 Solid Clear · 149°C/93°C",
      shortDesc: "0.5 & 1.0 mm optically clear solid acrylic VHB (4905 / 4910) for invisible glass, PMMA acrylic & PC assembly (UL 746C).",
    },
    "3m-vhb-white": {
      name: "3M VHB White",
      keySpec: "0.4–1.1 mm · 4920 / 4930 / 4950 Firm White",
      shortDesc: "0.4 / 0.6 / 1.1 mm firm white VHB foam (4920 / 4930 / 4950) with up to 44 N/cm peel, 1,100 kPa tensile & NASA low outgassing.",
    },
    "3m-vhb-gray": {
      name: "3M VHB Gray",
      keySpec: "0.4–1.6 mm · 4926–4956 Plasticizer-Resistant",
      shortDesc: "0.4–1.6 mm conformable gray VHB (4926 / 4936 / 4941 / 4956) engineered against soft-PVC plasticizer migration with UL 746C & EN 45545.",
    },
    "3m-vhb-black": {
      name: "3M VHB Black",
      keySpec: "0.4–1.6 mm · 5915–5962 Powder-Coat Black",
      shortDesc: "0.4–1.6 mm very conformable black modified-acrylic VHB (5915 / 5925 / 5952 / 5962) for powder-coated metals & M/LSE plastics.",
    },
    "nano-gel-tape": {
      name: "Clear Nano Gel Tape",
      keySpec: "0.5–3.0 mm · Clear Washable · Removable",
      shortDesc: "High-clarity washable acrylic/PU gel pads for residue-free removable indoor mounting.",
    },
    "thermal-tape": {
      name: "Thermal Double-Sided Tape",
      keySpec: "0.15–0.50 mm · 0.8–1.5 W/m·K · UL 94 V-0 Opt.",
      shortDesc: "Fiberglass-reinforced ceramic thermal double-sided tape for LED bars, heatsinks & M.2 SSDs.",
    },
    "pet-amber-high-temp-tape": {
      name: "Amber PET High-Temp Tape",
      keySpec: "0.05–0.08 mm · Silicone PSA · 200°C",
      shortDesc: "Amber BOPET silicone masking tape for ≤200°C baking, battery cells & coils (not 260°C PI).",
    },
    "pet-green-high-temp-tape": {
      name: "Green PET High-Temp Tape",
      keySpec: "0.06–0.10 mm · Green PET Silicone · 200–220°C",
      shortDesc: "High-contrast green PET silicone tape for powder coating, anodizing & PCB plating masking.",
    },
    "3m-8992": {
      name: "3M 8992",
      keySpec: "0.082 mm · Dark Green PET · -50~204°C",
      shortDesc: "3M aerospace-grade high-tensile (99.8 N/cm) silicone masking tape (8992L lined for die-cutting).",
    },
    "masking-tape": {
      name: "Die-Cut Masking Tape",
      keySpec: "0.13–0.16 mm · 80°C / 120°C / 180°C · Silicone-Free",
      shortDesc: "3-temperature crepe-paper spray-painting masking dots & shapes — zero silicone fish-eye risk.",
    },
    "pet-protective-film": {
      name: "PET Protective Film",
      keySpec: "0.05–0.125 mm · 1–150 g · Dual-ESD Opt.",
      shortDesc: "Cleanroom die-cut 1/2/3-layer PET protective films (silicone/acrylic/PU) with pull tabs.",
    },
    "oil-absorbing-felt": {
      name: "Oil-Absorbing Felt",
      keySpec: "1–5 mm · Melt-Blown PP / Needle-Punched PET",
      shortDesc: "Custom die-cut hydrophobic PP oil pads (12–20×) & 150°C lint-free PET motor oil-retaining rings.",
    },
  },
};
