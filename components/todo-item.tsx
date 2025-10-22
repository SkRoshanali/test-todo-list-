"use client"

import { useState } from "react"
import type { Todo } from "@/app/page"
import { Button } from "@/components/ui/button"

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, updates: Partial<Todo>) => void
}

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(todo.id, { title: editTitle })
      setIsEditing(false)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/20 text-red-300 border-red-500/30"
      case "medium":
        return "bg-amber-500/20 text-amber-300 border-amber-500/30"
      case "low":
        return "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
      default:
        return "bg-slate-500/20 text-slate-300 border-slate-500/30"
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "work":
        return "bg-blue-500/20 text-blue-300"
      case "personal":
        return "bg-purple-500/20 text-purple-300"
      case "shopping":
        return "bg-pink-500/20 text-pink-300"
      case "health":
        return "bg-green-500/20 text-green-300"
      default:
        return "bg-slate-500/20 text-slate-300"
    }
  }

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed

  return (
    <div
      className={`group bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4 hover:border-slate-600/50 transition-all ${todo.completed ? "opacity-60" : ""}`}
    >
      <div className="flex items-start gap-4">
        <button
          onClick={() => onToggle(todo.id)}
          className={`mt-1 flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
            todo.completed ? "bg-emerald-500 border-emerald-500" : "border-slate-600 hover:border-emerald-500"
          }`}
        >
          {todo.completed && (
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="flex-1 bg-slate-700/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white text-sm"
                autoFocus
              />
              <Button onClick={handleSave} size="sm" className="bg-cyan-500 hover:bg-cyan-600">
                Save
              </Button>
            </div>
          ) : (
            <h3
              className={`text-sm font-semibold mb-1 ${todo.completed ? "line-through text-slate-500" : "text-white"}`}
            >
              {todo.title}
            </h3>
          )}

          {todo.description && <p className="text-xs text-slate-400 mb-3 line-clamp-2">{todo.description}</p>}

          <div className="flex flex-wrap gap-2 items-center">
            <span className={`text-xs px-2 py-1 rounded-md border ${getPriorityColor(todo.priority)}`}>
              {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
            </span>
            <span className={`text-xs px-2 py-1 rounded-md ${getCategoryColor(todo.category)}`}>{todo.category}</span>
            {todo.dueDate && (
              <span
                className={`text-xs px-2 py-1 rounded-md ${isOverdue ? "bg-red-500/20 text-red-300" : "bg-slate-700/50 text-slate-300"}`}
              >
                {new Date(todo.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
            title="Edit"
          >
            <svg
              className="w-4 h-4 text-slate-400 hover:text-slate-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
            title="Delete"
          >
            <svg
              className="w-4 h-4 text-slate-400 hover:text-red-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
