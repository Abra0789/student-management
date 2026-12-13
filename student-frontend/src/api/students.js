const API_ORIGIN = import.meta.env.VITE_API_URL?.replace(/\/$/, '') || ''
const BASE = `${API_ORIGIN}/api/students`

const request = async (url, options = {}) => {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await res.json().catch(() => null)

  if (!res.ok) {
    const details = Array.isArray(data?.errors) ? data.errors.join(', ') : ''
    const message = data?.message || `Request failed (${res.status})`
    throw new Error(details ? `${message}: ${details}` : message)
  }
  return data
}

export const getStudents = () => request(BASE)

export const createStudent = (student) =>
  request(BASE, { method: 'POST', body: JSON.stringify(student) })

export const updateStudent = (id, student) =>
  request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(student) })

export const deleteStudent = (id) => request(`${BASE}/${id}`, { method: 'DELETE' })
