import React from "react";
import { useParams } from "react-router-dom";
import { LearnmapCanvas } from "../components/LearnmapCanvas/LearnmapCanvas";

export const RoadmapEditorPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  if (!id) return <div>Id no provisto</div>;
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Editor Roadmap</h1>
      <LearnmapCanvas learnmapId={id} />
    </div>
  );
}