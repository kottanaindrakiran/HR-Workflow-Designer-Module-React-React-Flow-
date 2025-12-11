import type { NodeKind, WorkflowNodeData, StartNodeData, TaskNodeData, ApprovalNodeData, AutomatedNodeData, EndNodeData } from "../types/workflow";

export const createDefaultData = (kind: NodeKind, id: string): WorkflowNodeData => {
  const base = { id, label: `${kind.charAt(0).toUpperCase() + kind.slice(1)} Node` };
  switch (kind) {
    case "start":
      return { ...base, kind, metadata: {} } as StartNodeData;
    case "task":
      return { ...base, kind, description: "", assignee: "", dueDate: "", customFields: {} } as TaskNodeData;
    case "approval":
      return { ...base, kind, approverRole: "", autoApproveThreshold: undefined } as ApprovalNodeData;
    case "automated":
      return { ...base, kind, actionId: undefined, params: {} } as AutomatedNodeData;
    case "end":
      return { ...base, kind, endMessage: "", summary: false } as EndNodeData;
  }
};
