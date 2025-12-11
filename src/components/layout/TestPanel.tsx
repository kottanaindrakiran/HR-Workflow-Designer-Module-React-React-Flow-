import { useState } from "react";
import { useWorkflowStore } from "../../store/useWorkflowStore";
import { simulateWorkflow } from "../../api/simulate";
import type { SimulationResult } from "../../api/simulate";

export const TestPanel: React.FC = () => {
  const { nodes, edges, setNodes, setEdges } = useWorkflowStore();
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRun = async () => {
    setLoading(true);
    const res = await simulateWorkflow({ nodes, edges });
    setResult(res);
    setLoading(false);
  };

  const handleExport = () => {
    const workflow = { nodes, edges };
    const dataStr = JSON.stringify(workflow, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'workflow.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const workflow = JSON.parse(e.target?.result as string);
          if (workflow.nodes && workflow.edges) {
            setNodes(workflow.nodes);
            setEdges(workflow.edges);
          }
        } catch (error) {
          alert('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="p-3 border-t flex flex-col gap-2 text-sm">
      <div className="flex justify-between items-center">
        <span className="font-medium">Workflow Sandbox</span>
        <div className="flex gap-2">
          <button onClick={handleExport}>Export JSON</button>
          <label className="cursor-pointer">
            Import JSON
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>
          <button onClick={handleRun} disabled={loading}>
            {loading ? "Running..." : "Run Simulation"}
          </button>
        </div>
      </div>

      {result && (
        <>
          {result.warnings.length > 0 && (
            <div className="bg-yellow-50 border text-xs p-2">
              <div className="font-semibold mb-1">Validation Warnings</div>
              <ul className="list-disc ml-4">
                {result.warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-2">
            <div className="font-semibold text-xs mb-1">Execution Log</div>
            <ol className="list-decimal ml-4 text-xs">
              {result.steps.map((s) => (
                <li key={s.id}>
                  <strong>{s.label}</strong> – {s.message}
                </li>
              ))}
            </ol>
          </div>
        </>
      )}
    </div>
  );
};
