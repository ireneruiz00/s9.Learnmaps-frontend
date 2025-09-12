// Component optional: could be used for color picker or extra editing panel.
// For brevity hacemos un pequeño panel para cambiar color inline.
import React from "react";

export const NodeEditor: React.FC<{ node: any; onChange: (data: any) => void }> = ({ node, onChange }) => {
  const data = node.data || {};
  return (
    <div className="p-2 border rounded bg-white shadow">
      <div className="mb-2">
        <label className="block text-xs">Color</label>
        <input type="color" value={data.color || "#A0AEC0"} onChange={(e) => onChange({ ...data, color: e.target.value })} />
      </div>
      <div>
        <label className="block text-xs">Texto</label>
        <input className="w-full border rounded px-2 py-1" value={data.label} onChange={(e) => onChange({ ...data, label: e.target.value })} />
      </div>
    </div>
  );
}