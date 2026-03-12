export default function StatsBar({ meta }) {
  const pct = meta.total ? Math.round((meta.completed / meta.total) * 100) : 0

  return (
    <div className="stats">
      <div className="stat">
        <div className="stat-val">{meta.total}</div>
        <div className="stat-lbl">Total</div>
      </div>
      <div className="stat-sep" />
      <div className="stat">
        <div className="stat-val blue">{meta.pending}</div>
        <div className="stat-lbl">Active</div>
      </div>
      <div className="stat-sep" />
      <div className="stat">
        <div className="stat-val green">{meta.completed}</div>
        <div className="stat-lbl">Done</div>
      </div>
      <div className="stat-sep" />
      <div className="stat">
        <div className="stat-val red">{meta.overdue || 0}</div>
        <div className="stat-lbl">Overdue</div>
      </div>
      <div className="stat-sep" />
      <div className="stat-progress">
        <div className="stat-progress-top">
          <span className="stat-lbl">Progress</span>
          <span className="stat-pct">{pct}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-bar" style={{ width: pct + '%' }} />
        </div>
      </div>
    </div>
  )
}
