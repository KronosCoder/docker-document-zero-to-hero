import express from 'express'
import { pool } from './db.js'

const app = express()
app.use(express.json())

// ใช้ให้ Docker healthcheck เช็คว่า API ยังทำงานปกติ
app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ status: 'ok' })
  } catch {
    res.status(503).json({ status: 'db-unavailable' })
  }
})

app.get('/api/todos', async (_req, res) => {
  const { rows } = await pool.query('SELECT * FROM todos ORDER BY id')
  res.json(rows)
})

app.post('/api/todos', async (req, res) => {
  const { title } = req.body
  if (!title) return res.status(400).json({ error: 'title is required' })
  const { rows } = await pool.query(
    'INSERT INTO todos (title) VALUES ($1) RETURNING *',
    [title],
  )
  res.status(201).json(rows[0])
})

app.patch('/api/todos/:id', async (req, res) => {
  const { rows } = await pool.query(
    'UPDATE todos SET done = $1 WHERE id = $2 RETURNING *',
    [req.body.done, req.params.id],
  )
  if (!rows[0]) return res.status(404).json({ error: 'not found' })
  res.json(rows[0])
})

app.delete('/api/todos/:id', async (req, res) => {
  await pool.query('DELETE FROM todos WHERE id = $1', [req.params.id])
  res.status(204).end()
})

const port = Number(process.env.PORT || 3000)
// ต้อง listen ที่ 0.0.0.0 เพื่อให้เข้าจากนอก container ได้
app.listen(port, '0.0.0.0', () => {
  console.log(`API listening on port ${port}`)
})
