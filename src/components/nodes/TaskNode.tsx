import React from "react";
import { Handle, Position } from "reactflow";
import type { TaskNodeData } from "../../types/workflow";

interface Props {
  data: TaskNodeData;
}

export const TaskNode: React.FC<Props> = ({ data }) => {
  return (
    <div className="px-4 py-2 shadow-md rounded-md bg-white border-2 border-blue-400">
      <div className="flex">
        <div className="rounded-full w-12 h-12 flex justify-center items-center bg-blue-500">
          <span className="text-white font-bold">T</span>
        </div>
        <div className="ml-2">
          <div className="text-lg font-bold">{data.label}</div>
          <div className="text-gray-500">Task</div>
        </div>
      </div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};
