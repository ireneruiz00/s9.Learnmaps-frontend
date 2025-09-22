import React, { useState } from "react";
import { Button } from "../ui/Button";
import CreateLearnmapDialog from "./CreateLearnmapDialog";

export const CreateLearnmapButton: React.FC = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>+ Create Learnmap</Button>
      <CreateLearnmapDialog open={open} onClose={() => setOpen(false)} />
    </>
  )
}