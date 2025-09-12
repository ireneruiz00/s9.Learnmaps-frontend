import React from "react";
import { useNavigate } from "react-router-dom";

type Props = {
  roadmap: any
}

export const LearnmapCard: React.FC<Props> = ({ roadmap }) => {
  const navigate = useNavigate()

  return (
    <div className="border rounded p-4 bg-white shadow">
      <h3 className="font-semibold">{roadmap.title}</h3>
      <p className="text-sm text-gray-600">{roadmap.description}</p>
      <div className="mt-3 flex justify-between items-center">
        <span className="text-xs text-gray-500">{roadmap.visibility}</span>
        <button className="text-blue-600 text-sm" onClick={() => navigate(`/roadmaps/${roadmap._id}`)}>
          Open
        </button>
      </div>
    </div>
  )
}