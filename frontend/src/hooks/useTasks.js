import { useState, useEffect, useCallback } from 'react'
import { getTasks, deleteTask, toggleTask } from '../api/tasks'
import toast from 'react-hot-toast'

const DEFAULT_META = { total: 0, completed: 0, pending: 0, overdue: 0 }

export function useTasks(filters) {
  const [tasks,   setTasks]   = useState([])
  const [meta,    setMeta]    = useState(DEFAULT_META)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const fetchTasks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = {}
      if (filters.status   !== 'all') params.status   = filters.status
      if (filters.priority !== 'all') params.priority = filters.priority
      if (filters.search)             params.search   = filters.search
      if (filters.sortBy)             params.sort_by  = filters.sortBy
      params.sort_dir = filters.sortDir || 'desc'

      const res = await getTasks(params)
      setTasks(res.data.data)
      setMeta(res.data.meta)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [filters.status, filters.priority, filters.search, filters.sortBy, filters.sortDir])

  useEffect(() => { fetchTasks() }, [fetchTasks])

  const handleToggle = useCallback(async (id) => {
    try {
      const res     = await toggleTask(id)
      const updated = res.data.data
      setTasks(ts => ts.map(t => t.id === id ? updated : t))
      toast.success(updated.is_completed ? '✓ Marked complete' : 'Marked incomplete')
    } catch (err) {
      toast.error(err.message)
    }
  }, [])

  const handleDelete = useCallback(async (id) => {
    if (!window.confirm('Delete this task?')) return
    try {
      await deleteTask(id)
      setTasks(ts => ts.filter(t => t.id !== id))
      setMeta(m => ({ ...m, total: m.total - 1, pending: m.pending - 1 }))
      toast.success('Task deleted')
    } catch (err) {
      toast.error(err.message)
    }
  }, [])

  const addTask = useCallback((task) => {
    setTasks(ts => [task, ...ts])
    setMeta(m => ({ ...m, total: m.total + 1, pending: m.pending + 1 }))
  }, [])

  const updateTask = useCallback((updated) => {
    setTasks(ts => ts.map(t => t.id === updated.id ? updated : t))
  }, [])

  return { tasks, meta, loading, error, fetchTasks, handleToggle, handleDelete, addTask, updateTask }
}
