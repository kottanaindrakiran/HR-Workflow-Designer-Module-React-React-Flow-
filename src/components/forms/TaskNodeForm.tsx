import type { TaskNodeData } from "../../types/workflow";
import { useWorkflowStore } from "../../store/useWorkflowStore";

interface Props {
  nodeId: string;
  data: TaskNodeData;
}

export const TaskNodeForm: React.FC<Props> = ({ nodeId, data }) => {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  const handleChange = (field: keyof TaskNodeData, value: any) => {
    updateNodeData(nodeId, { [field]: value });
  };

  const handleCustomFieldChange = (key: string, value: string) => {
    updateNodeData(nodeId, {
      customFields: { ...data.customFields, [key]: value },
    });
  };

  return (
    <div className="p-4 flex flex-col gap-2">
      <h3 className="font-semibold text-sm mb-2">Task Node</h3>

      <label className="text-xs">
        Title*
        <input
          value={data.label}
          onChange={(e) => handleChange("label", e.target.value)}
          className="w-full border px-2 py-1 text-sm"
        />
      </label>

      <label className="text-xs">
        Description
        <textarea
          value={data.description ?? ""}
          onChange={(e) => handleChange("description", e.target.value)}
          className="w-full border px-2 py-1 text-sm"
        />
      </label>

      <label className="text-xs">
        Assignee
        <input
          value={data.assignee ?? ""}
          onChange={(e) => handleChange("assignee", e.target.value)}
          className="w-full border px-2 py-1 text-sm"
        />
      </label>

      <label className="text-xs">
        Due Date
        <input
          type="date"
          value={data.dueDate ?? ""}
          onChange={(e) => handleChange("dueDate", e.target.value)}
          className="w-full border px-2 py-1 text-sm"
        />
      </label>

      {/* simple custom fields – e.g., 2 rows for now */}
      <div className="mt-2">
        <div className="text-xs font-medium mb-1">Custom Fields</div>
        {Object.entries(data.customFields).map(([k, v]) => (
          <div key={k} className="flex gap-1 mb-1">
            <input
              value={k}
              readOnly
              className="border px-2 py-1 text-xs w-1/3 bg-gray-50"
            />
            <input
              value={v}
              onChange={(e) => handleCustomFieldChange(k, e.target.value)}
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
              if (key && !data.customFields[key]) {
                handleCustomFieldChange(key, "");
                e.target.value = "";
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};
