import type { ApprovalNodeData } from "../../types/workflow";
import { useWorkflowStore } from "../../store/useWorkflowStore";

interface Props {
  nodeId: string;
  data: ApprovalNodeData;
}

export const ApprovalNodeForm: React.FC<Props> = ({ nodeId, data }) => {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  const handleChange = (field: keyof ApprovalNodeData, value: any) => {
    updateNodeData(nodeId, { [field]: value });
  };

  return (
    <div className="p-4 flex flex-col gap-2">
      <h3 className="font-semibold text-sm mb-2">Approval Node</h3>

      <label className="text-xs">
        Title*
        <input
          value={data.label}
          onChange={(e) => handleChange("label", e.target.value)}
          className="w-full border px-2 py-1 text-sm"
        />
      </label>

      <label className="text-xs">
        Approver Role*
        <input
          value={data.approverRole}
          onChange={(e) => handleChange("approverRole", e.target.value)}
          className="w-full border px-2 py-1 text-sm"
        />
      </label>

      <label className="text-xs">
        Auto-Approve Threshold
        <input
          type="number"
          value={data.autoApproveThreshold ?? ""}
          onChange={(e) => handleChange("autoApproveThreshold", e.target.value ? parseInt(e.target.value) : undefined)}
          className="w-full border px-2 py-1 text-sm"
          placeholder="e.g., 3"
        />
      </label>
    </div>
  );
};
