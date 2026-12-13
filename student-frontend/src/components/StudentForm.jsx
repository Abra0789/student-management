import { useState } from 'react'

const emptyForm = { name: '', email: '', age: '' }

export default function StudentForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    editing
      ? { name: editing.name, email: editing.email, age: String(editing.age) }
      : emptyForm,
  )
  const [saving, setSaving] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    const ok = await onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      age: Number(form.age),
    })
    setSaving(false)
    if (ok && !editing) setForm(emptyForm)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} maxLength={100} required />
      </label>
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} maxLength={255} required />
      </label>
      <label>
        Age
        <input name="age" type="number" min="1" max="120" step="1" value={form.age} onChange={handleChange} required />
      </label>
      <div className="form-actions">
        <button className="btn primary" type="submit" disabled={saving}>
          {saving ? 'Saving...' : editing ? 'Update' : 'Add'}
        </button>
        {editing && (
          <button className="btn" type="button" onClick={onCancel} disabled={saving}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
