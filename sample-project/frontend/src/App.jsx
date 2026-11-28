import { useEffect, useState } from 'react'

export default function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  async function load() {
    try {
      const res = await fetch('/api/todos')
      if (!res.ok) throw new Error(`API ตอบกลับ ${res.status}`)
      setTodos(await res.json())
      setError('')
    } catch (err) {
      setError(`ต่อ API ไม่ได้: ${err.message}`)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function addTodo(e) {
    e.preventDefault()
    if (!title.trim()) return
    await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })
    setTitle('')
    load()
  }

  async function toggle(todo) {
    await fetch(`/api/todos/${todo.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !todo.done }),
    })
    load()
  }

  async function remove(id) {
    await fetch(`/api/todos/${id}`, { method: 'DELETE' })
    load()
  }

  return (
    <main className="app">
      <h1>Harbor Notes</h1>
      <p className="sub">React + Express + PostgreSQL ทั้งหมดรันใน Docker</p>

      <form onSubmit={addTodo} className="add">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="วันนี้จะทำอะไรดี?"
          aria-label="ชื่องาน"
        />
        <button type="submit">เพิ่ม</button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul className="list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <label>
              <input type="checkbox" checked={todo.done} onChange={() => toggle(todo)} />
              {todo.title}
            </label>
            <button onClick={() => remove(todo.id)} aria-label={`ลบ ${todo.title}`}>
              ลบ
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}
