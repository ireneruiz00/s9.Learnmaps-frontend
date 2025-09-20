import React from "react";
import { useNavigate } from "react-router-dom";

type Props = {
  learnmap: any
}

export const LearnmapCard: React.FC<Props> = ({ learnmap }) => {
  const navigate = useNavigate()

  return (
    <div
        className="border rounded p-4 bg-white shadow cursor-pointer hover:shadow-md transition"
        onDoubleClick={() => navigate(`/learnmap/${learnmap._id}`)}
      >
      <h3 className="font-semibold">{learnmap.title}</h3>
      <p className="text-sm text-gray-600">{learnmap.description}</p>
      <div className="mt-3 flex justify-between items-center">
        <span className="text-xs text-gray-500">{learnmap.visibility}</span>
        <button className="text-blue-600 text-sm" onClick={() => navigate(`/learnmap/${learnmap._id}`)}>
          Open
        </button>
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
    </div>
  )
}