import type { WorkflowNode, WorkflowEdge } from "../types/workflow";

export interface SimulationRequest {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

export interface SimulationStep {
  id: string;
  label: string;
  kind: string;
  message: string;
}

export interface SimulationResult {
  steps: SimulationStep[];
  warnings: string[];
}

export const simulateWorkflow = async (
  payload: SimulationRequest
): Promise<SimulationResult> => {
  await new Promise((r) => setTimeout(r, 500));

  // naive: sort nodes, pretend edges give order
  const steps: SimulationStep[] = payload.nodes.map((n) => ({
    id: n.id,
    label: n.data.label,
    kind: n.data.kind,
    message: `Executed node ${n.data.label} (${n.data.kind})`,
  }));

  const warnings: string[] = [];

  // basic validation
  const startCount = payload.nodes.filter((n) => n.data.kind === "start").length;
  if (startCount !== 1) {
    warnings.push("Workflow should have exactly one Start node.");
  }

  if (!payload.nodes.some((n) => n.data.kind === "end")) {
    warnings.push("Workflow should have at least one End node.");
  }

  return { steps, warnings };
};
