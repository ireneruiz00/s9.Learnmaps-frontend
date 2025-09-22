import React, { useState } from "react";
import { Button }  from "../../../components/ui/button";
import CreateLearnmapDialog from "./CreateLearnmapDialog";

type CreateLearnmapButtonProps = {
  collapsed?: boolean
}

export const CreateLearnmapButton: React.FC<CreateLearnmapButtonProps> = ({ collapsed }) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        variant="default"
        className={`
          flex items-center justify-center gap-2 rounded-xl transition-all shadow-sm
          bg-[#034C53] text-white hover:bg-[#034C53]/80
          ${collapsed ? "w-10 h-10 p-0" : "px-4 py-2"}
        `}
      >
        <span className="text-lg text-white">+</span>
        {!collapsed && <span>Create Learnmap</span>}
      </Button>

      <CreateLearnmapDialog open={open} onClose={() => setOpen(false)} />
    </>
  )
}