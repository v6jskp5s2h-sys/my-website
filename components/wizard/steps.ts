export const WIZARD_STEPS = [
  { id: "identity", label: "Business Identity" },
  { id: "contact", label: "Contact & Location" },
  { id: "structure", label: "Structure" },
  { id: "items", label: "Items" },
  { id: "extras", label: "Extras" },
  { id: "review", label: "Review & Generate" },
] as const;

export type WizardStepId = (typeof WIZARD_STEPS)[number]["id"];
