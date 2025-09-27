import React from "react";
import type { Learnmap } from "../../types/learnmapType";

type LearnmapFiltersBarProps = {
  search: string;
  setSearch: (value: string) => void;
  filterCategory: string;
  setFilterCategory: (value: string) => void;
  filterVisibility: string;
  setFilterVisibility: (value: string) => void;
  filterStatus: string;
  setFilterStatus: (value: string) => void;
  learnmaps: Learnmap[];
  showVisibilityFilter?: boolean; // Nuevo prop opcional
  showStatusFilter?: boolean; // Nuevo prop opcional
};

export const LearnmapFiltersBar: React.FC<LearnmapFiltersBarProps> = ({
  search,
  setSearch,
  filterCategory,
  setFilterCategory,
  filterVisibility,
  setFilterVisibility,
  filterStatus,
  setFilterStatus,
  learnmaps,
  showVisibilityFilter = true, // Por defecto mostrar
  showStatusFilter = true, // Por defecto mostrar
}) => {
  return (
    <div className="flex flex-wrap gap-4 mb-6">
      {/* Search */}
      <input
        type="text"
        placeholder="Search by title, tags, description..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 flex-1 min-w-[200px] shadow-sm 
                   focus:ring-2 focus:ring-[#034C53]/40 focus:border-[#034C53] outline-none transition"
      />

      {/* Category */}
      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 min-w-[160px] shadow-sm bg-white
                   focus:ring-2 focus:ring-[#034C53]/40 focus:border-[#034C53] outline-none transition cursor-pointer"
      >
        <option value="" className="text-gray-500">All Categories</option>
        {learnmaps
          .map(lm => (typeof lm.category === "object" ? lm.category : null))
          .filter(
            (c, i, arr) =>
              c && arr.findIndex(cat => cat?._id === c._id) === i
          )
          .map(c => (
            <option
              key={c!._id}
              value={c!._id}
              className="py-2 text-gray-700 hover:bg-gray-100"
            >
              {c!.category}
            </option>
          ))}
      </select>

      {/* Visibility - Solo mostrar si showVisibilityFilter es true */}
      {showVisibilityFilter && (
        <select
          value={filterVisibility}
          onChange={(e) => setFilterVisibility(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 min-w-[140px] shadow-sm bg-white
                     focus:ring-2 focus:ring-[#034C53]/40 focus:border-[#034C53] outline-none transition cursor-pointer"
        >
          <option value="">All Visibility</option>
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>
      )}

      {/* Status - Solo mostrar si showStatusFilter es true */}
      {showStatusFilter && (
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 min-w-[140px] shadow-sm bg-white
                     focus:ring-2 focus:ring-[#034C53]/40 focus:border-[#034C53] outline-none transition cursor-pointer"
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      )}
    </div>
  );
};