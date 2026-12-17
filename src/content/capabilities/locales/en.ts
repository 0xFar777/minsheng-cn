import type { CapabilitiesPageContent } from "@/types/site-pages";

export const CAPABILITIES_EN: CapabilitiesPageContent = {
  eyebrow: "Manufacturing & Converting Capabilities",
  heading: "In-House Die-Cutting, Lamination, Slitting & Inspection",
  lead: "Operating for 15 years in Bao'an, Shenzhen with 10 precision machines, 5 automated lines, and 800,000 pcs/day capacity. From original jumbo rolls to finished die-cut parts, every step stays under our own roof with zero trading markup or external outsourcing.",
  badges: [
    "15-Year Bao'an Factory",
    "10 Machines · 5 Automated Lines",
    "800,000 pcs/day Capacity",
    "3–5 Day Free Prototyping",
  ],
  processesLabel: "01 / Live Production Lines",
  processesHeading: "Shop-Floor Production Line Footage",
  processesLead:
    "Unedited clips of our Shenzhen workshop in daily operation — automated die-cutting machines, running lines, and live production pace.",
  videoPendingLabel: "Production line video coming soon",
  processes: [
    { id: "line-01", title: "Production Line 01" },
    { id: "line-02", title: "Production Line 02" },
    { id: "line-03", title: "Production Line 03" },
    { id: "line-04", title: "Production Line 04" },
  ],
  deliveryLabel: "02 / Delivery Formats & Packaging",
  deliveryHeading: "Choose the Format Matched to Your Assembly Line",
  deliveryLead:
    "Different production lines call for different part presentation. Tell us whether you apply by hand, semi-auto dispenser, or SMT feeder so we tooling-match the liner and layout.",
  deliveryColumns: [
    "Delivery Format",
    "Best For",
    "Converting Details",
    "Typical Lead Time",
  ],
  deliveryRows: [
    {
      format: "Kiss-Cut Rolls (Roll Format)",
      bestFor: "Semi-auto label/tape dispensers, SMT pick-and-place, high-volume lines",
      details: "Continuous liner web with matrix weeded cleanly and uniform pitch",
      leadTime: "3–5 days samples · ≤7 days bulk",
    },
    {
      format: "Kiss-Cut Sheets with Pull Tabs",
      bestFor: "Manual electronics assembly, clean protective film peeling, kit packing",
      details: "Multi-up rows per sheet, custom chamfered pull tabs or split backing liners",
      leadTime: "3–5 days samples · ≤7 days bulk",
    },
    {
      format: "Through-Cut Loose Pieces",
      bestFor: "Thick EVA/PE/PU/EPDM foam gaskets, silicone feet, folded Mylar shields",
      details: "Individual punched parts supplied bare or with single/double-sided backing",
      leadTime: "3–5 days samples · ≤7 days bulk",
    },
    {
      format: "Custom Slit Narrow Rolls",
      bestFor: "Bezel bonding, cable wrapping, edge masking, coil & battery tabbing",
      details: "Precision slit widths from stocked master jumbo rolls without outsourcing",
      leadTime: "3–5 days samples · ≤7 days bulk",
    },
  ],
  workflowLabel: "03 / Factory Closed-Loop Workflow",
  workflowHeading: "From Original Jumbo Rolls to Export-Ready Cartons",
  workflowSteps: [
    {
      step: "01 · Drawing & Bonding Review",
      detail: "Verify CAD/DXF/PDF geometry, substrate surface energy, and thermal limits before tooling.",
    },
    {
      step: "02 · Original Master Roll Pick",
      detail: "Pull verified 3M, tesa, DIC, or Crown jumbo rolls directly from Shenzhen stock.",
    },
    {
      step: "03 · Lamination & Slitting",
      detail: "Multi-shaft lamination with surface pretreatment where required, slit to target web width.",
    },
    {
      step: "04 · Die-Cutting & Creasing",
      detail: "Automated kiss-cut, through-cut, or 3D fold scoring on 10 precision presses.",
    },
    {
      step: "05 · Weeding & 3–5 Day Sampling",
      detail: "Strip waste matrix, verify edge cleanliness, and dispatch physical samples for fit check.",
    },
    {
      step: "06 · Counting, Packing & Export",
      detail: "Shrink-wrap, label master cartons, and ship EXW, FOB Shenzhen, or SE Asia DDP within 7 days.",
    },
  ],
  galleryLabel: "04 / Real Shop Floor Tour",
  galleryHeading: "16 Real Photos Across Workshops, Lines, QC & Warehouse",
  galleryLead:
    "Click any photo to open the full-resolution lightbox view across our four facility areas.",
  faqsLabel: "05 / Converting & Procurement FAQ",
  faqsHeading: "Common Questions About Tooling, Backing & Delivery",
  faqs: [
    {
      question: "What drawing files can we send for custom die-cutting?",
      answer:
        "You can send CAD (DWG/DXF) or PDF engineering drawings, or ship a physical sample or hand-sketched dimensions. Our team reviews cut profiles, adhesive selection, and liner release direction before making tooling.",
    },
    {
      question: "Do you outsource lamination, slitting, or die-cutting to sub-shops?",
      answer:
        "No. All raw roll purchasing, multi-shaft lamination, slitting, flatbed/automated die-cutting, weeding, counting, and shrink-wrap packaging run inside our Bao'an, Shenzhen facility.",
    },
    {
      question: "Can you supply bare foam/silicone parts pre-backed with 3M or tesa tape?",
      answer:
        "Yes. We laminate EVA, PE (IXPE/XPE), PU, EPDM, vulcanized Fish Paper, and Mylar PET with verified single- or double-sided tapes—and apply silicone-specific surface primer or Silicone AB adhesive for cured silicone pads.",
    },
    {
      question: "How fast are samples and bulk production orders?",
      answer:
        "Physical samples ship in 3–5 days (samples are free; international freight is covered by the buyer and credited in full on bulk orders placed within 90 days). Standard bulk orders ship within 7 days.",
    },
  ],
  ctaLabel: "Ready for Tooling Review",
  ctaHeading: "Send Your CAD Drawing or Target Specs",
  ctaSubtitle:
    "Share dimensions, mating substrates, temperature limits, and delivery format (roll, sheet, or loose piece) for a fast engineering and factory-direct quote.",
  ctaPrimary: "Go to Contact & Free Samples",
  ctaSecondary: "Browse All Products",
};
