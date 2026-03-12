import { useState, useEffect } from 'react'
import { createTask, updateTask } from '../api/tasks'
import toast from 'react-hot-toast'

const BLANK = { title: '', description: '', priority: 'medium', status: 'pending', due_date: '' }

export default function TaskModal({ task, onClose, onCreated, onUpdated }) {
  const [form,   setForm]   = useState(BLANK)
  const [errors, setErrors] = useState({})
  const [busy,   setBusy]   = useState(false)
  const isEdit = Boolean(task?.id)

  useEffect(() => {
    if (task?.id) {
      setForm({
        title:       task.title       || '',
        description: task.description || '',
        priority:    task.priority    || 'medium',
        status:      task.status      || 'pending',
        due_date:    task.due_date
          ? new Date(task.due_date).toISOString().split('T')[0]
          : '',
      })
    } else {
      setForm(BLANK)
    }
    setErrors({})
  }, [task])

  const set = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.title.trim())     e.title = 'Title is required.'
    if (form.title.length > 255) e.title = 'Title too long (max 255 chars).'
    return e
  }

  const submit = async e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setBusy(true)
    try {
      const payload = { ...form, due_date: form.due_date || null }
      if (isEdit) {
        const res = await updateTask(task.id, payload)
        onUpdated(res.data.data)
        toast.success('Task updated!')
      } else {
        const res = await createTask(payload)
        onCreated(res.data.data)
        toast.success('Task created!')
      }
      onClose()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-head">
          <h2 className="modal-title">{isEdit ? 'Edit Task' : 'New Task'}</h2>
          <button className="close-btn" onClick={onClose}>
            <svg viewBox="0 0 16 16" fill="none" width="14">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <form onSubmit={submit}>
          <div className="modal-body">

            <div className={'field' + (errors.title ? ' field-err' : '')}>
              <label className="label">Title <span className="req">*</span></label>
              <input
                name="title"
                className="input"
                value={form.title}
                onChange={set}
                placeholder="What needs to be done?"
                autoFocus
              />
              {errors.title && <span className="err">{errors.title}</span>}
            </div>

            <div className="field">
              <label className="label">Description</label>
              <textarea
                name="description"
                className="input textarea"
                value={form.description}
                onChange={set}
                placeholder="Add more details…"
                rows={3}
              />
            </div>

            <div className="field-row">
              <div className="field">
                <label className="label">Priority</label>
                <select name="priority" className="input" value={form.priority} onChange={set}>
                  <option value="low">🟢 Low</option>
                  <option value="medium">🟡 Medium</option>
                  <option value="high">🔴 High</option>
                </select>
              </div>
              <div className="field">
                <label className="label">Status</label>
                <select name="status" className="input" value={form.status} onChange={set}>
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label className="label">Due Date</label>
              <input
                type="date"
                name="due_date"
                className="input"
                value={form.due_date}
                onChange={set}
              />
            </div>

          </div>

          <div className="modal-foot">
            <button type="button" className="btn btn-sec" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-pri" disabled={busy}>
              {busy ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
