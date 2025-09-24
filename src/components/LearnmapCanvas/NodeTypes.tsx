// CustomNode.tsx
import React from "react";
import { Handle, Position } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";

type NodeData = {
  label?: string;
  color?: string;         // background color (user)
  textColor?: string;     // text color
  borderColor?: string | null;   // user border color (null = no custom border)
  checked?: boolean;
  fontSize?: number;
  bold?: boolean;
  italic?: boolean;
  width?: number;
  height?: number;
  rotation?: number;
  onChange?: (d: any) => void;
  onContextMenu?: (e: React.MouseEvent, nodeId: string) => void;
  onDisconnect?: (direction: "source" | "target") => void; // llamada al hacer doble click en un handle
};

export const CustomNode: React.FC<NodeProps> = ({ id, data, selected }) => {
  const nodeData = (data || {}) as NodeData;

  const {
    label = "New node",
    color,
    textColor = "#ffffff",
    borderColor = null, // <-- si es null = no border visible por defecto
    checked = false,
    fontSize = 14,
    bold = false,
    italic = false,
    width = 140,
    height = 80,
    rotation = 0,
    onChange,
    onContextMenu,
    onDisconnect,
  } = nodeData;

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    onChange?.({ ...nodeData, checked: e.target.checked });
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    onContextMenu?.(e, id);
  };

  // Border class: si usuario NO ha elegido borderColor usamos la clase de selección;
  // si sí eligió borderColor lo aplicamos por style para que tenga prioridad (user choice).
  const borderClass = borderColor ? "border-2 border-transparent" : (selected ? "border-2 border-[#034C53]" : "border-2 border-transparent");

  return (
    <div
      onContextMenu={handleContextMenu}
      role="button"
      // layout + default bg via clase para el caso sin color elegido (bg por defecto)
      className={`${borderClass} rounded p-3 shadow-lg transition-all flex flex-col justify-between cursor-pointer ${!color ? "bg-[#034C53]/10" : ""}`}
      // style solo para valores arbitrarios en runtime: tamaño, rotación y override de color/border si el usuario los eligió
      style={{
        width: `${width}px`,
        height: `${height}px`,
        transform: `rotate(${rotation}deg)`,
        ...(color ? { backgroundColor: color } : {}),
        ...(borderColor ? { borderColor: borderColor } : {}),
      }}
    >
      <div
        className="mb-2 overflow-hidden text-ellipsis whitespace-nowrap"
        style={{
          fontSize: `${fontSize}px`,
          fontWeight: bold ? 700 : 500,
          fontStyle: italic ? "italic" : "normal",
          color: textColor,
        }}
      >
        {label}
      </div>

      <div className="text-xs" onClick={(e) => e.stopPropagation()}>
        <label className="flex items-center gap-2 select-none">
          <input
            type="checkbox"
            checked={!!checked}
            onChange={handleCheckbox}
            className="w-4 h-4"
          />
          <span style={{ color: textColor }}>Done</span>
        </label>
      </div>

      {/* Handles: top/bottom siempre, left/right también (con pequeño offset para visibilidad).
          Añadimos onDoubleClick para desconectar edges provenientes/destinos del nodo. */}
      <Handle
        id="top"
        type="target"
        position={Position.Top}
        className="bg-white border border-[#034C53] w-3 h-3 rounded-full"
      />

      <Handle
        id="bottom"
        type="source"
        position={Position.Bottom}
        className="bg-white border border-[#034C53] w-3 h-3 rounded-full"
      />

      <Handle
        id="left"
        type="target"
        position={Position.Left}
        className="bg-white border border-[#034C53] w-3 h-3 rounded-full"
        onDoubleClick={(e) => {
          e.stopPropagation();
          onDisconnect?.("target");
        }}
        style={{ transform: "translateX(-50%)" }}
      />

      <Handle
        id="right"
        type="source"
        position={Position.Right}
        className="bg-white border border-[#034C53] w-3 h-3 rounded-full"
        onDoubleClick={(e) => {
          e.stopPropagation();
          onDisconnect?.("source");
        }}
        style={{ transform: "translateX(50%)" }}
      />
    </div>
  );
};

export const nodeTypes = {
  custom: CustomNode,
};



