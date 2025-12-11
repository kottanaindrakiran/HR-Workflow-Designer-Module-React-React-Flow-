import type { StartNodeData } from "../../types/workflow";
import { useWorkflowStore } from "../../store/useWorkflowStore";

interface Props {
  nodeId: string;
  data: StartNodeData;
}

export const StartNodeForm: React.FC<Props> = ({ nodeId, data }) => {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  const handleChange = (field: keyof StartNodeData, value: any) => {
    updateNodeData(nodeId, { [field]: value });
  };

  return (
    <div className="p-4 flex flex-col gap-2">
      <h3 className="font-semibold text-sm mb-2">Start Node</h3>

      <label className="text-xs">
        Title*
        <input
          value={data.label}
          onChange={(e) => handleChange("label", e.target.value)}
          className="w-full border px-2 py-1 text-sm"
        />
      </label>

      {/* Metadata as simple key-value pairs */}
      <div className="mt-2">
        <div className="text-xs font-medium mb-1">Metadata</div>
        {Object.entries(data.metadata).map(([k, v]) => (
          <div key={k} className="flex gap-1 mb-1">
            <input
              value={k}
              readOnly
              className="border px-2 py-1 text-xs w-1/3 bg-gray-50"
            />
            <input
              value={v}
              onChange={(e) => handleChange("metadata", { ...data.metadata, [k]: e.target.value })}
              className="border px-2 py-1 text-xs flex-1"
            />
          </div>
        ))}
        {/* one blank row */}
        <div className="flex gap-1 mb-1">
          <input
            placeholder="key"
            className="border px-2 py-1 text-xs w-1/3"
            onBlur={(e) => {
              const key = e.target.value.trim();
              if (key && !data.metadata[key]) {
                handleChange("metadata", { ...data.metadata, [key]: "" });
                e.target.value = "";
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};
