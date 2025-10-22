interface TodoStatsProps {
  stats: {
    total: number
    completed: number
    active: number
    highPriority: number
  }
}

export default function TodoStats({ stats }: TodoStatsProps) {
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 border border-cyan-500/30 rounded-xl p-4">
        <div className="text-xs text-cyan-300/70 mb-1">Total Tasks</div>
        <div className="text-2xl font-bold text-cyan-300">{stats.total}</div>
      </div>
      <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/30 rounded-xl p-4">
        <div className="text-xs text-emerald-300/70 mb-1">Completed</div>
        <div className="text-2xl font-bold text-emerald-300">{stats.completed}</div>
      </div>
      <div className="bg-gradient-to-br from-amber-500/20 to-amber-500/5 border border-amber-500/30 rounded-xl p-4">
        <div className="text-xs text-amber-300/70 mb-1">Active</div>
        <div className="text-2xl font-bold text-amber-300">{stats.active}</div>
      </div>
      <div className="bg-gradient-to-br from-red-500/20 to-red-500/5 border border-red-500/30 rounded-xl p-4">
        <div className="text-xs text-red-300/70 mb-1">Completion</div>
        <div className="text-2xl font-bold text-red-300">{completionRate}%</div>
      </div>
    </div>
  )
}
