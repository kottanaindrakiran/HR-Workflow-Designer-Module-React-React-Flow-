export type NodeKind =
  | "start"
  | "task"
  | "approval"
  | "automated"
  | "end";

export interface BaseNodeData {
  id: string;
  label: string;
}

export interface StartNodeData extends BaseNodeData {
  kind: "start";
  metadata: Record<string, string>;
}

export interface TaskNodeData extends BaseNodeData {
  kind: "task";
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields: Record<string, string>;
}

export interface ApprovalNodeData extends BaseNodeData {
  kind: "approval";
  approverRole: string;
  autoApproveThreshold?: number;
}

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface AutomatedNodeData extends BaseNodeData {
  kind: "automated";
  actionId?: string;
  params: Record<string, string>;
}

export interface EndNodeData extends BaseNodeData {
  kind: "end";
  endMessage?: string;
  summary: boolean;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData;

import type { Node, Edge } from "reactflow";

export type WorkflowNode = Node<WorkflowNodeData>;
export type WorkflowEdge = Edge;
