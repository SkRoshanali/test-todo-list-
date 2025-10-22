"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface TodoInputProps {
  onAdd: (
    title: string,
    description: string,
    priority: "low" | "medium" | "high",
    dueDate: string,
    category: string,
  ) => void
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium")
  const [dueDate, setDueDate] = useState("")
  const [category, setCategory] = useState("work")
  const [expanded, setExpanded] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim()) {
      onAdd(title, description, priority, dueDate, category)
      setTitle("")
      setDescription("")
      setPriority("medium")
      setDueDate("")
      setCategory("work")
      setExpanded(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-slate-600/50 transition-colors">
        <div className="flex gap-3 mb-4">
          <Input
            type="text"
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 bg-slate-700/50 border-slate-600/50 text-white placeholder:text-slate-500"
            onFocus={() => setExpanded(true)}
          />
          <Button type="submit" disabled={!title.trim()} className="bg-cyan-500 hover:bg-cyan-600 text-white px-6">
            Add
          </Button>
        </div>

        {expanded && (
          <div className="space-y-4 pt-4 border-t border-slate-700/50">
            <div>
              <label className="text-xs font-semibold text-slate-300 mb-2 block">Description</label>
              <textarea
                placeholder="Add details about this task..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white placeholder:text-slate-500 text-sm resize-none"
                rows={2}
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-2 block">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")}
                  className="w-full bg-slate-700/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white text-sm"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 mb-2 block">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full bg-slate-700/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 mb-2 block">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-700/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white text-sm"
                >
                  <option value="work">Work</option>
                  <option value="personal">Personal</option>
                  <option value="shopping">Shopping</option>
                  <option value="health">Health</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </form>
  )
}
