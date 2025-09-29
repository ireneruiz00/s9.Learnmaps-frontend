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
    color = "#A0AEC0", // Color por defecto consistente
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
      // layout + default bg solo si NO hay color definido
      className={`${borderClass} rounded p-3 shadow-lg transition-all flex flex-col justify-between cursor-pointer`}
      // style para valores dinámicos: siempre aplicar backgroundColor
      style={{
        width: `${width}px`,
        height: `${height}px`,
        transform: `rotate(${rotation}deg)`,
        backgroundColor: color, // Siempre aplicar el color (ya tiene valor por defecto)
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

      {/* Handles: Posicionamiento absoluto para consistencia */}
      <Handle
        id="top"
        type="target"
        position={Position.Top}
        className="bg-white border border-[#034C53] w-3 h-3 rounded-full"
        style={{ 
          top: '-6px',
          left: '50%',
          transform: 'translateX(-50%)'
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          onDisconnect?.("target");
        }}
      />

      <Handle
        id="bottom"
        type="source"
        position={Position.Bottom}
        className="bg-white border border-[#034C53] w-3 h-3 rounded-full"
        style={{ 
          bottom: '-6px',
          left: '50%',
          transform: 'translateX(-50%)'
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          onDisconnect?.("source");
        }}
      />

      <Handle
        id="left"
        type="target"
        position={Position.Left}
        className="bg-white border border-[#034C53] w-3 h-3 rounded-full"
        style={{ 
          left: '-6px',
          top: '50%',
          transform: 'translateY(-50%)'
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          onDisconnect?.("target");
        }}
      />

      <Handle
        id="right"
        type="source"
        position={Position.Right}
        className="bg-white border border-[#034C53] w-3 h-3 rounded-full"
        style={{ 
          right: '-6px',
          top: '50%',
          transform: 'translateY(-50%)'
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          onDisconnect?.("source");
        }}
      />

    </div>
  );
};

export const nodeTypes = {
  custom: CustomNode,
};