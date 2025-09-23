import React from "react"
import { Button } from "../ui/Button"
import { Save, Plus } from "lucide-react"

type Props = {
  onAddNode: () => void
  onSave: () => void
  isSaving: boolean
  hasUnsavedChanges: boolean
}

export const Toolbar: React.FC<Props> = ({
  onAddNode,
  onSave,
  isSaving,
  hasUnsavedChanges,
}) => {
  return (
    <div className="flex items-center gap-3">
      <div className="w-45 h-5 flex items-center">
        {hasUnsavedChanges && (
          <span className="text-yellow-600 text-sm font-medium">
            You have unsaved changes
          </span>
        )}
      </div>
      <Button
        onClick={onSave}
        disabled={!hasUnsavedChanges || isSaving}
        className={`p-2 rounded ${
          hasUnsavedChanges ? "bg-[#034C53] text-white" : "bg-gray-200 text-gray-400"
        }`}
      >
        <Save
          className={`h-5 w-5 ${
            hasUnsavedChanges ? "text-[#034C53]" : "text-gray-400"
          }`}
        />
      </Button>
      <Button 
        onClick={onAddNode} 
        className={`p-2 rounded ${
          hasUnsavedChanges ? "bg-[#034C53] text-white" : "bg-gray-200 text-gray-400"
        }`}
      >
        <Plus className="h-5 w-5 text-[#034C53]" />
      </Button>
    </div>
  )
}