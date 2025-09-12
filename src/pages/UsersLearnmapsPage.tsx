import React, { useEffect, useState } from "react";
import { fetchLearnmaps } from "../api/learnmapApi";
import { CreateLearnmapButton } from "../components/Learnmap/CreateLearnmapButton";
import { LearnmapCard } from "../components/shared/LearnmapCard";

export const RoadmapsPage: React.FC = () => {
  const [roadmaps, setRoadmaps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchLearnmaps()
      .then((data) => mounted && setRoadmaps(data))
      .catch((e) => console.error(e))
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, []);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Tus roadmaps</h1>
        <CreateLearnmapButton />
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {roadmaps.map((r) => (
            <LearnmapCard key={r._id} roadmap={r} />
          ))}
        </div>
      )}
    </div>
  );
}