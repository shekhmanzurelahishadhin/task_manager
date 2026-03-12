const PRIORITY = {
  high:   { color: '#f87171', bg: 'rgba(248,113,113,0.12)', label: 'High'   },
  medium: { color: '#fbbf24', bg: 'rgba(251,191,36,0.12)',  label: 'Medium' },
  low:    { color: '#34d399', bg: 'rgba(52,211,153,0.12)',  label: 'Low'    },
}

const STATUS = {
  pending:     'Pending',
  in_progress: 'In Progress',
  completed:   'Completed',
}

function fmtDate(d) {
  if (!d) return null
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function overdue(task) {
  return task.due_date && !task.is_completed && new Date(task.due_date) < new Date().setHours(0,0,0,0)
}

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const p   = PRIORITY[task.priority] || PRIORITY.medium
  const late = overdue(task)

  return (
    <div className={'card' + (task.is_completed ? ' card-done' : '')}>
      <button
        className={'check' + (task.is_completed ? ' check-done' : '')}
        onClick={() => onToggle(task.id)}
        title="Toggle complete"
      >
        {task.is_completed && (
          <svg viewBox="0 0 10 8" fill="none" width="10">
            <path d="M1 4l2.8 2.8L9 1" stroke="white" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      <div className="card-body">
        <div className="card-row">
          <h3 className="card-title">{task.title}</h3>
          <div className="badges">
            <span className="badge" style={{ color: p.color, background: p.bg }}>
              <span className="dot" style={{ background: p.color }} />
              {p.label}
            </span>
            <span className="badge badge-status">{STATUS[task.status] || task.status}</span>
          </div>
        </div>

        {task.description && <p className="card-desc">{task.description}</p>}

        <div className="card-foot">
          {task.due_date
            ? <span className={'due' + (late ? ' due-late' : '')}>
                <svg viewBox="0 0 16 16" fill="none" width="12">
                  <rect x="2" y="3" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
                  <path d="M5 1v2M11 1v2M2 7h12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                </svg>
                {late ? 'Overdue · ' : ''}{fmtDate(task.due_date)}
              </span>
            : <span />}

          <div className="card-actions">
            <button className="icon-btn" onClick={() => onEdit(task)} title="Edit">
              <svg viewBox="0 0 16 16" fill="none" width="14">
                <path d="M11.5 2.5a1.414 1.414 0 012 2L5 13H3v-2L11.5 2.5z"
                  stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="icon-btn icon-btn-del" onClick={() => onDelete(task.id)} title="Delete">
              <svg viewBox="0 0 16 16" fill="none" width="14">
                <path d="M3 5h10M6 5V3h4v2M7 8v4M9 8v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                <rect x="4" y="5" width="8" height="9" rx="1" stroke="currentColor" strokeWidth="1.4"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
