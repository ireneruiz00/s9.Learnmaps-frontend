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

  return (
    <>
      <div
        className="border rounded p-4 bg-white shadow cursor-pointer hover:shadow-md transition"
        onDoubleClick={() => navigate(`/learnmap/${learnmap._id}`)}
      >
        <h3 className="font-semibold">{learnmap.title}</h3>
        <p className="text-sm text-gray-600">{learnmap.description}</p>
        <div className="mt-1 text-sm text-gray-600">
          Category: {learnmap.category?.category || "Unknown"}
        </div>
        <div className="mt-2 flex justify-between items-center text-xs text-gray-500">
          <span>Visibility: {learnmap.visibility}</span>
          <span>Status: {learnmap.status}</span>
        </div>

        <div className="mt-2 flex flex-wrap gap-2">
          {learnmap.tags?.map((tag: string, i: number) => (
            <span
              key={i}
              className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="mt-3 flex justify-end">
          <button
            className="text-blue-600 text-sm"
            onClick={(e) => { e.stopPropagation(); setEditOpen(true); }}
          >
            Edit
          </button>
          <button
            className="text-red-600 text-sm pl-3"
            onClick={(e) => { e.stopPropagation(); handleDelete(); }}
          >
            Delete
          </button>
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
            <button
              className="text-red-600 text-sm"
              onClick={handleDelete}
            >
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