import React from "react";
import { Button } from "../ui/Button";

export const Toolbar: React.FC<{ 
  onAddNode: () => void; 
  onUndo: () => void; 
  onRedo: () => void; 
  canUndo: boolean; 
  canRedo: boolean;
  onSave: () => void;
  isSaving: boolean;
  hasUnsavedChanges: boolean;
}> = ({ 
  onAddNode, 
  onUndo, 
  onRedo, 
  canUndo, 
  canRedo, 
  onSave, 
  isSaving, 
  hasUnsavedChanges 
}) => {
  return (
    <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 bg-white p-2 rounded shadow">
      <Button onClick={onAddNode}>+ Nodo</Button>
      <Button onClick={onUndo} disabled={!canUndo}>↺ Undo</Button>
      <Button onClick={onRedo} disabled={!canRedo}>↻ Redo</Button>
      <Button 
        onClick={onSave}
        disabled={!hasUnsavedChanges || isSaving}
        className={hasUnsavedChanges ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-400'}
      >
        {isSaving ? 'Saving...' : hasUnsavedChanges ? 'Save Changes' : 'Saved'}
      </Button>
    </div>
  );
}