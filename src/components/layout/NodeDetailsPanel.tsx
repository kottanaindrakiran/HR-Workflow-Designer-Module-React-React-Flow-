import { useWorkflowStore } from "../../store/useWorkflowStore";
import { StartNodeForm } from "../forms/StartNodeForm";
import { TaskNodeForm } from "../forms/TaskNodeForm";
import { ApprovalNodeForm } from "../forms/ApprovalNodeForm";
import { AutomatedNodeForm } from "../forms/AutomatedNodeForm";
import { EndNodeForm } from "../forms/EndNodeForm";

export const NodeDetailsPanel: React.FC = () => {
  const { nodes, selectedNodeId } = useWorkflowStore();
  const node = nodes.find((n) => n.id === selectedNodeId);

  if (!node) {
    return (
      <div className="p-4 text-sm text-gray-500">
        Select a node to edit its configuration.
      </div>
    );
  }

  const data = node.data;

  switch (data.kind) {
    case "start":
      return <StartNodeForm nodeId={node.id} data={data} />;
    case "task":
      return <TaskNodeForm nodeId={node.id} data={data} />;
    case "approval":
      return <ApprovalNodeForm nodeId={node.id} data={data} />;
    case "automated":
      return <AutomatedNodeForm nodeId={node.id} data={data} />;
    case "end":
      return <EndNodeForm nodeId={node.id} data={data} />;
    default:
      return null;
  }
};
