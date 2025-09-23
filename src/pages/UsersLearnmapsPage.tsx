import React, { useEffect, useState } from "react";
import { getMyLearnmaps } from "../services/learnmapService";
import { CreateLearnmapButton } from "../components/Learnmap/CreateLearnmapButton";
import { LearnmapCard } from "../components/shared/LearnmapCard";
import { LearnmapFiltersBar } from "../components/shared/LearnmapFiltersBar";
import type { Learnmap } from "../types/learnmapType";

export const UsersLearnmapsPage: React.FC = () => {
  const [learnmaps, setLearnmaps] = useState<Learnmap[]>([])
  const [filtered, setFiltered] = useState<Learnmap[]>([])
  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterVisibility, setFilterVisibility] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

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

  const handleUpdate = (updated: Learnmap) => {
    setLearnmaps((prev) => prev.map((lm) => (lm._id === updated._id ? updated : lm)));
    setFiltered((prev) => prev.map((lm) => (lm._id === updated._id ? updated : lm)));
  };

  const handleDelete = (id: string) => {
    setLearnmaps((prev) => prev.filter((lm) => lm._id !== id));
    setFiltered((prev) => prev.filter((lm) => lm._id !== id));
  };

  const filteredLearnmaps = learnmaps.filter((lm) => {
    let matches = true;

    if (filterCategory) {
      matches =
        matches &&
        typeof lm.category === "object" &&
        lm.category?._id === filterCategory;
    }

    if (filterVisibility) {
      matches = matches && lm.visibility === filterVisibility;
    }

    if (filterStatus) {
      matches = matches && lm.status === filterStatus;
    }

    if (search) {
      const lower = search.toLowerCase();
      matches =
        matches &&
        (lm.title?.toLowerCase().includes(lower) ||
          lm.description?.toLowerCase().includes(lower) ||
          lm.tags?.some((t) => t.toLowerCase().includes(lower)));
    }

    return matches;
  });

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Your MindMaps</h1>
        <CreateLearnmapButton />
      </div>

      {/* 🔎 Nuevo componente reutilizable */}
      <LearnmapFiltersBar
        search={search}
        setSearch={setSearch}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        filterVisibility={filterVisibility}
        setFilterVisibility={setFilterVisibility}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        learnmaps={learnmaps}
      />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {/* Active */}
          <h2 className="text-xl font-semibold mb-3">Active Learnmaps</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {filteredLearnmaps
              .filter((lm) => lm.status !== "completed")
              .map((r) => (
                <LearnmapCard
                  key={r._id}
                  learnmap={r}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                />
              ))}
          </div>

          {/* Completed */}
          <h2 className="text-xl font-semibold mb-3">Completed Learnmaps</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredLearnmaps
              .filter((lm) => lm.status === "completed")
              .map((r) => (
                <LearnmapCard
                  key={r._id}
                  learnmap={r}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                />
              ))}
          </div>
        </>
      )}
    </div>
  )
}