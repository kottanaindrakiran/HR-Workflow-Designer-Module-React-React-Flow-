import type { AutomationAction } from "../types/workflow";

const MOCK_AUTOMATIONS: AutomationAction[] = [
  { id: "send_email", label: "Send Email", params: ["to", "subject"] },
  {
    id: "generate_doc",
    label: "Generate Document",
    params: ["template", "recipient"],
  },
];

export const getAutomations = async (): Promise<AutomationAction[]> => {
  // simulate network
  await new Promise((r) => setTimeout(r, 300));
  return MOCK_AUTOMATIONS;
};
