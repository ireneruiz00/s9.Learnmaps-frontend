import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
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
  const [categories, setCategories] = useState<{_id: string, category: string}[]>([])

  const navigate = useNavigate()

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
        category: filterCategory
      })
      setLearnmaps(data)
    } catch (err) {
      console.error("Error fetching learnmaps:", err)
    } finally {
      setLoading(false)
    }
  }

  // Recargar cada vez que cambie search o category
  useEffect(() => {
    loadLearnmaps()
  }, [search, filterCategory])

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Welcome to Learnmaps</h1>
        <p className="text-xl mb-6">What do you want to learn today?</p>
        <CreateLearnmapButton />
        <p className="mt-6 text-gray-600">
          Get inspired and guided by maps created by others
        </p>
      </div>

      {/* Search & Filter */}
      <LearnmapFiltersBar
        search={search}
        setSearch={setSearch}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        filterVisibility="" // no filtramos por visibilidad aquí
        setFilterVisibility={() => {}}
        filterStatus="" // no filtramos por status
        setFilterStatus={() => {}}
        learnmaps={categories.map(c => ({ category: c } as any))} // para mostrar categorías
      />

      {/* Resultados */}
      {loading ? (
        <p>Loading...</p>
      ) : learnmaps.length === 0 ? (
        <p className="text-center text-gray-500">No learnmaps found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {learnmaps.map((lm) => (
            <LearnmapCard key={lm._id} learnmap={lm} />
          ))}
        </div>
      )}
    </div>
  )
}
