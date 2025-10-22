"use client"

import { Input } from "@/components/ui/input"

interface TodoFiltersProps {
  filter: "all" | "active" | "completed"
  setFilter: (filter: "all" | "active" | "completed") => void
  sortBy: "date" | "priority" | "name"
  setSortBy: (sort: "date" | "priority" | "name") => void
  searchQuery: string
  setSearchQuery: (query: string) => void
}

export default function TodoFilters({
  filter,
  setFilter,
  sortBy,
  setSortBy,
  searchQuery,
  setSearchQuery,
}: TodoFiltersProps) {
  return (
    <div className="mb-6 space-y-4">
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-slate-500"
            />
          </div>

          <div className="flex gap-2">
            {(["all", "active", "completed"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === f ? "bg-cyan-500 text-white" : "bg-slate-700/50 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "date" | "priority" | "name")}
            className="bg-slate-700/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white text-sm"
          >
            <option value="date">Sort by Date</option>
            <option value="priority">Sort by Priority</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>
      </div>
    </div>
  )
}
