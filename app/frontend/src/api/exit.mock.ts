export type ExitReason = "career" | "relocation" | "personal" | "better_compensation" | "health" | "other";

export type ExitRequestDraft = {
  lastDay: string;
  reason: ExitReason | "";
  notes: string;
  handoverContacts: string[];
  handoverLinks: string[];
  knowledgeAreas: string;
  resignationLetterName?: string;
  assetConfirmations: {
    laptop: boolean;
    idCard: boolean;
    accessories: boolean;
  };
  policyAck: boolean;
  location?: string;
  noticePeriod?: string;
  manager?: string;
};

export const DEFAULT_DRAFT: ExitRequestDraft = {
  lastDay: "",
  reason: "",
  notes: "",
  handoverContacts: [],
  handoverLinks: [],
  knowledgeAreas: "",
  resignationLetterName: undefined,
  assetConfirmations: { laptop: false, idCard: false, accessories: false },
  policyAck: false,
  location: "",
  noticePeriod: "",
  manager: "Alex Morgan"
};

export const EXIT_REASONS: { value: ExitReason, label: string }[] = [
  { value: "career", label: "Career growth" },
  { value: "relocation", label: "Relocation" },
  { value: "personal", label: "Personal" },
  { value: "better_compensation", label: "Better compensation" },
  { value: "health", label: "Health" },
  { value: "other", label: "Other" },
];

export const APPROVAL_CHAIN = [
  { role: "Manager", etaDays: 2 },
  { role: "HR", etaDays: 2 },
  { role: "IT", etaDays: 2 },
  { role: "Finance", etaDays: 2 },
];

export const checklist = [
  { id: "laptop", label: "Return laptop & charger", done: false },
  { id: "idcard", label: "Submit ID card", done: false },
  { id: "handover", label: "Complete knowledge transfer", done: false },
  { id: "finance", label: "Settle reimbursements", done: false },
];
