import { useState } from 'react'
import { useTasks } from '../hooks/useTasks'
import StatsBar from '../components/StatsBar'
import Filters from '../components/Filters'
import TaskCard from '../components/TaskCard'
import TaskModal from '../components/TaskModal'

const INIT_FILTERS = {
  status:   'all',
  priority: 'all',
  search:   '',
  sortBy:   'created_at',
  sortDir:  'desc',
}

export default function Dashboard() {
  const [filters, setFilters] = useState(INIT_FILTERS)
  const [modal,   setModal]   = useState(null)  // null | 'new' | task obj

  const { tasks, meta, loading, error, handleToggle, handleDelete, addTask, updateTask } =
    useTasks(filters)

  return (
    <div className="page">
      <header className="header">
        <div className="brand">
          <div className="brand-icon">✦</div>
          <span className="brand-name">TaskFlow</span>
        </div>
        <button className="btn btn-pri" onClick={() => setModal('new')}>
          <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
            <path d="M8 3v10M3 8h10" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
          </svg>
          New Task
        </button>
      </header>

      <main className="main">
        <StatsBar meta={meta} />
        <Filters filters={filters} onChange={setFilters} />

        <section>
          {error && (
            <div className="error-box">
              <strong>⚠ Backend not reachable:</strong> {error}
              <div className="error-hint">Make sure <code>php artisan serve</code> is running on port 8000.</div>
            </div>
          )}

          {loading ? (
            <div className="skeletons">
              {[1,2,3,4].map(i => <div key={i} className="skeleton" />)}
            </div>
          ) : tasks.length === 0 ? (
            <div className="empty">
              <div className="empty-ico">📭</div>
              <p>No tasks found</p>
              <button className="btn btn-pri" onClick={() => setModal('new')}>
                Create your first task
              </button>
            </div>
          ) : (
            <div className="task-list">
              {tasks.map(t => (
                <TaskCard
                  key={t.id}
                  task={t}
                  onToggle={handleToggle}
                  onEdit={() => setModal(t)}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {modal !== null && (
        <TaskModal
          task={modal === 'new' ? null : modal}
          onClose={() => setModal(null)}
          onCreated={addTask}
          onUpdated={updateTask}
        />
      )}
    </div>
  )
}
