import { useRef } from 'react'

export default function Filters({ filters, onChange }) {
  const timer = useRef(null)

  const set = (key, val) => onChange(prev => ({ ...prev, [key]: val }))

  const onSearch = (e) => {
    const val = e.target.value
    clearTimeout(timer.current)
    timer.current = setTimeout(() => set('search', val), 350)
  }

  return (
    <div className="filters">
      <div className="search-wrap">
        <svg className="search-icon" viewBox="0 0 20 20" fill="none">
          <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M14 14l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <input
          className="search-input"
          placeholder="Search tasks…"
          defaultValue={filters.search}
          onChange={onSearch}
        />
      </div>

      <div className="tabs">
        {[['all','All'],['pending','Active'],['completed','Done']].map(([key, label]) => (
          <button
            key={key}
            className={'tab' + (filters.status === key ? ' tab-active' : '')}
            onClick={() => set('status', key)}
          >{label}</button>
        ))}
      </div>

      <select className="select" value={filters.priority} onChange={e => set('priority', e.target.value)}>
        <option value="all">All Priorities</option>
        <option value="high">🔴 High</option>
        <option value="medium">🟡 Medium</option>
        <option value="low">🟢 Low</option>
      </select>

      <select className="select" value={filters.sortBy} onChange={e => set('sortBy', e.target.value)}>
        <option value="created_at">Newest First</option>
        <option value="due_date">Due Date</option>
        <option value="priority">Priority</option>
        <option value="title">Title A–Z</option>
      </select>
    </div>
  )
}
