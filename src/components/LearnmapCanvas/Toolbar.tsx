import React from "react";
import { Button } from "../ui/Button";

export const Toolbar: React.FC<{ onAddNode: () => void; onUndo: () => void; onRedo: () => void; canUndo: boolean; canRedo: boolean; }> = ({ onAddNode, onUndo, onRedo, canUndo, canRedo }) => {
  return (
    <div className="absolute top-4 left-4 z-20 flex gap-2 bg-white p-2 rounded shadow">
      <Button onClick={onAddNode}>+ Nodo</Button>
      <Button onClick={onUndo} disabled={!canUndo}>↺ Undo</Button>
      <Button onClick={onRedo} disabled={!canRedo}>↻ Redo</Button>
    </div>
  );
};