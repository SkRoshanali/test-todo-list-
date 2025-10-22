"use client"

import { useState, useEffect } from "react"
import TodoHeader from "@/components/todo-header"
import TodoInput from "@/components/todo-input"
import TodoList from "@/components/todo-list"
import TodoStats from "@/components/todo-stats"
import TodoFilters from "@/components/todo-filters"

export interface Todo {
  id: string
  title: string
  description: string
  completed: boolean
  priority: "low" | "medium" | "high"
  dueDate: string
  category: string
  createdAt: string
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all")
  const [sortBy, setSortBy] = useState<"date" | "priority" | "name">("date")
  const [searchQuery, setSearchQuery] = useState("")

  // Load todos from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("todos")
    if (saved) {
      setTodos(JSON.parse(saved))
    }
  }, [])

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  const addTodo = (
    title: string,
    description: string,
    priority: "low" | "medium" | "high",
    dueDate: string,
    category: string,
  ) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title,
      description,
      completed: false,
      priority,
      dueDate,
      category,
      createdAt: new Date().toISOString(),
    }
    setTodos([newTodo, ...todos])
  }

  const toggleTodo = (id: string) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const updateTodo = (id: string, updates: Partial<Todo>) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, ...updates } : todo)))
  }

  // Filter todos
  let filtered = todos.filter((todo) => {
    if (filter === "active") return !todo.completed
    if (filter === "completed") return todo.completed
    return true
  })

  // Search todos
  if (searchQuery) {
    filtered = filtered.filter(
      (todo) =>
        todo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        todo.description.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }

  // Sort todos
  filtered.sort((a, b) => {
    if (sortBy === "priority") {
      const priorityOrder = { high: 0, medium: 1, low: 2 }
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    }
    if (sortBy === "name") {
      return a.title.localeCompare(b.title)
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  const stats = {
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
    active: todos.filter((t) => !t.completed).length,
    highPriority: todos.filter((t) => t.priority === "high" && !t.completed).length,
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <TodoHeader />
        <TodoStats stats={stats} />
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-8">
          <div className="lg:col-span-3">
            <TodoInput onAdd={addTodo} />
            <TodoFilters
              filter={filter}
              setFilter={setFilter}
              sortBy={sortBy}
              setSortBy={setSortBy}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
            <TodoList todos={filtered} onToggle={toggleTodo} onDelete={deleteTodo} onUpdate={updateTodo} />
          </div>
          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 sticky top-8">
              <h3 className="text-sm font-semibold text-slate-300 mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Total Tasks</span>
                  <span className="text-lg font-bold text-cyan-400">{stats.total}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Completed</span>
                  <span className="text-lg font-bold text-emerald-400">{stats.completed}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Active</span>
                  <span className="text-lg font-bold text-amber-400">{stats.active}</span>
                </div>
                <div className="h-px bg-slate-700/50 my-3" />
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">High Priority</span>
                  <span className="text-lg font-bold text-red-400">{stats.highPriority}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
