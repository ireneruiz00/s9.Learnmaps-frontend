import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../auth/AuthProvider"
import { CreateLearnmapButton } from "../components/Learnmap/CreateLearnmapButton"
import { LearnmapCard } from "../components/shared/LearnmapCard"
import { LearnmapFiltersBar } from "../components/shared/LearnmapFiltersBar"
import { searchLearnmaps, fetchCategories } from "../services/learnmapService"
import type { Learnmap } from "../types/learnmapType"

export default function HomePage() {
  const [learnmaps, setLearnmaps] = useState<Learnmap[]>([])
  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState("")
  const [filterCategory, setFilterCategory] = useState("")
  const [filterStatus, setFilterStatus] = useState("")
  const [categories, setCategories] = useState<{_id: string, category: string}[]>([])

  const navigate = useNavigate()
  const { profile } = useAuth()

  // Cargar categorías
  useEffect(() => {
    fetchCategories().then(setCategories).catch(console.error)
  }, [])

  // Función de búsqueda/filtro
  const loadLearnmaps = async () => {
    setLoading(true)
    try {
      const data = await searchLearnmaps({
        q: search,
        category: filterCategory,
        status: (filterStatus === "active" || filterStatus === "completed") 
          ? filterStatus as "active" | "completed"
          : undefined,
      }) 
      
      // Filtrar learnmaps propios del explorador
      const filteredData = data.filter((lm: Learnmap) => {
        const learnmapUserId = getUserId(lm.user);
        return learnmapUserId !== profile?._id; // Excluir learnmaps propios
      });
      
      setLearnmaps(filteredData)
    } catch (err) {
      console.error("Error fetching learnmaps:", err)
    } finally {
      setLoading(false)
    }
  }

  // Helper function para obtener user ID
  const getUserId = (user: string | { _id: string; firstName: string; lastName: string; username?: string } | undefined) => {
    if (!user) return null;
    return typeof user === 'string' ? user : user._id;
  };

  // Recargar cada vez que cambie search o category
  useEffect(() => {
    if (profile) {
      loadLearnmaps()
    }
  }, [search, filterCategory, filterStatus, profile])

  const handleLearnmapClick = (learnmapId: string) => {
    navigate(`/learnmap/${learnmapId}`, { state: { readOnly: true } })
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Welcome to Recapp</h1>
        <p className="text-lg mb-3">Study smart, map your mind</p>
        <p className="text-2xl mb-6">What do you want to learn today?</p>
        <div className="flex justify-center">
          <CreateLearnmapButton />
        </div>
        <p className="mt-6 text-gray-600">
          Get inspired by maps created by others
        </p>
      </div>

      {/* Search & Filter */}
      <LearnmapFiltersBar
        search={search}
        setSearch={setSearch}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        filterVisibility="" 
        setFilterVisibility={() => {}}
        filterStatus={filterStatus} 
        setFilterStatus={setFilterStatus}
        learnmaps={categories.map(c => ({ category: c } as any))} 
        showVisibilityFilter={false} 
        showStatusFilter={false} 
      />

      {/* Resultados */}
      {loading ? (
        <p className="text-center">Loading...</p>
      ) : learnmaps.length === 0 ? (
        <p className="text-center text-gray-500">No public learnmaps found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {learnmaps.map((lm) => (
            <LearnmapCard 
              key={lm._id} 
              learnmap={lm}
              readOnly={true}
              showCompletedStyle={false}
              onCardClick={() => handleLearnmapClick(lm._id)} 
            />
          ))}
        </div>
      )}
    </div>
  )
}