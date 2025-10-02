import { useEffect, useState } from "react";
import { Button } from "../ui/shadcn/ui/button";

export function NodeEditorSidebar({
  node,
  onChange,
  onClose,
  onDelete,
}: {
  node: any | null;
  onChange: (data: any) => void;
  onClose: () => void;
  onDelete: () => void;
}) {
  const [localData, setLocalData] = useState<any>({});

  useEffect(() => {
    if (node?.data) {
      setLocalData(node.data);
    } else {
      setLocalData({});
    }
  }, [node]);

  if (!node) return null;

  const updateField = (key: string, value: any) => {
    const newData = { ...localData, [key]: value };
    setLocalData(newData);
    onChange(newData);
  };

  return (
    <div className="absolute top-0 right-0 h-full w-72 bg-white border-l p-4 shadow-lg overflow-y-auto z-20">
      <h3 className="text-sm font-bold mb-4">Edit Node</h3>

      {/* Texto */}
      <label className="block text-xs mb-1">Content</label>
      <input
        className="w-full border rounded px-2 py-1 text-sm mb-2"
        value={localData.label || ""}
        onChange={(e) => updateField("label", e.target.value)}
      />

      <div className="flex gap-2 mb-2">
        <input
          type="number"
          value={localData.fontSize || 14}
          onChange={(e) => updateField("fontSize", Number(e.target.value))}
          className="w-16 border rounded px-2 text-sm"
        />
        <Button
          size="sm"
          variant={localData.bold ? "default" : "outline"}
          onClick={() => updateField("bold", !localData.bold)}
        >
          B
        </Button>
        <Button
          size="sm"
          variant={localData.italic ? "default" : "outline"}
          onClick={() => updateField("italic", !localData.italic)}
        >
          I
        </Button>
      </div>

      {/* Color texto */}
      <label className="block text-xs mb-1">Text Color</label>
      <input
        type="color"
        value={localData.textColor || "#ffffff"}
        onChange={(e) => updateField("textColor", e.target.value)}
        className="mb-2"
      />

      {/* Color fondo */}
      <label className="block text-xs mb-1">Background Color</label>
      <input
        type="color"
        value={localData.color || "#034C53"}
        onChange={(e) => updateField("color", e.target.value)}
        className="mb-2"
      />

      {/* Color borde */}
      <label className="block text-xs mb-1">Border Color</label>
      <input
        type="color"
        value={localData.borderColor || "#034C53"}
        onChange={(e) => updateField("borderColor", e.target.value)}
        className="mb-2"
      />

      {/* Tamaño */}
      <label className="block text-xs mb-1">Size</label>
      <div className="flex gap-2 mb-2">
        <input
          type="number"
          value={localData.width || 120}
          onChange={(e) => updateField("width", Number(e.target.value))}
          className="w-20 border rounded px-2 text-sm"
        />
        <input
          type="number"
          value={localData.height || 60}
          onChange={(e) => updateField("height", Number(e.target.value))}
          className="w-20 border rounded px-2 text-sm"
        />
      </div>

      {/* Rotación */}
      <label className="block text-xs mb-1">Rotation</label>
      <input
        type="range"
        min="0"
        max="360"
        value={localData.rotation || 0}
        onChange={(e) => updateField("rotation", Number(e.target.value))}
        className="w-full mb-4"
      />
      <Button
        className="w-full mb-2 bg-red-600 hover:bg-red-700"
        onClick={onDelete}
      >
        Delete Node
      </Button>

      <Button className="w-full bg-[#034C53]" onClick={onClose}>
        OK
      </Button>
    </div>
  );
}