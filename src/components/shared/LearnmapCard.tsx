import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogHeader, DialogTitle, DialogContent } from "../ui/Dialog";
import LearnMapForm, { type LearnmapFormValues } from "../Learnmap/LearnmapForm";
import { updateLearnmap, deleteLearnmap } from "../../services/learnmapService";

type Props = {
  learnmap: any;
  onUpdate?: (updated: any) => void;
  onDelete?: (id: string) => void;
};

export const LearnmapCard: React.FC<Props> = ({ learnmap, onUpdate, onDelete }) => {
  const navigate = useNavigate();
  const [editOpen, setEditOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (values: LearnmapFormValues) => {
    setLoading(true);
    try {
      const updated = await updateLearnmap(learnmap._id, values);
      onUpdate?.(updated);
      setEditOpen(false);
    } catch (err) {
      console.error(err);
      alert("Error updating learnmap");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this learnmap?")) return;
    try {
      await deleteLearnmap(learnmap._id);
      onDelete?.(learnmap._id);
      setEditOpen(false);
    } catch (err) {
      console.error(err);
      alert("Error deleting learnmap");
    }
  };

  const toggleCompleted = async () => {
    try {
      const newStatus = learnmap.status === "completed" ? "active" : "completed";
      const updated = await updateLearnmap(learnmap._id, { ...learnmap, status: newStatus });
      onUpdate?.(updated);
    } catch (err) {
      console.error(err);
      alert("Error updating status");
    }
  };

  return (
    <>
      <div
        className={`rounded-2xl shadow-md hover:shadow-lg transition-all p-5 cursor-pointer border 
          ${learnmap.status === "completed" 
            ? "bg-[#034C53]/70 text-white border-transparent" 
            : "bg-white border-gray-100"} 
          flex flex-col justify-between h-full`}
        onDoubleClick={() => navigate(`/learnmap/${learnmap._id}`)}
      >
        {/* Content wrapper */}
        <div>
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h3
                className={`font-semibold text-lg ${
                  learnmap.status === "completed" ? "line-through text-white/80" : "text-gray-800"
                }`}
              >
                {learnmap.title}
              </h3>
              <p
                className={`text-sm mt-1 ${
                  learnmap.status === "completed" ? "text-white/70" : "text-gray-500"
                }`}
              >
                {learnmap.description}
              </p>
            </div>
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                learnmap.status === "completed"
                  ? "bg-white/20 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {learnmap.category?.category || "Uncategorized"}
            </span>
          </div>

          {/* Tags */}
          {learnmap.tags?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {learnmap.tags.map((tag: string, i: number) => (
                <span
                  key={i}
                  className={`text-xs px-2 py-1 rounded-full ${
                    learnmap.status === "completed"
                      ? "bg-white/20 text-white"
                      : "bg-[#034C53]/10 text-[#034C53]"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Status & Visibility */}
          <div
            className={`mt-4 text-xs ${
              learnmap.status === "completed" ? "text-white/70" : "text-gray-500"
            }`}
          >
            Visibility: <span className="font-medium">{learnmap.visibility}</span>
          </div>
        </div>

        {/* Actions al fondo */}
        <div className="mt-5 flex justify-between items-center">
          <label className="flex items-center gap-2 text-xs cursor-pointer select-none">
            <input
              type="checkbox"
              checked={learnmap.status === "completed"}
              onChange={toggleCompleted}
              onClick={(e) => e.stopPropagation()}
              className="w-4 h-4"
            />
            {learnmap.status === "completed" ? "Completed" : "Active"}
          </label>

          <div className="flex gap-4">
            <button
              className={`text-sm font-medium ${
                learnmap.status === "completed"
                  ? "text-white hover:text-white/80"
                  : "text-[#034C53] hover:text-[#034C53]/70"
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setEditOpen(true);
              }}
            >
              Edit
            </button>
            <button
              className={`text-sm font-medium ${
                learnmap.status === "completed"
                  ? "text-red-800 hover:text-red-800/50"
                  : "text-red-800/80 hover:text-red-800/50"
              }`}
              onClick={(e) => {
                e.stopPropagation();
                handleDelete();
              }}
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Popup edición */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Learnmap</DialogTitle>
          </DialogHeader>

          <LearnMapForm
            defaultValues={{
              ...learnmap,
              category: learnmap.category?._id || ""
            }}
            onSubmit={handleUpdate}
            submitLabel={loading ? "Saving..." : "Save"}
          />

          <div className="mt-4 flex justify-end gap-2">
            <button className="text-red-800 text-sm" onClick={handleDelete}>
              Delete
            </button>
            <button
              className="text-gray-700 text-sm"
              onClick={() => setEditOpen(false)}
            >
              Cancel
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

