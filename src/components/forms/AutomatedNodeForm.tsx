import type { AutomatedNodeData } from "../../types/workflow";
import { useWorkflowStore } from "../../store/useWorkflowStore";
import { getAutomations } from "../../api";
import { useEffect, useState } from "react";

interface Props {
  nodeId: string;
  data: AutomatedNodeData;
}

export const AutomatedNodeForm: React.FC<Props> = ({ nodeId, data }) => {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);
  const [automations, setAutomations] = useState<any[]>([]);

  useEffect(() => {
    getAutomations().then(setAutomations);
  }, []);

  const handleChange = (field: keyof AutomatedNodeData, value: any) => {
    updateNodeData(nodeId, { [field]: value });
  };

  const handleParamChange = (key: string, value: string) => {
    updateNodeData(nodeId, {
      params: { ...data.params, [key]: value },
    });
  };

  const selectedAction = automations.find((a) => a.id === data.actionId);

  return (
    <div className="p-4 flex flex-col gap-2">
      <h3 className="font-semibold text-sm mb-2">Automated Node</h3>

      <label className="text-xs">
        Title*
        <input
          value={data.label}
          onChange={(e) => handleChange("label", e.target.value)}
          className="w-full border px-2 py-1 text-sm"
        />
      </label>

      <label className="text-xs">
        Action
        <select
          value={data.actionId ?? ""}
          onChange={(e) => handleChange("actionId", e.target.value || undefined)}
          className="w-full border px-2 py-1 text-sm"
        >
          <option value="">Select Action</option>
          {automations.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}
            </option>
          ))}
        </select>
      </label>

      {selectedAction && (
        <div className="mt-2">
          <div className="text-xs font-medium mb-1">Parameters</div>
          {selectedAction.params.map((param: string) => (
            <div key={param} className="flex gap-1 mb-1">
              <span className="text-xs w-1/3">{param}</span>
              <input
                value={data.params[param] ?? ""}
                onChange={(e) => handleParamChange(param, e.target.value)}
                className="border px-2 py-1 text-xs flex-1"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
