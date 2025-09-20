// Component optional: could be used for color picker or extra editing panel.
// For brevity hacemos un pequeño panel para cambiar color inline.
import React from "react";
import { Button } from "../ui/Button";

export const NodeEditor: React.FC<{
  node: any;
  onChange: (data: any) => void;
  onDelete: () => void;
}> = ({ node, onChange, onDelete }) => {
  const data = node.data || {};

  return (
    <div className="p-3 border rounded bg-white shadow-lg min-w-[200px]">
      <h3 className="text-sm font-bold mb-2">Edit Node</h3>
      
      <div className="mb-3">
        <label className="block text-xs mb-1">Text</label>
        <input 
          className="w-full border rounded px-2 py-1 text-sm"
          value={data.label || ""}
          onChange={(e) => onChange({ ...data, label: e.target.value })}
          placeholder="Node text"
        />
      </div>
      
      <div className="mb-3">
        <label className="block text-xs mb-1">Color</label>
        <input 
          type="color" 
          value={data.color || "#A0AEC0"}
          onChange={(e) => onChange({ ...data, color: e.target.value })}
          className="w-full h-8 rounded border"
        />
      </div>
      
      {/* Status display (read-only) */}
      <div className="mb-3 p-2 bg-gray-50 rounded">
        <div className="text-xs text-gray-600 mb-1">Status</div>
        <div className="text-sm">
          {data.checked ? 
            <span className="text-green-600">✓ Completed</span> : 
            <span className="text-gray-500">○ Pending</span>
          }
        </div>
        <div className="text-xs text-gray-400 mt-1">
          Click the checkbox on the node to change status
        </div>
      </div>
      
      <Button 
        onClick={onDelete}
        className="w-full bg-red-600 hover:bg-red-700 text-xs"
      >
        Delete Node
      </Button>
    </div>
  );
};