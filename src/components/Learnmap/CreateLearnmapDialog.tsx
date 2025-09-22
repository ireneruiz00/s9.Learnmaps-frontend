import React, { useState } from "react";
import { Dialog, DialogHeader, DialogTitle, DialogContent } from "../ui/Dialog";
import LearnMapForm from "./LearnmapForm";
import { createLearnmap } from "../../services/learnmapService";
import type { LearnmapPayload } from "../../services/learnmapService";
import { useNavigate } from "react-router-dom";
import type { LearnmapFormValues } from "./LearnmapForm";

interface CreateLearnmapDialogProps {
  open: boolean;
  onClose: () => void;
}

const CreateLearnmapDialog: React.FC<CreateLearnmapDialogProps> = ({ 
  open, 
  onClose 
}) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCreate = async (values: LearnmapFormValues) => {
    setLoading(true);
    try {
      const payload: LearnmapPayload = {
        title: values.title,
        category: values.category,
        description: values.description || "",
        visibility: values.visibility,
        tags: values.tags || [],
        status: "active",
      };

      const learnmap = await createLearnmap(payload);
      onClose();
      navigate(`/learnmap/${learnmap._id}`);
    } catch (err) {
      console.error(err);
      // You could use a toast notification instead of alert
      alert("Error creating learnmap");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <div className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Learnmap</DialogTitle>
        </DialogHeader>
        <LearnMapForm 
          onSubmit={handleCreate} 
          submitLabel={loading ? "Creating..." : "Create"}
        />
      </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateLearnmapDialog;