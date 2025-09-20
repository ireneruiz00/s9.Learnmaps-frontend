import React, { useState } from "react";
import { Dialog, DialogHeader, DialogTitle, DialogContent } from "../ui/Dialog";
import LearnMapForm from "./LearnmapForm";
import { createLearnmap } from "../../services/learnmapService";
import type { LearnmapPayload } from "../../services/learnmapService";
import { useNavigate } from "react-router-dom";
import type { LearnmapFormValues } from "./LearnmapForm";

interface CreateLearnmapDialogProps {
  open: boolean
  onClose: () => void
}

const CreateLearnmapDialog: React.FC<CreateLearnmapDialogProps> = ({ open, onClose }) => {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleCreate = async (values: LearnmapFormValues) => {
    setLoading(true)
    try {
      // payload: tags empty (canvas will be created later)
      const payload: LearnmapPayload = {
        title: values.title,
        category: values.category,
        description: values.description || "",
        visibility: values.visibility,
        tags: values.tags || [], // tu schema actual; backend acepta tags (vacío)
        status: "active",
      }

      const learnmap = await createLearnmap(payload)
      onClose()
      // redirige al canvas (usa id devuelto)
      navigate(`/learnmap/${learnmap._id}`)
    } catch (err) {
      console.error(err)
      alert("Error creando learnmap")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create new learnmap</DialogTitle>
        </DialogHeader>
        <LearnMapForm onSubmit={handleCreate} />
        {loading && <p className="text-sm text-gray-500 mt-2">Creating...</p>}
      </DialogContent>
    </Dialog>
  )
}

export default CreateLearnmapDialog