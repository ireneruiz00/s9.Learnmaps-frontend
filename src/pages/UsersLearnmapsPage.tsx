import React, { useEffect, useState } from "react";
import { getMyLearnmaps } from "../services/learnmapService";
import { CreateLearnmapButton } from "../components/Learnmap/CreateLearnmapButton";
import { LearnmapCard } from "../components/shared/LearnmapCard";
import type { Learnmap } from "../types/learnmapType";

export const UsersLearnmapsPage: React.FC = () => {
  const [learnmaps, setLearnmaps] = useState<Learnmap[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    
    const loadLearnmaps = async () => {
      try {
        const data = await getMyLearnmaps()
        if (mounted) setLearnmaps(data)
      } catch (e) {
        console.error("Error fetching learnmaps:", e)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadLearnmaps()
    return () => {
      mounted = false
    }
  }, [])

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Your MindMaps</h1>
        <CreateLearnmapButton />
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {learnmaps.map((r) => (
            <LearnmapCard key={r._id} learnmap={r} />
          ))}
        </div>
      )}
    </div>
  )
}