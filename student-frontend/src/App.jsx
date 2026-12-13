import { useEffect, useState } from 'react'
import { createStudent, deleteStudent, getStudents, updateStudent } from './api/students'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'

export default function App() {
  const [students, setStudents] = useState([])
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let ignore = false
    getStudents()
      .then((res) => {
        if (!ignore) setStudents(res.data)
      })
      .catch((err) => {
        if (!ignore) setError(err.message)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })
    return () => {
      ignore = true
    }
  }, [])

  const run = async (action, successMessage) => {
    setError('')
    setNotice('')
    try {
      await action()
      setNotice(successMessage)
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  const handleSubmit = (data) =>
    run(
      async () => {
        if (editing) {
          const res = await updateStudent(editing.id, data)
          setStudents((list) => list.map((s) => (s.id === res.data.id ? res.data : s)))
          setEditing(null)
        } else {
          const res = await createStudent(data)
          setStudents((list) => [res.data, ...list])
        }
      },
      editing ? 'Student updated' : 'Student added',
    )

  const handleDelete = async (student) => {
    if (!window.confirm(`Delete ${student.name}?`)) return
    await run(async () => {
      await deleteStudent(student.id)
      setStudents((list) => list.filter((s) => s.id !== student.id))
      if (editing?.id === student.id) setEditing(null)
    }, 'Student deleted')
  }

  return (
    <main className="container">
      <h1>Student Manager</h1>

      {error && <p className="alert error">{error}</p>}
      {notice && <p className="alert success">{notice}</p>}

      <section className="card">
        <h2>{editing ? 'Edit student' : 'Add student'}</h2>
        <StudentForm
          key={editing?.id ?? 'new'}
          editing={editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />
      </section>

      <section className="card">
        <h2>Students ({students.length})</h2>
        {loading ? (
          <p className="empty">Loading...</p>
        ) : (
          <StudentList students={students} onEdit={setEditing} onDelete={handleDelete} />
        )}
      </section>
    </main>
  )
}
