import React from "react";
import { Handle, Position } from "@xyflow/react";

type NodeData = {
  label: string;
  color?: string;
  checked?: boolean;
  onChange?: (d: any) => void;
};

export const CustomNode: React.FC<{ data: NodeData }> = ({ data }) => {
  return (
    <div className="rounded p-2 shadow" style={{ minWidth: 150, background: data.color || "#A0AEC0" }}>
      <input
        className="w-full bg-transparent font-semibold text-white outline-none"
        value={data.label}
        onChange={(e) => data.onChange?.({ ...data, label: e.target.value })}
      />
      <div className="mt-2 text-sm text-white">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={!!data.checked}
            onChange={(e) => data.onChange?.({ ...data, checked: e.target.checked })}
          />
          Completado
        </label>
      </div>

      <Handle type="target" position={Position.Top} id="top" style={{ background: "#555" }} />
      <Handle type="source" position={Position.Bottom} id="bottom" style={{ background: "#555" }} />
    </div>
  );
};

export const nodeTypes = { custom: CustomNode }