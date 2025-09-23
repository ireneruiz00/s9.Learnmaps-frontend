import { LearnmapFiltersBar } from "../components/shared/LearnmapFiltersBar"
import { getMyLearnmaps } from "../services/learnmapService";
import { useState, useEffect } from "react"
import type { Learnmap } from "../types/learnmapType"

function HomePage() {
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
    <LearnmapFiltersBar 
        search={search}
        setSearch={setSearch}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        filterVisibility={filterVisibility}
        setFilterVisibility={setFilterVisibility}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        learnmaps={learnmaps}/>
  )
}

export default HomePage