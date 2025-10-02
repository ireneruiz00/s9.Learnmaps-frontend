import React, { useState } from "react";
import { Button }  from "../ui/shadcn/ui/button";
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
        radius="full"
        padding="tight"
      >
        <span className="text-lg">+</span>
        {!collapsed && <span>Create Learnmap</span>}
      </Button>

      <CreateLearnmapDialog open={open} onClose={() => setOpen(false)} />
    </>
  )
}