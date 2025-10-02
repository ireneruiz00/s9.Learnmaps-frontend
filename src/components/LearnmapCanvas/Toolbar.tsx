import React from "react"
import { Button } from "../ui/shadcn/ui/button"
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

      {/* Save button */}
      <Button
        onClick={onSave}
        disabled={!hasUnsavedChanges || isSaving}
        size="icon"
        variant={hasUnsavedChanges ? "default" : "outline"}
      >
        <Save className="h-5 w-5" />
      </Button>

      {/* Add node button */}
      <Button
        onClick={onAddNode}
        size="icon"
        variant="default"
      >
        <Plus className="h-5 w-5" />
      </Button>
    </div>
  )
}
