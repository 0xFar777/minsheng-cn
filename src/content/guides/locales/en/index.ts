import { GUIDES_BATCH2_EN } from "@/content/guides/locales/en/batch2";
import type { GuideDetail, GuideTopic } from "@/types/guide";

export type GuideLocaleBundle = {
  topicLabels: Record<GuideTopic, string>;
  guides: Record<string, GuideDetail>;
};

export const GUIDES_LOCALE_EN: GuideLocaleBundle = {
  topicLabels: {
    comparison: "Model Comparison",
    bonding: "Substrate & Bonding",
    converting: "Die-Cut Converting",
  },
  guides: {
    "3m-467mp-vs-468mp": {
      seoTitle: "3M 467MP vs 468MP: 2 mil vs 5 mil Guide | Minsheng",
      seoDescription:
        "Compare 3M 467MP (0.06 mm) and 468MP (0.13 mm) 200MP transfer tapes: surface texture, dielectric breakdown, die-cut edge ooze, and free test samples.",
      title: "3M 467MP vs 468MP: How to Choose Between 2 mil and 5 mil 200MP Tape",
      lead: "Both 3M 467MP and 3M 468MP use the exact same high-performance 200MP acrylic adhesive system (204°C short-term / 149°C long-term), but their 0.06 mm vs 0.13 mm thickness changes wet-out on textured metals, dielectric strength, and die-cutting behavior.",
      readingMinutes: 4,
      badges: [
        "200MP Acrylic",
        "0.06 mm vs 0.13 mm",
        "2,200 V vs 4,500 V",
        "HSE Metals & Plastics",
      ],
      verdictHeading: "30-Second Engineering Verdict",
      verdictItems: [
        {
          scenario: "Smooth metal nameplates & membrane switches",
          recommendation: "Choose 3M 467MP (2 mil / 0.06 mm)",
          reason:
            "Minimal stack-up height, faster clean weeding on fine switch spacers, and lower material cost on smooth stainless steel, anodized aluminum, PC, and PET overlays.",
          productId: "3m-467mp",
        },
        {
          scenario: "Brushed, sandblasted, die-cast metals or hi-pot insulation",
          recommendation: "Choose 3M 468MP (5 mil / 0.13 mm)",
          reason:
            "Over twice the adhesive mass fills surface grain valleys for 15.1 N/cm 180° SUS peel and doubles dielectric breakdown from 2,200 V to 4,500 V.",
          productId: "3m-468mp",
        },
        {
          scenario: "Large window bezels or 7,800 V PET-reinforced die-cuts",
          recommendation: "Step up to 3M 9495MP (PET-carrier 200MP)",
          reason:
            "Adds a 0.5 mil PET carrier to stop edge ooze and stretching during stacked shipment while delivering 7,800 V breakdown (121°C continuous).",
          productId: "3m-9495mp",
        },
        {
          scenario: "Untreated PP, PE, or textured powder-coated enclosures",
          recommendation: "Switch to 3M 9472LE (5 mil 300LSE)",
          reason:
            "200MP scores 1/10 on low-surface-energy plastics. Use 5 mil 300LSE transfer tape for 14.9 N/cm peel on PP housings.",
          productId: "3m-9472le",
        },
      ],
      comparisonTable: {
        caption: "3M 467MP vs 468MP vs 9495MP Technical Comparison",
        source:
          "Compiled from 3M 200MP Technical Data Sheets (72h SUS dwell, ASTM D3330 / D149)",
        columns: [
          "Model",
          "Construction & Thickness",
          "Temp (Short / Long)",
          "72h SUS Peel",
          "Breakdown Voltage",
          "Best Fit",
        ],
        rows: [
          {
            productId: "3m-467mp",
            cells: [
              "3M 467MP",
              "0.06 mm (2.3 mil) unsupported 200MP",
              "204°C / 149°C",
              "90° 10.0 N/cm",
              "2,200 V",
              "Smooth metals, membrane switches, tight gaps",
            ],
          },
          {
            productId: "3m-468mp",
            cells: [
              "3M 468MP",
              "0.13 mm (5.2 mil) unsupported 200MP",
              "204°C / 149°C",
              "180° 15.1 N/cm",
              "4,500 V",
              "Brushed/die-cast metals, matte overlays, HV insulation",
            ],
          },
          {
            productId: "3m-9495mp",
            cells: [
              "3M 9495MP",
              "0.14 mm (0.5 mil PET + 200MP)",
              "149°C / 121°C",
              "180° 10.9 N/cm",
              "7,800 V",
              "Large bezels, anti-ooze weeding, 7.8 kV barriers",
            ],
          },
        ],
      },
      sections: [
        {
          id: "wet-out",
          heading: "1. Surface Roughness Dictates 2 mil vs 5 mil",
          paragraphs: [
            "467MP and 468MP share the same 200MP pure acrylic chemistry and solvent/chemical resistance, while actual wet-out and peel depend on adhesive coat weight (2 mil vs 5 mil) relative to surface roughness. A 0.06 mm (2 mil) film reaches full contact on flat rolled stainless steel, smooth polycarbonate, or glass.",
            "On bead-blasted aluminum, brushed nameplates, cast magnesium housings, or matte-textured polyester overlays, microscopic valleys starve a 2 mil film of contact area. Stepping up to 0.13 mm (5 mil) 3M 468MP lets the viscoelastic adhesive flow into those micro-valleys, raising 180° steel peel to 15.1 N/cm.",
          ],
          bullets: [
            "Use 467MP when part flatness is high and stack-up tolerance is tight (e.g., graphic overlays, dome arrays).",
            "Use 468MP when joining textured metals, matte Mylar, or fibrous fish paper.",
          ],
        },
        {
          id: "dielectric",
          heading: "2. Dielectric Breakdown & Thermal Ceiling Trade-Offs",
          paragraphs: [
            "In power supplies, motor drives, and EV battery auxiliaries, engineers often pair 200MP transfer tape with vulcanized fish paper or BOPET Mylar. Doubling thickness in 468MP raises breakdown voltage from 2,200 V to 4,500 V (>1.3×10¹⁵ Ω insulation resistance) while preserving the full 149°C continuous / 204°C short-term rating.",
            "If you need even higher dielectric protection (7,800 V) and dimensional stability across wide frames, 3M 9495MP inserts a 0.5 mil PET carrier—at the cost of lowering the short-term thermal spike limit from 204°C to 149°C (121°C continuous).",
          ],
        },
        {
          id: "converting",
          heading: "3. Die-Cutting, Edge Ooze & 18-Month Shelf Life",
          paragraphs: [
            "Unsupported 5 mil transfer tape (468MP) is noticeably softer under rotary or flatbed dies than 2 mil 467MP. Without controlled kiss-cut pressure and flat release-interleaved packing, stacked die-cuts can ooze at the edges during warm container transit.",
            "Both tapes carry 3M's 18-month shelf life from manufacture at 21°C / 50% RH. Never use unsupported 467MP or 468MP on open-cell PU sponge, which causes adhesive strike-through—switch to a carrier-supported tape instead.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can 3M 467MP or 468MP bond PP, PE, or EPDM rubber?",
          answer:
            "No. 200MP is formulated for high-surface-energy metals, glass, PC, and ABS (1/10 rating on LSE plastics). For PP, PE, or powder coats, switch to 300LSE tapes such as 3M 9471LE (2 mil), 3M 9472LE (5 mil), or PET-carrier 3M 9495LE.",
        },
        {
          question: "When should I replace 468MP with PET-carrier 3M 9495MP?",
          answer:
            "Choose 3M 9495MP for large thin-bezel frames that stretch during hand assembly, when you need 7,800 V dielectric breakdown, or when stacked die-cut parts require minimal edge ooze—provided operating peaks stay ≤149°C.",
        },
        {
          question: "What liner options help automated assembly?",
          answer:
            "Standard 467MP and 468MP ship on tan 58# moisture-resistant PCK kraft liner (0.11 mm). On this standard liner, we convert them into kiss-cut rolls or sheets with clean matrix weeding and optional extended easy-peel fingerlift pull tabs.",
        },
      ],
      ctaHeading: "Request Side-by-Side 467MP & 468MP Die-Cut Samples",
      ctaSubtitle:
        "Share your substrate material, surface finish, and CAD drawing—we will ship free 467MP, 468MP, and 9495MP comparison swatches within 3–5 days.",
    },

    "3m-9495le-vs-tesa-4965": {
      seoTitle: "3M 9495LE vs tesa 4965 Selection Guide | Minsheng",
      seoDescription:
        "Compare 3M 9495LE (170 μm 300LSE) and tesa 4965 (205 μm red-liner PET): PP/PE peel, EPDM oil resistance, 200°C heat, Low VOC, and EN 45545-2.",
      title: "3M 9495LE vs tesa 4965: Two Widely Specified PET Double-Sided Tapes Compared",
      lead: "3M 9495LE (170 μm 300LSE) and tesa 4965 (205 μm red-liner PET) are the two most requested high-performance PET double-sided tapes in electronics, automotive, and gasket lamination. Choosing the wrong one risks PP edge-lift or EPDM oil failure.",
      readingMinutes: 5,
      badges: [
        "170 μm vs 205 μm PET",
        "PP 13.7 N/cm vs 7.9 N/cm",
        "EPDM & Low VOC",
        "UL 969 & Dielectric",
      ],
      verdictHeading: "30-Second Engineering Verdict",
      verdictItems: [
        {
          scenario: "Untreated PP/PE housings, powder coat & plated NdFeB magnets",
          recommendation: "Choose 3M 9495LE (170 μm 300LSE)",
          reason:
            "Delivers 13.7 N/cm 72h peel on PP, cuts through trace magnet plating oils, adds 7,100 V dielectric breakdown, and uses asymmetric 2.8/3.4 mil adhesive for foam lamination.",
          productId: "3m-9495le",
        },
        {
          scenario: "EPDM seals, automotive Low VOC & EN 45545-2 rail audits",
          recommendation: "Choose tesa 4965 (205 μm Red-Liner PET)",
          reason:
            "Higher thermal stability (200°C short / 100°C long), stronger plasticizer/oil resistance on EPDM profiles, and full VDA 278 Low VOC + EN 45545-2 + ISO 10993 approvals.",
          productId: "tesa-4965",
        },
        {
          scenario: "Deep mold-textured PP where a PET core resists conforming",
          recommendation: "Consider 3M 9472LE (5 mil unsupported 300LSE)",
          reason:
            "Drops the rigid PET carrier so 0.132 mm of pure 300LSE cushions magnet snap impacts and fills coarse housing textures (14.9 N/cm PP peel).",
          productId: "3m-9472le",
        },
        {
          scenario: "Smooth metals/glass >100°C continuous (up to 121°C)",
          recommendation: "Switch to 3M 9495MP (200MP PET)",
          reason:
            "Outperforms both on continuous heat (121°C) and dielectric breakdown (7,800 V) when LSE plastics are not involved.",
          productId: "3m-9495mp",
        },
      ],
      comparisonTable: {
        caption: "3M 9495LE vs tesa 4965 Technical & Compliance Matrix",
        source:
          "Compiled from 3M 9495LE & tesa 4965 Original Next Gen Technical Data Sheets",
        columns: [
          "Parameter",
          "3M 9495LE",
          "tesa 4965",
          "Engineering Impact",
        ],
        rows: [
          {
            productId: "3m-9495le",
            cells: [
              "Total Thickness (excl. liner)",
              "170 μm (0.17 mm, asymmetric 2.8/3.4 mil)",
              "205 μm (0.205 mm, symmetric)",
              "9495LE thicker coat on liner side aids foam bonding; 4965 fills larger gaps",
            ],
          },
          {
            productId: "tesa-4965",
            cells: [
              "Standard Release Liner",
              "Tan 58# PCK paper (green 300LSE print)",
              "PV0 Red MOPP film (optional PV1/PV4 paper)",
              "Red MOPP prevents tear during hand peel; paper liner suits rotary micro-parts",
            ],
          },
          {
            cells: [
              "Short / Long-Term Temp",
              "149°C / 93°C",
              "200°C / 100°C",
              "tesa 4965 handles hotter drying ovens & automotive cabins",
            ],
          },
          {
            cells: [
              "PP Peel Adhesion",
              "13.7 N/cm (180° 72h)",
              "7.9 N/cm (14-day)",
              "Higher published PP peel on polyolefins (differing 72h ASTM vs 14-day AFERA methods)",
            ],
          },
          {
            cells: [
              "EPDM & Plasticizer Resistance",
              "Requires 70–85°C aging test on oil-rich EPDM",
              "Good (widely specified for EPDM profiles)",
              "tesa 4965 resists paraffinic oil migration far better",
            ],
          },
          {
            cells: [
              "Key Certifications",
              "UL 969 · RoHS · Halogen-Free · 7,100 V",
              "UL 969 · VDA 278 Low VOC · EN 45545-2 · ISO 10993",
              "4965 clears automotive, rail & skin-contact audits",
            ],
          },
        ],
      },
      sections: [
        {
          id: "lse-vs-epdm",
          heading: "1. Pure LSE Plastics vs Oil-Bearing EPDM & Soft PVC",
          paragraphs: [
            "On clean untreated polypropylene (PP) and polyethylene (PE), 3M's 300LSE formulation in 9495LE is the clear peel leader at 13.7 N/cm (72h). Its asymmetric coating (3.4 mil on the liner side, 2.8 mil on the face side) also lets converters bond the thicker coat to EVA/IXPE foams while keeping the leaner coat on smooth housings.",
            "However, rubber and EPDM gaskets introduce plasticizers and paraffinic process oils that migrate toward the bondline at 60–85°C. tesa 4965 uses a thicker 205 μm construction and a tackified acrylic tuned for Good plasticizer resistance, making it the safer primary pick for EPDM weatherstrips and soft PVC trim.",
          ],
        },
        {
          id: "thermal-compliance",
          heading: "2. Thermal Spikes & Tier-1 Compliance Audits",
          paragraphs: [
            "If your assembly runs through 160–200°C short-term bake cycles or needs continuous 100°C stability, tesa 4965 wins cleanly over 9495LE (149°C short / 93°C long). In addition, tesa 4965 Original Next Gen carries VDA 278 Low VOC (automotive cabin air), DIN EN 45545-2 (rail fire safety), and ISO 10993 (skin contact).",
            "Conversely, when electrical isolation is part of the drawing—such as laminating battery fish paper or power-supply Mylar—3M 9495LE publishes a verified 7,100 V dielectric breakdown alongside UL 969 and IEC halogen-free compliance.",
          ],
        },
        {
          id: "liner-converting",
          heading: "3. Liner Selection for Hand Assembly vs High-Speed Rotary Die-Cutting",
          paragraphs: [
            "The iconic red PV0 MOPP film liner on tesa 4965 offers high tear resistance for reliable manual peeling, making it popular for long door seals and battery strips with fingerlift tabs. Yet on high-speed rotary presses punching tiny 3–5 mm washers, film liners can bounce and shift parts; switching tesa 4965 to PV1 glassine or PV4 white paper solves that.",
            "3M 9495LE ships on a rigid 58# PCK kraft paper liner by default, which sits flat under steel-rule and rotary dies for clean high-speed matrix weeding on magnet squares and small gaskets.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can 3M 9495LE and tesa 4965 be swapped directly on EPDM foam?",
          answer:
            "Not without heat-aging validation. Low-oil or peroxide-cured EPDM often passes with 9495LE, but oil-rich EPDM compounds soften standard LSE adhesives at 70–85°C. Always run a 70–85°C × 168 h heat-aging test with both tapes.",
        },
        {
          question: "Which tape is better for nickel-plated NdFeB magnets?",
          answer:
            "3M 9495LE is our standard recommendation for plated NdFeB magnets because 300LSE cuts through trace surface oils while the PET carrier gives clean weeding on small discs. For harsh snap impacts, pair with 5 mil 3M 9472LE.",
        },
      ],
      ctaHeading: "Compare 3M 9495LE & tesa 4965 on Your Actual Substrate",
      ctaSubtitle:
        "Send us your EPDM, PP, or magnet samples—we will laminate both 3M 9495LE and tesa 4965 onto your parts for 72h peel and heat-aging verification.",
    },

    "how-to-bond-silicone-rubber": {
      seoTitle: "How to Bond Silicone Rubber Pads & Gaskets | Minsheng",
      seoDescription:
        "Why standard acrylic tapes peel off silicone (20–24 mN/m), why Primer 94 fails, and how silicone-specific primer vs AB tape achieves cohesive bonds.",
      title: "How to Bond Silicone Rubber Pads: Silicone Primer vs AB Double-Sided Tape",
      lead: "Solid vulcanized silicone rubber has an ultra-low surface energy of 20–24 mN/m and slowly migrates low-molecular siloxanes—causing every standard acrylic double-sided tape (including 3M VHB, 9448A, and 9495LE) to peel clean without proper surface engineering.",
      readingMinutes: 5,
      badges: [
        "20–24 mN/m Surface",
        "Organosilane Primer",
        "Silicone AB Tape",
        "-60 to +200°C",
      ],
      verdictHeading: "30-Second Engineering Verdict",
      verdictItems: [
        {
          scenario: "High-volume anti-slip feet & gaskets up to 70–149°C",
          recommendation: "Organosilane Silicone Primer + Verified Acrylic Tape",
          reason:
            "Most cost-effective production route: degrease -> coat dedicated silicone primer -> heated nip lamination with 3M 9448A, 9495LE, tesa 4965, or 468MP for silicone-tearing adhesion.",
          productId: "silicone-pad",
        },
        {
          scenario: "Continuous >150°C service or strict zero-primer / low-VOC spec",
          recommendation: "Primerless Silicone / Acrylic AB Double-Sided Tape",
          reason:
            "Uses true pressure-sensitive silicone adhesive on the silicone-pad side (with fluorosilicone liner) and acrylic or silicone PSA on the mounting side—no primer coating step required.",
          productId: "silicone-pad",
        },
        {
          scenario: "Need 149°C continuous heat on primed silicone",
          recommendation: "Silicone Primer + 3M 468MP (or 467MP)",
          reason:
            "Remember the adhesive sets the thermal ceiling: pairing silicone primer with 200MP adhesive raises continuous operating temperature to 149°C.",
          productId: "3m-468mp",
        },
        {
          scenario: "Cost-sensitive electronics feet with PP/ABS housing",
          recommendation: "Silicone Primer + Crown DS613 or 3M 9495LE",
          reason:
            "Balances primer-side cohesive strength with strong adhesion to rough or LSE device enclosures.",
          productId: "3m-9495le",
        },
      ],
      comparisonTable: {
        caption: "Silicone Bonding Routes Compared",
        source:
          "Compiled from internal silicone-priming & converting records for VMQ Silicone Pads",
        columns: [
          "Bonding Route",
          "Silicone Prep",
          "Typical PSA Paired",
          "Service Temp Ceiling",
          "Best Use Case",
        ],
        rows: [
          {
            productId: "silicone-pad",
            cells: [
              "Route 1A: Silicone Primer + Tissue Tape",
              "IPA/heptane wipe + organosilane primer (3–10 min flash)",
              "3M 9448A / Crown DS613",
              "70–120°C (set by tape)",
              "Consumer electronics feet, general indoor pads",
            ],
          },
          {
            productId: "3m-9495le",
            cells: [
              "Route 1B: Silicone Primer + PET/LSE Tape",
              "Organosilane primer + 50–60°C heated nip",
              "3M 9495LE / tesa 4965",
              "93–100°C (set by tape)",
              "PP/PE enclosures, automotive & battery seals",
            ],
          },
          {
            productId: "3m-468mp",
            cells: [
              "Route 1C: Silicone Primer + 200MP Tape",
              "Organosilane primer + 50–60°C heated nip",
              "3M 467MP / 3M 468MP",
              "149°C continuous / 204°C peak",
              "Heated appliances, power-supply insulators",
            ],
          },
          {
            cells: [
              "Route 2: Primerless Silicone/Acrylic AB Tape",
              "Clean post-cured silicone (no liquid primer)",
              "Specialty silicone PSA + acrylic PSA (fluorosilicone liner)",
              "150–200°C+",
              "Zero-VOC medical/optical, >150°C seals",
            ],
          },
        ],
      },
      sections: [
        {
          id: "why-primer-94-fails",
          heading: "1. Why Standard Acrylic Tapes & 3M Primer 94 Fail on Silicone",
          paragraphs: [
            "Cured silicone (VMQ) sits at 20–24 mN/m—far below polypropylene (~30 mN/m) and stainless steel (>40 mN/m). Worse, unreacted low-molecular siloxane oils bleed out over time and act as a release agent underneath standard acrylic PSA.",
            "A common shop-floor mistake is brushing 3M Primer 94 or K520 onto silicone pads. Those primers are engineered for polyolefins (PP/PE) and EPDM—they cannot chemically crosslink with siloxane chains and will still delaminate in the field.",
          ],
          bullets: [
            "Always confirm your converter uses a dedicated organosilane / silicone-resin primer formulated for VMQ rubber.",
            "Ensure peroxide-cured silicone sheets have completed a 200°C × 2–4 h post-cure before lamination to purge volatile siloxanes.",
          ],
        },
        {
          id: "primer-process",
          heading: "2. Route 1: Dedicated Silicone Primer + Heated-Nip Acrylic Lamination",
          paragraphs: [
            "For high-volume die-cut feet and UL 94 V-0 gaskets, organosilane primer pretreatment followed by one of our 7 verified acrylic backing tapes (including 3M 9448A, 9495LE, 9472LE, 467MP, 468MP, tesa 4965, and Crown DS613) is a common production route.",
            "Our production line follows a strict four-step window: (1) solvent wipe with IPA/heptane, (2) uniform silicone-primer coating with 3–10 minute flash-off, (3) immediate lamination through a 50–60°C heated roller nip, and (4) 24–72 hour cure dwell before destructive peel testing—reaching rubber-tearing bond strength.",
          ],
        },
        {
          id: "ab-tape-and-temp",
          heading: "3. Route 2: Silicone AB Tape & Watching the Adhesive Temp Ceiling",
          paragraphs: [
            "Even though silicone rubber itself is rated from -60°C to +200°C, the finished self-adhesive pad is limited by the PSA layer. A 9448A-backed foot tops out at 70°C continuous, whereas 468MP reaches 149°C. Above 150°C continuous—or when liquid primers are banned by medical/optical outgassing rules—specify custom primerless Silicone/Acrylic AB double-sided tape.",
            "Finally, because silicone attracts airborne dust via static charge, we laminate an anti-static (ESD) protective film on cosmetic faces prior to steel-rule die-cutting.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can I stick 3M VHB or 3M 9495LE directly onto silicone without primer?",
          answer:
            "No. Even aggressive 300LSE (9495LE) and VHB foam tapes lose adhesion on unprimed silicone. You must use either dedicated silicone primer preprocessing or a true silicone-adhesive AB tape.",
        },
        {
          question: "What is the quickest way to verify if a silicone pad is properly bonded?",
          answer:
            "Wait 24–72 hours after heated-nip lamination, then perform a 90° destructive peel test. A qualified bond will tear the silicone rubber bulk rather than peeling cleanly at the adhesive interface.",
        },
      ],
      ctaHeading: "Get Primed Silicone & AB Tape Test Samples",
      ctaSubtitle:
        "Tell us your Shore A durometer (30°–70°), thickness, operating temperature, and mating housing material—we will send free primed silicone foot samples for peel testing.",
    },

    "3m-9448a-vs-9080a": {
      seoTitle: "3M 9448A vs 9080A Tissue Tape Guide | Minsheng",
      seoDescription:
        "Compare 3M 9448A and 9080A 0.15 mm tissue tapes: 70°C static shear (1,284 vs 10,000+ min), 4°C cold apply, 9448AB black, and Crown DS511/DS613.",
      title: "3M 9448A vs 9080A: Comparing 0.15 mm Tissue Double-Sided Tapes",
      lead: "3M 9448A and 3M 9080A share the same 0.15 mm (150 μm) nonwoven tissue thickness and 150°C short-term peak, but 9080A multiplies 70°C static shear to 10,000+ min and lowers minimum application temperature down to 4°C.",
      readingMinutes: 4,
      badges: [
        "0.15 mm Tissue",
        "70°C Shear 1,284 vs 10,000+ min",
        "Min Apply 4°C",
        "White / Black 9448AB",
      ],
      verdictHeading: "30-Second Engineering Verdict",
      verdictItems: [
        {
          scenario: "High-volume nameplates, EVA/PU foams & room-temp assembly",
          recommendation: "Choose 3M 9448A (or black 9448AB)",
          reason:
            "Best balance of 14.0 N/cm SUS peel, fast initial tack, and budget—plus identical black light-blocking 9448AB for dark displays.",
          productId: "3m-9448a",
        },
        {
          scenario: "Warm 70–80°C housings, vertical loads or cold 4°C workshops",
          recommendation: "Upgrade to 3M 9080A",
          reason:
            "Delivers 10,000+ min static shear at 70°C (vs 1,284 min on 9448A), 80°C continuous rating, and reliable wet-out down to 4°C.",
          productId: "3m-9080a",
        },
        {
          scenario: "Tight 0.12 mm stack-up clearance with high 30-min tack",
          recommendation: "Step down to 3M 55236 (120 μm)",
          reason:
            "Saves 30 μm Z-height while holding 10.0 N/cm (100 N/100mm) 30-min peel on PP and 10,000 min RT shear.",
          productId: "3m-55236",
        },
        {
          scenario: "Cost-driven volume foam lamination or 120°C domestic tissue",
          recommendation: "Evaluate Crown DS511 (80°C) or DS613 (120°C)",
          reason:
            "Domestic alternatives for non-UL cost-sensitive programs—DS511 (0.12 mm) for general foams/switches and DS613 (0.16 mm) for LSE & 120°C.",
          productId: "crown-ds613",
        },
      ],
      comparisonTable: {
        caption: "3M 9448A vs 9080A vs 55236 vs Crown DS613 Comparison",
        source:
          "Compiled from 3M & Crown Technical Data Sheets (ASTM D3330 / D3654)",
        columns: [
          "Model",
          "Thickness & Carrier",
          "Temp (Short / Long)",
          "70°C Static Shear",
          "Min Apply Temp",
          "Key Advantage",
        ],
        rows: [
          {
            productId: "3m-9448a",
            cells: [
              "3M 9448A / 9448AB",
              "0.15 mm white (or black AB) tissue",
              "150°C / 70°C",
              "1,284 min",
              "≥10°C",
              "Industry workhorse; light-blocking black 9448AB option",
            ],
          },
          {
            productId: "3m-9080a",
            cells: [
              "3M 9080A",
              "0.15 mm translucent tissue",
              "150°C / 80°C",
              "10,000+ min",
              "4°C",
              "Anti-slip 70°C shear, cold-shop apply, broader LSE tack",
            ],
          },
          {
            productId: "3m-55236",
            cells: [
              "3M 55236",
              "0.12 mm thin white tissue",
              "150°C / 70°C",
              "RT 10,000 min",
              "≥10°C",
              "20% thinner profile with 10.0 N/cm (100 N/100mm) PP 30-min peel",
            ],
          },
          {
            productId: "crown-ds613",
            cells: [
              "Crown DS613",
              "0.16 mm high-temp tissue",
              "120°C (continuous)",
              "—",
              "≥10°C",
              "Cost-effective 120°C domestic alternative for LSE & foams",
            ],
          },
        ],
      },
      sections: [
        {
          id: "shear-gap",
          heading: "1. Why 9448A Slips at 70°C While 9080A Holds 10,000+ Minutes",
          paragraphs: [
            "On paper, both 9448A and 9080A list a 150°C short-term rating. Under sustained vertical shear at 70°C, however, 9448A drops to 1,284 minutes—meaning heavy trims or warm power-supply gaskets can slowly creep over weeks.",
            "9080A upgrades both continuous heat resistance (80°C vs 70°C) and cohesive shear (>10,000 min at 70°C), eliminating warm-cabinet slippage without changing your 0.15 mm die-cut drawing.",
          ],
        },
        {
          id: "cold-and-lse",
          heading: "2. 4°C Winter Assembly, Black 9448AB & LSE Plastics",
          paragraphs: [
            "Standard acrylic tissue tapes stiffen below 10°C and lose initial wet-out in unheated winter factories or cold-chain appliances. 9080A is formulated for application down to 4°C and offers stronger immediate tack on mild LSE plastics and corona-treated PE foam.",
            "On the flip side, if your assembly runs near room temperature behind a dark display bezel where white adhesive edges show through, 9448A gives you a direct black-carrier twin: 3M 9448AB.",
          ],
          bullets: [
            "Never confuse 3M 9080A (0.15 mm, 150°C short-term, 24-month shelf life) with European splicing grade 9080HL (0.160 mm, 120°C, 12-month shelf life).",
            "For untreated PP/PE housings or oil-bearing EPDM seals, skip tissue tapes and specify PET-carrier 3M 9495LE or tesa 4965.",
          ],
        },
        {
          id: "cost-optimization",
          heading: "3. Budget Alternatives: 3M 55236 vs Crown DS511 / DS613",
          paragraphs: [
            "When 0.15 mm exceeds Z-height limits, 3M 55236 trims thickness by 20% down to 0.12 mm. For domestic or cost-sensitive foam/switch runs without strict 3M brand specs, Crown DS511 (0.12 mm, 80°C) and DS613 (0.16 mm, 120°C) convert cleanly on our high-speed rotary presses.",
          ],
        },
      ],
      faqs: [
        {
          question: "Are 3M 9080A and 3M 9080HL the exact same tape?",
          answer:
            "No. 9080A is 0.15 mm thick, rated to 150°C short-term with a 24-month shelf life, whereas 9080HL is 0.160 mm thick, capped at 120°C short-term, and carries a 12-month shelf life.",
        },
        {
          question: "Can 9448A or 9080A bond untreated PP, PE, or EPDM rubber?",
          answer:
            "Tissue carriers lack a solid film barrier against EPDM process oils, and untreated PP/PE often lifts after heat aging. Switch to PET-carrier 3M 9495LE (PP/PE) or tesa 4965 (EPDM).",
        },
      ],
      ctaHeading: "Compare 9448A, 9080A & Crown Swatches Side by Side",
      ctaSubtitle:
        "Share your operating temperature and target substrate—we will ship free 9448A, 9080A, 55236, and Crown DS613 test swatches within 3–5 days.",
    },

    "3m-vhb-selection-guide": {
      seoTitle: "3M VHB Tape Selection Guide: 4 Color Series | Minsheng",
      seoDescription:
        "Choose the right 3M VHB series by color and thickness: Clear 4905/4910, White 4920–4950, Gray 4926–4956 (soft PVC), and Black 5915–5962 (powder coat).",
      title: "3M VHB Tape Selection Guide: Clear, White, Gray & Black Series",
      lead: "Selecting 3M VHB is not just picking a color—each color family uses a different foam density and adhesive chemistry targeting bare metals, clear glass, flexible PVC, or textured powder coats across 0.4–1.6 mm gauges.",
      readingMinutes: 5,
      badges: [
        "0.4–1.6 mm Gauges",
        "Clear / White / Gray / Black",
        "Soft PVC vs Powder Coat",
        "UL 746C & EN 45545",
      ],
      verdictHeading: "30-Second VHB Color Selection Verdict",
      verdictItems: [
        {
          scenario: "Transparent glass, clear PMMA acrylic & lightguides",
          recommendation: "Choose VHB Clear (4905 / 4910 · 0.5–1.0 mm)",
          reason:
            "960 kg/m³ void-free solid clear acrylic eliminates visible white foam lines outdoors with UV stability and UL 746C.",
          productId: "3m-vhb-clear",
        },
        {
          scenario: "Flat bare metals, glass, optics & NASA low outgassing",
          recommendation: "Choose VHB White (4920 / 4930 / 4950 · 0.4–1.1 mm)",
          reason:
            "Firm 800 kg/m³ core achieves up to 44 N/cm peel, 1,100 kPa tensile, 14 g/m²·24h WVTR barrier, and NASA 0.01% %VCM.",
          productId: "3m-vhb-white",
        },
        {
          scenario: "Flexible PVC extrusions, trims & rail interiors",
          recommendation: "Must use VHB Gray (4926 / 4936 / 4941 / 4956 · 0.4–1.6 mm)",
          reason:
            "The ONLY family among the four rated to resist soft-PVC plasticizer migration, backed by GREENGUARD Gold and EN 45545.",
          productId: "3m-vhb-gray",
        },
        {
          scenario: "Powder-coated metals, ABS/PC/nylon & dark concealed seams",
          recommendation: "Choose VHB Black (5915 / 5925 / 5952 / 5962 · 0.4–1.6 mm)",
          reason:
            "Very conformable 590 kg/m³ modified-acrylic core wets out textured powder coats and MSE/LSE plastics without primer.",
          productId: "3m-vhb-black",
        },
      ],
      comparisonTable: {
        caption: "Four 3M VHB Color Families Engineering Comparison",
        source:
          "Compiled from 3M VHB Technical Data Sheets (72h dwell, ASTM D3330 / D897)",
        columns: [
          "Series & Models",
          "Gauges (mm)",
          "Foam Core & Density",
          "Min Apply Temp",
          "Key Specialty & Red Line",
        ],
        rows: [
          {
            productId: "3m-vhb-clear",
            cells: [
              "VHB Clear (4905 / 4910)",
              "0.5 / 1.0",
              "Solid clear acrylic · 960 kg/m³",
              "≥10°C",
              "Optical clarity, 690 kPa tensile, UL 746C",
            ],
          },
          {
            productId: "3m-vhb-white",
            cells: [
              "VHB White (4920 / 4930 / 4950)",
              "0.4 / 0.6 / 1.1",
              "Firm white foam · 800 kg/m³",
              "≥10°C",
              "Up to 44 N/cm peel, NASA low outgassing; NOT for powder coat or soft PVC",
            ],
          },
          {
            productId: "3m-vhb-gray",
            cells: [
              "VHB Gray (4926 / 4936 / 4941 / 4956)",
              "0.4 / 0.6 / 1.1 / 1.6",
              "Conformable gray · 720 kg/m³",
              "≥15°C",
              "ONLY series resisting soft-PVC plasticizer; EN 45545 & GREENGUARD Gold",
            ],
          },
          {
            productId: "3m-vhb-black",
            cells: [
              "VHB Black (5915 / 5925 / 5952 / 5962)",
              "0.4 / 0.6 / 1.1 / 1.6",
              "Very conformable black · 590 kg/m³ (5915: 690 kg/m³)",
              "≥10°C",
              "Primerless on cured powder coat & ABS/PC; NOT for soft PVC or pre-200°C oven",
            ],
          },
        ],
      },
      sections: [
        {
          id: "substrate-matching",
          heading: "1. Match Chemistry First: Powder Coat vs Soft PVC vs Bare Metal",
          paragraphs: [
            "Two costly VHB field failures happen when buyers pick by color alone. First, soft PVC extrusions leach plasticizers that turn White 4950 and Black 5952 into goo—only the Gray 4926–4956 family blocks plasticizer softening. Second, firm White 4950 struggles to wet out coarse matte powder coats, whereas very conformable Black 5952 flows into textured paint peaks without primer.",
            "Remember also that 5915–5962 are engineered for already-cured powder coatings (149°C short-term limit)—never bond them before a 200°C paint bake oven.",
          ],
        },
        {
          id: "thickness-and-process",
          heading: "2. Choosing Thickness (0.4–1.6 mm) & The 3M VHB Bonding Rule",
          paragraphs: [
            "Match gauge to substrate flatness and thermal expansion mismatch (VHB absorbs shear movement up to 3× its thickness): 0.4–0.6 mm for slim bezels, 1.0–1.1 mm for standard brackets, and 1.6 mm for rough welds or deep channels.",
            "Every VHB bond requires three shop steps: clean with 50:50 IPA/water, apply ≥15 psi (100 kPa) firm roll-down pressure immediately, and respect the minimum application temperature (10°C for Clear/White/Black, 15°C for Gray). Strength builds from ~50% at 20 minutes to ~74% at 1 h, ~90% at 24 h, and 100% at 72 h.",
          ],
        },
        {
          id: "vhb-vs-pe-nanogel",
          heading: "3. When NOT to Over-Spec VHB (vs 3M 1600T & Nano-Gel)",
          paragraphs: [
            "For light indoor wall hooks, non-structural trim, or budget gap filling ≤70°C, closed-cell PE foam tape 3M 1600T costs far less than structural VHB. Conversely, never use removable indoor nano-gel outdoors where UV and heat trigger cold-flow failure—always step up to VHB Clear 4905/4910.",
          ],
          bullets: [
            "For intricate kiss-cut VHB Black gaskets, specify P-grade white PCK paper liner (5915P–5962P) for clean weeding.",
            "Static load design rule of thumb: ~57 cm² per kg (4 in²/lb); 24-month OEM shelf life.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can 3M VHB Black 5952 replace Gray 4941 on flexible PVC?",
          answer:
            "Strictly no. Only Gray 4926/4936/4941/4956 resists flexible PVC plasticizer migration. Always specify Gray for soft PVC profiles and Black for powder coats or dark rigid plastics.",
        },
        {
          question: "How fast can VHB parts be handled on the production line?",
          answer:
            "Room-temperature bond reaches ~50% strength in 20 minutes and ~74% in 1 hour. Baking parts for 1 hour at ≥66°C accelerates full ~100% cure immediately.",
        },
      ],
      ctaHeading: "Order Free Custom Die-Cut 3M VHB Comparison Swatches",
      ctaSubtitle:
        "Tell us your mating substrates, gap thickness (0.4–1.6 mm), and drawing—we convert all 4 VHB series with paper or red-PE liners and ship free test samples in 3–5 days.",
    },

    "eva-vs-pe-vs-pu-vs-epdm-foam": {
      seoTitle: "EVA vs PE vs PU vs EPDM Foam Gaskets | Minsheng",
      seoDescription:
        "Compare EVA, PE (IXPE/XPE), PU sponge, and EPDM die-cut foams across temperature, IP67 waterproofing, acoustics, UV aging, and tape backing.",
      title: "EVA vs PE vs PU vs EPDM Foam: Industrial Die-Cut Gasket Selection Guide",
      lead: "Choosing the wrong foam gasket causes 80°C shrinkage, IP67 leaks, PU hydrolysis crumbling, or EPDM adhesive drop-off. Compare EVA, PE (IXPE/XPE), PU sponge, and EPDM across structure, limits, and adhesive-backing rules.",
      readingMinutes: 5,
      badges: [
        "EVA / IXPE / PU / EPDM",
        "Plain or Adhesive-Backed",
        "IP67 / Acoustic / Outdoor",
        "Adhesive Red Lines",
      ],
      verdictHeading: "30-Second Foam Selection Verdict",
      verdictItems: [
        {
          scenario: "Indoor shock absorption, anti-slip feet & rigid battery spacers",
          recommendation: "Choose EVA Foam (38°–70° Shore C)",
          reason:
            "Closed-cell, wide durometer range (high-rebound <10% set), optional UL 94 V-0 and permanent ESD; pairs with 9448A or 9495LE.",
          productId: "eva-foam",
        },
        {
          scenario: "0.15–0.5 mm IP67/IP68 waterproof gaskets or HVAC insulation",
          recommendation: "Choose PE Foam (IXPE / XPE)",
          reason:
            "E-beam IXPE skives down to 0.15 mm with <0.002 g/cm² water absorption; requires LSE tape (3M 9495LE) or corona treatment.",
          productId: "pe-foam",
        },
        {
          scenario: "Airflow dust filters, acoustic absorption & soft compression",
          recommendation: "Choose Open-Cell PU Foam (10–80 PPI)",
          reason:
            "97% open porosity for fans/speakers; strictly pair with carrier-supported tapes (DIC 8800CH / 3M 9495LE)—never unsupported transfer tape.",
          productId: "pu-foam",
        },
        {
          scenario: "Outdoor >10-year UV/ozone & -40 to +120°C cabinet seals",
          recommendation: "Choose EPDM Rubber Foam (ASTM D1056 2A1–2A5)",
          reason:
            "Handles harsh sun, ozone, and 120°C heat where EVA shrinks; requires PET oil-barrier tesa 4965 to stop process-oil detachment.",
          productId: "epdm-foam",
        },
      ],
      comparisonTable: {
        caption: "EVA vs PE (IXPE/XPE) vs PU vs EPDM Engineering Matrix",
        source:
          "Compiled from internal foam converting & lamination experience (Plain, Single & Double-Sided Backed)",
        columns: [
          "Foam Type",
          "Cell & Thickness",
          "Continuous Temp",
          "Core Strength",
          "Adhesive-Backing Red Line",
        ],
        rows: [
          {
            productId: "eva-foam",
            cells: [
              "EVA Foam",
              "Closed-cell · 0.5–10 mm",
              "-40 to +70°C (80°C max)",
              "Shock pads, 38°–70° Shore C, low cost",
              "Laminate skived face; avoid migratory pink ESD",
            ],
          },
          {
            productId: "pe-foam",
            cells: [
              "PE Foam (IXPE / XPE)",
              "Fine closed-cell · 0.15–10 mm",
              "-40 to +80/100°C",
              "0.15 mm IP67/IP68 seals & HVAC thermal",
              "LSE ~31 mN/m: use 300LSE/4965 + micro-tension",
            ],
          },
          {
            productId: "pu-foam",
            cells: [
              "PU Sponge (Non-PORON)",
              "Open-cell · 1–10 mm (10–80 PPI)",
              "-40 to +90/100°C (indoor)",
              "Airflow filtration, speaker dust & soft pads",
              "Carrier tape ONLY (DIC 8800CH / 9495LE); NEVER 467MP/9471LE",
            ],
          },
          {
            productId: "epdm-foam",
            cells: [
              "EPDM Rubber Foam",
              "Closed / semi-closed · 1–10 mm",
              "-40 to +120°C",
              ">10-yr outdoor UV/ozone, IP65–67 cabinets",
              "PET oil-barrier tesa 4965; NOT for mineral oil/fuel",
            ],
          },
        ],
      },
      sections: [
        {
          id: "temperature-water-airflow",
          heading: "1. Four Distinct Jobs: Cushioning, Ultra-Thin Seal, Airflow, Outdoor",
          paragraphs: [
            "EVA is the indoor cushioning generalist—spanning soft 38° pads to firm 70° feet—but softens above 80°C and cannot skive cleanly below 0.5 mm. When drawings demand a 0.15–0.5 mm IP67/IP68 waterproof bezel, electron-beam IXPE (PE foam) takes over.",
            "Open-cell PU sponge is built for breathability (10–80 PPI cooling fan filters and microphone dust screens) rather than water sealing; use hydrolysis-resistant polyether PU in damp environments. For outdoor telecom, ESS cabinets, or EV packs seeing -40 to +120°C and years of UV/ozone, EPDM rubber foam is mandatory.",
          ],
        },
        {
          id: "adhesive-red-lines",
          heading: "2. Adhesive-Backing Red Lines That Prevent Field Failures",
          paragraphs: [
            "Each foam fails differently when paired with the wrong double-sided tape. Open-cell PU lets unsupported transfer tapes (467MP, 9471LE, 9472LE) bleed straight into its pores—always use tissue/PET carrier tapes like DIC 8800CH or 3M 9495LE under 10–15% light nip.",
            "PE foam (~31 mN/m) rejects pure acrylics unless backed with 300LSE (9495LE) or corona-treated, and stretches oval if laminated under high web tension. EPDM migrates paraffinic process oils at 60–85°C, softening barrier-free tissue tapes—specify PET oil-barrier tesa 4965.",
          ],
          bullets: [
            "Never use migratory amine-type pink anti-static EVA for adhesive-backed gaskets; always specify permanent polymer-type ESD EVA.",
            "Rest skived EVA (12–24 h) and micro-tension laminated IXPE/EPDM (24 h) before punching to eliminate dimensional shrink-back.",
          ],
        },
        {
          id: "thick-cutting",
          heading: "3. Clean Vertical Edges on Thick Gaskets & Plain / Selective Backing",
          paragraphs: [
            "Thick soft foams (>5–8 mm) punch with concave beveled walls on standard steel-rule dies. Our shop uses 20°–35° long-bevel thin blades with firm ejection rubber on stepped steel dies up to 10 mm.",
            "All four foams ship plain (non-adhesive), single-sided, double-sided, or perimeter-only adhesive (keeping filter airflow areas open).",
          ],
        },
      ],
      faqs: [
        {
          question: "Can EPDM foam seal against engine oil, diesel fuel, or grease?",
          answer:
            "Strictly no. EPDM resists water, steam, and dilute acids/alkalis, but swells rapidly in mineral oils and fuels. Use silicone, NBR, or FKM for oil-immersed gaskets.",
        },
        {
          question: "Why did an adhesive-backed PU sponge turn sticky and crumble after 2 years?",
          answer:
            "That is ester hydrolysis caused by using polyester PU in humid or condensing air. Always specify polyether PU for damp service or switch to closed-cell EVA/EPDM.",
        },
      ],
      ctaHeading: "Request Free Foam Swatch Cards (Plain & Adhesive-Backed)",
      ctaSubtitle:
        "Tell us your environment, thickness, and compression needs—we will send EVA, IXPE, PU, and EPDM sample swatches with matched 3M/tesa/DIC backing.",
    },
    ...GUIDES_BATCH2_EN,
  },
};
