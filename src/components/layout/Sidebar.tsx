import { useWorkflowStore } from "../../store/useWorkflowStore";
import { v4 as uuid } from "uuid";
import type { NodeKind } from "../../types/workflow";
import { createDefaultData } from "../../utils/nodeUtils";

const DEFAULT_POSITION = { x: 100, y: 100 };

export const Sidebar: React.FC = () => {
  const { nodes, setNodes } = useWorkflowStore();

  const addNode = (kind: NodeKind) => {
    const id = uuid();
    const base = {
      id,
      position: {
        x: DEFAULT_POSITION.x + nodes.length * 30,
        y: DEFAULT_POSITION.y + nodes.length * 30,
      },
      data: createDefaultData(kind, id),
      type: kind,
    };
    setNodes([...nodes, base]);
  };

  const onDragStart = (event: React.DragEvent, nodeType: NodeKind) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="p-4 border-r h-full flex flex-col gap-2">
      <h2 className="font-semibold mb-2">Node Types</h2>
      <div
        className="p-2 border rounded cursor-move hover:bg-gray-100"
        onClick={() => addNode("start")}
        draggable
        onDragStart={(event) => onDragStart(event, "start")}
      >
        Start
      </div>
      <div
        className="p-2 border rounded cursor-move hover:bg-gray-100"
        onClick={() => addNode("task")}
        draggable
        onDragStart={(event) => onDragStart(event, "task")}
      >
        Task
      </div>
      <div
        className="p-2 border rounded cursor-move hover:bg-gray-100"
        onClick={() => addNode("approval")}
        draggable
        onDragStart={(event) => onDragStart(event, "approval")}
      >
        Approval
      </div>
      <div
        className="p-2 border rounded cursor-move hover:bg-gray-100"
        onClick={() => addNode("automated")}
        draggable
        onDragStart={(event) => onDragStart(event, "automated")}
      >
        Automated
      </div>
      <div
        className="p-2 border rounded cursor-move hover:bg-gray-100"
        onClick={() => addNode("end")}
        draggable
        onDragStart={(event) => onDragStart(event, "end")}
      >
        End
      </div>
    </div>
  );
};
