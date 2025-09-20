import React from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
import { LearnmapCanvas } from "../components/LearnmapCanvas/LearnmapCanvas";
import { useLearnmap } from "../hooks/useLearnmap";

export const LearnmapCanvasPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const { learnmap, loading } = useLearnmap(id || ""); // Usar el hook para obtener datos


  if (user === undefined) {
    return <div>Loading authentication...</div>
  }

  if (!id) return <div>Id not provided</div>
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">{learnmap?.title || "Learnmap"}</h1>
      <LearnmapCanvas learnmapId={id} />
    </div>
  )
}