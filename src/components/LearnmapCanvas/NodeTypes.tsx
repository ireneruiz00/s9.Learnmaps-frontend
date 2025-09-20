import React from "react";
import { Handle, Position } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";

type NodeData = {
  label: string;
  color?: string;
  checked?: boolean;
  onChange?: (d: any) => void;
}

export const CustomNode: React.FC<NodeProps> = ({ data, selected }) => {
  const nodeData = data as NodeData;
  return (
    <div 
      className={`rounded p-3 shadow-lg border-2 transition-all ${selected ? 'border-blue-500' : 'border-transparent'}`}
      style={{ 
        minWidth: 120, 
        background: nodeData.color || "#A0AEC0",
        cursor: 'pointer'
      }}
    >
      <div className="text-white font-medium text-sm mb-2">
        {nodeData.label || "New node"}
      </div>
      
      <div className="text-xs text-white/80">
        <label className="flex items-center gap-1">
          <input 
            type="checkbox"
            checked={!!nodeData.checked}
            onChange={(e) => nodeData.onChange?.({ ...nodeData, checked: e.target.checked })}
            className="w-3 h-3"
          />
          Done
        </label>
      </div>
      
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
};

export const nodeTypes = {
  custom: CustomNode
}