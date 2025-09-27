import React, { useState } from "react";
import { useAuth } from "../../auth/AuthProvider";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogHeader, DialogTitle, DialogContent } from "../ui/Dialog";
import LearnMapForm, { type LearnmapFormValues } from "../Learnmap/LearnmapForm";
import { updateLearnmap, deleteLearnmap } from "../../services/learnmapService";
import type { Learnmap } from "../../types/learnmapType";

type Props = {
  learnmap: Learnmap;
  onUpdate?: (updated: Learnmap) => void;
  onDelete?: (id: string) => void;
  readOnly?: boolean;
  onCardClick?: () => void;
};

export const LearnmapCard: React.FC<Props> = ({ 
  learnmap, 
  onUpdate, 
  onDelete, 
  readOnly = false,
  onCardClick 
}) => {
  const navigate = useNavigate();
  const [editOpen, setEditOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { profile } = useAuth(); // Cambio de 'user' a 'profile'

  // Verificar ownership usando el profile del backend
  const isOwner = profile?._id === (typeof learnmap.user === 'string' ? learnmap.user : learnmap.user._id);
  const finalReadOnly = readOnly || !isOwner;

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
    if (finalReadOnly) return;
    try {
      const newStatus = learnmap.status === "completed" ? "active" : "completed";
      const updated = await updateLearnmap(learnmap._id, { ...learnmap, status: newStatus });
      onUpdate?.(updated);
    } catch (err) {
      console.error(err);
      alert("Error updating status");
    }
  };

  const handleCardClick = () => {
    if (onCardClick) {
      onCardClick();
    } else {
      // Comportamiento por defecto (para tus learnmaps)
      navigate(`/learnmap/${learnmap._id}`, { state: { readOnly: finalReadOnly } });
    }
  };

  // Helper para obtener el username del autor
  const getAuthorUsername = () => {
    if (typeof learnmap.user === 'string') {
      return 'Unknown'; // Si solo tenemos el ID, no podemos mostrar el username
    }
    return learnmap.user.username || `${learnmap.user.firstName} ${learnmap.user.lastName}`;
  };

  return (
    <>
      <div
        className={`rounded-2xl shadow-md hover:shadow-lg transition-all p-5 cursor-pointer border 
          ${learnmap.status === "completed" ? "bg-[#034C53]/70 text-white border-transparent" : "bg-white border-gray-100"} 
          flex flex-col justify-between h-full`}
        onDoubleClick={handleCardClick}
      >
        <div>
          <div className="flex justify-between items-start">
            <div>
              <h3 className={`font-semibold text-lg ${learnmap.status === "completed" ? "line-through text-white/80" : "text-gray-800"}`}>
                {learnmap.title}
              </h3>
              <p className={`text-sm mt-1 ${learnmap.status === "completed" ? "text-white/70" : "text-gray-500"}`}>
                {learnmap.description}
              </p>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full ${learnmap.status === "completed" ? "bg-white/20 text-white" : "bg-gray-100 text-gray-700"}`}>
              {typeof learnmap.category === 'string' ? 'Category' : learnmap.category?.category || "Uncategorized"}
            </span>
          </div>

          {learnmap.tags?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {learnmap.tags.map((tag: string, i: number) => (
                <span key={i} className={`text-xs px-2 py-1 rounded-full ${learnmap.status === "completed" ? "bg-white/20 text-white" : "bg-[#034C53]/10 text-[#034C53]"}`}>
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className={`mt-4 text-xs ${learnmap.status === "completed" ? "text-white/70" : "text-gray-500"}`}>
            Visibility: <span className="font-medium">{learnmap.visibility}</span>
          </div>

          {/* Mostrar el autor si no es el owner */}
          {finalReadOnly && typeof learnmap.user !== 'string' && (
            <div className={`mt-2 text-xs ${learnmap.status === "completed" ? "text-white/70" : "text-gray-500"}`}>
              Created by: <span className="font-medium">{getAuthorUsername()}</span>
            </div>
          )}
        </div>

        {/* Solo mostrar controles si NO es finalReadOnly */}
        {!finalReadOnly && (
          <div className="mt-5 flex justify-between items-center">
            <label className="flex items-center gap-2 text-xs cursor-pointer select-none">
              <input type="checkbox" checked={learnmap.status === "completed"} onChange={toggleCompleted} className="w-4 h-4" />
              Completed
            </label>

            <div className="flex gap-4">
              <button className="text-sm font-medium text-[#034C53]" onClick={() => setEditOpen(true)}>Edit</button>
              <button className="text-sm font-medium text-red-800/80" onClick={() => onDelete?.(learnmap._id)}>Delete</button>
            </div>
          </div>
        )}

        {/* Mostrar mensaje de "double-click to view" si es readOnly */}
        {finalReadOnly && (
          <div className="mt-5 text-center">
            <p className={`text-xs ${learnmap.status === "completed" ? "text-white/70" : "text-gray-500"}`}>
              Double-click to view in read-only mode
            </p>
          </div>
        )}
      </div>

      {/* Solo mostrar popup de edición si NO es finalReadOnly */}
      {!finalReadOnly && (
        <Dialog open={editOpen} onOpenChange={setEditOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Learnmap</DialogTitle>
            </DialogHeader>

            <LearnMapForm
              defaultValues={{
                ...learnmap,
                category: typeof learnmap.category === 'string' ? learnmap.category : learnmap.category?._id || ""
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
      )}
    </>
  );
};

