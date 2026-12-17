export type CapabilityProcessItem = {
  id: string;
  title: string;
  video?: string;
  poster?: string;
  duration?: string;
  uploadDate?: string;
};

export type DeliveryFormatRow = {
  format: string;
  bestFor: string;
  details: string;
  leadTime: string;
};

export type WorkflowStepItem = {
  step: string;
  detail: string;
};

export type PageFaqItem = {
  question: string;
  answer: string;
};

export type CapabilitiesPageContent = {
  eyebrow: string;
  heading: string;
  lead: string;
  badges: readonly string[];
  processesLabel: string;
  processesHeading: string;
  processesLead: string;
  videoPendingLabel: string;
  processes: readonly CapabilityProcessItem[];
  deliveryLabel: string;
  deliveryHeading: string;
  deliveryLead: string;
  deliveryColumns: readonly [string, string, string, string];
  deliveryRows: readonly DeliveryFormatRow[];
  workflowLabel: string;
  workflowHeading: string;
  workflowSteps: readonly WorkflowStepItem[];
  galleryLabel: string;
  galleryHeading: string;
  galleryLead: string;
  faqsLabel: string;
  faqsHeading: string;
  faqs: readonly PageFaqItem[];
  ctaLabel: string;
  ctaHeading: string;
  ctaSubtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
};

export type ContactChecklistItem = {
  title: string;
  detail: string;
};

export type ContactPageContent = {
  eyebrow: string;
  heading: string;
  lead: string;
  channelsLabel: string;
  channelsHeading: string;
  checklistLabel: string;
  checklistHeading: string;
  checklistLead: string;
  checklistItems: readonly ContactChecklistItem[];
  samplePolicyLabel: string;
  samplePolicyHeading: string;
  confidentialityNote: string;
};
