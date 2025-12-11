import React from "react";
import { Handle, Position } from "reactflow";
import type { AutomatedNodeData } from "../../types/workflow";

interface Props {
  data: AutomatedNodeData;
}

export const AutomatedNode: React.FC<Props> = ({ data }) => {
  return (
    <div className="px-4 py-2 shadow-md rounded-md bg-white border-2 border-purple-400">
      <div className="flex">
        <div className="rounded-full w-12 h-12 flex justify-center items-center bg-purple-500">
          <span className="text-white font-bold">Au</span>
        </div>
        <div className="ml-2">
          <div className="text-lg font-bold">{data.label}</div>
          <div className="text-gray-500">Automated</div>
        </div>
      </div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};
