import React from "react";
import { NavLink, useParams } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
import { LearnmapCanvas } from "../components/LearnmapCanvas/LearnmapCanvas";
import { useLearnmap } from "../hooks/useLearnmap";

export const LearnmapCanvasPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const { learnmap } = useLearnmap(id || ""); // Usar el hook para obtener datos


  if (user === undefined) {
    return <div>Loading authentication...</div>
  }

  if (!id) return <div>Id not provided</div>
  return (
    <>
      <NavLink to="/your-learnmaps" className="text-[#034C53] hover:text-[#034C53]/70 m-5 inline-block">
      &larr; Back to your learnmaps
      </NavLink>
      <div className="p-2">
        <h1 className="text-xl font-bold mb-4 px-5">{learnmap?.title || "Learnmap"}</h1>
        <LearnmapCanvas learnmapId={id} />
      </div>
    </>
  )
}