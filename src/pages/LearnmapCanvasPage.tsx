import React from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
import { LearnmapCanvas } from "../components/LearnmapCanvas/LearnmapCanvas";

export const LearnmapCanvasPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()

  if (user === undefined) {
    return <div>Loading authentication...</div>
  }

  if (!id) return <div>Id not provided</div>

  return (
    <div className="p-2">
      <LearnmapCanvas learnmapId={id} />
    </div>
  )
}