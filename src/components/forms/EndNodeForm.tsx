import type { EndNodeData } from "../../types/workflow";
import { useWorkflowStore } from "../../store/useWorkflowStore";

interface Props {
  nodeId: string;
  data: EndNodeData;
}

export const EndNodeForm: React.FC<Props> = ({ nodeId, data }) => {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  const handleChange = (field: keyof EndNodeData, value: any) => {
    updateNodeData(nodeId, { [field]: value });
  };

  return (
    <div className="p-4 flex flex-col gap-2">
      <h3 className="font-semibold text-sm mb-2">End Node</h3>

      <label className="text-xs">
        Title*
        <input
          value={data.label}
          onChange={(e) => handleChange("label", e.target.value)}
          className="w-full border px-2 py-1 text-sm"
        />
      </label>

      <label className="text-xs">
        End Message
        <textarea
          value={data.endMessage ?? ""}
          onChange={(e) => handleChange("endMessage", e.target.value)}
          className="w-full border px-2 py-1 text-sm"
          placeholder="Optional message"
        />
      </label>

      <label className="text-xs flex items-center gap-2">
        <input
          type="checkbox"
          checked={data.summary}
          onChange={(e) => handleChange("summary", e.target.checked)}
        />
        Include Summary
      </label>
    </div>
  );
};
