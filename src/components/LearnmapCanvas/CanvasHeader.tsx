import React from "react"
import { Toolbar } from "./Toolbar"
import { NavLink, useParams } from "react-router-dom"
import { useLearnmap } from "../../hooks/useLearnmap"

type Props = {
  onAddNode: () => void
  onSave: () => void
  isSaving: boolean
  hasUnsavedChanges: boolean
  readOnly?: boolean
}

export const CanvasHeader: React.FC<Props> = ({ onAddNode, onSave, isSaving, hasUnsavedChanges, readOnly=false }) => {
    const { id } = useParams<{ id: string }>()
    const { learnmap } = useLearnmap(id || "") 
    
  return (
    <div className="flex items-center justify-between mb-2">
      <NavLink 
        to={readOnly ? "/home" : "/your-learnmaps"} 
        className="text-[#034C53] hover:text-[#034C53]/70 m-5 inline-block"
      >
        &larr; {readOnly ? "Back to discover" : "Back to your learnmaps"}
      </NavLink>

      <h1 className="text-3xl font-bold text-[#034C53] px-5">{learnmap?.title || "Learnmap"}</h1>
      
      {!readOnly && (
        <Toolbar
          onAddNode={onAddNode}
          onSave={onSave}
          isSaving={isSaving}
          hasUnsavedChanges={hasUnsavedChanges}
        />
      )}
      
      {readOnly && <div className="w-[200px]" />}

    </div>
  )
}